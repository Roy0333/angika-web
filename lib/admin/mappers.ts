import "server-only";
import { getStockStatus } from "@/lib/inventory";
import { absoluteUrl } from "@/lib/utils";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { AdminInventoryMovement, AdminProduct, AdminProductListItem, ProductSpec } from "@/types/api";

/** Converts database rows into the JSON shapes in types/api.ts. */

export const adminProductListInclude = {
  category: { select: { id: true, name: true, slug: true } },
  images: { orderBy: { displayOrder: "asc" }, take: 1 },
} satisfies Prisma.ProductInclude;

export const adminProductInclude = {
  category: { select: { id: true, name: true, slug: true } },
  images: { orderBy: { displayOrder: "asc" } },
} satisfies Prisma.ProductInclude;

type ListRow = Prisma.ProductGetPayload<{ include: typeof adminProductListInclude }>;
type FullRow = Prisma.ProductGetPayload<{ include: typeof adminProductInclude }>;

export function toAdminProductListItem(p: ListRow | FullRow): AdminProductListItem {
  const main = p.images[0];
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    sku: p.sku,
    productType: p.productType,
    price: p.price.toNumber(),
    compareAtPrice: p.compareAtPrice?.toNumber() ?? null,
    badge: p.badge,
    stockQuantity: p.stockQuantity,
    lowStockThreshold: p.lowStockThreshold,
    stockStatus: getStockStatus(p.stockQuantity, p.lowStockThreshold),
    availability: p.availability,
    visibility: p.visibility,
    category: p.category,
    mainImage: main ? { imageUrl: appImageUrl(main.imageUrl), altText: main.altText } : null,
    updatedAt: p.updatedAt.toISOString(),
  };
}

export function toAdminProduct(p: FullRow): AdminProduct {
  return {
    ...toAdminProductListItem(p),
    description: p.description,
    shortDescription: p.shortDescription,
    styleLabel: p.styleLabel,
    origin: p.origin,
    styleTip: p.styleTip,
    specs: toSpecs(p.specs),
    careInstructions: p.careInstructions,
    tags: p.tags,
    ratingValue: p.ratingValue?.toNumber() ?? null,
    ratingCount: p.ratingCount,
    createdAt: p.createdAt.toISOString(),
    images: p.images.map(({ id, imageUrl, cloudinaryPublicId, altText, displayOrder }) => ({
      id,
      imageUrl: appImageUrl(imageUrl),
      cloudinaryPublicId,
      altText,
      displayOrder,
    })),
  };
}

/**
 * The admin app can't load site-relative paths, so images stored as "/images/..." (demo data in public/) are
 * returned as absolute URLs. Cloudinary URLs are already absolute.
 */
export function appImageUrl(url: string) {
  return url.startsWith("/") ? absoluteUrl(url) : url;
}

/** Reads the specs JSON column defensively: only well-formed { label, value } pairs survive. */
export function toSpecs(value: Prisma.JsonValue | null): ProductSpec[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) =>
    item &&
    typeof item === "object" &&
    !Array.isArray(item) &&
    typeof item.label === "string" &&
    typeof item.value === "string"
      ? [{ label: item.label, value: item.value }]
      : [],
  );
}

export const movementInclude = {
  product: { select: { name: true } },
  admin: { select: { name: true } },
} satisfies Prisma.InventoryMovementInclude;

type MovementRow = Prisma.InventoryMovementGetPayload<{ include: typeof movementInclude }>;

export function toAdminMovement(m: MovementRow): AdminInventoryMovement {
  return {
    id: m.id,
    productId: m.productId,
    productName: m.product.name,
    previousQuantity: m.previousQuantity,
    newQuantity: m.newQuantity,
    changeAmount: m.changeAmount,
    reason: m.reason,
    note: m.note,
    adminName: m.admin?.name ?? null,
    createdAt: m.createdAt.toISOString(),
  };
}
