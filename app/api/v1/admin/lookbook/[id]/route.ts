import type { NextRequest } from "next/server";
import { noContent, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { deleteLookbook, updateLookbook } from "@/lib/admin/collections";
import { lookbookUpdateSchema } from "@/lib/validations/content";

type Ctx = RouteContext<"/api/v1/admin/lookbook/[id]">;

/** PATCH /api/v1/admin/lookbook/:id — partial update. */
export const PATCH = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const { id } = await ctx.params;
  return ok(await updateLookbook(id, parseOrThrow(lookbookUpdateSchema, await readJson(request))));
});

/** DELETE /api/v1/admin/lookbook/:id — permanent (its image is removed from Cloudinary too). */
export const DELETE = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  await deleteLookbook((await ctx.params).id);
  return noContent();
});
