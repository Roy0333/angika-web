import "server-only";
import { prisma } from "@/lib/prisma";
import { ApiError, notFound } from "@/lib/api/http";
import { deleteProductImages } from "@/lib/cloudinary";
import { verifyUploadedImage } from "@/lib/admin/images";
import { adminProductListInclude, toAdminProductListItem } from "@/lib/admin/mappers";
import { revalidateContent, revalidatePlacements } from "@/lib/admin/revalidate";
import { PLACEMENT_LABELS, PLACEMENT_LIMITS } from "@/lib/db/content";
import {
  CONTENT_KEYS,
  contentDefaults,
  contentLabels,
  contentSchemas,
  isContentKey,
  type ContentKey,
} from "@/lib/content/schemas";
import { contentImagePublicIdSchema } from "@/lib/validations/image";
import { PlacementSlot } from "@/lib/generated/prisma/enums";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { AdminContent, AdminContentSummary, AdminPlacement } from "@/types/api";

/** Website sections and hand-picked product lists for the admin API (SOP §8.7). Callers are authenticated admins. */

// ----- Hand-picked product lists -----

async function readPlacement(slot: PlacementSlot): Promise<AdminPlacement> {
  const rows = await prisma.productPlacement.findMany({
    where: { slot },
    orderBy: { position: "asc" },
    include: { product: { include: adminProductListInclude } },
  });
  return {
    slot,
    label: PLACEMENT_LABELS[slot],
    limit: PLACEMENT_LIMITS[slot],
    products: rows.map((r) => toAdminProductListItem(r.product)),
  };
}

export async function listPlacements() {
  return Promise.all(Object.values(PlacementSlot).map(readPlacement));
}

export const getPlacement = readPlacement;

/**
 * Replaces a list with the given products, in order. Hidden or archived products may be included (they simply
 * don't show until published); unknown IDs are rejected.
 */
export async function setPlacement(slot: PlacementSlot, productIds: number[]) {
  if (productIds.length > PLACEMENT_LIMITS[slot]) {
    throw new ApiError(422, "VALIDATION_ERROR", `This list shows at most ${PLACEMENT_LIMITS[slot]} products`, {
      productIds: [`Choose up to ${PLACEMENT_LIMITS[slot]} products`],
    });
  }
  const found = await prisma.product.count({ where: { id: { in: productIds } } });
  if (found !== productIds.length) {
    throw new ApiError(422, "VALIDATION_ERROR", "A product was not found", { productIds: ["Unknown product"] });
  }

  await prisma.$transaction([
    prisma.productPlacement.deleteMany({ where: { slot } }),
    prisma.productPlacement.createMany({
      data: productIds.map((productId, position) => ({ slot, productId, position })),
    }),
  ]);
  revalidatePlacements();
  return readPlacement(slot);
}

// ----- Section content -----

export function assertContentKey(key: string): ContentKey {
  if (!isContentKey(key)) throw notFound("Content section");
  return key;
}

export async function listContent(): Promise<AdminContentSummary[]> {
  const rows = await prisma.pageContent.findMany({ select: { key: true, updatedAt: true } });
  const saved = new Map(rows.map((r) => [r.key, r.updatedAt.toISOString()]));
  return CONTENT_KEYS.map((key) => ({ key, label: contentLabels[key], updatedAt: saved.get(key) ?? null }));
}

/** Saved content, or the design defaults when the section was never saved. */
export async function getContentSection(key: ContentKey): Promise<AdminContent> {
  const row = await prisma.pageContent.findUnique({ where: { key } });
  const parsed = row ? contentSchemas[key].safeParse(row.data) : null;
  return {
    key,
    label: contentLabels[key],
    updatedAt: row?.updatedAt.toISOString() ?? null,
    data: (parsed?.success ? parsed.data : contentDefaults[key]) as Record<string, unknown>,
  };
}

type ImageNode = { url: string; alt: string; publicId?: string };

function isImageNode(value: unknown): value is ImageNode {
  return !!value && typeof value === "object" && "url" in value && "alt" in value;
}

/** Every image object anywhere in a section's data. */
function collectImages(value: unknown, out: ImageNode[] = []): ImageNode[] {
  if (Array.isArray(value)) value.forEach((v) => collectImages(v, out));
  else if (isImageNode(value)) out.push(value);
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectImages(v, out));
  return out;
}

/**
 * Validates and saves a whole section. New images (with `publicId`) must be in the content folder; their URL is
 * read from Cloudinary. Content images that are no longer used are deleted from Cloudinary afterwards.
 */
export async function saveContentSection(key: ContentKey, input: unknown): Promise<AdminContent> {
  const parsed = contentSchemas[key].safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) (fields[issue.path.join(".") || "_"] ??= []).push(issue.message);
    throw new ApiError(422, "VALIDATION_ERROR", "Please fix the highlighted fields", fields);
  }
  const data = structuredClone(parsed.data) as Record<string, unknown>;

  for (const image of collectImages(data)) {
    if (!image.publicId) continue;
    const id = contentImagePublicIdSchema.safeParse(image.publicId);
    if (!id.success) throw new ApiError(422, "VALIDATION_ERROR", "Upload images with purpose=content");
    image.url = await verifyUploadedImage(id.data);
  }

  const previous = await prisma.pageContent.findUnique({ where: { key } });
  const row = await prisma.pageContent.upsert({
    where: { key },
    update: { data: data as Prisma.InputJsonValue },
    create: { key, data: data as Prisma.InputJsonValue },
  });

  const kept = new Set(
    collectImages(data)
      .map((i) => i.publicId)
      .filter(Boolean),
  );
  const unused = collectImages(previous?.data)
    .map((i) => i.publicId)
    .filter((id): id is string => !!id && !kept.has(id));
  await deleteProductImages(unused);

  revalidateContent(key);
  return { key, label: contentLabels[key], updatedAt: row.updatedAt.toISOString(), data };
}

/** Removes a saved section so the website shows the design defaults again. */
export async function resetContentSection(key: ContentKey) {
  const previous = await prisma.pageContent.findUnique({ where: { key } });
  if (!previous) return getContentSection(key);
  await prisma.pageContent.delete({ where: { key } });
  await deleteProductImages(
    collectImages(previous.data)
      .map((i) => i.publicId)
      .filter((id): id is string => !!id),
  );
  revalidateContent(key);
  return getContentSection(key);
}
