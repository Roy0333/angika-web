import type { NextRequest } from "next/server";
import { noContent, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { deleteFaq, updateFaq } from "@/lib/admin/collections";
import { faqUpdateSchema } from "@/lib/validations/content";

type Ctx = RouteContext<"/api/v1/admin/faqs/[id]">;

/** PATCH /api/v1/admin/faqs/:id — partial update. */
export const PATCH = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const { id } = await ctx.params;
  return ok(await updateFaq(id, parseOrThrow(faqUpdateSchema, await readJson(request))));
});

/** DELETE /api/v1/admin/faqs/:id — permanent (its image is removed from Cloudinary too). */
export const DELETE = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  await deleteFaq((await ctx.params).id);
  return noContent();
});
