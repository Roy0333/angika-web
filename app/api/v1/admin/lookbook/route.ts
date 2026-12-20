import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { createLookbook, listLookbook } from "@/lib/admin/collections";
import { lookbookCreateSchema } from "@/lib/validations/content";

/** GET /api/v1/admin/lookbook — all lookbook photos in display order, published or not. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await listLookbook());
});

/** POST /api/v1/admin/lookbook — add one; it goes to the end unless "position" is given. */
export const POST = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await createLookbook(parseOrThrow(lookbookCreateSchema, await readJson(request))), { status: 201 });
});
