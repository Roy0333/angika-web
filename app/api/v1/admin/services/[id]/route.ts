import type { NextRequest } from "next/server";
import { noContent, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { deleteService, updateService } from "@/lib/admin/collections";
import { serviceUpdateSchema } from "@/lib/validations/content";

type Ctx = RouteContext<"/api/v1/admin/services/[id]">;

/** PATCH /api/v1/admin/services/:id — partial update. */
export const PATCH = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const { id } = await ctx.params;
  return ok(await updateService(id, parseOrThrow(serviceUpdateSchema, await readJson(request))));
});

/** DELETE /api/v1/admin/services/:id — permanent (its image is removed from Cloudinary too). */
export const DELETE = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  await deleteService((await ctx.params).id);
  return noContent();
});
