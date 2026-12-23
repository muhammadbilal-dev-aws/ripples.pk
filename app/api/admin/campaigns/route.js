import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { requireAdmin } from "../../../../lib/admin-auth";
import { ensureCampaignTables } from "../../../../lib/campaign-migration";
import { validateCampaignPayload } from "../../../../lib/campaign-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await ensureCampaignTables();

    const campaigns = await prisma.promotionalCampaign.findMany({
      include: {
        products: {
          orderBy: { sortOrder: "asc" },
          include: {
            product: {
              select: {
                id: true,
                name: true,
                category: true,
                basePrice: true,
                unit: true,
                image: true,
                isAvailable: true,
              },
            },
          },
        },
        analytics: {
          select: {
            eventType: true,
            revenue: true,
          },
        },
      },
      orderBy: [{ priority: "desc" }, { createdAt: "desc" }],
    });

    const formatted = campaigns.map((c) => {
      const stats = {
        impressions: 0,
        uniqueViews: 0,
        ctaClicks: 0,
        addToCarts: 0,
        purchases: 0,
        revenue: 0,
      };

      for (const ev of c.analytics || []) {
        if (ev.eventType === "impression") stats.impressions++;
        else if (ev.eventType === "unique_view") stats.uniqueViews++;
        else if (ev.eventType === "cta_click") stats.ctaClicks++;
        else if (ev.eventType === "add_to_cart") stats.addToCarts++;
        else if (ev.eventType === "purchase") {
          stats.purchases++;
          stats.revenue += Number(ev.revenue || 0);
        }
      }

      const baseViews = stats.uniqueViews || stats.impressions;
      const conversionRate =
        baseViews > 0
          ? Number((((stats.addToCarts + stats.purchases) / baseViews) * 100).toFixed(1))
          : 0;

      const { analytics, ...rest } = c;
      return {
        ...rest,
        analytics: {
          ...stats,
          conversionRate,
        },
      };
    });

    return NextResponse.json({ campaigns: formatted });
  } catch (err) {
    console.error("[api/admin/campaigns GET]", err);
    return NextResponse.json(
      { error: "Failed to load promotional campaigns: " + err.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await ensureCampaignTables();
    const body = await req.json();

    // Handle duplication shortcut
    if (body.duplicateFromId) {
      const srcId = parseInt(body.duplicateFromId, 10);
      const source = await prisma.promotionalCampaign.findUnique({
        where: { id: srcId },
        include: { products: { orderBy: { sortOrder: "asc" } } },
      });
      if (!source) {
        return NextResponse.json({ error: "Source campaign not found." }, { status: 404 });
      }
      const duplicated = await prisma.promotionalCampaign.create({
        data: {
          title: `${source.title} (Copy)`,
          subtitle: source.subtitle,
          bannerImage: source.bannerImage,
          template: source.template,
          displayLocation: source.displayLocation,
          discountType: source.discountType,
          discountValue: source.discountValue,
          startDate: source.startDate,
          endDate: source.endDate,
          timezone: source.timezone,
          ctaText: source.ctaText,
          ctaDestination: source.ctaDestination,
          ctaUrl: source.ctaUrl,
          targetZones: source.targetZones,
          targetCities: source.targetCities,
          priority: source.priority,
          displayDelaySeconds: source.displayDelaySeconds,
          frequencyHours: source.frequencyHours,
          badgeText: source.badgeText,
          accentColor: source.accentColor,
          isActive: false, // Draft/paused by default when duplicated
          products: {
            create: source.products.map((cp, idx) => ({
              productId: cp.productId,
              sortOrder: idx,
            })),
          },
        },
        include: { products: { include: { product: true } } },
      });
      return NextResponse.json({ campaign: duplicated }, { status: 201 });
    }

    const parsed = validateCampaignPayload(body);
    if (parsed.error) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const { productIds, ...campaignData } = parsed.value;

    const created = await prisma.promotionalCampaign.create({
      data: {
        ...campaignData,
        products: {
          create: productIds.map((pid, idx) => ({
            productId: pid,
            sortOrder: idx,
          })),
        },
      },
      include: {
        products: {
          orderBy: { sortOrder: "asc" },
          include: { product: true },
        },
      },
    });

    return NextResponse.json({ campaign: created }, { status: 201 });
  } catch (err) {
    console.error("[api/admin/campaigns POST]", err);
    return NextResponse.json(
      { error: "Failed to create campaign: " + err.message },
      { status: 500 }
    );
  }
}
