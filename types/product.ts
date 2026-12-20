import type { Availability, ProductType, Visibility } from "@/lib/generated/prisma/enums";
import type { StockStatus } from "@/lib/inventory";
import type { CategorySummary } from "@/types/category";

export type ProductImage = {
  id: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  altText: string | null;
  displayOrder: number;
};

/** Product shape passed to UI components. Price is a plain number (Prisma Decimal can't cross to the client). */
export type ProductCardData = {
  id: number;
  name: string;
  slug: string;
  sku: string;
  productType: ProductType;
  price: number;
  /** Original price (MRP) when higher than price, else null. */
  compareAtPrice: number | null;
  /** Whole-number percentage saved, e.g. 25, when compareAtPrice is set. */
  discountPercent: number | null;
  shortDescription: string | null;
  styleLabel: string | null;
  origin: string | null;
  badge: string | null;
  styleTip: string | null;
  tags: string[];
  rating: { value: number; count: number } | null;
  availability: Availability;
  stockStatus: StockStatus;
  mainImage: Pick<ProductImage, "imageUrl" | "altText"> | null;
  category: CategorySummary | null;
};

export type ProductSpec = { label: string; value: string };

export type ProductDetail = ProductCardData & {
  description: string | null;
  specs: ProductSpec[];
  careInstructions: string[];
  images: ProductImage[];
};

/** Row in the admin product table. */
export type AdminProductRow = ProductCardData & {
  sku: string;
  stockQuantity: number;
  lowStockThreshold: number;
  visibility: Visibility;
  updatedAt: Date;
};

export type { Availability, ProductType, Visibility };
