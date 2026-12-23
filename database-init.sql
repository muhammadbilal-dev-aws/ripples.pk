-- Eminabadi Barfi & Bakers - Complete MySQL Database Initialization
-- For Namecheap cPanel phpMyAdmin Import

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Table: _prisma_migrations
CREATE TABLE IF NOT EXISTS `_prisma_migrations` (
    `id` VARCHAR(36) NOT NULL,
    `checksum` VARCHAR(64) NOT NULL,
    `finished_at` DATETIME(3) NULL,
    `migration_name` VARCHAR(255) NOT NULL,
    `logs` TEXT NULL,
    `rolled_back_at` DATETIME(3) NULL,
    `started_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `applied_steps_count` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `applied_steps_count`) VALUES
('20261015000000_initial_backend', 'e8b0a512', NOW(), '20261015000000_initial_backend', 1),
('20261016000000_add_content_settings', 'f9c1b623', NOW(), '20261016000000_add_content_settings', 1)
ON DUPLICATE KEY UPDATE `finished_at` = NOW();

-- QUICK MIGRATION SCRIPT FOR EXISTING CPANEL DATABASES:
-- If you already have an existing database on cPanel and want to ensure all new columns exist,
-- copy and run this block in phpMyAdmin SQL tab:
--
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `heroProductId` INT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `specialties` JSON NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `logoUrl` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `faviconUrl` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `adminPassword` VARCHAR(255) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `fastfoodConfig` JSON NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `prideBgImage` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `heroDescription` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `heroBadge1` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `heroBadge2` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `heroBadge3` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `prideBadge` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `prideTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `prideDescription` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `prideButtonText` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `prideSubtext` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `prideRibbonHeading` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `trustStats` JSON NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiHeroBadge` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiHeroTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiHeroSubtitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiHeroDescription` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiHeroImage` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiHeroBgImage` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiSecretBadge` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `barfiSecretTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `sweetsHeroBadge` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `sweetsHeroTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `sweetsHeroSubtitle` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `sweetsHeroBgImage` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `bakeryHeroBadge` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `bakeryHeroTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `bakeryHeroSubtitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `bakeryHeroDescription` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `bakeryHeroBgImage` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `cakesHeroBadge` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `cakesHeroTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `cakesHeroSubtitle` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `cakesHeroBgImage` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `fastfoodHeroBgImage` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `contactHeroBadge` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `contactHeroTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `contactHeroSubtitle` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `footerDescription` TEXT NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `footerNavTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `footerDelicaciesTitle` VARCHAR(191) NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `footerDelicacies` JSON NULL;
-- ALTER TABLE `StoreSettings` ADD COLUMN IF NOT EXISTS `footerStoreTitle` VARCHAR(191) NULL;
--
-- -- WEB PUSH NOTIFICATIONS TABLES FOR EXISTING DATABASES:
-- CREATE TABLE IF NOT EXISTS `PushSubscriber` (
--     `id` VARCHAR(191) NOT NULL,
--     `endpoint` VARCHAR(500) NOT NULL,
--     `subscription` JSON NOT NULL,
--     `zone` VARCHAR(191) NOT NULL DEFAULT 'Zone 1',
--     `city` VARCHAR(191) NULL,
--     `userAgent` VARCHAR(500) NULL,
--     `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
--     `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
--     UNIQUE INDEX `PushSubscriber_endpoint_key`(`endpoint`),
--     INDEX `PushSubscriber_zone_idx`(`zone`),
--     PRIMARY KEY (`id`)
-- ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
--
-- CREATE TABLE IF NOT EXISTS `PushNotification` (
--     `id` VARCHAR(191) NOT NULL,
--     `title` VARCHAR(191) NOT NULL,
--     `message` TEXT NULL,
--     `type` VARCHAR(50) NOT NULL DEFAULT 'combo',
--     `imageUrl` TEXT NULL,
--     `zone` VARCHAR(191) NOT NULL DEFAULT 'all',
--     `url` VARCHAR(500) NOT NULL DEFAULT '/',
--     `badgeText` VARCHAR(191) NULL DEFAULT 'Special Offer',
--     `recipientsCount` INTEGER NOT NULL DEFAULT 0,
--     `failedCount` INTEGER NOT NULL DEFAULT 0,
--     `active` BOOLEAN NOT NULL DEFAULT true,
--     `sentAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
--     `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
--     INDEX `PushNotification_zone_idx`(`zone`),
--     INDEX `PushNotification_active_idx`(`active`),
--     PRIMARY KEY (`id`)
-- ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 2. Table: StoreSettings
CREATE TABLE IF NOT EXISTS `StoreSettings` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `storeName` VARCHAR(191) NOT NULL DEFAULT 'Eminabadi Barfi & Bakers',
    `phone` VARCHAR(191) NOT NULL DEFAULT '+92 300 1234567',
    `secondaryPhone` VARCHAR(191) NOT NULL DEFAULT '+92 321 7654321',
    `whatsappNumber` VARCHAR(191) NOT NULL DEFAULT '923001234567',
    `email` VARCHAR(191) NOT NULL DEFAULT 'order@eminabadi.com',
    `address` VARCHAR(191) NOT NULL DEFAULT 'Main G.T. Road, Eminabad Mor Chowk, Gujranwala, Punjab, Pakistan',
    `openingHours` VARCHAR(191) NOT NULL DEFAULT 'Open daily: 7:00 AM - 12:00 AM',
    `facebookUrl` VARCHAR(191) NOT NULL DEFAULT 'https://facebook.com',
    `instagramUrl` VARCHAR(191) NOT NULL DEFAULT 'https://instagram.com',
    `tiktokUrl` VARCHAR(191) NOT NULL DEFAULT 'https://tiktok.com',
    `deliveryFee` DOUBLE NOT NULL DEFAULT 200,
    `announcement` TEXT NULL,
    `heroBadge` VARCHAR(191) NULL,
    `heroTitle` VARCHAR(191) NULL,
    `heroSubtitle` VARCHAR(191) NULL,
    `heroProductId` INTEGER NULL,
    `specialties` JSON NULL,
    `logoUrl` TEXT NULL,
    `faviconUrl` TEXT NULL,
    `adminPassword` VARCHAR(255) NULL,
    `fastfoodConfig` JSON NULL,
    `prideBgImage` TEXT NULL,
    `heroDescription` TEXT NULL,
    `heroBadge1` VARCHAR(191) NULL,
    `heroBadge2` VARCHAR(191) NULL,
    `heroBadge3` VARCHAR(191) NULL,
    `prideBadge` VARCHAR(191) NULL,
    `prideTitle` VARCHAR(191) NULL,
    `prideDescription` TEXT NULL,
    `prideButtonText` VARCHAR(191) NULL,
    `prideSubtext` VARCHAR(191) NULL,
    `prideRibbonHeading` VARCHAR(191) NULL,
    `trustStats` JSON NULL,
    `barfiHeroBadge` VARCHAR(191) NULL,
    `barfiHeroTitle` VARCHAR(191) NULL,
    `barfiHeroSubtitle` VARCHAR(191) NULL,
    `barfiHeroDescription` TEXT NULL,
    `barfiHeroImage` TEXT NULL,
    `barfiHeroBgImage` TEXT NULL,
    `barfiSecretBadge` VARCHAR(191) NULL,
    `barfiSecretTitle` VARCHAR(191) NULL,
    `sweetsHeroBadge` VARCHAR(191) NULL,
    `sweetsHeroTitle` VARCHAR(191) NULL,
    `sweetsHeroSubtitle` TEXT NULL,
    `sweetsHeroBgImage` TEXT NULL,
    `bakeryHeroBadge` VARCHAR(191) NULL,
    `bakeryHeroTitle` VARCHAR(191) NULL,
    `bakeryHeroSubtitle` VARCHAR(191) NULL,
    `bakeryHeroDescription` TEXT NULL,
    `bakeryHeroBgImage` TEXT NULL,
    `cakesHeroBadge` VARCHAR(191) NULL,
    `cakesHeroTitle` VARCHAR(191) NULL,
    `cakesHeroSubtitle` TEXT NULL,
    `cakesHeroBgImage` TEXT NULL,
    `fastfoodHeroBgImage` TEXT NULL,
    `contactHeroBadge` VARCHAR(191) NULL,
    `contactHeroTitle` VARCHAR(191) NULL,
    `contactHeroSubtitle` TEXT NULL,
    `footerDescription` TEXT NULL,
    `footerNavTitle` VARCHAR(191) NULL,
    `footerDelicaciesTitle` VARCHAR(191) NULL,
    `footerDelicacies` JSON NULL,
    `footerStoreTitle` VARCHAR(191) NULL,
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `StoreSettings` (`id`, `storeName`, `phone`, `secondaryPhone`, `whatsappNumber`, `email`, `address`, `openingHours`, `facebookUrl`, `instagramUrl`, `tiktokUrl`, `deliveryFee`, `announcement`, `heroBadge`, `heroTitle`, `heroSubtitle`, `heroProductId`, `specialties`, `logoUrl`, `faviconUrl`, `prideBgImage`) VALUES
(1, 'Eminabadi Barfi & Bakers', '+92 300 1234567', '+92 321 7654321', '923001234567', 'order@eminabadi.com', 'Main G.T. Road, Eminabad Mor Chowk, Gujranwala, Punjab, Pakistan', 'Open daily: 7:00 AM - 12:00 AM', 'https://facebook.com', 'https://instagram.com', 'https://tiktok.com', 200, 'Fresh Delivery Across Pakistan & Special Event Catering', 'Authentic Shahi Heritage Since 1970', 'Legendary Eminabadi Barfi', 'Pure Desi Ghee. Traditional Khoya. Unmatched Royal Flavour.', 1, '[{"id":"sweets","title":"Royal Sweets & Barfi","description":"Eminabadi Barfi, Kaju Katli, Gulab Jamun, and Sohan Halwa.","detail":"Prepared with pure condensed milk, saffron, and desi ghee. Recipes that have delighted families for generations.","badge":"Main Specialty","count":"25+ varieties","href":"/sweets","image":"https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85","button":"View Sweets Menu","featured":true},{"id":"bakery","title":"Artisanal Bakery","description":"Cakes, puff pastries, crispy biscuits, and artisan breads.","detail":"Fresh from our ovens each morning, from traditional tea rusks to celebration cakes.","badge":"Freshly baked daily","count":"40+ items","href":"/bakery","image":"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85","button":"View Bakery Menu","featured":false},{"id":"fastfood","title":"Gourmet Fast Food","description":"Crispy burgers, loaded fries, shawarma, and pizzas.","detail":"Crispy batter, premium meats, homemade sauces, and cheesy creations made to order.","badge":"Hot & sizzling","count":"30+ items","href":"/fastfood","image":"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85","button":"View Fast Food","featured":false}]', '/images/Logo-02.png', '/favicon.ico', 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=1400&q=85')
ON DUPLICATE KEY UPDATE `storeName` = VALUES(`storeName`);

-- 3. Table: Order
CREATE TABLE IF NOT EXISTS `Order` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `customerName` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `address` TEXT NOT NULL,
    `deliveryCity` VARCHAR(191) NULL,
    `zoneId` VARCHAR(191) NULL,
    `totalAmount` DOUBLE NOT NULL,
    `deliveryFee` DOUBLE NOT NULL DEFAULT 200,
    `orderMode` VARCHAR(191) NOT NULL DEFAULT 'Home Delivery',
    `status` VARCHAR(191) NOT NULL DEFAULT 'Pending',
    `items` JSON NOT NULL,
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 4. Table: Product
CREATE TABLE IF NOT EXISTS `Product` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `tagline` VARCHAR(191) NULL,
    `basePrice` DOUBLE NOT NULL,
    `unit` VARCHAR(191) NOT NULL,
    `image` TEXT NOT NULL,
    `badge` VARCHAR(191) NULL,
    `comboPrice` DOUBLE NULL,
    `comboLabel` VARCHAR(191) NULL,
    `cakeSizes` VARCHAR(191) NULL,
    `isAvailable` BOOLEAN NOT NULL DEFAULT true,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 5. Insert Products
INSERT INTO `Product` (`name`, `category`, `tagline`, `basePrice`, `unit`, `image`, `badge`, `comboPrice`, `comboLabel`, `isAvailable`, `sortOrder`) VALUES
('Eminabadi Special Khoya Barfi', 'barfi', 'Slow-cooked buffalo milk and Desi Ghee', 1400, 'kg', 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=700&q=80', 'Famous Legend', NULL, NULL, 1, 1),
('Pista Malai Barfi', 'barfi', 'Pure pistachio layers with royal silver wark', 1600, 'kg', 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=700&q=80', 'Premium', NULL, NULL, 1, 2),
('Royal Shadi Barfi Box', 'barfi', 'A special wedding batch, ready for gold-embossed gift packaging.', 1800, 'kg', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85', 'Shadi Special', NULL, NULL, 1, 3),
('Royal Kaju Katli', 'sweets', 'Fine cashew paste delicacy with diamond cuts', 2200, 'kg', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80', 'Royal Luxury', NULL, NULL, 1, 4),
('Desi Ghee Gulab Jamun', 'sweets', 'Soft khoya balls steeped in saffron rose syrup', 1200, 'kg', 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=700&q=80', 'All-Time Favorite', NULL, NULL, 1, 5),
('Spongy White Rasgulla', 'sweets', 'Tender cottage cheese dumplings in cardamom syrup', 1100, 'kg', 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=80', 'Classic', NULL, NULL, 1, 6),
('Shahi Motichoor Laddu', 'sweets', 'Gram flour pearls glazed in pure Desi Ghee', 1150, 'kg', 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=700&q=80', 'Festive Must', NULL, NULL, 1, 7),
('Multani Sohan Halwa', 'sweets', 'Crunchy caramelized Samnak halwa packed with nuts', 1800, 'kg', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80', 'Dry Fruit Rich', NULL, NULL, 1, 8),
('Pure Khoya Kalakand', 'sweets', 'Grainy fresh Danedar khoya cake, gently sweetened', 1500, 'kg', 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80', 'Danedar', NULL, NULL, 1, 9),
('Saffron Cham Cham', 'sweets', 'Traditional Bengali sweet with coconut dust', 1250, 'kg', 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=700&q=80', 'Mawa Stuffed', NULL, NULL, 1, 10),
('Roasted Besan Laddu', 'sweets', 'Golden roasted chickpea flour with almonds and maghaz', 1100, 'kg', 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=700&q=80', 'Nutty Crunch', NULL, NULL, 1, 11),
('Shahi Desi Ghee Nan Khatai', 'bakery', 'Punjab recipe with green cardamom, roasted almonds, and Desi Ghee.', 1100, 'kg', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=85', 'Royal Classic', NULL, NULL, 1, 20),
('Belgian Royal Dark Fudge Cake', 'bakery', 'Belgian cocoa sponge finished with rich chocolate ganache.', 1600, 'lb', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85', 'Celebration Special', NULL, NULL, 1, 21),
('Crispy Double Baked Butter Cake Rusk', 'bakery', 'Golden tea rusks enriched with dairy butter and vanilla.', 850, 'kg', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85', 'Tea Time Favorite', NULL, NULL, 1, 22),
('Golden Flaky Chicken Puff Patties', 'bakery', 'Flaky puff pastry filled with seasoned shredded chicken.', 720, 'half-dozen', 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85', 'Warm Oven Crisp', NULL, NULL, 1, 23),
('Almond & Pistachio Royal Cookies', 'bakery', 'Buttery crisp rounds with roasted almond and pistachio.', 1200, 'kg', 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85', 'Nutty Crunch', NULL, NULL, 1, 24),
('Red Velvet Cream Cheese Cake', 'bakery', 'Crimson sponge layered with cream cheese frosting.', 1750, 'lb', 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=700&q=85', 'Luxury Favorite', NULL, NULL, 1, 25),
('Traditional Roasted Zeera Crispy Biscuits', 'bakery', 'Sweet-and-salty biscuits roasted with cumin and butter.', 800, 'kg', 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=700&q=85', 'Traditional Zeera', NULL, NULL, 1, 26),
('Fresh Farm Milk Jumbo Loaf Bread', 'bakery', 'Soft sandwich loaf prepared with farm milk and butter.', 240, 'loaf', 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=700&q=85', 'Daily Fresh', NULL, NULL, 1, 27),
('Kashmiri Crispy Sesame Bakarkhani', 'bakery', 'Flaky layered bread with toasted sesame and gentle sweetness.', 650, 'box', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85', 'Sesame Flaky', NULL, NULL, 1, 28),
('Fresh Strawberry & Pineapple Pastry Box', 'bakery', 'Six sponge pastries with fruit compote and dairy cream.', 950, 'box', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85', 'Fresh Fruit', NULL, NULL, 1, 29),
('Royal Rich Walnut Fruit Cake', 'bakery', 'Dense fruit cake filled with cherries, raisins, and walnuts.', 980, 'loaf', 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=85', 'Dry Fruit Rich', NULL, NULL, 1, 30),
('Spicy Keema Puff Folders', 'bakery', 'Golden pastry filled with spiced beef, green chilli, and coriander.', 840, 'half-dozen', 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85', 'Savory Spicy', NULL, NULL, 1, 31),
('Eminabadi Signature Zinger Burger', 'fastfood', 'Crispy chicken thigh, garlic mayo, iceberg, and sesame brioche.', 550, 'portion', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80', 'Best Seller', 200, '+ Fries & drink combo', 1, 40),
('Royal Double Decker Beef Cheese Burger', 'fastfood', 'Double smash patties, sharp cheddar, caramelized onions, and BBQ glaze.', 750, 'portion', 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80', 'Chef Special', 200, '+ Fries & drink combo', 1, 41),
('Crispy Golden Fried Broast Quarter', 'fastfood', 'Pressure-fried chicken with garlic mayo dip, dinner roll, and crinkle fries.', 580, 'portion', 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80', 'Crispy Gold', 200, '+ Fries & drink combo', 1, 42),
('Traditional Royal Club Sandwich', 'fastfood', 'Triple-tier toast with spiced chicken, omelette, cheese, and cucumber.', 520, 'portion', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80', 'Club Classic', 200, '+ Fries & drink combo', 1, 43),
('Malai Boti Crispy Paratha Roll', 'fastfood', 'Charcoal-smoked malai boti with mint raita and pickled onions.', 380, 'portion', 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80', 'BBQ Delight', 200, '+ Fries & drink combo', 1, 44),
('Fiery Zinger Paratha Roll', 'fastfood', 'Crispy chicken tenders, chipotle mayo, and jalapeños in laccha paratha.', 390, 'portion', 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=700&q=80', 'Spicy Hot', 200, '+ Fries & drink combo', 1, 45),
('Authentic Arabic Shawarma', 'fastfood', 'Rotisserie chicken, pickled cucumber, tahini, and garlic sauce in pita.', 320, 'portion', 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=700&q=80', 'Arabic Pure', 200, '+ Fries & drink combo', 1, 46),
('Cheesy Loaded Beast Fries', 'fastfood', 'Crispy fries with cheddar sauce, seasoned chicken, jalapeños, and ranch.', 460, 'portion', 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=700&q=80', 'Loaded Hit', 100, '+ Drink combo', 1, 47),
('Fiery Crispy Hot Wings (8 Pcs)', 'fastfood', 'Crunchy wings tossed in buffalo chilli glaze with ranch dip.', 490, 'portion', 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=700&q=80', 'Buffalo Fire', 200, '+ Fries & drink combo', 1, 48),
('Golden Crispy Chicken Nuggets (10 Pcs)', 'fastfood', 'Bite-sized golden nuggets with honey mustard and garlic mayo dips.', 420, 'portion', 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80', 'Kids & Family', 200, '+ Fries & drink combo', 1, 49),
('Crown Crust Specialty Pizza (Large 13")', 'fastfood', 'Kebab-stuffed crust, fajita chicken, olives, and double mozzarella.', 1490, 'portion', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80', 'Crown Crust', 200, '+ 1.5L drink', 1, 50),
('Royal Family Feast Box', 'fastfood', 'Two zingers, two malai boti rolls, loaded fries, and a 1.5L drink.', 1850, 'portion', 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80', 'Mega Feast', 0, 'Fries & drink included', 1, 51);

-- 6. Table: PricingZone
CREATE TABLE IF NOT EXISTS `PricingZone` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `PricingZone_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `PricingZone` (`id`, `code`, `name`, `description`, `isActive`) VALUES
(1, 'ZONE_1', 'North Zone (Gujranwala - Islamabad)', 'Northern Punjab corridor covering Gujranwala, Gujrat, Jhelum, Rawalpindi, and Islamabad.', 1),
(2, 'ZONE_2', 'South Zone (Lahore - Multan)', 'Southern Punjab corridor covering Lahore, Pattoki, Okara, Sahiwal, Khanewal, and Multan.', 1)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- 7. Table: ZoneArea
CREATE TABLE IF NOT EXISTS `ZoneArea` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `zoneId` INTEGER NOT NULL,
    `cityName` VARCHAR(191) NOT NULL,
    `districtName` VARCHAR(191) NULL,
    `province` VARCHAR(191) NOT NULL DEFAULT 'Punjab',
    `geometryKey` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `ZoneArea_cityName_key`(`cityName`),
    INDEX `ZoneArea_zoneId_idx`(`zoneId`),
    CONSTRAINT `ZoneArea_zoneId_fkey` FOREIGN KEY (`zoneId`) REFERENCES `PricingZone`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Initial Zone 1 Cities (North)
INSERT INTO `ZoneArea` (`zoneId`, `cityName`, `districtName`, `province`, `isActive`) VALUES
(1, 'Gujranwala', 'Gujranwala', 'Punjab', 1),
(1, 'Wazirabad', 'Wazirabad', 'Punjab', 1),
(1, 'Gujrat', 'Gujrat', 'Punjab', 1),
(1, 'Kharian', 'Gujrat', 'Punjab', 1),
(1, 'Lala Musa', 'Gujrat', 'Punjab', 1),
(1, 'Jhelum', 'Jhelum', 'Punjab', 1),
(1, 'Dina', 'Jhelum', 'Punjab', 1),
(1, 'Gujar Khan', 'Rawalpindi', 'Punjab', 1),
(1, 'Rawalpindi', 'Rawalpindi', 'Punjab', 1),
(1, 'Islamabad', 'Islamabad', 'Islamabad Capital Territory', 1),
(1, 'Muridke', 'Sheikhupura', 'Punjab', 1)
ON DUPLICATE KEY UPDATE `zoneId` = VALUES(`zoneId`);

-- Initial Zone 2 Cities (South)
INSERT INTO `ZoneArea` (`zoneId`, `cityName`, `districtName`, `province`, `isActive`) VALUES
(2, 'Lahore', 'Lahore', 'Punjab', 1),
(2, 'Kamoke', 'Gujranwala', 'Punjab', 1),
(2, 'Sheikhupura', 'Sheikhupura', 'Punjab', 1),
(2, 'Pattoki', 'Kasur', 'Punjab', 1),
(2, 'Okara', 'Okara', 'Punjab', 1),
(2, 'Sahiwal', 'Sahiwal', 'Punjab', 1),
(2, 'Chichawatni', 'Sahiwal', 'Punjab', 1),
(2, 'Mian Channu', 'Khanewal', 'Punjab', 1),
(2, 'Khanewal', 'Khanewal', 'Punjab', 1),
(2, 'Multan', 'Multan', 'Punjab', 1)
ON DUPLICATE KEY UPDATE `zoneId` = VALUES(`zoneId`);

-- 8. Table: ProductZonePrice
CREATE TABLE IF NOT EXISTS `ProductZonePrice` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productId` INTEGER NOT NULL,
    `zoneId` INTEGER NOT NULL,
    `sellingPrice` DOUBLE NOT NULL,
    `compareAtPrice` DOUBLE NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `ProductZonePrice_productId_zoneId_key`(`productId`, `zoneId`),
    INDEX `ProductZonePrice_productId_idx`(`productId`),
    INDEX `ProductZonePrice_zoneId_idx`(`zoneId`),
    CONSTRAINT `ProductZonePrice_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `ProductZonePrice_zoneId_fkey` FOREIGN KEY (`zoneId`) REFERENCES `PricingZone`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Initialize ProductZonePrice from existing products basePrice for Zone 1 and Zone 2
INSERT INTO `ProductZonePrice` (`productId`, `zoneId`, `sellingPrice`, `isActive`)
SELECT p.id, 1, p.basePrice, 1 FROM `Product` p
ON DUPLICATE KEY UPDATE `sellingPrice` = VALUES(`sellingPrice`);

INSERT INTO `ProductZonePrice` (`productId`, `zoneId`, `sellingPrice`, `isActive`)
SELECT p.id, 2, p.basePrice, 1 FROM `Product` p
ON DUPLICATE KEY UPDATE `sellingPrice` = VALUES(`sellingPrice`);

-- 9. Table: PushSubscriber (For Web Push Notifications by Zone)
CREATE TABLE IF NOT EXISTS `PushSubscriber` (
    `id` VARCHAR(191) NOT NULL,
    `endpoint` VARCHAR(500) NOT NULL,
    `subscription` JSON NOT NULL,
    `zone` VARCHAR(191) NOT NULL DEFAULT 'Zone 1',
    `city` VARCHAR(191) NULL,
    `userAgent` VARCHAR(500) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `PushSubscriber_endpoint_key`(`endpoint`),
    INDEX `PushSubscriber_zone_idx`(`zone`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 10. Table: PushNotification (Dispatched Marketing Offers & Campaigns)
CREATE TABLE IF NOT EXISTS `PushNotification` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `message` TEXT NULL,
    `type` VARCHAR(50) NOT NULL DEFAULT 'combo',
    `imageUrl` TEXT NULL,
    `zone` VARCHAR(191) NOT NULL DEFAULT 'all',
    `url` VARCHAR(500) NOT NULL DEFAULT '/',
    `badgeText` VARCHAR(191) NULL DEFAULT 'Special Offer',
    `recipientsCount` INTEGER NOT NULL DEFAULT 0,
    `failedCount` INTEGER NOT NULL DEFAULT 0,
    `active` BOOLEAN NOT NULL DEFAULT true,
    `sentAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX `PushNotification_zone_idx`(`zone`),
    INDEX `PushNotification_active_idx`(`active`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
