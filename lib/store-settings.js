import { prisma } from "./prisma";
import { DEFAULT_STORE_SETTINGS } from "./store-settings-defaults";
import { ensureStoreSettingsColumns } from "./db-auto-migrate";
import { readCustomSettingsFromFile } from "./store-settings-file";

export { DEFAULT_STORE_SETTINGS } from "./store-settings-defaults";

export async function getStoreSettings() {
  let tableName = "StoreSettings";
  try {
    const res = await ensureStoreSettingsColumns();
    if (res && res.tableName) tableName = res.tableName;
  } catch (migErr) {
    console.warn("> [StoreSettings] Non-fatal migration check warning:", migErr.message);
  }
  const fileSettings = readCustomSettingsFromFile();

  let dbSettings = {};

  // 1. Try Prisma findUnique first
  try {
    const settings = await prisma.storeSettings.findUnique({
      where: { id: DEFAULT_STORE_SETTINGS.id },
    });
    if (settings) {
      dbSettings = settings;
    }
  } catch (prismaErr) {
    console.warn("> [StoreSettings] Prisma query failed, trying raw SQL SELECT *:", prismaErr.message);
  }

  // 2. Parse any JSON strings if returned by Prisma
  if (typeof dbSettings.specialties === "string") {
    try { dbSettings.specialties = JSON.parse(dbSettings.specialties); } catch (_) {}
  }
  if (typeof dbSettings.fastfoodConfig === "string") {
    try { dbSettings.fastfoodConfig = JSON.parse(dbSettings.fastfoodConfig); } catch (_) {}
  }
  if (typeof dbSettings.trustStats === "string") {
    try { dbSettings.trustStats = JSON.parse(dbSettings.trustStats); } catch (_) {}
  }
  if (typeof dbSettings.footerDelicacies === "string") {
    try { dbSettings.footerDelicacies = JSON.parse(dbSettings.footerDelicacies); } catch (_) {}
  }
  if (typeof dbSettings.categoryOrderMap === "string") {
    try { dbSettings.categoryOrderMap = JSON.parse(dbSettings.categoryOrderMap); } catch (_) {}
  }

  // 3. Always inspect raw SELECT * so all physical columns in MySQL (including background images) are guaranteed loaded
  const candidateTables = Array.from(new Set([tableName, "StoreSettings", "storesettings"]));

  for (const t of candidateTables) {
    try {
      const rows = await prisma.$queryRawUnsafe(`SELECT * FROM \`${t}\` WHERE id = 1 LIMIT 1`);
      if (Array.isArray(rows) && rows.length > 0) {
        const row = rows[0];

        let specialties = row.specialties;
        if (typeof specialties === "string") {
          try { specialties = JSON.parse(specialties); } catch (_) {}
        }
        let fastfoodConfig = row.fastfoodConfig;
        if (typeof fastfoodConfig === "string") {
          try { fastfoodConfig = JSON.parse(fastfoodConfig); } catch (_) {}
        }
        let trustStats = row.trustStats;
        if (typeof trustStats === "string") {
          try { trustStats = JSON.parse(trustStats); } catch (_) {}
        }
        let footerDelicacies = row.footerDelicacies;
        if (typeof footerDelicacies === "string") {
          try { footerDelicacies = JSON.parse(footerDelicacies); } catch (_) {}
        }
        let categoryOrderMap = row.categoryOrderMap;
        if (typeof categoryOrderMap === "string") {
          try { categoryOrderMap = JSON.parse(categoryOrderMap); } catch (_) {}
        }

        dbSettings = {
          ...row,
          ...dbSettings,
          ...row, // raw columns take priority so newly added columns are never omitted
          specialties: specialties || dbSettings.specialties,
          fastfoodConfig: fastfoodConfig || dbSettings.fastfoodConfig,
          trustStats: trustStats || dbSettings.trustStats,
          footerDelicacies: footerDelicacies || dbSettings.footerDelicacies,
          categoryOrderMap: categoryOrderMap || dbSettings.categoryOrderMap,
        };
        break;
      }
    } catch (_) {}
  }

  // 4. Merge: DEFAULT -> DB -> File Settings (file settings act as persistent disk fallback)
  const merged = {
    ...DEFAULT_STORE_SETTINGS,
    ...dbSettings,
    ...fileSettings,
  };

  // Ensure arrays, objects, and image URLs have fallbacks if null
  return {
    ...merged,
    specialties: merged.specialties || DEFAULT_STORE_SETTINGS.specialties,
    logoUrl: merged.logoUrl || DEFAULT_STORE_SETTINGS.logoUrl,
    faviconUrl: merged.faviconUrl || DEFAULT_STORE_SETTINGS.faviconUrl,
    fastfoodConfig: merged.fastfoodConfig || DEFAULT_STORE_SETTINGS.fastfoodConfig,
    prideBgImage: merged.prideBgImage || DEFAULT_STORE_SETTINGS.prideBgImage,
    barfiHeroBgImage: merged.barfiHeroBgImage || "",
    sweetsHeroBgImage: merged.sweetsHeroBgImage || "",
    bakeryHeroBgImage: merged.bakeryHeroBgImage || "",
    cakesHeroBgImage: merged.cakesHeroBgImage || "",
    fastfoodHeroBgImage: merged.fastfoodHeroBgImage || "",
    trustStats: merged.trustStats && merged.trustStats.length > 0 ? merged.trustStats : DEFAULT_STORE_SETTINGS.trustStats,
    footerDelicacies: merged.footerDelicacies && merged.footerDelicacies.length > 0 ? merged.footerDelicacies : DEFAULT_STORE_SETTINGS.footerDelicacies,
    categoryOrderMap: (merged.categoryOrderMap && typeof merged.categoryOrderMap === "object") ? merged.categoryOrderMap : {},
    mixMithaiPrice: Number(merged.mixMithaiPrice) || 1400,
  };
}