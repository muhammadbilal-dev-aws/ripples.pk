import { prisma } from "./prisma.js";

/**
 * Resolves the authoritative selling price for a product under a specific pricing zone.
 *
 * @param {object} product - Product record (with optional zonePrices array)
 * @param {string|number|null} zoneCodeOrId - e.g. "ZONE_1", "ZONE_2", or numeric zoneId
 * @param {object} [options]
 * @param {boolean} [options.allowFallback=true] - Whether to fall back to basePrice if zone price is not set
 * @returns {{
 *   price: number,
 *   compareAtPrice: number|null,
 *   zoneCode: string|null,
 *   isZoneSpecific: boolean,
 *   hasPrice: boolean
 * }}
 */
export function resolveProductPrice(product, zoneCodeOrId, options = {}) {
  const allowFallback = options.allowFallback !== false;

  if (!product) {
    return {
      price: 0,
      compareAtPrice: null,
      zoneCode: null,
      isZoneSpecific: false,
      hasPrice: false,
    };
  }

  // Check if zone-specific price exists in product.zonePrices
  if (zoneCodeOrId && Array.isArray(product.zonePrices)) {
    const rawZoneStr = String(zoneCodeOrId).trim().toUpperCase();
    const numZoneId = typeof zoneCodeOrId === "number" ? zoneCodeOrId : parseInt(zoneCodeOrId, 10);

    const match = product.zonePrices.find((zp) => {
      if (!zp.isActive) return false;
      if (Number.isInteger(numZoneId) && zp.zoneId === numZoneId) {
        return true;
      }
      const zpCode = (zp.zone?.code || zp.zoneCode || "").toUpperCase();
      return zpCode !== "" && zpCode === rawZoneStr;
    });

    if (match && Number.isFinite(match.sellingPrice) && match.sellingPrice > 0) {
      return {
        price: match.sellingPrice,
        compareAtPrice: match.compareAtPrice ?? null,
        zoneCode: String(zoneCodeOrId),
        isZoneSpecific: true,
        hasPrice: true,
      };
    }
  }

  // Fallback to basePrice if allowed
  if (allowFallback && Number.isFinite(product.basePrice) && product.basePrice > 0) {
    return {
      price: product.basePrice,
      compareAtPrice: null,
      zoneCode: null,
      isZoneSpecific: false,
      hasPrice: true,
    };
  }

  return {
    price: 0,
    compareAtPrice: null,
    zoneCode: null,
    isZoneSpecific: false,
    hasPrice: false,
  };
}

/**
 * Loads products from database with zone-specific prices attached.
 *
 * @param {string|null} zoneCode - e.g. "ZONE_1", "ZONE_2"
 * @param {object} [whereClause] - Additional Prisma filter
 * @returns {Promise<Array<object>>} Products with resolved 'basePrice' and zone price details
 */
export async function getProductsForZone(zoneCode = null, whereClause = { isAvailable: true }) {
  try {
    const products = await prisma.product.findMany({
      where: whereClause,
      include: {
        zonePrices: {
          where: { isActive: true },
          include: { zone: true },
        },
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return products.map((p) => {
      const pricing = resolveProductPrice(p, zoneCode, { allowFallback: true });

      // Look up zone 1 and zone 2 prices for admin inspection / comparison
      const z1 = resolveProductPrice(p, "ZONE_1", { allowFallback: true });
      const z2 = resolveProductPrice(p, "ZONE_2", { allowFallback: true });

      // Build map of all active zone prices
      const zonePriceMap = {};
      if (Array.isArray(p.zonePrices)) {
        for (const zp of p.zonePrices) {
          if (zp.isActive && Number.isFinite(zp.sellingPrice)) {
            zonePriceMap[zp.zoneId] = zp.sellingPrice;
            if (zp.zone?.code) zonePriceMap[zp.zone.code] = zp.sellingPrice;
          }
        }
      }

      return {
        ...p,
        // Active selling price for the requested zone (or fallback to basePrice)
        basePrice: pricing.price,
        originalBasePrice: p.basePrice,
        compareAtPrice: pricing.compareAtPrice,
        activeZoneCode: pricing.zoneCode,
        isZoneSpecificPrice: pricing.isZoneSpecific,
        zone1Price: z1.price,
        zone2Price: z2.price,
        zonePriceMap,
        zonePrices: p.zonePrices,
      };
    });
  } catch (error) {
    console.error("[getProductsForZone] Database error with relation query, falling back to separate queries:", error.message);
    try {
      const rawProducts = await prisma.product.findMany({
        where: whereClause,
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      });

      let allZonePrices = [];
      try {
        allZonePrices = await prisma.productZonePrice.findMany({
          where: { isActive: true },
        });
      } catch (zFetchErr) {
        console.warn("[getProductsForZone] Could not query ProductZonePrice table:", zFetchErr.message);
      }

      let activeZonesList = [];
      try {
        activeZonesList = await prisma.pricingZone.findMany({ where: { isActive: true } });
      } catch (_) {}

      const zoneCodeById = new Map(activeZonesList.map((z) => [z.id, z.code]));

      const pricesByProduct = new Map();
      for (const zp of allZonePrices) {
        if (!pricesByProduct.has(zp.productId)) pricesByProduct.set(zp.productId, []);
        const enriched = {
          ...zp,
          zoneCode: zp.zoneCode || zoneCodeById.get(zp.zoneId) || null,
          zone: { code: zp.zoneCode || zoneCodeById.get(zp.zoneId) || null },
        };
        pricesByProduct.get(zp.productId).push(enriched);
      }

      return rawProducts.map((p) => {
        const attachedZonePrices = pricesByProduct.get(p.id) || [];
        const fullProduct = { ...p, zonePrices: attachedZonePrices };
        const pricing = resolveProductPrice(fullProduct, zoneCode, { allowFallback: true });
        const z1 = resolveProductPrice(fullProduct, "ZONE_1", { allowFallback: true });
        const z2 = resolveProductPrice(fullProduct, "ZONE_2", { allowFallback: true });

        const zonePriceMap = {};
        for (const zp of attachedZonePrices) {
          if (zp.isActive && Number.isFinite(zp.sellingPrice)) {
            zonePriceMap[zp.zoneId] = zp.sellingPrice;
            if (zp.zoneCode) zonePriceMap[zp.zoneCode] = zp.sellingPrice;
            if (zp.zone?.code) zonePriceMap[zp.zone.code] = zp.sellingPrice;
          }
        }

        return {
          ...p,
          basePrice: pricing.price,
          originalBasePrice: p.basePrice,
          compareAtPrice: pricing.compareAtPrice,
          activeZoneCode: pricing.zoneCode,
          isZoneSpecificPrice: pricing.isZoneSpecific,
          zone1Price: z1.price,
          zone2Price: z2.price,
          zonePriceMap,
          zonePrices: attachedZonePrices,
        };
      });
    } catch (fallbackErr) {
      console.error("[getProductsForZone] All queries failed:", fallbackErr.message);
      const raw = await prisma.product.findMany({
        where: whereClause,
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      });
      return raw.map((p) => ({
        ...p,
        originalBasePrice: p.basePrice,
        zone1Price: p.basePrice,
        zone2Price: p.basePrice,
        zonePriceMap: {},
        zonePrices: [],
      }));
    }
  }
}

/**
 * Synchronizes ProductZonePrice rows for a product from request payload.
 * Keyed primarily by numeric zoneId; numeric keys take precedence over zoneCode strings.
 */
export async function syncProductZonePrices(productId, rawData) {
  const activeZones = await prisma.pricingZone.findMany({ where: { isActive: true } });
  const activeZoneIds = new Set(activeZones.map((z) => z.id));

  if (rawData.zonePrices && typeof rawData.zonePrices === "object") {
    const resolvedByZoneId = new Map();

    // First pass: resolve string zoneCode keys (lower precedence)
    for (const [zKey, pVal] of Object.entries(rawData.zonePrices)) {
      if (!/^\d+$/.test(zKey)) {
        const matchedZ = activeZones.find((z) => z.code === zKey);
        if (matchedZ) resolvedByZoneId.set(matchedZ.id, pVal);
      }
    }

    // Second pass: resolve numeric zoneId keys (authoritative precedence)
    for (const [zKey, pVal] of Object.entries(rawData.zonePrices)) {
      if (/^\d+$/.test(zKey)) {
        const zoneId = parseInt(zKey, 10);
        if (activeZoneIds.has(zoneId)) {
          resolvedByZoneId.set(zoneId, pVal);
        }
      }
    }

    for (const [zoneId, pVal] of resolvedByZoneId.entries()) {
      if (pVal === "" || pVal === null || pVal === undefined) {
        await prisma.productZonePrice.deleteMany({
          where: { productId, zoneId },
        });
        continue;
      }

      const price = Number(pVal);
      if (Number.isFinite(price) && price > 0) {
        await prisma.productZonePrice.upsert({
          where: { productId_zoneId: { productId, zoneId } },
          create: { productId, zoneId, sellingPrice: price, isActive: true },
          update: { sellingPrice: price, isActive: true },
        });
      }
    }
    return;
  }

  // Legacy fallback only when zonePrices object is not supplied
  const zone1 = activeZones.find((z) => z.code === "ZONE_1");
  const zone2 = activeZones.find((z) => z.code === "ZONE_2");

  if (zone1 && rawData.zone1Price !== undefined && rawData.zone1Price !== null && rawData.zone1Price !== "") {
    const z1Price = Number(rawData.zone1Price);
    if (Number.isFinite(z1Price) && z1Price > 0) {
      await prisma.productZonePrice.upsert({
        where: { productId_zoneId: { productId, zoneId: zone1.id } },
        create: { productId, zoneId: zone1.id, sellingPrice: z1Price, isActive: true },
        update: { sellingPrice: z1Price, isActive: true },
      });
    }
  }

  if (zone2 && rawData.zone2Price !== undefined && rawData.zone2Price !== null && rawData.zone2Price !== "") {
    const z2Price = Number(rawData.zone2Price);
    if (Number.isFinite(z2Price) && z2Price > 0) {
      await prisma.productZonePrice.upsert({
        where: { productId_zoneId: { productId, zoneId: zone2.id } },
        create: { productId, zoneId: zone2.id, sellingPrice: z2Price, isActive: true },
        update: { sellingPrice: z2Price, isActive: true },
      });
    }
  }
}

/**
 * Recalculates cart items when delivery location or zone changes.
 * Preserves item quantities, selections, messages, and packing options.
 *
 * @param {Array<object>} cartItems
 * @param {string} targetZoneCode - "ZONE_1" or "ZONE_2"
 * @param {Map<number, object>} productsById - Map of database products with zonePrices
 * @returns {{
 *   updatedItems: Array<object>,
 *   priceChanges: Array<{ name: string, oldPrice: number, newPrice: number }>,
 *   subtotal: number
 * }}
 */
export function recalculateCartForZone(cartItems, targetZoneCode, productsById) {
  if (!Array.isArray(cartItems)) {
    return { updatedItems: [], priceChanges: [], subtotal: 0 };
  }

  const priceChanges = [];
  let subtotal = 0;

  const updatedItems = cartItems.map((item) => {
    if (!item) return item;

    let newUnitPrice = item.basePrice;
    const productId = item.productId || (typeof item.id === "number" ? item.id : null);

    if (productId && productsById.has(Number(productId))) {
      const dbProduct = productsById.get(Number(productId));
      const resolved = resolveProductPrice(dbProduct, targetZoneCode, { allowFallback: true });
      const comboExtra = item.comboSelected ? (dbProduct.comboPrice ?? 200) : 0;
      newUnitPrice = resolved.price + comboExtra;
    }

    if (newUnitPrice !== item.basePrice) {
      priceChanges.push({
        name: item.name,
        oldPrice: item.basePrice,
        newPrice: newUnitPrice,
      });
    }

    const isWeighted = Boolean(item.isSweet || item.isMixBox);
    const weight = isWeighted ? Number(item.kg || 1) : 1;
    const qty = Number(item.qty || 1);
    const packingExtra = Number(item.packingExtra || 0);
    const lineTotal = (isWeighted ? newUnitPrice * weight + packingExtra : newUnitPrice) * qty;

    subtotal += lineTotal;

    return {
      ...item,
      basePrice: newUnitPrice,
      lineTotal,
    };
  });

  return { updatedItems, priceChanges, subtotal };
}

