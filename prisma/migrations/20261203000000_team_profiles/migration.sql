-- AlterTable
ALTER TABLE `TeamMember` ADD COLUMN `certifications` JSON NULL,
    ADD COLUMN `details` LONGTEXT NULL,
    ADD COLUMN `education` JSON NULL,
    ADD COLUMN `keyProjects` JSON NULL,
    ADD COLUMN `responsibilities` JSON NULL,
    ADD COLUMN `workHistory` JSON NULL;
