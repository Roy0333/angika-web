import "server-only";
import { prisma } from "@/lib/prisma";
import { ApiError, conflict, notFound } from "@/lib/api/http";
import { slugify } from "@/lib/utils";
import { deleteProductImages, getImageResource } from "@/lib/cloudinary";
import { ALLOWED_IMAGE_FORMATS, MAX_IMAGE_SIZE_BYTES } from "@/lib/validations/image";
import {
  adminProductInclude,
  adminProductListInclude,
  toAdminProduct,
  toAdminProductListItem,
} from "@/lib/admin/mappers";
import { revalidateProducts } from "@/lib/admin/revalidate";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { ProductCreateInput, ProductFilters, ProductUpdateInput } from "@/lib/validations/product";
import type { ProductImagesInput } from "@/lib/validations/image";

/** Product management for the admin API (SOP §8.3). All functions assume the caller is an authenticated admin. */

const sortOrder: Record<ProductFilters["sort"], Prisma.ProductOrderByWithRelationInput> = {
  newest: { createdAt: "desc" },
  updated: { updatedAt: "desc" },
  "price-asc": { price: "asc" },
  "price-desc": { price: "desc" },
  name: { name: "asc" },
};

/** Low stock = 0 < quantity <= the product's own threshold (SOP §6.2). */
export function stockWhere(stock: ProductFilters["stock"]): Prisma.ProductWhereInput {
  const threshold = prisma.product.fields.lowStockThreshold;
  switch (stock) {
    case "OUT_OF_STOCK":
      return { stockQuantity: { lte: 0 } };
    case "LOW_STOCK":
      return { stockQuantity: { gt: 0, lte: threshold } };
    case "IN_STOCK":
      return { stockQuantity: { gt: threshold } };
    default:
      return {};
  }
}

export async function listProducts(filters: ProductFilters) {
  const where: Prisma.ProductWhereInput = {
    // Archived products are hidden from the default list; ask for them explicitly.
    visibility: filters.visibility ?? { not: "ARCHIVED" },
    ...(filters.q && {
      OR: [
        { name: { contains: filters.q, mode: "insensitive" } },
        { sku: { contains: filters.q, mode: "insensitive" } },
        { description: { contains: filters.q, mode: "insensitive" } },
      ],
    }),
    ...(filters.category && { category: { OR: [{ id: filters.category }, { slug: filters.category }] } }),
    ...(filters.type && { productType: filters.type }),
    ...(filters.tags?.length && { tags: { hasSome: filters.tags } }),
    ...(filters.availability && { availability: filters.availability }),
    ...((filters.minPrice !== undefined || filters.maxPrice !== undefined) && {
      price: { gte: filters.minPrice, lte: filters.maxPrice },
    }),
    ...stockWhere(filters.stock),
  };

  const [rows, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      include: adminProductListInclude,
      orderBy: [sortOrder[filters.sort], { id: "desc" }],
      skip: (filters.page - 1) * filters.pageSize,
      take: filters.pageSize,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    items: rows.map(toAdminProductListItem),
    meta: {
      page: filters.page,
      pageSize: filters.pageSize,
      total,
      pageCount: Math.max(1, Math.ceil(total / filters.pageSize)),
    },
  };
}

export async function getProduct(id: number) {
  const product = await prisma.product.findUnique({ where: { id }, include: adminProductInclude });
  if (!product) throw notFound("Product");
  return toAdminProduct(product);
}

async function assertCategoryExists(categoryId: string | null | undefined) {
  if (!categoryId) return;
  const found = await prisma.category.findUnique({ where: { id: categoryId }, select: { id: true } });
  if (!found) throw new ApiError(422, "VALIDATION_ERROR", "Category not found", { categoryId: ["Category not found"] });
}

/** Creates a product and records its opening stock in the same transaction. */
export async function createProduct(input: ProductCreateInput, adminId: string) {
  await assertCategoryExists(input.categoryId);
  const slug = input.slug ?? slugify(input.name);
  if (!slug) throw new ApiError(422, "VALIDATION_ERROR", "Could not create a slug", { slug: ["Enter a slug"] });

  const product = await prisma.$transaction(async (tx) => {
    const created = await tx.product.create({
      data: {
        name: input.name,
        slug,
        description: input.description ?? null,
        shortDescription: input.shortDescription ?? null,
        productType: input.productType,
        price: input.price,
        compareAtPrice: input.compareAtPrice ?? null,
        styleLabel: input.styleLabel ?? null,
        origin: input.origin ?? null,
        badge: input.badge ?? null,
        styleTip: input.styleTip ?? null,
        specs: input.specs,
        careInstructions: input.careInstructions,
        tags: input.tags,
        ratingValue: input.ratingValue ?? null,
        ratingCount: input.ratingCount ?? null,
        sku: input.sku,
        categoryId: input.categoryId ?? null,
        stockQuantity: input.stockQuantity,
        lowStockThreshold: input.lowStockThreshold,
        availability: input.availability,
        visibility: input.visibility,
      },
      include: adminProductInclude,
    });
    if (input.stockQuantity > 0) {
      await tx.inventoryMovement.create({
        data: {
          productId: created.id,
          previousQuantity: 0,
          newQuantity: input.stockQuantity,
          changeAmount: input.stockQuantity,
          reason: "INITIAL_STOCK",
          adminId,
        },
      });
    }
    return created;
  });

  revalidateProducts(product.slug);
  return toAdminProduct(product);
}

export async function updateProduct(id: number, input: ProductUpdateInput) {
  const existing = await prisma.product.findUnique({ where: { id }, select: { slug: true } });
  if (!existing) throw notFound("Product");
  await assertCategoryExists(input.categoryId);

  const product = await prisma.product.update({
    where: { id },
    data: { ...input, specs: input.specs === undefined ? undefined : input.specs },
    include: adminProductInclude,
  });

  revalidateProducts(existing.slug, product.slug);
  return toAdminProduct(product);
}

/**
 * Permanently deletes a product, its images (database and Cloudinary), wishlist entries and stock history.
 * Only archived products can be deleted, so a delete is always a deliberate two-step action.
 */
export async function deleteProduct(id: number) {
  const product = await prisma.product.findUnique({
    where: { id },
    select: { slug: true, visibility: true, images: { select: { cloudinaryPublicId: true } } },
  });
  if (!product) throw notFound("Product");
  if (product.visibility !== "ARCHIVED") throw conflict("Archive the product before deleting it");

  await prisma.product.delete({ where: { id } });
  await deleteProductImages(product.images.map((i) => i.cloudinaryPublicId));
  revalidateProducts(product.slug);
}

/**
 * Replaces a product's image list (SOP §9). The array order is the display order; the first is the main image.
 * New images must already be uploaded to Cloudinary's product folder; their URL is read from Cloudinary,
 * never trusted from the client. Images missing from the list are deleted from the database and Cloudinary.
 */
export async function setProductImages(productId: number, input: ProductImagesInput) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { slug: true, name: true, images: { select: { id: true, cloudinaryPublicId: true } } },
  });
  if (!product) throw notFound("Product");

  const existingByPublicId = new Map(product.images.map((i) => [i.cloudinaryPublicId, i]));
  const newPublicIds = input.images.map((i) => i.cloudinaryPublicId).filter((p) => !existingByPublicId.has(p));

  // Verify every new upload exists, is an allowed format and within the size limit.
  const resources = new Map<string, string>();
  for (const publicId of newPublicIds) {
    const res = await getImageResource(publicId);
    const field = { images: [`Image ${publicId} is invalid`] };
    if (!res) throw new ApiError(422, "VALIDATION_ERROR", "An image was not found in Cloudinary", field);
    if (!(ALLOWED_IMAGE_FORMATS as readonly string[]).includes(res.format.toLowerCase())) {
      throw new ApiError(422, "VALIDATION_ERROR", "Only JPEG, PNG, WebP, AVIF or HEIC images are allowed", field);
    }
    if (res.bytes > MAX_IMAGE_SIZE_BYTES) {
      throw new ApiError(422, "VALIDATION_ERROR", "Images must be 10 MB or smaller", field);
    }
    resources.set(publicId, res.secureUrl);
  }

  const keep = new Set(input.images.map((i) => i.cloudinaryPublicId));
  const removed = product.images.filter((i) => !keep.has(i.cloudinaryPublicId));

  const updated = await prisma.$transaction(async (tx) => {
    if (removed.length) await tx.productImage.deleteMany({ where: { id: { in: removed.map((r) => r.id) } } });
    for (const [index, image] of input.images.entries()) {
      const altText = image.altText ?? product.name;
      const existing = existingByPublicId.get(image.cloudinaryPublicId);
      if (existing) {
        await tx.productImage.update({ where: { id: existing.id }, data: { displayOrder: index, altText } });
      } else {
        await tx.productImage.create({
          data: {
            productId,
            cloudinaryPublicId: image.cloudinaryPublicId,
            imageUrl: resources.get(image.cloudinaryPublicId)!,
            altText,
            displayOrder: index,
          },
        });
      }
    }
    return tx.product.findUniqueOrThrow({ where: { id: productId }, include: adminProductInclude });
  });

  await deleteProductImages(removed.map((r) => r.cloudinaryPublicId));
  revalidateProducts(product.slug);
  return toAdminProduct(updated);
}
