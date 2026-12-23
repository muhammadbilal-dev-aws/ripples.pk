import { prisma } from "./prisma";

let campaignTablesReady = false;

/**
 * Ensures PromotionalCampaign, CampaignProduct, and CampaignAnalytics tables
 * exist in MySQL. Runs once per server instance.
 */
export async function ensureCampaignTables() {
  if (campaignTablesReady) return;

  try {
    const tables = await prisma.$queryRawUnsafe(`
      SELECT TABLE_NAME FROM information_schema.TABLES
      WHERE TABLE_SCHEMA = DATABASE()
    `);
    const existingLower = new Set(
      (Array.isArray(tables) ? tables : []).map((t) =>
        String(t.TABLE_NAME || t.table_name || "").toLowerCase()
      )
    );

    if (!existingLower.has("promotionalcampaign")) {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS \`PromotionalCampaign\` (
          \`id\` INT NOT NULL AUTO_INCREMENT,
          \`title\` VARCHAR(191) NOT NULL,
          \`subtitle\` TEXT NULL,
          \`bannerImage\` TEXT NULL,
          \`template\` VARCHAR(191) NOT NULL DEFAULT 'royal-green-gold',
          \`displayLocation\` VARCHAR(191) NOT NULL DEFAULT 'popup',
          \`discountType\` VARCHAR(191) NOT NULL DEFAULT 'percentage',
          \`discountValue\` DOUBLE NOT NULL DEFAULT 0,
          \`startDate\` DATETIME(3) NOT NULL,
          \`endDate\` DATETIME(3) NOT NULL,
          \`timezone\` VARCHAR(191) NOT NULL DEFAULT 'Asia/Karachi',
          \`ctaText\` VARCHAR(191) NOT NULL DEFAULT 'Claim Offer',
          \`ctaDestination\` VARCHAR(191) NOT NULL DEFAULT 'add_to_cart',
          \`ctaUrl\` TEXT NULL,
          \`targetZones\` JSON NULL,
          \`targetCities\` JSON NULL,
          \`priority\` INT NOT NULL DEFAULT 1,
          \`displayDelaySeconds\` INT NOT NULL DEFAULT 6,
          \`frequencyHours\` INT NOT NULL DEFAULT 24,
          \`badgeText\` VARCHAR(191) NULL,
          \`accentColor\` VARCHAR(191) NULL,
          \`isActive\` BOOLEAN NOT NULL DEFAULT true,
          \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
          \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
          INDEX \`PromotionalCampaign_isActive_startDate_endDate_idx\`(\`isActive\`, \`startDate\`, \`endDate\`),
          INDEX \`PromotionalCampaign_priority_idx\`(\`priority\`),
          PRIMARY KEY (\`id\`)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `);
    }

    if (!existingLower.has("campaignproduct")) {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS \`CampaignProduct\` (
          \`id\` INT NOT NULL AUTO_INCREMENT,
          \`campaignId\` INT NOT NULL,
          \`productId\` INT NOT NULL,
          \`sortOrder\` INT NOT NULL DEFAULT 0,
          UNIQUE INDEX \`CampaignProduct_campaignId_productId_key\`(\`campaignId\`, \`productId\`),
          INDEX \`CampaignProduct_campaignId_idx\`(\`campaignId\`),
          INDEX \`CampaignProduct_productId_idx\`(\`productId\`),
          PRIMARY KEY (\`id\`)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `);
    }

    if (!existingLower.has("campaignanalytics")) {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS \`CampaignAnalytics\` (
          \`id\` INT NOT NULL AUTO_INCREMENT,
          \`campaignId\` INT NOT NULL,
          \`eventType\` VARCHAR(191) NOT NULL,
          \`sessionId\` VARCHAR(120) NULL,
          \`zoneCode\` VARCHAR(50) NULL,
          \`city\` VARCHAR(100) NULL,
          \`orderId\` INT NULL,
          \`revenue\` DOUBLE NULL,
          \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
          INDEX \`CampaignAnalytics_campaignId_eventType_idx\`(\`campaignId\`, \`eventType\`),
          INDEX \`CampaignAnalytics_createdAt_idx\`(\`createdAt\`),
          PRIMARY KEY (\`id\`)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `);
    }

    campaignTablesReady = true;
  } catch (err) {
    console.warn("[Campaign Auto-Migrate] Notice:", err.message);
  }
}
