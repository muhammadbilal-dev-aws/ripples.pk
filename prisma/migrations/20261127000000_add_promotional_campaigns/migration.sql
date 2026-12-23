-- CreateTable
CREATE TABLE `PromotionalCampaign` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(191) NOT NULL,
    `subtitle` TEXT NULL,
    `bannerImage` TEXT NULL,
    `template` VARCHAR(191) NOT NULL DEFAULT 'royal-green-gold',
    `displayLocation` VARCHAR(191) NOT NULL DEFAULT 'popup',
    `discountType` VARCHAR(191) NOT NULL DEFAULT 'percentage',
    `discountValue` DOUBLE NOT NULL DEFAULT 0,
    `startDate` DATETIME(3) NOT NULL,
    `endDate` DATETIME(3) NOT NULL,
    `timezone` VARCHAR(191) NOT NULL DEFAULT 'Asia/Karachi',
    `ctaText` VARCHAR(191) NOT NULL DEFAULT 'Claim Offer',
    `ctaDestination` VARCHAR(191) NOT NULL DEFAULT 'add_to_cart',
    `ctaUrl` TEXT NULL,
    `targetZones` JSON NULL,
    `targetCities` JSON NULL,
    `priority` INTEGER NOT NULL DEFAULT 1,
    `displayDelaySeconds` INTEGER NOT NULL DEFAULT 6,
    `frequencyHours` INTEGER NOT NULL DEFAULT 24,
    `badgeText` VARCHAR(191) NULL,
    `accentColor` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `PromotionalCampaign_isActive_startDate_endDate_idx`(`isActive`, `startDate`, `endDate`),
    INDEX `PromotionalCampaign_priority_idx`(`priority`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CampaignProduct` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `campaignId` INTEGER NOT NULL,
    `productId` INTEGER NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,

    INDEX `CampaignProduct_campaignId_idx`(`campaignId`),
    INDEX `CampaignProduct_productId_idx`(`productId`),
    UNIQUE INDEX `CampaignProduct_campaignId_productId_key`(`campaignId`, `productId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CampaignAnalytics` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `campaignId` INTEGER NOT NULL,
    `eventType` VARCHAR(191) NOT NULL,
    `sessionId` VARCHAR(120) NULL,
    `zoneCode` VARCHAR(50) NULL,
    `city` VARCHAR(100) NULL,
    `orderId` INTEGER NULL,
    `revenue` DOUBLE NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `CampaignAnalytics_campaignId_eventType_idx`(`campaignId`, `eventType`),
    INDEX `CampaignAnalytics_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `CampaignProduct` ADD CONSTRAINT `CampaignProduct_campaignId_fkey` FOREIGN KEY (`campaignId`) REFERENCES `PromotionalCampaign`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CampaignProduct` ADD CONSTRAINT `CampaignProduct_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CampaignAnalytics` ADD CONSTRAINT `CampaignAnalytics_campaignId_fkey` FOREIGN KEY (`campaignId`) REFERENCES `PromotionalCampaign`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
