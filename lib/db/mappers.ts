import "server-only";
import { getStockStatus } from "@/lib/inventory";
import { toSpecs } from "@/lib/admin/mappers";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { ProductCardData, ProductDetail } from "@/types/product";

/** Prisma include used for product cards: category + main image only. */
export const productCardInclude = {
  category: { select: { id: true, name: true, slug: true } },
  images: { orderBy: { displayOrder: "asc" }, take: 1 },
} satisfies Prisma.ProductInclude;

type ProductWithCard = Prisma.ProductGetPayload<{ include: typeof productCardInclude }>;
type ProductWithAll = Prisma.ProductGetPayload<{
  include: { category: { select: { id: true; name: true; slug: true } }; images: true };
}>;

/** Converts a database row into plain data safe to pass to Client Components. */
export function toProductCard(p: ProductWithCard | ProductWithAll): ProductCardData {
  const main = p.images[0];
  const price = p.price.toNumber();
  const mrp = p.compareAtPrice?.toNumber() ?? null;
  const compareAtPrice = mrp !== null && mrp > price ? mrp : null;
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    sku: p.sku,
    productType: p.productType,
    price,
    compareAtPrice,
    discountPercent: compareAtPrice ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : null,
    shortDescription: p.shortDescription,
    styleLabel: p.styleLabel,
    origin: p.origin,
    badge: p.badge,
    styleTip: p.styleTip,
    tags: p.tags,
    rating:
      p.ratingValue !== null && p.ratingCount !== null
        ? { value: p.ratingValue.toNumber(), count: p.ratingCount }
        : null,
    availability: p.availability,
    stockStatus: getStockStatus(p.stockQuantity, p.lowStockThreshold),
    mainImage: main ? { imageUrl: main.imageUrl, altText: main.altText } : null,
    category: p.category,
  };
}

export function toProductDetail(p: ProductWithAll): ProductDetail {
  return {
    ...toProductCard(p),
    description: p.description,
    specs: toSpecs(p.specs),
    careInstructions: p.careInstructions,
    images: p.images.map(({ id, imageUrl, cloudinaryPublicId, altText, displayOrder }) => ({
      id,
      imageUrl,
      cloudinaryPublicId,
      altText,
      displayOrder,
    })),
  };
}
