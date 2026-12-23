export const VALID_TEMPLATES = [
  "royal-green-gold",
  "classic-red-gold",
  "modern-minimal",
  "festive-special",
];

export const VALID_DISPLAY_LOCATIONS = ["popup", "banner", "both"];
export const VALID_DISCOUNT_TYPES = ["percentage", "fixed", "none"];
export const VALID_CTA_DESTINATIONS = [
  "add_to_cart",
  "product_page",
  "category_page",
  "custom_url",
];

export function calculateCampaignPrice(originalPrice, discountType, discountValue) {
  const base = Number(originalPrice);
  const val = Number(discountValue) || 0;

  if (!Number.isFinite(base) || base <= 0) {
    return {
      originalPrice: 0,
      discountedPrice: 0,
      savings: 0,
      discountLabel: null,
    };
  }

  if (discountType === "percentage" && val > 0) {
    const pct = Math.min(95, Math.max(0, val));
    const discounted = Math.max(0, Math.round(base - (base * pct) / 100));
    return {
      originalPrice: base,
      discountedPrice: discounted,
      savings: base - discounted,
      discountLabel: `${pct}% OFF`,
    };
  }

  if (discountType === "fixed" && val > 0) {
    const discounted = Math.max(0, Math.round(base - val));
    const actualSavings = base - discounted;
    return {
      originalPrice: base,
      discountedPrice: discounted,
      savings: actualSavings,
      discountLabel: `Rs. ${actualSavings.toLocaleString()} OFF`,
    };
  }

  return {
    originalPrice: base,
    discountedPrice: base,
    savings: 0,
    discountLabel: null,
  };
}

export function validateCampaignPayload(data) {
  const title = typeof data.title === "string" ? data.title.trim() : "";
  if (!title || title.length > 180) {
    return { error: "Campaign title is required (max 180 characters)." };
  }

  const subtitle =
    typeof data.subtitle === "string" ? data.subtitle.trim().slice(0, 500) : null;
  const bannerImage =
    typeof data.bannerImage === "string" && data.bannerImage.trim()
      ? data.bannerImage.trim()
      : null;

  const template = VALID_TEMPLATES.includes(data.template)
    ? data.template
    : "royal-green-gold";

  const displayLocation = VALID_DISPLAY_LOCATIONS.includes(data.displayLocation)
    ? data.displayLocation
    : "popup";

  const discountType = VALID_DISCOUNT_TYPES.includes(data.discountType)
    ? data.discountType
    : "percentage";

  const discountValue = Number(data.discountValue ?? 0);
  if (!Number.isFinite(discountValue) || discountValue < 0) {
    return { error: "Discount value must be a non-negative number." };
  }
  if (discountType === "percentage" && discountValue > 95) {
    return { error: "Percentage discount cannot exceed 95%." };
  }

  const startDate = new Date(data.startDate);
  const endDate = new Date(data.endDate);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return { error: "Valid start date and end date are required." };
  }
  if (endDate <= startDate) {
    return { error: "End date must be after start date." };
  }

  const timezone =
    typeof data.timezone === "string" && data.timezone.trim()
      ? data.timezone.trim().slice(0, 64)
      : "Asia/Karachi";

  const ctaText =
    typeof data.ctaText === "string" && data.ctaText.trim()
      ? data.ctaText.trim().slice(0, 60)
      : "Claim Offer";

  const ctaDestination = VALID_CTA_DESTINATIONS.includes(data.ctaDestination)
    ? data.ctaDestination
    : "add_to_cart";

  const ctaUrl =
    typeof data.ctaUrl === "string" && data.ctaUrl.trim()
      ? data.ctaUrl.trim().slice(0, 500)
      : null;

  const targetZones = Array.isArray(data.targetZones)
    ? data.targetZones.map((z) => String(z).trim()).filter(Boolean)
    : ["ALL"];

  const targetCities = Array.isArray(data.targetCities)
    ? data.targetCities.map((c) => String(c).trim()).filter(Boolean)
    : [];

  const priority = Math.min(1000, Math.max(0, parseInt(data.priority ?? 1, 10) || 1));
  const displayDelaySeconds = Math.min(
    120,
    Math.max(0, parseInt(data.displayDelaySeconds ?? 6, 10) || 0)
  );
  const frequencyHours = Math.min(
    720,
    Math.max(0, parseInt(data.frequencyHours ?? 24, 10) || 0)
  );

  const badgeText =
    typeof data.badgeText === "string" && data.badgeText.trim()
      ? data.badgeText.trim().slice(0, 60)
      : null;

  const accentColor =
    typeof data.accentColor === "string" && data.accentColor.trim()
      ? data.accentColor.trim().slice(0, 32)
      : null;

  const isActive = data.isActive !== undefined ? Boolean(data.isActive) : true;

  const productIds = Array.isArray(data.productIds)
    ? Array.from(
        new Set(
          data.productIds
            .map((id) => parseInt(id, 10))
            .filter((id) => Number.isInteger(id) && id > 0)
        )
      )
    : [];

  return {
    value: {
      title,
      subtitle,
      bannerImage,
      template,
      displayLocation,
      discountType,
      discountValue: discountType === "none" ? 0 : discountValue,
      startDate,
      endDate,
      timezone,
      ctaText,
      ctaDestination,
      ctaUrl,
      targetZones: targetZones.length > 0 ? targetZones : ["ALL"],
      targetCities,
      priority,
      displayDelaySeconds,
      frequencyHours,
      badgeText,
      accentColor,
      isActive,
      productIds,
    },
  };
}

export function isLocationEligible(campaign, zoneCode = null, city = null) {
  const zones = Array.isArray(campaign.targetZones) ? campaign.targetZones : ["ALL"];
  const cities = Array.isArray(campaign.targetCities) ? campaign.targetCities : [];

  const normZone = zoneCode ? String(zoneCode).trim().toUpperCase() : null;
  const normCity = city ? String(city).trim().toLowerCase() : null;

  if (cities.length > 0) {
    if (normCity && cities.some((c) => String(c).trim().toLowerCase() === normCity)) {
      return true;
    }
    if (zones.includes("ALL")) {
      return !normCity;
    }
    return false;
  }

  if (zones.length === 0 || zones.some((z) => String(z).toUpperCase() === "ALL")) {
    return true;
  }

  if (!normZone) return false;
  return zones.some((z) => String(z).trim().toUpperCase() === normZone);
}
