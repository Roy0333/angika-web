import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { productCardInclude, toProductCard, toProductDetail } from "@/lib/db/mappers";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { ProductFilters } from "@/lib/validations/product";

/**
 * Public, read-only product queries (SOP §11). Only PUBLISHED products are ever returned here.
 * Results are cached and tagged "products"; the admin API calls revalidateTag(PRODUCTS_TAG, "max")
 * (see lib/admin/revalidate.ts).
 */

export const PRODUCTS_TAG = "products";

const publicWhere = { visibility: "PUBLISHED" } satisfies Prisma.ProductWhereInput;

const sortOrder: Record<ProductFilters["sort"], Prisma.ProductOrderByWithRelationInput> = {
  newest: { createdAt: "desc" },
  updated: { updatedAt: "desc" },
  "price-asc": { price: "asc" },
  "price-desc": { price: "desc" },
  name: { name: "asc" },
};

export async function getPublishedProducts(filters: ProductFilters) {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("hours");

  const where: Prisma.ProductWhereInput = {
    ...publicWhere,
    ...(filters.q && {
      OR: [
        { name: { contains: filters.q, mode: "insensitive" } },
        { description: { contains: filters.q, mode: "insensitive" } },
        { sku: { equals: filters.q, mode: "insensitive" } },
      ],
    }),
    ...(filters.category && { category: { slug: filters.category } }),
    ...(filters.type && { productType: filters.type }),
    ...(filters.tags?.length && { tags: { hasSome: filters.tags } }),
    ...(filters.availability && { availability: filters.availability }),
    ...((filters.minPrice !== undefined || filters.maxPrice !== undefined) && {
      price: { gte: filters.minPrice, lte: filters.maxPrice },
    }),
  };

  const [rows, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      include: productCardInclude,
      orderBy: sortOrder[filters.sort],
      skip: (filters.page - 1) * filters.pageSize,
      take: filters.pageSize,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products: rows.map(toProductCard),
    total,
    page: filters.page,
    pageCount: Math.max(1, Math.ceil(total / filters.pageSize)),
  };
}

export async function getPublishedProductBySlug(slug: string) {
  "use cache";
  cacheTag(PRODUCTS_TAG, `product:${slug}`);
  cacheLife("hours");

  const product = await prisma.product.findFirst({
    where: { ...publicWhere, slug },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      images: { orderBy: { displayOrder: "asc" } },
    },
  });
  return product ? toProductDetail(product) : null;
}

export async function getRelatedProducts(productId: number, categoryId: string | null, limit = 4) {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("hours");

  if (!categoryId) return [];
  const rows = await prisma.product.findMany({
    where: { ...publicWhere, categoryId, NOT: { id: productId } },
    include: productCardInclude,
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return rows.map(toProductCard);
}

/**
 * Published products by ID, for the browser cart and guest wishlist (SOP §8.6, §8.2). Names, prices and images
 * always come from here, never from browser storage. IDs that are hidden, archived or deleted are simply missing.
 */
export async function getPublishedProductsByIds(ids: number[]) {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("hours");

  if (!ids.length) return [];
  const rows = await prisma.product.findMany({
    where: { ...publicWhere, id: { in: ids } },
    include: productCardInclude,
  });
  return rows.map(toProductCard);
}

/** Slugs for the sitemap. */
export async function getPublishedProductSlugs() {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("hours");

  return prisma.product.findMany({
    where: publicWhere,
    select: { slug: true, updatedAt: true },
  });
}
