import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { createService, listServices } from "@/lib/admin/collections";
import { serviceCreateSchema } from "@/lib/validations/content";

/** GET /api/v1/admin/services — all wedding services in display order, published or not. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await listServices());
});

/** POST /api/v1/admin/services — add one; it goes to the end unless "position" is given. */
export const POST = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await createService(parseOrThrow(serviceCreateSchema, await readJson(request))), { status: 201 });
});
