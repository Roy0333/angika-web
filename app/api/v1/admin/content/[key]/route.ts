import type { NextRequest } from "next/server";
import { ok, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { assertContentKey, getContentSection, resetContentSection, saveContentSection } from "@/lib/admin/content";

type Ctx = RouteContext<"/api/v1/admin/content/[key]">;

/** GET /api/v1/admin/content/:key — e.g. home.hero; returns the design defaults when never saved. */
export const GET = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  return ok(await getContentSection(assertContentKey((await ctx.params).key)));
});

/**
 * PUT /api/v1/admin/content/:key — the whole section, validated against lib/content/schemas.ts.
 * New images: upload with /uploads/sign?purpose=content and send { url, alt, publicId }.
 */
export const PUT = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const key = assertContentKey((await ctx.params).key);
  return ok(await saveContentSection(key, await readJson(request)));
});

/** DELETE /api/v1/admin/content/:key — back to the design defaults. Returns the defaults. */
export const DELETE = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  return ok(await resetContentSection(assertContentKey((await ctx.params).key)));
});
