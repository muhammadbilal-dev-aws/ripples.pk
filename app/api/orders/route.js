import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/admin-auth";
import { getStoreSettings } from "../../../lib/store-settings";
import { resolveProductPrice } from "../../../lib/pricing-service";
import { validateCampaignDiscountForOrderItem } from "../../../lib/campaign-service";

export const dynamic = "force-dynamic";

function calculateLineTotal(item) {
  const basePrice = Number(item.basePrice);
  const qty = Number(item.qty);
  const isWeighted = Boolean(item.isSweet || item.isMixBox);
  const isCake = Boolean(item.isCake && item.pound);
  const kg = isWeighted ? Number(item.kg) : 1;
  const pound = isCake ? Number(item.pound) : 1;
  const packingExtra = isWeighted ? Number(item.packingExtra || 0) : 0;

  if (
    !Number.isFinite(basePrice) ||
    basePrice < 0 ||
    !Number.isFinite(qty) ||
    qty < 1 ||
    qty > 1000 ||
    (isWeighted && (!Number.isFinite(kg) || kg < 1 || kg > 100)) ||
    (isCake && (!Number.isFinite(pound) || pound < 0.2 || pound > 100)) ||
    !Number.isFinite(packingExtra) ||
    packingExtra < 0
  ) {
    return null;
  }

  const baseTotal = isWeighted
    ? basePrice * kg
    : isCake
    ? basePrice * pound
    : basePrice;
  return (baseTotal + packingExtra) * qty;
}

export async function POST(req) {
  try {
    const data = await req.json();
    const customerName =
      typeof data.customerName === "string" ? data.customerName.trim() : "";
    const customerPhone =
      typeof data.customerPhone === "string" ? data.customerPhone.trim() : "";
    const orderMode =
      data.orderMode === "Self Takeaway" ? "Self Takeaway" : "Home Delivery";
    const address = typeof data.address === "string" ? data.address.trim() : "";
    const deliveryCity =
      typeof data.deliveryCity === "string" && data.deliveryCity.trim()
        ? data.deliveryCity.trim()
        : null;
    let zoneId =
      typeof data.zoneId === "string" && data.zoneId.trim()
        ? data.zoneId.trim()
        : typeof data.zoneCode === "string" && data.zoneCode.trim()
        ? data.zoneCode.trim()
        : null;

    if (
      !customerName ||
      customerName.length > 120 ||
      customerPhone.replace(/\D/g, "").length < 7 ||
      customerPhone.length > 32 ||
      (orderMode === "Home Delivery" && (!address || address.length > 500)) ||
      !Array.isArray(data.items) ||
      data.items.length === 0 ||
      data.items.length > 50
    ) {
      return NextResponse.json({ error: "Invalid order details" }, { status: 400 });
    }

    // If zoneId was not passed explicitly but deliveryCity is known, resolve zone from database
    if (!zoneId && deliveryCity) {
      try {
        const matchedArea = await prisma.zoneArea.findFirst({
          where: { cityName: deliveryCity, isActive: true },
          include: { zone: true },
        });
        if (matchedArea?.zone?.isActive) {
          zoneId = matchedArea.zone.code;
        }
      } catch (err) {
        console.warn("[api/orders POST] Zone resolution from city failed:", err.message);
      }
    }

    const productIds = Array.from(
      new Set(
        data.items
          .map((item) => Number(item?.productId))
          .filter((id) => Number.isInteger(id) && id > 0),
      ),
    );

    const databaseProducts = productIds.length
      ? await prisma.product.findMany({
          where: { id: { in: productIds }, isAvailable: true },
          include: {
            zonePrices: {
              where: { isActive: true },
              include: { zone: true },
            },
          },
        })
      : [];

    const productsById = new Map(
      databaseProducts.map((product) => [product.id, product]),
    );

    const items = await Promise.all(
      data.items.map(async (item) => {
        if (!item || typeof item.name !== "string" || !item.name.trim()) {
          return null;
        }

        let orderItem = item;
        if (item.productId != null) {
          const productId = Number(item.productId);
          const product = productsById.get(productId);
          if (!product) return null;

          // Authoritatively resolve price for the effective zone with fallback to product.basePrice
          const pricing = resolveProductPrice(product, zoneId, { allowFallback: true });
          const comboExtra = item.comboSelected
            ? product.comboPrice ?? 200
            : 0;

          let effectivePrice = pricing.price;
          let appliedCampaignId = null;
          let appliedCampaignTitle = null;

          // Server-side validation of promotional campaign discount (prevents client tampering & expired offers)
          if (item.campaignId != null && !item.comboSelected) {
            const validated = await validateCampaignDiscountForOrderItem(
              item.campaignId,
              productId,
              pricing.price,
              zoneId,
              deliveryCity
            );
            if (validated) {
              effectivePrice = validated.discountedPrice;
              appliedCampaignId = validated.campaignId;
              appliedCampaignTitle = validated.campaignTitle;
            }
          }

          orderItem = {
            ...item,
            name: item.name,
            basePrice: effectivePrice + comboExtra,
            originalBasePrice: appliedCampaignId ? pricing.price : undefined,
            appliedCampaignId,
            appliedCampaignTitle,
            appliedZone: pricing.zoneCode || null,
            isZoneSpecificPrice: pricing.isZoneSpecific,
            unit: product.unit,
            image: product.image,
          };
        }

        const lineTotal = calculateLineTotal(orderItem);
        return lineTotal == null ? null : { ...orderItem, lineTotal };
      })
    );

    if (items.some((item) => item == null)) {
      return NextResponse.json({ error: "Invalid order items" }, { status: 400 });
    }

    const settings = await getStoreSettings();
    const deliveryFee = orderMode === "Home Delivery" ? settings.deliveryFee : 0;
    const itemsTotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const notes =
      typeof data.notes === "string" ? data.notes.trim().slice(0, 1000) : null;

    const order = await prisma.order.create({
      data: {
        customerName,
        customerPhone,
        address: orderMode === "Home Delivery" ? address : address || "Self Takeaway",
        deliveryCity,
        zoneId,
        orderMode,
        deliveryFee,
        totalAmount: itemsTotal + deliveryFee,
        items,
        notes,
      },
    });

    // Record campaign purchase attribution in analytics
    const revenueByCampaign = new Map();
    for (const item of items) {
      if (item?.appliedCampaignId) {
        const prev = revenueByCampaign.get(item.appliedCampaignId) || 0;
        revenueByCampaign.set(item.appliedCampaignId, prev + Number(item.lineTotal || 0));
      }
    }
    for (const [cId, rev] of revenueByCampaign.entries()) {
      try {
        await prisma.campaignAnalytics.create({
          data: {
            campaignId: cId,
            eventType: "purchase",
            zoneCode: zoneId,
            city: deliveryCity,
            orderId: order.id,
            revenue: rev,
          },
        });
      } catch (_) {}
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("[api/orders POST] Order creation failed", error);
    return NextResponse.json({ error: "Unable to save order" }, { status: 503 });
  }
}

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error("[api/orders GET] Order list failed", error);
    return NextResponse.json({ error: "Unable to load orders" }, { status: 503 });
  }
}
