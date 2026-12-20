-- CreateEnum
CREATE TYPE "ProductType" AS ENUM ('SAREE', 'KURTI', 'OTHER');

-- CreateEnum
CREATE TYPE "PlacementSlot" AS ENUM ('HOME_BESTSELLERS', 'HOME_KURTIS', 'HOME_SAREES', 'EXCLUSIVE_TOP_SELLING');

-- CreateEnum
CREATE TYPE "OtpChannel" AS ENUM ('EMAIL', 'SMS');

-- CreateEnum
CREATE TYPE "MessageStatus" AS ENUM ('NEW', 'READ', 'ARCHIVED');

-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "passwordHash",
ADD COLUMN     "emailVerifiedAt" TIMESTAMP(3),
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "phoneVerifiedAt" TIMESTAMP(3),
ALTER COLUMN "name" DROP NOT NULL,
ALTER COLUMN "email" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "badge" TEXT,
ADD COLUMN     "careInstructions" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "compareAtPrice" DECIMAL(10,2),
ADD COLUMN     "origin" TEXT,
ADD COLUMN     "productType" "ProductType" NOT NULL DEFAULT 'SAREE',
ADD COLUMN     "ratingCount" INTEGER,
ADD COLUMN     "ratingValue" DECIMAL(2,1),
ADD COLUMN     "shortDescription" TEXT,
ADD COLUMN     "specs" JSONB,
ADD COLUMN     "styleLabel" TEXT,
ADD COLUMN     "styleTip" TEXT,
ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN     "city" TEXT,
ADD COLUMN     "deliveryNote" TEXT,
ADD COLUMN     "mapQuery" TEXT,
ADD COLUMN     "openingHours" TEXT,
ADD COLUMN     "ownerName" TEXT,
ADD COLUMN     "postalCode" TEXT,
ADD COLUMN     "region" TEXT,
ADD COLUMN     "youtubeUrl" TEXT;

-- CreateTable
CREATE TABLE "ProductPlacement" (
    "id" TEXT NOT NULL,
    "slot" "PlacementSlot" NOT NULL,
    "productId" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "ProductPlacement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OtpCode" (
    "id" TEXT NOT NULL,
    "channel" "OtpChannel" NOT NULL,
    "identifier" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OtpCode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PageContent" (
    "key" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PageContent_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "LookbookPhoto" (
    "id" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "cloudinaryPublicId" TEXT NOT NULL,
    "caption" TEXT NOT NULL,
    "handle" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LookbookPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FaqItem" (
    "id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FaqItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WeddingService" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "bengaliName" TEXT,
    "description" TEXT NOT NULL,
    "note" TEXT,
    "imageUrl" TEXT,
    "cloudinaryPublicId" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WeddingService_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactMessage" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "whatsappOptIn" BOOLEAN NOT NULL DEFAULT false,
    "status" "MessageStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProductPlacement_slot_position_idx" ON "ProductPlacement"("slot", "position");

-- CreateIndex
CREATE UNIQUE INDEX "ProductPlacement_slot_productId_key" ON "ProductPlacement"("slot", "productId");

-- CreateIndex
CREATE INDEX "OtpCode_identifier_createdAt_idx" ON "OtpCode"("identifier", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "LookbookPhoto_cloudinaryPublicId_key" ON "LookbookPhoto"("cloudinaryPublicId");

-- CreateIndex
CREATE INDEX "LookbookPhoto_isPublished_position_idx" ON "LookbookPhoto"("isPublished", "position");

-- CreateIndex
CREATE INDEX "FaqItem_isPublished_position_idx" ON "FaqItem"("isPublished", "position");

-- CreateIndex
CREATE UNIQUE INDEX "WeddingService_cloudinaryPublicId_key" ON "WeddingService"("cloudinaryPublicId");

-- CreateIndex
CREATE INDEX "WeddingService_isPublished_position_idx" ON "WeddingService"("isPublished", "position");

-- CreateIndex
CREATE INDEX "ContactMessage_status_createdAt_idx" ON "ContactMessage"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_phone_key" ON "Customer"("phone");

-- CreateIndex
CREATE INDEX "Product_productType_idx" ON "Product"("productType");

-- CreateIndex
CREATE INDEX "Product_tags_idx" ON "Product" USING GIN ("tags");

-- AddForeignKey
ALTER TABLE "ProductPlacement" ADD CONSTRAINT "ProductPlacement_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
