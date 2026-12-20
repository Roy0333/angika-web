import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { productCardInclude, toProductCard } from "@/lib/db/mappers";
import { contentDefaults, contentSchemas, type ContentData, type ContentKey } from "@/lib/content/schemas";
import type { PlacementSlot } from "@/lib/generated/prisma/enums";

/**
 * Public, cached reads for editable website content (SOP §8.7): section text, hand-picked product lists,
 * lookbook photos, FAQs and wedding services. The admin API invalidates these tags (lib/admin/revalidate.ts).
 */

export const CONTENT_TAG = "content";
export const PLACEMENTS_TAG = "placements";
export const LOOKBOOK_TAG = "lookbook";
export const FAQ_TAG = "faqs";
export const SERVICES_TAG = "wedding-services";

/** Most products each hand-picked list shows on the website. */
export const PLACEMENT_LIMITS: Record<PlacementSlot, number> = {
  HOME_BESTSELLERS: 12,
  HOME_KURTIS: 4,
  HOME_SAREES: 4,
  EXCLUSIVE_TOP_SELLING: 12,
};

export const PLACEMENT_LABELS: Record<PlacementSlot, string> = {
  HOME_BESTSELLERS: "Home • Bestsellers slider",
  HOME_KURTIS: "Home • Kurtis for every mood",
  HOME_SAREES: "Home • Sarees that tell stories",
  EXCLUSIVE_TOP_SELLING: "Exclusive • Top selling",
};

/**
 * One section's content. Falls back to the original design copy when nothing is saved, or when a saved row no
 * longer matches its schema (for example after a schema change), so a page never breaks.
 */
export async function getContent<K extends ContentKey>(key: K): Promise<ContentData<K>> {
  "use cache";
  cacheTag(CONTENT_TAG, `content:${key}`);
  cacheLife("hours");

  const row = await prisma.pageContent.findUnique({ where: { key } });
  if (!row) return contentDefaults[key];
  const parsed = contentSchemas[key].safeParse(row.data);
  if (!parsed.success) {
    console.error(`[content] stored "${key}" is invalid; using defaults`, parsed.error.issues);
    return contentDefaults[key];
  }
  return parsed.data as ContentData<K>;
}

/** Published products in a hand-picked list, in the admin's order. */
export async function getPlacementProducts(slot: PlacementSlot) {
  "use cache";
  cacheTag(PLACEMENTS_TAG);
  cacheLife("hours");

  const rows = await prisma.productPlacement.findMany({
    where: { slot, product: { visibility: "PUBLISHED" } },
    orderBy: { position: "asc" },
    take: PLACEMENT_LIMITS[slot],
    include: { product: { include: productCardInclude } },
  });
  return rows.map((r) => toProductCard(r.product));
}

export async function getLookbookPhotos() {
  "use cache";
  cacheTag(LOOKBOOK_TAG);
  cacheLife("hours");

  return prisma.lookbookPhoto.findMany({
    where: { isPublished: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: { id: true, imageUrl: true, altText: true, caption: true, location: true, handle: true, wearing: true },
  });
}

export async function getFaqs() {
  "use cache";
  cacheTag(FAQ_TAG);
  cacheLife("hours");

  return prisma.faqItem.findMany({
    where: { isPublished: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: { id: true, question: true, answer: true },
  });
}

export async function getWeddingServices() {
  "use cache";
  cacheTag(SERVICES_TAG);
  cacheLife("hours");

  return prisma.weddingService.findMany({
    where: { isPublished: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: { id: true, name: true, bengaliName: true, description: true, note: true, imageUrl: true },
  });
}
