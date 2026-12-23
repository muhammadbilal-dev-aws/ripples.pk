import { prisma } from "./prisma";

/**
 * Detect the exact case-sensitive table name for StoreSettings in MySQL.
 */
export async function getStoreSettingsTableName() {
  try {
    const tables = await prisma.$queryRawUnsafe(`
      SELECT TABLE_NAME FROM information_schema.TABLES 
      WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'storesettings'
      LIMIT 1
    `);
    if (Array.isArray(tables) && tables.length > 0) {
      return tables[0].TABLE_NAME || tables[0].table_name || "StoreSettings";
    }
  } catch (_) {}
  return "StoreSettings";
}

/**
 * Inspect which columns actually exist in the StoreSettings table.
 */
export async function getExistingStoreSettingsColumns(tableName = "StoreSettings") {
  const colSet = new Set();
  const tablesToTry = [tableName, "StoreSettings", "storesettings"];

  for (const t of tablesToTry) {
    try {
      const rows = await prisma.$queryRawUnsafe(`SHOW COLUMNS FROM \`${t}\``);
      if (Array.isArray(rows) && rows.length > 0) {
        for (const r of rows) {
          const col = (r.Field || r.field || "").toLowerCase();
          if (col) colSet.add(col);
        }
        return colSet;
      }
    } catch (_) {}
  }

  return colSet;
}

let autoMigrateCompleted = false;
let cachedTableName = "StoreSettings";
let cachedCols = new Set();

/**
 * Ensures all required columns exist on the StoreSettings table in MySQL.
 * Tries both exact case and lowercase table names.
 */
export async function ensureStoreSettingsColumns() {
  if (autoMigrateCompleted) {
    return { tableName: cachedTableName, existingCols: cachedCols };
  }

  try {
    const tableName = await getStoreSettingsTableName();
    cachedTableName = tableName;
    const existingCols = await getExistingStoreSettingsColumns(tableName);
    cachedCols = existingCols;

  const columns = [
    { name: "heroProductId", type: "INT NULL" },
    { name: "specialties", type: "JSON NULL" },
    { name: "logoUrl", type: "TEXT NULL" },
    { name: "faviconUrl", type: "TEXT NULL" },
    { name: "adminPassword", type: "VARCHAR(255) NULL" },
    { name: "fastfoodConfig", type: "JSON NULL" },
    { name: "prideBgImage", type: "TEXT NULL" },
    { name: "heroDescription", type: "TEXT NULL" },
    { name: "heroBadge1", type: "VARCHAR(191) NULL" },
    { name: "heroBadge2", type: "VARCHAR(191) NULL" },
    { name: "heroBadge3", type: "VARCHAR(191) NULL" },
    { name: "prideBadge", type: "VARCHAR(191) NULL" },
    { name: "prideTitle", type: "VARCHAR(191) NULL" },
    { name: "prideDescription", type: "TEXT NULL" },
    { name: "prideButtonText", type: "VARCHAR(191) NULL" },
    { name: "prideSubtext", type: "VARCHAR(191) NULL" },
    { name: "prideRibbonHeading", type: "VARCHAR(191) NULL" },
    { name: "trustStats", type: "JSON NULL" },
    { name: "barfiHeroBadge", type: "VARCHAR(191) NULL" },
    { name: "barfiHeroTitle", type: "VARCHAR(191) NULL" },
    { name: "barfiHeroSubtitle", type: "VARCHAR(191) NULL" },
    { name: "barfiHeroDescription", type: "TEXT NULL" },
    { name: "barfiHeroImage", type: "TEXT NULL" },
    { name: "barfiHeroBgImage", type: "TEXT NULL" },
    { name: "barfiSecretBadge", type: "VARCHAR(191) NULL" },
    { name: "barfiSecretTitle", type: "VARCHAR(191) NULL" },
    { name: "sweetsHeroBadge", type: "VARCHAR(191) NULL" },
    { name: "sweetsHeroTitle", type: "VARCHAR(191) NULL" },
    { name: "sweetsHeroSubtitle", type: "TEXT NULL" },
    { name: "sweetsHeroBgImage", type: "TEXT NULL" },
    { name: "bakeryHeroBadge", type: "VARCHAR(191) NULL" },
    { name: "bakeryHeroTitle", type: "VARCHAR(191) NULL" },
    { name: "bakeryHeroSubtitle", type: "VARCHAR(191) NULL" },
    { name: "bakeryHeroDescription", type: "TEXT NULL" },
    { name: "bakeryHeroBgImage", type: "TEXT NULL" },
    { name: "cakesHeroBadge", type: "VARCHAR(191) NULL" },
    { name: "cakesHeroTitle", type: "VARCHAR(191) NULL" },
    { name: "cakesHeroSubtitle", type: "TEXT NULL" },
    { name: "cakesHeroBgImage", type: "TEXT NULL" },
    { name: "fastfoodHeroBgImage", type: "TEXT NULL" },
    { name: "contactHeroBadge", type: "VARCHAR(191) NULL" },
    { name: "contactHeroTitle", type: "VARCHAR(191) NULL" },
    { name: "contactHeroSubtitle", type: "TEXT NULL" },
    { name: "footerDescription", type: "TEXT NULL" },
    { name: "footerNavTitle", type: "VARCHAR(191) NULL" },
    { name: "footerDelicaciesTitle", type: "VARCHAR(191) NULL" },
    { name: "footerDelicacies", type: "JSON NULL" },
    { name: "footerStoreTitle", type: "VARCHAR(191) NULL" },
    { name: "categoryOrderMap", type: "JSON NULL" },
    { name: "mixMithaiPrice", type: "FLOAT NULL DEFAULT 1400" },
  ];

  const candidateTables = Array.from(new Set([tableName, "StoreSettings", "storesettings"]));

  for (const col of columns) {
    if (existingCols.size > 0 && existingCols.has(col.name.toLowerCase())) {
      continue;
    }

    let added = false;
    for (const t of candidateTables) {
      if (added) break;
      try {
        await prisma.$executeRawUnsafe(
          `ALTER TABLE \`${t}\` ADD COLUMN \`${col.name}\` ${col.type}`
        );
        existingCols.add(col.name.toLowerCase());
        added = true;
        console.log(`> [Auto-Migrate] Added column '${col.name}' to \`${t}\``);
      } catch (err) {
        if (err.message?.includes("Duplicate column") || err.message?.includes("1060")) {
          existingCols.add(col.name.toLowerCase());
          added = true;
        }
      }
    }
  }

  // Ensure default StoreSettings row (id = 1) exists
  for (const t of candidateTables) {
    try {
      await prisma.$executeRawUnsafe(
        `INSERT IGNORE INTO \`${t}\` (id) VALUES (1)`
      );
      break;
    } catch (_) {}
  }

  autoMigrateCompleted = true;
  return { tableName, existingCols };
  } catch (err) {
    console.warn("> [Auto-Migrate] Non-fatal migration check warning:", err.message);
    return { tableName: cachedTableName, existingCols: cachedCols };
  }
}
