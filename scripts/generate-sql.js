const fs = require('fs');

const seedContent = fs.readFileSync('./prisma/seed.js', 'utf8');
const match = seedContent.match(/const productsToSeed = (\[[\s\S]*?\]);\s*async function/);
if (!match) {
  console.error("Products not found in seed.js");
  process.exit(1);
}

const generalSweetsImage =
  "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=700&q=80";

const products = eval(match[1]);

let sql = `-- Eminabadi Barfi & Bakers - Complete MySQL Database Initialization
-- For Namecheap cPanel phpMyAdmin Import

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Table: _prisma_migrations
CREATE TABLE IF NOT EXISTS \`_prisma_migrations\` (
    \`id\` VARCHAR(36) NOT NULL,
    \`checksum\` VARCHAR(64) NOT NULL,
    \`finished_at\` DATETIME(3) NULL,
    \`migration_name\` VARCHAR(255) NOT NULL,
    \`logs\` TEXT NULL,
    \`rolled_back_at\` DATETIME(3) NULL,
    \`started_at\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    \`applied_steps_count\` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (\`id\`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO \`_prisma_migrations\` (\`id\`, \`checksum\`, \`finished_at\`, \`migration_name\`, \`applied_steps_count\`) VALUES
('20261015000000_initial_backend', 'e8b0a512', NOW(), '20261015000000_initial_backend', 1),
('20261016000000_add_content_settings', 'f9c1b623', NOW(), '20261016000000_add_content_settings', 1)
ON DUPLICATE KEY UPDATE \`finished_at\` = NOW();

-- 2. Table: StoreSettings
CREATE TABLE IF NOT EXISTS \`StoreSettings\` (
    \`id\` INTEGER NOT NULL DEFAULT 1,
    \`storeName\` VARCHAR(191) NOT NULL DEFAULT 'Eminabadi Barfi & Bakers',
    \`phone\` VARCHAR(191) NOT NULL DEFAULT '+92 300 1234567',
    \`secondaryPhone\` VARCHAR(191) NOT NULL DEFAULT '+92 321 7654321',
    \`whatsappNumber\` VARCHAR(191) NOT NULL DEFAULT '923001234567',
    \`email\` VARCHAR(191) NOT NULL DEFAULT 'order@eminabadi.com',
    \`address\` VARCHAR(191) NOT NULL DEFAULT 'Main G.T. Road, Eminabad Mor Chowk, Gujranwala, Punjab, Pakistan',
    \`openingHours\` VARCHAR(191) NOT NULL DEFAULT 'Open daily: 7:00 AM - 12:00 AM',
    \`facebookUrl\` VARCHAR(191) NOT NULL DEFAULT 'https://facebook.com',
    \`instagramUrl\` VARCHAR(191) NOT NULL DEFAULT 'https://instagram.com',
    \`tiktokUrl\` VARCHAR(191) NOT NULL DEFAULT 'https://tiktok.com',
    \`deliveryFee\` DOUBLE NOT NULL DEFAULT 200,
    \`announcement\` TEXT NULL,
    \`heroBadge\` VARCHAR(191) NULL,
    \`heroTitle\` VARCHAR(191) NULL,
    \`heroSubtitle\` VARCHAR(191) NULL,
    \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (\`id\`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO \`StoreSettings\` (\`id\`, \`storeName\`, \`phone\`, \`secondaryPhone\`, \`whatsappNumber\`, \`email\`, \`address\`, \`openingHours\`, \`facebookUrl\`, \`instagramUrl\`, \`tiktokUrl\`, \`deliveryFee\`, \`announcement\`, \`heroBadge\`, \`heroTitle\`, \`heroSubtitle\`) VALUES
(1, 'Eminabadi Barfi & Bakers', '+92 300 1234567', '+92 321 7654321', '923001234567', 'order@eminabadi.com', 'Main G.T. Road, Eminabad Mor Chowk, Gujranwala, Punjab, Pakistan', 'Open daily: 7:00 AM - 12:00 AM', 'https://facebook.com', 'https://instagram.com', 'https://tiktok.com', 200, 'Fresh Delivery Across Pakistan & Special Event Catering', 'Authentic Shahi Heritage Since 1970', 'Legendary Eminabadi Barfi', 'Pure Desi Ghee. Traditional Khoya. Unmatched Royal Flavour.')
ON DUPLICATE KEY UPDATE \`storeName\` = VALUES(\`storeName\`);

-- 3. Table: Order
CREATE TABLE IF NOT EXISTS \`Order\` (
    \`id\` INTEGER NOT NULL AUTO_INCREMENT,
    \`customerName\` VARCHAR(191) NOT NULL,
    \`customerPhone\` VARCHAR(191) NOT NULL,
    \`address\` TEXT NOT NULL,
    \`totalAmount\` DOUBLE NOT NULL,
    \`deliveryFee\` DOUBLE NOT NULL DEFAULT 200,
    \`orderMode\` VARCHAR(191) NOT NULL DEFAULT 'Home Delivery',
    \`status\` VARCHAR(191) NOT NULL DEFAULT 'Pending',
    \`items\` JSON NOT NULL,
    \`notes\` TEXT NULL,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    PRIMARY KEY (\`id\`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 4. Table: Product
CREATE TABLE IF NOT EXISTS \`Product\` (
    \`id\` INTEGER NOT NULL AUTO_INCREMENT,
    \`name\` VARCHAR(191) NOT NULL,
    \`category\` VARCHAR(191) NOT NULL,
    \`tagline\` VARCHAR(191) NULL,
    \`basePrice\` DOUBLE NOT NULL,
    \`unit\` VARCHAR(191) NOT NULL,
    \`image\` TEXT NOT NULL,
    \`badge\` VARCHAR(191) NULL,
    \`comboPrice\` DOUBLE NULL,
    \`comboLabel\` VARCHAR(191) NULL,
    \`cakeSizes\` VARCHAR(191) NULL,
    \`isAvailable\` BOOLEAN NOT NULL DEFAULT true,
    \`sortOrder\` INTEGER NOT NULL DEFAULT 0,
    \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (\`id\`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 5. Insert Products
INSERT INTO \`Product\` (\`name\`, \`category\`, \`tagline\`, \`basePrice\`, \`unit\`, \`image\`, \`badge\`, \`comboPrice\`, \`comboLabel\`, \`isAvailable\`, \`sortOrder\`) VALUES
`;

function esc(val) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return val;
  if (typeof val === 'boolean') return val ? 1 : 0;
  return "'" + String(val).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
}

const productRows = products.map((p, idx) => {
  return '(' + [
    esc(p.name),
    esc(p.category),
    esc(p.tagline),
    esc(p.basePrice),
    esc(p.unit),
    esc(p.image),
    esc(p.badge || null),
    esc(p.comboPrice ?? null),
    esc(p.comboLabel || null),
    1,
    esc(p.sortOrder || idx + 1)
  ].join(', ') + ')';
});

sql += productRows.join(',\n') + ';\n\n';
sql += 'SET FOREIGN_KEY_CHECKS = 1;\n';

fs.writeFileSync('./database-init.sql', sql, 'utf8');
console.log('Successfully generated database-init.sql with ' + products.length + ' products.');
