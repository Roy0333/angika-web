import { ok, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { listContent } from "@/lib/admin/content";

/** GET /api/v1/admin/content — editable website sections with their labels and last save time. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await listContent());
});
