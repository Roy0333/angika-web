import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { CategoryWithCount } from "@/types/category";

/** Public category queries. The admin API calls revalidateTag(CATEGORIES_TAG, "max"). */
export const CATEGORIES_TAG = "categories";

export async function getCategories(): Promise<CategoryWithCount[]> {
  "use cache";
  cacheTag(CATEGORIES_TAG);
  cacheLife("hours");

  const rows = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { products: { where: { visibility: "PUBLISHED" } } } } },
  });
  return rows.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    productCount: c._count.products,
  }));
}

export async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheTag(CATEGORIES_TAG, `category:${slug}`);
  cacheLife("hours");

  return prisma.category.findUnique({
    where: { slug },
    select: { id: true, name: true, slug: true, description: true },
  });
}
