import { prisma } from "../prisma.js";

let tablesInitialized = false;

export async function ensureZoneTablesAndSeed() {
  if (tablesInitialized) return;

  try {
    // 1. Check existing tables in current database schema
    const tables = await prisma.$queryRawUnsafe(`
      SELECT TABLE_NAME FROM information_schema.TABLES 
      WHERE TABLE_SCHEMA = DATABASE()
    `);
    const tableNames = Array.isArray(tables) ? tables.map((t) => t.TABLE_NAME) : [];
    const tableNamesLower = tableNames.map((t) => String(t).toLowerCase());

    // 2. Create PricingZone table if missing
    if (!tableNamesLower.includes("pricingzone")) {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS \`PricingZone\` (
          \`id\` INT NOT NULL AUTO_INCREMENT,
          \`code\` VARCHAR(191) NOT NULL,
          \`name\` VARCHAR(191) NOT NULL,
          \`description\` TEXT NULL,
          \`isActive\` BOOLEAN NOT NULL DEFAULT true,
          \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
          \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
          UNIQUE INDEX \`PricingZone_code_key\`(\`code\`),
          PRIMARY KEY (\`id\`)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `);
      console.log("> [Auto-Migrate] Created PricingZone table.");
    }

    // 3. Create ZoneArea table if missing
    if (!tableNamesLower.includes("zonearea")) {
      try {
        await prisma.$executeRawUnsafe(`
          CREATE TABLE IF NOT EXISTS \`ZoneArea\` (
            \`id\` INT NOT NULL AUTO_INCREMENT,
            \`zoneId\` INT NOT NULL,
            \`cityName\` VARCHAR(191) NOT NULL,
            \`districtName\` VARCHAR(191) NULL,
            \`province\` VARCHAR(191) NOT NULL DEFAULT 'Punjab',
            \`geometryKey\` VARCHAR(191) NULL,
            \`isActive\` BOOLEAN NOT NULL DEFAULT true,
            \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
            \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
            UNIQUE INDEX \`ZoneArea_cityName_key\`(\`cityName\`),
            INDEX \`ZoneArea_zoneId_idx\`(\`zoneId\`),
            PRIMARY KEY (\`id\`)
          ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
        `);
        console.log("> [Auto-Migrate] Created ZoneArea table.");
      } catch (zaErr) {
        console.warn("> [Auto-Migrate] ZoneArea table create notice:", zaErr.message);
      }
    }

    // 4. Create ProductZonePrice table if missing (resilient to table-name casing differences)
    if (!tableNamesLower.includes("productzoneprice")) {
      try {
        await prisma.$executeRawUnsafe(`
          CREATE TABLE IF NOT EXISTS \`ProductZonePrice\` (
            \`id\` INT NOT NULL AUTO_INCREMENT,
            \`productId\` INT NOT NULL,
            \`zoneId\` INT NOT NULL,
            \`sellingPrice\` DOUBLE NOT NULL,
            \`compareAtPrice\` DOUBLE NULL,
            \`isActive\` BOOLEAN NOT NULL DEFAULT true,
            \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
            \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
            UNIQUE INDEX \`ProductZonePrice_productId_zoneId_key\`(\`productId\`, \`zoneId\`),
            INDEX \`ProductZonePrice_productId_idx\`(\`productId\`),
            INDEX \`ProductZonePrice_zoneId_idx\`(\`zoneId\`),
            PRIMARY KEY (\`id\`)
          ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
        `);
        console.log("> [Auto-Migrate] Created ProductZonePrice table.");
      } catch (pzpErr) {
        console.warn("> [Auto-Migrate] ProductZonePrice create notice:", pzpErr.message);
      }
    }

    // 5. Check and add deliveryCity and zoneId columns to Order table
    try {
      const orderCols = await prisma.$queryRawUnsafe(`
        SELECT TABLE_NAME, COLUMN_NAME FROM information_schema.COLUMNS 
        WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'order'
      `);
      const orderColList = Array.isArray(orderCols) ? orderCols : [];
      const orderColNames = orderColList.map((c) => c.COLUMN_NAME);
      const targetOrderTables = Array.from(new Set(orderColList.map((c) => c.TABLE_NAME)));
      const candidateOrderTables = targetOrderTables.length > 0 ? targetOrderTables : ["Order", "order"];

      for (const tbl of candidateOrderTables) {
        if (!orderColNames.includes("deliveryCity")) {
          try {
            await prisma.$executeRawUnsafe(`
              ALTER TABLE \`${tbl}\` ADD COLUMN \`deliveryCity\` VARCHAR(191) NULL
            `);
            console.log(`> [Auto-Migrate] Added deliveryCity to \`${tbl}\` table.`);
          } catch (_) {}
        }

        if (!orderColNames.includes("zoneId")) {
          try {
            await prisma.$executeRawUnsafe(`
              ALTER TABLE \`${tbl}\` ADD COLUMN \`zoneId\` VARCHAR(191) NULL
            `);
            console.log(`> [Auto-Migrate] Added zoneId to \`${tbl}\` table.`);
          } catch (_) {}
        }
      }
    } catch (orderErr) {
      console.warn("> [Auto-Migrate] Order table check notice:", orderErr.message);
    }

    // 5b. Check and add cakeSizes, packetSizes, and packetPrices columns to Product table
    await autoMigrateProductColumns();

    // 6. Seed initial pricing zones only if database has no zones yet
    const existingZoneCount = await prisma.pricingZone.count();
    if (existingZoneCount === 0) {
      const zone1 = await prisma.pricingZone.upsert({
        where: { code: "ZONE_1" },
        create: {
          code: "ZONE_1",
          name: "North Zone (Gujranwala - Islamabad)",
          description: "Northern Punjab corridor covering Gujranwala, Gujrat, Jhelum, Rawalpindi, and Islamabad.",
          isActive: true,
        },
        update: {},
      });

      const zone2 = await prisma.pricingZone.upsert({
        where: { code: "ZONE_2" },
        create: {
          code: "ZONE_2",
          name: "South Zone (Lahore - Multan)",
          description: "Southern Punjab corridor covering Lahore, Pattoki, Okara, Sahiwal, Khanewal, and Multan.",
          isActive: true,
        },
        update: {},
      });

      // 7. Seed initial approved candidate cities for Zone 1
      const zone1Cities = [
        { city: "Gujranwala", district: "Gujranwala" },
        { city: "Wazirabad", district: "Wazirabad" },
        { city: "Gujrat", district: "Gujrat" },
        { city: "Kharian", district: "Gujrat" },
        { city: "Lala Musa", district: "Gujrat" },
        { city: "Jhelum", district: "Jhelum" },
        { city: "Dina", district: "Jhelum" },
        { city: "Gujar Khan", district: "Rawalpindi" },
        { city: "Rawalpindi", district: "Rawalpindi" },
        { city: "Islamabad", district: "Islamabad" },
        { city: "Muridke", district: "Sheikhupura" },
      ];

      for (const c of zone1Cities) {
        await prisma.zoneArea.upsert({
          where: { cityName: c.city },
          create: {
            zoneId: zone1.id,
            cityName: c.city,
            districtName: c.district,
            province: c.city === "Islamabad" ? "Islamabad Capital Territory" : "Punjab",
            isActive: true,
          },
          update: {},
        });
      }

      // 8. Seed initial approved candidate cities for Zone 2
      const zone2Cities = [
        { city: "Lahore", district: "Lahore" },
        { city: "Kamoke", district: "Gujranwala" },
        { city: "Sheikhupura", district: "Sheikhupura" },
        { city: "Pattoki", district: "Kasur" },
        { city: "Okara", district: "Okara" },
        { city: "Sahiwal", district: "Sahiwal" },
        { city: "Chichawatni", district: "Sahiwal" },
        { city: "Mian Channu", district: "Khanewal" },
        { city: "Khanewal", district: "Khanewal" },
        { city: "Multan", district: "Multan" },
      ];

      for (const c of zone2Cities) {
        await prisma.zoneArea.upsert({
          where: { cityName: c.city },
          create: {
            zoneId: zone2.id,
            cityName: c.city,
            districtName: c.district,
            province: "Punjab",
            isActive: true,
          },
          update: {},
        });
      }

      // 9. Initialize ProductZonePrice for existing products where missing
      try {
        const products = await prisma.product.findMany();
        for (const p of products) {
          try {
            await prisma.productZonePrice.upsert({
              where: { productId_zoneId: { productId: p.id, zoneId: zone1.id } },
              create: {
                productId: p.id,
                zoneId: zone1.id,
                sellingPrice: p.basePrice,
                isActive: true,
              },
              update: {},
            });
          } catch (_) {}

          try {
            await prisma.productZonePrice.upsert({
              where: { productId_zoneId: { productId: p.id, zoneId: zone2.id } },
              create: {
                productId: p.id,
                zoneId: zone2.id,
                sellingPrice: p.basePrice,
                isActive: true,
              },
              update: {},
            });
          } catch (_) {}
        }
      } catch (seedPriceErr) {
        console.warn("> [Auto-Migrate] ProductZonePrice initial seed notice:", seedPriceErr.message);
      }
    }

    tablesInitialized = true;
    console.log("> [Auto-Migrate] Two-Zone pricing tables, areas, and prices initialized successfully.");
  } catch (err) {
    console.warn("> [Auto-Migrate Warning] Zone table verification notice:", err.message);
  }
}

/**
 * Dedicated, resilient column migrator for the Product table.
 * Case-insensitive across 'Product' and 'product' tables on Linux MySQL.
 */
export async function autoMigrateProductColumns() {
  try {
    const cols = await prisma.$queryRawUnsafe(`
      SELECT TABLE_NAME, COLUMN_NAME FROM information_schema.COLUMNS 
      WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'product'
    `);
    const colList = Array.isArray(cols) ? cols : [];
    const colNames = colList.map((c) => c.COLUMN_NAME);
    const existingTableNames = Array.from(new Set(colList.map((c) => c.TABLE_NAME)));
    const targetTables = existingTableNames.length > 0 ? existingTableNames : ["Product", "product"];

    for (const tbl of targetTables) {
      if (!colNames.includes("cakeSizes")) {
        try {
          await prisma.$executeRawUnsafe(`ALTER TABLE \`${tbl}\` ADD COLUMN \`cakeSizes\` VARCHAR(191) NULL`);
          console.log(`> [Auto-Migrate] Added cakeSizes to \`${tbl}\``);
        } catch (_) {}
      }
      if (!colNames.includes("packetSizes")) {
        try {
          await prisma.$executeRawUnsafe(`ALTER TABLE \`${tbl}\` ADD COLUMN \`packetSizes\` VARCHAR(191) NULL`);
          console.log(`> [Auto-Migrate] Added packetSizes to \`${tbl}\``);
        } catch (_) {}
      }
      if (!colNames.includes("packetPrices")) {
        try {
          await prisma.$executeRawUnsafe(`ALTER TABLE \`${tbl}\` ADD COLUMN \`packetPrices\` JSON NULL`);
          console.log(`> [Auto-Migrate] Added packetPrices (JSON) to \`${tbl}\``);
        } catch (_) {
          try {
            await prisma.$executeRawUnsafe(`ALTER TABLE \`${tbl}\` ADD COLUMN \`packetPrices\` TEXT NULL`);
            console.log(`> [Auto-Migrate] Added packetPrices (TEXT) to \`${tbl}\``);
          } catch (_) {}
        }
      }
    }
  } catch (err) {
    console.warn("> [Auto-Migrate] Product columns verification notice:", err.message);
  }
}

