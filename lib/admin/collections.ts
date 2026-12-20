import "server-only";
import { prisma } from "@/lib/prisma";
import { notFound } from "@/lib/api/http";
import { deleteProductImage, deleteProductImages } from "@/lib/cloudinary";
import { verifyUploadedImage } from "@/lib/admin/images";
import { appImageUrl } from "@/lib/admin/mappers";
import { revalidateFaqs, revalidateLookbook, revalidateServices } from "@/lib/admin/revalidate";
import type { FaqItem, LookbookPhoto, WeddingService } from "@/lib/generated/prisma/client";
import type { AdminFaqItem, AdminLookbookPhoto, AdminWeddingService } from "@/types/api";
import type {
  FaqCreateInput,
  FaqUpdateInput,
  LookbookCreateInput,
  LookbookUpdateInput,
  ServiceCreateInput,
  ServiceUpdateInput,
} from "@/lib/validations/content";

/**
 * Ordered website lists for the admin API (SOP §8.7): lookbook photos, FAQs and wedding services.
 * New items go to the end unless a position is given; PUT .../order rewrites positions in one transaction.
 */

const order = [{ position: "asc" as const }, { createdAt: "asc" as const }];

// ----- Lookbook -----

const toLookbook = (p: LookbookPhoto): AdminLookbookPhoto => ({
  id: p.id,
  imageUrl: appImageUrl(p.imageUrl),
  cloudinaryPublicId: p.cloudinaryPublicId,
  altText: p.altText,
  caption: p.caption,
  location: p.location,
  handle: p.handle,
  wearing: p.wearing,
  position: p.position,
  isPublished: p.isPublished,
  updatedAt: p.updatedAt.toISOString(),
});

export async function listLookbook() {
  return (await prisma.lookbookPhoto.findMany({ orderBy: order })).map(toLookbook);
}

export async function createLookbook(input: LookbookCreateInput) {
  const imageUrl = await verifyUploadedImage(input.cloudinaryPublicId);
  const position = input.position ?? (await prisma.lookbookPhoto.count());
  const row = await prisma.lookbookPhoto.create({
    data: {
      ...input,
      handle: input.handle ?? null,
      location: input.location ?? null,
      wearing: input.wearing ?? null,
      imageUrl,
      position,
    },
  });
  revalidateLookbook();
  return toLookbook(row);
}

export async function updateLookbook(id: string, input: LookbookUpdateInput) {
  const existing = await prisma.lookbookPhoto.findUnique({ where: { id } });
  if (!existing) throw notFound("Photo");
  const replacing = input.cloudinaryPublicId && input.cloudinaryPublicId !== existing.cloudinaryPublicId;
  const imageUrl = replacing ? await verifyUploadedImage(input.cloudinaryPublicId!) : undefined;
  const row = await prisma.lookbookPhoto.update({ where: { id }, data: { ...input, imageUrl } });
  if (replacing) await deleteProductImages([existing.cloudinaryPublicId]);
  revalidateLookbook();
  return toLookbook(row);
}

export async function deleteLookbook(id: string) {
  const existing = await prisma.lookbookPhoto.findUnique({ where: { id } });
  if (!existing) throw notFound("Photo");
  await prisma.lookbookPhoto.delete({ where: { id } });
  await deleteProductImages([existing.cloudinaryPublicId]);
  revalidateLookbook();
}

export async function reorderLookbook(ids: string[]) {
  await prisma.$transaction(
    ids.map((id, position) => prisma.lookbookPhoto.update({ where: { id }, data: { position } })),
  );
  revalidateLookbook();
  return listLookbook();
}

// ----- FAQs -----

const toFaq = (f: FaqItem): AdminFaqItem => ({
  id: f.id,
  question: f.question,
  answer: f.answer,
  position: f.position,
  isPublished: f.isPublished,
  updatedAt: f.updatedAt.toISOString(),
});

export async function listFaqs() {
  return (await prisma.faqItem.findMany({ orderBy: order })).map(toFaq);
}

export async function createFaq(input: FaqCreateInput) {
  const position = input.position ?? (await prisma.faqItem.count());
  const row = await prisma.faqItem.create({ data: { ...input, position } });
  revalidateFaqs();
  return toFaq(row);
}

export async function updateFaq(id: string, input: FaqUpdateInput) {
  if (!(await prisma.faqItem.findUnique({ where: { id }, select: { id: true } }))) throw notFound("Question");
  const row = await prisma.faqItem.update({ where: { id }, data: input });
  revalidateFaqs();
  return toFaq(row);
}

export async function deleteFaq(id: string) {
  const { count } = await prisma.faqItem.deleteMany({ where: { id } });
  if (!count) throw notFound("Question");
  revalidateFaqs();
}

export async function reorderFaqs(ids: string[]) {
  await prisma.$transaction(ids.map((id, position) => prisma.faqItem.update({ where: { id }, data: { position } })));
  revalidateFaqs();
  return listFaqs();
}

// ----- Wedding services -----

const toService = (s: WeddingService): AdminWeddingService => ({
  id: s.id,
  name: s.name,
  bengaliName: s.bengaliName,
  description: s.description,
  note: s.note,
  imageUrl: s.imageUrl ? appImageUrl(s.imageUrl) : null,
  cloudinaryPublicId: s.cloudinaryPublicId,
  position: s.position,
  isPublished: s.isPublished,
  updatedAt: s.updatedAt.toISOString(),
});

export async function listServices() {
  return (await prisma.weddingService.findMany({ orderBy: order })).map(toService);
}

export async function createService(input: ServiceCreateInput) {
  const imageUrl = input.cloudinaryPublicId ? await verifyUploadedImage(input.cloudinaryPublicId) : null;
  const position = input.position ?? (await prisma.weddingService.count());
  const row = await prisma.weddingService.create({
    data: {
      ...input,
      bengaliName: input.bengaliName ?? null,
      note: input.note ?? null,
      cloudinaryPublicId: input.cloudinaryPublicId ?? null,
      imageUrl,
      position,
    },
  });
  revalidateServices();
  return toService(row);
}

export async function updateService(id: string, input: ServiceUpdateInput) {
  const existing = await prisma.weddingService.findUnique({ where: { id } });
  if (!existing) throw notFound("Service");

  const imageChanged =
    input.cloudinaryPublicId !== undefined && input.cloudinaryPublicId !== existing.cloudinaryPublicId;
  let imageUrl: string | null | undefined;
  if (imageChanged) imageUrl = input.cloudinaryPublicId ? await verifyUploadedImage(input.cloudinaryPublicId) : null;

  const row = await prisma.weddingService.update({ where: { id }, data: { ...input, imageUrl } });
  if (imageChanged && existing.cloudinaryPublicId) await deleteProductImage(existing.cloudinaryPublicId);
  revalidateServices();
  return toService(row);
}

export async function deleteService(id: string) {
  const existing = await prisma.weddingService.findUnique({ where: { id } });
  if (!existing) throw notFound("Service");
  await prisma.weddingService.delete({ where: { id } });
  if (existing.cloudinaryPublicId) await deleteProductImages([existing.cloudinaryPublicId]);
  revalidateServices();
}

export async function reorderServices(ids: string[]) {
  await prisma.$transaction(
    ids.map((id, position) => prisma.weddingService.update({ where: { id }, data: { position } })),
  );
  revalidateServices();
  return listServices();
}
