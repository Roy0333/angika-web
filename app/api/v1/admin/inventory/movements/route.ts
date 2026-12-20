import type { NextRequest } from "next/server";
import { ok, parseOrThrow, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { listMovements } from "@/lib/admin/inventory";
import { movementFilterSchema } from "@/lib/validations/inventory";

/** GET /api/v1/admin/inventory/movements — stock history, newest first. ?productId, page, pageSize */
export const GET = route(async (request: NextRequest) => {
  await requireAdminToken(request);
  const filters = parseOrThrow(movementFilterSchema, Object.fromEntries(request.nextUrl.searchParams));
  const { items, meta } = await listMovements(filters);
  return ok(items, { meta });
});
