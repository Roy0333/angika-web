import "server-only";
import { revalidateTag } from "next/cache";
import { PRODUCTS_TAG } from "@/lib/db/products";
import { CATEGORIES_TAG } from "@/lib/db/categories";
import { SETTINGS_TAG } from "@/lib/db/settings";
import { CONTENT_TAG, FAQ_TAG, LOOKBOOK_TAG, PLACEMENTS_TAG, SERVICES_TAG } from "@/lib/db/content";

/**
 * Storefront cache invalidation after admin API changes (SOP §8.4).
 * Route Handlers use revalidateTag(tag, "max"): the next visitor gets fresh data in the background.
 */
export function revalidateProducts(...slugs: string[]) {
  revalidateTag(PRODUCTS_TAG, "max");
  for (const slug of slugs) revalidateTag(`product:${slug}`, "max");
  // Category pages show product counts; hand-picked lists show product cards.
  revalidateTag(CATEGORIES_TAG, "max");
  revalidateTag(PLACEMENTS_TAG, "max");
}

export function revalidateCategories(...slugs: string[]) {
  revalidateTag(CATEGORIES_TAG, "max");
  for (const slug of slugs) revalidateTag(`category:${slug}`, "max");
  // Product cards show the category name.
  revalidateTag(PRODUCTS_TAG, "max");
}

export function revalidateSettings() {
  revalidateTag(SETTINGS_TAG, "max");
}

export function revalidateContent(key?: string) {
  revalidateTag(CONTENT_TAG, "max");
  if (key) revalidateTag(`content:${key}`, "max");
}

export function revalidatePlacements() {
  revalidateTag(PLACEMENTS_TAG, "max");
}

export function revalidateLookbook() {
  revalidateTag(LOOKBOOK_TAG, "max");
}

export function revalidateFaqs() {
  revalidateTag(FAQ_TAG, "max");
}

export function revalidateServices() {
  revalidateTag(SERVICES_TAG, "max");
}
