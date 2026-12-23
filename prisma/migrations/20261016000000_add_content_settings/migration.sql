-- AlterTable
ALTER TABLE `StoreSettings`
    ADD COLUMN `announcement` TEXT NULL,
    ADD COLUMN `heroBadge` VARCHAR(191) NULL,
    ADD COLUMN `heroTitle` VARCHAR(191) NULL,
    ADD COLUMN `heroSubtitle` VARCHAR(191) NULL;

