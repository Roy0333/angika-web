import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { reorderServices } from "@/lib/admin/collections";
import { reorderSchema } from "@/lib/validations/content";

/** PUT /api/v1/admin/services/order — { ids: string[] } in the new display order. */
export const PUT = route(async (request: Request) => {
  await requireAdminToken(request);
  const { ids } = parseOrThrow(reorderSchema, await readJson(request));
  return ok(await reorderServices(ids));
});
