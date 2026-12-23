-- CreateTable
CREATE TABLE `Product` (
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
    `isAvailable` BOOLEAN NOT NULL DEFAULT true,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Order` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `customerName` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `address` TEXT NOT NULL,
    `totalAmount` DOUBLE NOT NULL,
    `deliveryFee` DOUBLE NOT NULL DEFAULT 200,
    `orderMode` VARCHAR(191) NOT NULL DEFAULT 'Home Delivery',
    `status` VARCHAR(191) NOT NULL DEFAULT 'Pending',
    `items` JSON NOT NULL,
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StoreSettings` (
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
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;