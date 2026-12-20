import "server-only";
import { prisma } from "@/lib/prisma";
import { ApiError, conflict, notFound } from "@/lib/api/http";
import { slugify } from "@/lib/utils";
import { revalidateCategories } from "@/lib/admin/revalidate";
import type { Category } from "@/lib/generated/prisma/client";
import type { AdminCategory } from "@/types/api";
import type { CategoryCreateInput, CategoryUpdateInput } from "@/lib/validations/category";

/** Category management for the admin API (SOP §8.3). */

function toAdminCategory(c: Category & { _count: { products: number } }): AdminCategory {
  return {
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    productCount: c._count.products,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
  };
}

/** Counts every product except archived ones. */
const countInclude = { _count: { select: { products: { where: { visibility: { not: "ARCHIVED" as const } } } } } };

export async function listCategories() {
  const rows = await prisma.category.findMany({ orderBy: { name: "asc" }, include: countInclude });
  return rows.map(toAdminCategory);
}

export async function getCategory(id: string) {
  const row = await prisma.category.findUnique({ where: { id }, include: countInclude });
  if (!row) throw notFound("Category");
  return toAdminCategory(row);
}

export async function createCategory(input: CategoryCreateInput) {
  const slug = input.slug ?? slugify(input.name);
  if (!slug) throw new ApiError(422, "VALIDATION_ERROR", "Could not create a slug", { slug: ["Enter a slug"] });

  const row = await prisma.category.create({
    data: { name: input.name, slug, description: input.description ?? null },
    include: countInclude,
  });
  revalidateCategories(row.slug);
  return toAdminCategory(row);
}

export async function updateCategory(id: string, input: CategoryUpdateInput) {
  const existing = await prisma.category.findUnique({ where: { id }, select: { slug: true } });
  if (!existing) throw notFound("Category");

  const row = await prisma.category.update({ where: { id }, data: input, include: countInclude });
  revalidateCategories(existing.slug, row.slug);
  return toAdminCategory(row);
}

/** Deletes a category only when no products (including archived ones) use it. */
export async function deleteCategory(id: string) {
  const row = await prisma.category.findUnique({
    where: { id },
    select: { slug: true, _count: { select: { products: true } } },
  });
  if (!row) throw notFound("Category");
  if (row._count.products > 0) {
    throw conflict(`Move or delete the ${row._count.products} product(s) in this category first`);
  }
  await prisma.category.delete({ where: { id } });
  revalidateCategories(row.slug);
}
