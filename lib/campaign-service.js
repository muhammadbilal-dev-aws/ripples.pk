import { prisma } from "./prisma";
import { ensureCampaignTables } from "./campaign-migration";
import { resolveProductPrice } from "./pricing-service";
import {
  calculateCampaignPrice,
  validateCampaignPayload,
  isLocationEligible,
  VALID_TEMPLATES,
  VALID_DISPLAY_LOCATIONS,
  VALID_DISCOUNT_TYPES,
  VALID_CTA_DESTINATIONS,
} from "./campaign-utils";

export {
  calculateCampaignPrice,
  validateCampaignPayload,
  isLocationEligible,
  VALID_TEMPLATES,
  VALID_DISPLAY_LOCATIONS,
  VALID_DISCOUNT_TYPES,
  VALID_CTA_DESTINATIONS,
};

export async function getActiveCampaignsForVisitor(zoneCode = null, city = null) {
  await ensureCampaignTables();
  const now = new Date();

  const campaigns = await prisma.promotionalCampaign.findMany({
    where: {
      isActive: true,
      startDate: { lte: now },
      endDate: { gt: now },
    },
    include: {
      products: {
        orderBy: { sortOrder: "asc" },
        include: {
          product: {
            include: {
              zonePrices: {
                where: { isActive: true },
                include: { zone: true },
              },
            },
          },
        },
      },
    },
    orderBy: [{ priority: "desc" }, { createdAt: "desc" }],
  });

  return campaigns
    .filter((c) => isLocationEligible(c, zoneCode, city))
    .map((c) => {
      const enrichedProducts = (c.products || [])
        .map((cp) => cp.product)
        .filter((p) => p && p.isAvailable)
        .map((product) => {
          const zonePricing = resolveProductPrice(product, zoneCode, {
            allowFallback: true,
          });
          const discountPricing = calculateCampaignPrice(
            zonePricing.price,
            c.discountType,
            c.discountValue
          );
          return {
            id: product.id,
            name: product.name,
            category: product.category,
            tagline: product.tagline,
            unit: product.unit,
            image: product.image,
            originalPrice: discountPricing.originalPrice,
            discountedPrice: discountPricing.discountedPrice,
            savings: discountPricing.savings,
            discountLabel: discountPricing.discountLabel,
            cakeSizes: product.cakeSizes,
            packetSizes: product.packetSizes,
            packetPrices: product.packetPrices,
            comboPrice: product.comboPrice,
            comboLabel: product.comboLabel,
          };
        });

      return {
        id: c.id,
        title: c.title,
        subtitle: c.subtitle,
        bannerImage: c.bannerImage,
        template: c.template,
        displayLocation: c.displayLocation,
        discountType: c.discountType,
        discountValue: c.discountValue,
        startDate: c.startDate,
        endDate: c.endDate,
        timezone: c.timezone,
        ctaText: c.ctaText,
        ctaDestination: c.ctaDestination,
        ctaUrl: c.ctaUrl,
        targetZones: c.targetZones,
        targetCities: c.targetCities,
        priority: c.priority,
        displayDelaySeconds: c.displayDelaySeconds,
        frequencyHours: c.frequencyHours,
        badgeText: c.badgeText,
        accentColor: c.accentColor,
        products: enrichedProducts,
      };
    });
}

/**
 * Validates and calculates authoritative discounted price for an order item
 * claiming a promotional campaign. Never trusts client discount values.
 */
export async function validateCampaignDiscountForOrderItem(
  campaignId,
  productId,
  baseZonePrice,
  zoneCode = null,
  city = null
) {
  const cId = parseInt(campaignId, 10);
  if (!Number.isInteger(cId) || cId <= 0) return null;

  await ensureCampaignTables();
  const now = new Date();

  const campaign = await prisma.promotionalCampaign.findUnique({
    where: { id: cId },
    include: { products: true },
  });

  if (
    !campaign ||
    !campaign.isActive ||
    campaign.startDate > now ||
    campaign.endDate <= now
  ) {
    return null;
  }

  if (!isLocationEligible(campaign, zoneCode, city)) {
    return null;
  }

  // If campaign has assigned products, ensure this product is part of it
  if (campaign.products.length > 0) {
    const hasProduct = campaign.products.some(
      (cp) => cp.productId === Number(productId)
    );
    if (!hasProduct) return null;
  }

  const calc = calculateCampaignPrice(
    baseZonePrice,
    campaign.discountType,
    campaign.discountValue
  );

  return {
    campaignId: campaign.id,
    campaignTitle: campaign.title,
    discountedPrice: calc.discountedPrice,
    originalPrice: calc.originalPrice,
    savings: calc.savings,
    discountLabel: calc.discountLabel,
  };
}
