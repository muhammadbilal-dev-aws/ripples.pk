import { NextResponse } from "next/server";
import { requireAdmin } from "../../../lib/admin-auth";
import { getStoreSettings, DEFAULT_STORE_SETTINGS } from "../../../lib/store-settings";
import { prisma } from "../../../lib/prisma";
import { ensureStoreSettingsColumns, getExistingStoreSettingsColumns } from "../../../lib/db-auto-migrate";
import { saveCustomSettingsToFile } from "../../../lib/store-settings-file";

export const dynamic = "force-dynamic";

let barfiSeeded = false;
async function seedDefaultKhoyaBarfi() {
  if (barfiSeeded) return;
  try {
    const existing = await prisma.product.findFirst({
      where: {
        OR: [
          { name: "Eminabadi Special Khoya Barfi" },
          { name: "Eminabadi Special Barfi" },
        ],
      },
    });

    if (!existing) {
      await prisma.product.create({
        data: {
          name: "Eminabadi Special Khoya Barfi",
          category: "barfi",
          tagline: "Slow-cooked buffalo milk and Desi Ghee",
          basePrice: 1400,
          unit: "kg",
          image:
            "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85",
          badge: "Signature Delicacy",
          isAvailable: true,
          sortOrder: 1,
        },
      });
      console.log("> [Auto-Seed] Created Eminabadi Special Khoya Barfi in Product table");
    } else if (existing.name === "Eminabadi Special Barfi") {
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          name: "Eminabadi Special Khoya Barfi",
          badge: existing.badge || "Signature Delicacy",
        },
      });
    }
    barfiSeeded = true;
  } catch (err) {
    console.warn("> [Auto-Seed Check]", err.message);
  }
}

const stringFields = [
  "storeName",
  "phone",
  "secondaryPhone",
  "email",
  "address",
  "openingHours",
];

const contentFields = [
  { key: "announcement", max: 500 },
  { key: "heroBadge", max: 191 },
  { key: "heroTitle", max: 191 },
  { key: "heroSubtitle", max: 191 },
];

const socialFields = ["facebookUrl", "instagramUrl", "tiktokUrl"];

/**
 * Resilient settings normalizer:
 * Sanitizes input instead of rejecting saves with 400 errors.
 */
function normalizeSettings(input) {
  if (!input || typeof input !== "object") return null;

  const result = {};

  // 1. Text & contact fields
  for (const field of stringFields) {
    if (field === "secondaryPhone") {
      result.secondaryPhone =
        typeof input.secondaryPhone === "string"
          ? input.secondaryPhone.trim().slice(0, 191)
          : "";
      continue;
    }

    const val = typeof input[field] === "string" ? input[field].trim() : "";
    result[field] = val ? val.slice(0, 191) : (DEFAULT_STORE_SETTINGS[field] || "");
  }

  // 2. Announcement and Hero headings
  for (const item of contentFields) {
    const rawVal = input[item.key];
    if (typeof rawVal === "string") {
      const trimmed = rawVal.trim();
      result[item.key] = trimmed ? trimmed.slice(0, item.max) : null;
    } else {
      result[item.key] = DEFAULT_STORE_SETTINGS[item.key] || null;
    }
  }

  // 3. WhatsApp number (extract digits, minimum 7)
  const rawWa = typeof input.whatsappNumber === "string"
    ? input.whatsappNumber.replace(/\D/g, "")
    : "";
  result.whatsappNumber = rawWa.length >= 7 ? rawWa.slice(0, 20) : DEFAULT_STORE_SETTINGS.whatsappNumber;

  // 4. Order Email
  const rawEmail = typeof input.email === "string" ? input.email.trim() : "";
  result.email = rawEmail && rawEmail.includes("@") ? rawEmail.slice(0, 191) : DEFAULT_STORE_SETTINGS.email;

  // 5. Social URLs (auto-format https:// if missing)
  for (const field of socialFields) {
    let value = typeof input[field] === "string" ? input[field].trim() : "";
    if (value && !/^https?:\/\//i.test(value)) {
      value = `https://${value}`;
    }
    result[field] = value.slice(0, 191);
  }

  // 6. Delivery Fee
  const deliveryFee = Number(input.deliveryFee);
  result.deliveryFee = Number.isFinite(deliveryFee) && deliveryFee >= 0 && deliveryFee <= 50000
    ? deliveryFee
    : 200;

  // 7. Hero Product ID
  if (input.heroProductId !== undefined) {
    if (input.heroProductId === null || input.heroProductId === "" || input.heroProductId === 0) {
      result.heroProductId = null;
    } else {
      const parsedId = parseInt(input.heroProductId, 10);
      result.heroProductId = Number.isInteger(parsedId) ? parsedId : null;
    }
  }

  // 8. Specialties (Explore Our Specialties Cards)
  if (input.specialties !== undefined) {
    if (Array.isArray(input.specialties)) {
      result.specialties = input.specialties.map((item, idx) => ({
        id: item.id || `category-${idx + 1}`,
        title: typeof item.title === "string" ? item.title.trim().slice(0, 150) : "",
        description: typeof item.description === "string" ? item.description.trim().slice(0, 300) : "",
        detail: typeof item.detail === "string" ? item.detail.trim().slice(0, 600) : "",
        badge: typeof item.badge === "string" ? item.badge.trim().slice(0, 100) : "",
        count: typeof item.count === "string" ? item.count.trim().slice(0, 100) : "",
        href: typeof item.href === "string" ? item.href.trim().slice(0, 120) : "/sweets",
        image: typeof item.image === "string" ? item.image.trim().slice(0, 2048) : "",
        button: typeof item.button === "string" ? item.button.trim().slice(0, 100) : "View Menu",
        featured: Boolean(item.featured),
      }));
    } else {
      result.specialties = null;
    }
  }

  // 9. Logo & Favicon
  if (input.logoUrl !== undefined) {
    result.logoUrl = typeof input.logoUrl === "string" && input.logoUrl.trim()
      ? input.logoUrl.trim().slice(0, 2048)
      : DEFAULT_STORE_SETTINGS.logoUrl;
  }

  if (input.faviconUrl !== undefined) {
    result.faviconUrl = typeof input.faviconUrl === "string" && input.faviconUrl.trim()
      ? input.faviconUrl.trim().slice(0, 2048)
      : DEFAULT_STORE_SETTINGS.faviconUrl;
  }

  // 10. Fast food config (deals, crafter, hero)
  if (input.fastfoodConfig !== undefined && typeof input.fastfoodConfig === "object" && input.fastfoodConfig !== null) {
    result.fastfoodConfig = input.fastfoodConfig;
  }

  // 11. Our Pride background image
  if (input.prideBgImage !== undefined) {
    result.prideBgImage = typeof input.prideBgImage === "string" && input.prideBgImage.trim()
      ? input.prideBgImage.trim().slice(0, 2048)
      : DEFAULT_STORE_SETTINGS.prideBgImage;
  }

  // 12. Hero Description & 3 Badges
  if (input.heroDescription !== undefined) {
    result.heroDescription = typeof input.heroDescription === "string"
      ? input.heroDescription.trim().slice(0, 1000)
      : DEFAULT_STORE_SETTINGS.heroDescription;
  }
  if (input.heroBadge1 !== undefined) {
    result.heroBadge1 = typeof input.heroBadge1 === "string"
      ? input.heroBadge1.trim().slice(0, 100)
      : DEFAULT_STORE_SETTINGS.heroBadge1;
  }
  if (input.heroBadge2 !== undefined) {
    result.heroBadge2 = typeof input.heroBadge2 === "string"
      ? input.heroBadge2.trim().slice(0, 100)
      : DEFAULT_STORE_SETTINGS.heroBadge2;
  }
  if (input.heroBadge3 !== undefined) {
    result.heroBadge3 = typeof input.heroBadge3 === "string"
      ? input.heroBadge3.trim().slice(0, 100)
      : DEFAULT_STORE_SETTINGS.heroBadge3;
  }

  // 13. "Our Pride, Your Delight" section texts
  if (input.prideBadge !== undefined) {
    result.prideBadge = typeof input.prideBadge === "string"
      ? input.prideBadge.trim().slice(0, 100)
      : DEFAULT_STORE_SETTINGS.prideBadge;
  }
  if (input.prideTitle !== undefined) {
    result.prideTitle = typeof input.prideTitle === "string"
      ? input.prideTitle.trim().slice(0, 200)
      : DEFAULT_STORE_SETTINGS.prideTitle;
  }
  if (input.prideDescription !== undefined) {
    result.prideDescription = typeof input.prideDescription === "string"
      ? input.prideDescription.trim().slice(0, 1000)
      : DEFAULT_STORE_SETTINGS.prideDescription;
  }
  if (input.prideButtonText !== undefined) {
    result.prideButtonText = typeof input.prideButtonText === "string"
      ? input.prideButtonText.trim().slice(0, 100)
      : DEFAULT_STORE_SETTINGS.prideButtonText;
  }
  if (input.prideSubtext !== undefined) {
    result.prideSubtext = typeof input.prideSubtext === "string"
      ? input.prideSubtext.trim().slice(0, 100)
      : DEFAULT_STORE_SETTINGS.prideSubtext;
  }
  if (input.prideRibbonHeading !== undefined) {
    result.prideRibbonHeading = typeof input.prideRibbonHeading === "string"
      ? input.prideRibbonHeading.trim().slice(0, 200)
      : DEFAULT_STORE_SETTINGS.prideRibbonHeading;
  }

  // 14. Trust Stats (4 cards before footer)
  if (input.trustStats !== undefined) {
    if (Array.isArray(input.trustStats)) {
      result.trustStats = input.trustStats.slice(0, 4).map((s, i) => ({
        value: typeof s.value === "string" ? s.value.trim().slice(0, 50) : (DEFAULT_STORE_SETTINGS.trustStats[i]?.value || ""),
        label: typeof s.label === "string" ? s.label.trim().slice(0, 100) : (DEFAULT_STORE_SETTINGS.trustStats[i]?.label || ""),
        detail: typeof s.detail === "string" ? s.detail.trim().slice(0, 150) : (DEFAULT_STORE_SETTINGS.trustStats[i]?.detail || ""),
      }));
    } else {
      result.trustStats = DEFAULT_STORE_SETTINGS.trustStats;
    }
  }

  // 15. Barfi Page Hero
  if (input.barfiHeroBadge !== undefined) {
    result.barfiHeroBadge = typeof input.barfiHeroBadge === "string" ? input.barfiHeroBadge.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.barfiHeroBadge;
  }
  if (input.barfiHeroTitle !== undefined) {
    result.barfiHeroTitle = typeof input.barfiHeroTitle === "string" ? input.barfiHeroTitle.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.barfiHeroTitle;
  }
  if (input.barfiHeroSubtitle !== undefined) {
    result.barfiHeroSubtitle = typeof input.barfiHeroSubtitle === "string" ? input.barfiHeroSubtitle.trim().slice(0, 200) : DEFAULT_STORE_SETTINGS.barfiHeroSubtitle;
  }
  if (input.barfiHeroDescription !== undefined) {
    result.barfiHeroDescription = typeof input.barfiHeroDescription === "string" ? input.barfiHeroDescription.trim().slice(0, 1000) : DEFAULT_STORE_SETTINGS.barfiHeroDescription;
  }
  if (input.barfiHeroImage !== undefined) {
    result.barfiHeroImage = typeof input.barfiHeroImage === "string" && input.barfiHeroImage.trim() ? input.barfiHeroImage.trim().slice(0, 2048) : DEFAULT_STORE_SETTINGS.barfiHeroImage;
  }
  if (input.barfiHeroBgImage !== undefined) {
    result.barfiHeroBgImage = typeof input.barfiHeroBgImage === "string" ? input.barfiHeroBgImage.trim().slice(0, 2048) : DEFAULT_STORE_SETTINGS.barfiHeroBgImage;
  }
  if (input.barfiSecretBadge !== undefined) {
    result.barfiSecretBadge = typeof input.barfiSecretBadge === "string" ? input.barfiSecretBadge.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.barfiSecretBadge;
  }
  if (input.barfiSecretTitle !== undefined) {
    result.barfiSecretTitle = typeof input.barfiSecretTitle === "string" ? input.barfiSecretTitle.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.barfiSecretTitle;
  }

  // 16. Sweets Page Hero
  if (input.sweetsHeroBadge !== undefined) {
    result.sweetsHeroBadge = typeof input.sweetsHeroBadge === "string" ? input.sweetsHeroBadge.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.sweetsHeroBadge;
  }
  if (input.sweetsHeroTitle !== undefined) {
    result.sweetsHeroTitle = typeof input.sweetsHeroTitle === "string" ? input.sweetsHeroTitle.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.sweetsHeroTitle;
  }
  if (input.sweetsHeroSubtitle !== undefined) {
    result.sweetsHeroSubtitle = typeof input.sweetsHeroSubtitle === "string" ? input.sweetsHeroSubtitle.trim().slice(0, 500) : DEFAULT_STORE_SETTINGS.sweetsHeroSubtitle;
  }
  if (input.sweetsHeroBgImage !== undefined) {
    result.sweetsHeroBgImage = typeof input.sweetsHeroBgImage === "string" ? input.sweetsHeroBgImage.trim().slice(0, 2048) : DEFAULT_STORE_SETTINGS.sweetsHeroBgImage;
  }

  // 17. Bakery Page Hero
  if (input.bakeryHeroBadge !== undefined) {
    result.bakeryHeroBadge = typeof input.bakeryHeroBadge === "string" ? input.bakeryHeroBadge.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.bakeryHeroBadge;
  }
  if (input.bakeryHeroTitle !== undefined) {
    result.bakeryHeroTitle = typeof input.bakeryHeroTitle === "string" ? input.bakeryHeroTitle.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.bakeryHeroTitle;
  }
  if (input.bakeryHeroSubtitle !== undefined) {
    result.bakeryHeroSubtitle = typeof input.bakeryHeroSubtitle === "string" ? input.bakeryHeroSubtitle.trim().slice(0, 200) : DEFAULT_STORE_SETTINGS.bakeryHeroSubtitle;
  }
  if (input.bakeryHeroDescription !== undefined) {
    result.bakeryHeroDescription = typeof input.bakeryHeroDescription === "string" ? input.bakeryHeroDescription.trim().slice(0, 1000) : DEFAULT_STORE_SETTINGS.bakeryHeroDescription;
  }
  if (input.bakeryHeroBgImage !== undefined) {
    result.bakeryHeroBgImage = typeof input.bakeryHeroBgImage === "string" ? input.bakeryHeroBgImage.trim().slice(0, 2048) : DEFAULT_STORE_SETTINGS.bakeryHeroBgImage;
  }

  // 17b. Cake & Pastry Page Hero
  if (input.cakesHeroBadge !== undefined) {
    result.cakesHeroBadge = typeof input.cakesHeroBadge === "string" ? input.cakesHeroBadge.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.cakesHeroBadge;
  }
  if (input.cakesHeroTitle !== undefined) {
    result.cakesHeroTitle = typeof input.cakesHeroTitle === "string" ? input.cakesHeroTitle.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.cakesHeroTitle;
  }
  if (input.cakesHeroSubtitle !== undefined) {
    result.cakesHeroSubtitle = typeof input.cakesHeroSubtitle === "string" ? input.cakesHeroSubtitle.trim().slice(0, 500) : DEFAULT_STORE_SETTINGS.cakesHeroSubtitle;
  }
  if (input.cakesHeroBgImage !== undefined) {
    result.cakesHeroBgImage = typeof input.cakesHeroBgImage === "string" ? input.cakesHeroBgImage.trim().slice(0, 2048) : DEFAULT_STORE_SETTINGS.cakesHeroBgImage;
  }

  // 17c. Fast Food Hero Background
  if (input.fastfoodHeroBgImage !== undefined) {
    result.fastfoodHeroBgImage = typeof input.fastfoodHeroBgImage === "string" ? input.fastfoodHeroBgImage.trim().slice(0, 2048) : DEFAULT_STORE_SETTINGS.fastfoodHeroBgImage;
  }

  // 18. Contact Page Hero
  if (input.contactHeroBadge !== undefined) {
    result.contactHeroBadge = typeof input.contactHeroBadge === "string" ? input.contactHeroBadge.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.contactHeroBadge;
  }
  if (input.contactHeroTitle !== undefined) {
    result.contactHeroTitle = typeof input.contactHeroTitle === "string" ? input.contactHeroTitle.trim().slice(0, 150) : DEFAULT_STORE_SETTINGS.contactHeroTitle;
  }
  if (input.contactHeroSubtitle !== undefined) {
    result.contactHeroSubtitle = typeof input.contactHeroSubtitle === "string" ? input.contactHeroSubtitle.trim().slice(0, 500) : DEFAULT_STORE_SETTINGS.contactHeroSubtitle;
  }

  // 19. Footer Settings
  if (input.footerDescription !== undefined) {
    result.footerDescription = typeof input.footerDescription === "string" ? input.footerDescription.trim().slice(0, 500) : DEFAULT_STORE_SETTINGS.footerDescription;
  }
  if (input.footerNavTitle !== undefined) {
    result.footerNavTitle = typeof input.footerNavTitle === "string" ? input.footerNavTitle.trim().slice(0, 100) : DEFAULT_STORE_SETTINGS.footerNavTitle;
  }
  if (input.footerDelicaciesTitle !== undefined) {
    result.footerDelicaciesTitle = typeof input.footerDelicaciesTitle === "string" ? input.footerDelicaciesTitle.trim().slice(0, 100) : DEFAULT_STORE_SETTINGS.footerDelicaciesTitle;
  }
  if (input.footerDelicacies !== undefined) {
    if (Array.isArray(input.footerDelicacies)) {
      result.footerDelicacies = input.footerDelicacies.map((d) => (typeof d === "string" ? d.trim().slice(0, 80) : "")).filter(Boolean);
    } else if (typeof input.footerDelicacies === "string") {
      result.footerDelicacies = input.footerDelicacies.split("\n").map((s) => s.trim()).filter(Boolean);
    } else {
      result.footerDelicacies = DEFAULT_STORE_SETTINGS.footerDelicacies;
    }
  }
  if (input.footerStoreTitle !== undefined) {
    result.footerStoreTitle = typeof input.footerStoreTitle === "string" ? input.footerStoreTitle.trim().slice(0, 100) : DEFAULT_STORE_SETTINGS.footerStoreTitle;
  }
  if (input.categoryOrderMap !== undefined) {
    if (typeof input.categoryOrderMap === "object" && input.categoryOrderMap !== null) {
      result.categoryOrderMap = input.categoryOrderMap;
    } else if (typeof input.categoryOrderMap === "string") {
      try {
        result.categoryOrderMap = JSON.parse(input.categoryOrderMap);
      } catch (_) {
        result.categoryOrderMap = {};
      }
    }
  }

  if (input.mixMithaiPrice !== undefined) {
    const p = parseFloat(input.mixMithaiPrice);
    result.mixMithaiPrice = Number.isFinite(p) && p > 0 ? p : 1400;
  }

  return result;
}

async function resolveHeroProduct(heroProductId) {
  let heroProduct = null;
  if (heroProductId) {
    try {
      heroProduct = await prisma.product.findUnique({
        where: { id: heroProductId },
      });
    } catch (_) {}
  }
  if (!heroProduct) {
    try {
      heroProduct = await prisma.product.findFirst({
        where: {
          OR: [
            { name: { contains: "Khoya Barfi" } },
            { name: { contains: "Special Barfi" } },
            { category: "barfi" },
          ],
          isAvailable: true,
        },
      });
    } catch (_) {}
  }
  if (!heroProduct) {
    heroProduct = {
      id: "signature-eminabadi-barfi",
      name: "Eminabadi Special Khoya Barfi",
      basePrice: 1400,
      unit: "kg",
      tagline: "Pure buffalo khoya with cardamom, pistachios, and almonds.",
      badge: "Signature Delicacy",
      image:
        "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85",
    };
  }
  return heroProduct;
}

export async function GET() {
  try {
    await ensureStoreSettingsColumns();
  } catch (_) {}
  try {
    await seedDefaultKhoyaBarfi();
  } catch (_) {}

  try {
    const settings = await getStoreSettings();
    const heroProduct = await resolveHeroProduct(settings.heroProductId);
    const { adminPassword, ...safeSettings } = settings;
    return NextResponse.json(
      {
        ...safeSettings,
        hasCustomPassword: Boolean(adminPassword),
        heroProduct,
        specialties: settings.specialties || DEFAULT_STORE_SETTINGS.specialties,
        logoUrl: settings.logoUrl || DEFAULT_STORE_SETTINGS.logoUrl,
        faviconUrl: settings.faviconUrl || DEFAULT_STORE_SETTINGS.faviconUrl,
        fastfoodConfig: settings.fastfoodConfig || DEFAULT_STORE_SETTINGS.fastfoodConfig,
        prideBgImage: settings.prideBgImage || DEFAULT_STORE_SETTINGS.prideBgImage,
        barfiHeroBgImage: settings.barfiHeroBgImage || "",
        sweetsHeroBgImage: settings.sweetsHeroBgImage || "",
        bakeryHeroBgImage: settings.bakeryHeroBgImage || "",
        cakesHeroBgImage: settings.cakesHeroBgImage || "",
        fastfoodHeroBgImage: settings.fastfoodHeroBgImage || "",
        trustStats: settings.trustStats && settings.trustStats.length > 0 ? settings.trustStats : DEFAULT_STORE_SETTINGS.trustStats,
        footerDelicacies: settings.footerDelicacies || DEFAULT_STORE_SETTINGS.footerDelicacies,
        categoryOrderMap: settings.categoryOrderMap || {},
        mixMithaiPrice: Number(settings.mixMithaiPrice) || 1400,
      },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("[api/settings GET] Settings load failed", error);
    return NextResponse.json(
      { error: "Store settings are temporarily unavailable" },
      { status: 503 }
    );
  }
}

export async function PUT(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  let tableName = "StoreSettings";
  try {
    const res = await ensureStoreSettingsColumns();
    if (res && res.tableName) tableName = res.tableName;
  } catch (_) {}
  try {
    await seedDefaultKhoyaBarfi();
  } catch (_) {}

  try {
    const rawBody = await req.json();
    const settingsData = normalizeSettings(rawBody);
    if (!settingsData) {
      return NextResponse.json({ error: "Invalid store settings data" }, { status: 400 });
    }

    // 1. Persist to server disk storage (guarantees logoUrl, faviconUrl, and all texts are NEVER lost)
    saveCustomSettingsToFile(settingsData);

    let savedSettings = null;
    let savedViaPrisma = false;

    // 2. Try Prisma upsert
    try {
      savedSettings = await prisma.storeSettings.upsert({
        where: { id: 1 },
        create: { id: 1, ...settingsData },
        update: settingsData,
      });
      savedViaPrisma = true;
    } catch (prismaErr) {
      console.warn("> [api/settings PUT] Prisma upsert failed, attempting safe raw SQL update:", prismaErr.message);
    }

    // 3. Fallback to raw SQL using only columns that exist in the physical table
    if (!savedViaPrisma) {
      const freshCols = await getExistingStoreSettingsColumns(tableName);
      const tablesToTry = Array.from(new Set([tableName, "StoreSettings", "storesettings"]));

      for (const t of tablesToTry) {
        try {
          const updateFields = [];
          const updateValues = [];

          for (const [key, value] of Object.entries(settingsData)) {
            if (freshCols.has(key.toLowerCase())) {
              updateFields.push(`\`${key}\` = ?`);
              if ((key === "specialties" || key === "fastfoodConfig" || key === "trustStats" || key === "footerDelicacies" || key === "categoryOrderMap") && typeof value === "object" && value !== null) {
                updateValues.push(JSON.stringify(value));
              } else {
                updateValues.push(value);
              }
            }
          }

          if (updateFields.length > 0) {
            updateValues.push(1);
            await prisma.$executeRawUnsafe(
              `UPDATE \`${t}\` SET ${updateFields.join(", ")} WHERE id = ?`,
              ...updateValues
            );
            console.log(`> [api/settings PUT] Successfully updated ${updateFields.length} fields in \`${t}\` via raw SQL!`);
            break;
          }
        } catch (rawUpdateErr) {
          console.warn(`> [api/settings PUT] Raw SQL update on \`${t}\` failed:`, rawUpdateErr.message);
        }
      }
    }

    // Read full combined settings (MySQL + File storage)
    savedSettings = await getStoreSettings();

    const heroProduct = await resolveHeroProduct(savedSettings?.heroProductId);
    const { adminPassword, ...safeSettings } = savedSettings || {};

    return NextResponse.json({
      ...safeSettings,
      hasCustomPassword: Boolean(adminPassword),
      heroProduct,
      specialties: savedSettings?.specialties || DEFAULT_STORE_SETTINGS.specialties,
      logoUrl: savedSettings?.logoUrl || DEFAULT_STORE_SETTINGS.logoUrl,
      faviconUrl: savedSettings?.faviconUrl || DEFAULT_STORE_SETTINGS.faviconUrl,
      fastfoodConfig: savedSettings?.fastfoodConfig || DEFAULT_STORE_SETTINGS.fastfoodConfig,
      prideBgImage: savedSettings?.prideBgImage || DEFAULT_STORE_SETTINGS.prideBgImage,
      barfiHeroBgImage: savedSettings?.barfiHeroBgImage || "",
      sweetsHeroBgImage: savedSettings?.sweetsHeroBgImage || "",
      bakeryHeroBgImage: savedSettings?.bakeryHeroBgImage || "",
      cakesHeroBgImage: savedSettings?.cakesHeroBgImage || "",
      fastfoodHeroBgImage: savedSettings?.fastfoodHeroBgImage || "",
      trustStats: savedSettings?.trustStats || DEFAULT_STORE_SETTINGS.trustStats,
      footerDelicacies: savedSettings?.footerDelicacies || DEFAULT_STORE_SETTINGS.footerDelicacies,
      categoryOrderMap: savedSettings?.categoryOrderMap || {},
      mixMithaiPrice: Number(savedSettings?.mixMithaiPrice) || 1400,
      message: "Store settings saved successfully!",
    });
  } catch (error) {
    console.error("[api/settings PUT] Settings update failed", error);
    return NextResponse.json(
      {
        error: "Unable to save store settings: " + (error?.message || "Unknown error"),
        details: error?.message,
      },
      { status: 500 }
    );
  }
}