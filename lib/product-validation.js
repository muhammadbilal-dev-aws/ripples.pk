const ALLOWED_CATEGORIES = new Set([
  "scented-candles",
  "home-fragrance",
  "diffusers-oils",
  "personal-fragrance",
  "lifestyle-decor",
  "gifts-accessories",
  // Legacy compatibility
  "sweets",
  "barfi",
  "bakery",
  "cakes-pastries",
  "fastfood",
]);

export function validateProductInput(input) {
  const name = typeof input?.name === "string" ? input.name.trim() : "";
  
  // Extract categories (supports array e.g. ["barfi", "sweets"] or comma-separated string "barfi,sweets" or single string "barfi")
  let categoryList = [];
  if (Array.isArray(input?.categories)) {
    categoryList = input.categories.map((c) => String(c).trim().toLowerCase());
  } else if (Array.isArray(input?.category)) {
    categoryList = input.category.map((c) => String(c).trim().toLowerCase());
  } else if (typeof input?.category === "string") {
    categoryList = input.category.split(",").map((c) => c.trim().toLowerCase());
  }

  const validCategories = Array.from(
    new Set(categoryList.filter((c) => ALLOWED_CATEGORIES.has(c)))
  );
  if (validCategories.length === 0) {
    return null;
  }
  const category = validCategories.join(",");

  const unit = typeof input?.unit === "string" ? input.unit.trim() : "";
  const image =
    typeof input?.image === "string" && input.image.trim()
      ? input.image.trim()
      : "/images/rippleslogo.png";
  const basePrice = Number(input?.basePrice);
  const comboPrice =
    input?.comboPrice === "" || input?.comboPrice == null
      ? null
      : Number(input.comboPrice);
  const tagline =
    typeof input.tagline === "string" ? input.tagline.trim() : null;
  const badge = typeof input.badge === "string" ? input.badge.trim() : null;
  const comboLabel =
    typeof input.comboLabel === "string" && input.comboLabel.trim()
      ? input.comboLabel.trim()
      : null;
  const cakeSizes =
    unit === "Pound" && typeof input.cakeSizes === "string" && input.cakeSizes.trim()
      ? input.cakeSizes.trim()
      : null;
  const packetSizes =
    unit === "Packet" && typeof input.packetSizes === "string" && input.packetSizes.trim()
      ? input.packetSizes.trim()
      : null;

  let packetPrices = null;
  if (unit === "Packet" && input.packetPrices && typeof input.packetPrices === "object") {
    const cleaned = {};
    for (const [size, price] of Object.entries(input.packetPrices)) {
      const num = Number(price);
      if (Number.isFinite(num) && num > 0) {
        cleaned[size] = num;
      }
    }
    if (Object.keys(cleaned).length > 0) {
      packetPrices = cleaned;
    }
  } else if (unit === "Packet" && typeof input.packetPrices === "string" && input.packetPrices.trim()) {
    try {
      const parsed = JSON.parse(input.packetPrices);
      if (parsed && typeof parsed === "object") {
        const cleaned = {};
        for (const [size, price] of Object.entries(parsed)) {
          const num = Number(price);
          if (Number.isFinite(num) && num > 0) {
            cleaned[size] = num;
          }
        }
        if (Object.keys(cleaned).length > 0) {
          packetPrices = cleaned;
        }
      }
    } catch (_) {}
  }

  if (
    !name ||
    name.length > 160 ||
    !unit ||
    unit.length > 40 ||
    image.length > 2048 ||
    !Number.isFinite(basePrice) ||
    basePrice < 0 ||
    (comboPrice != null && (!Number.isFinite(comboPrice) || comboPrice < 0)) ||
    (tagline != null && tagline.length > 191) ||
    (badge != null && badge.length > 191) ||
    (comboLabel != null && comboLabel.length > 191) ||
    (cakeSizes != null && cakeSizes.length > 191) ||
    (packetSizes != null && packetSizes.length > 191)
  ) {
    return null;
  }

  const sortOrder = Number(input.sortOrder ?? 0);
  if (!Number.isInteger(sortOrder) || sortOrder < 0) return null;

  return {
    name,
    category,
    basePrice,
    unit,
    image,
    tagline,
    badge,
    comboPrice,
    comboLabel,
    cakeSizes,
    packetSizes,
    packetPrices,
    isAvailable: input.isAvailable !== false,
    sortOrder,
  };
}

export function hasCategory(categoryString, targetCategory) {
  if (!categoryString || !targetCategory) return false;
  const target = targetCategory.toLowerCase().trim();
  const list = String(categoryString)
    .toLowerCase()
    .split(",")
    .map((s) => s.trim());
  return list.includes(target);
}