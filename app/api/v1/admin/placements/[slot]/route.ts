import type { NextRequest } from "next/server";
import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { getPlacement, setPlacement } from "@/lib/admin/content";
import { placementSchema, placementSlotSchema } from "@/lib/validations/content";

type Ctx = RouteContext<"/api/v1/admin/placements/[slot]">;

/** GET /api/v1/admin/placements/:slot — one list, e.g. HOME_BESTSELLERS. */
export const GET = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  return ok(await getPlacement(parseOrThrow(placementSlotSchema, (await ctx.params).slot)));
});

/** PUT /api/v1/admin/placements/:slot — { productIds: number[] } in display order; replaces the list. */
export const PUT = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const slot = parseOrThrow(placementSlotSchema, (await ctx.params).slot);
  const { productIds } = parseOrThrow(placementSchema, await readJson(request));
  return ok(await setPlacement(slot, productIds));
});
