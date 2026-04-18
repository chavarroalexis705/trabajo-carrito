-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'General',
ADD COLUMN     "hasSizes" BOOLEAN NOT NULL DEFAULT true;
