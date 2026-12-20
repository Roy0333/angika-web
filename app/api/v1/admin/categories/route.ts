import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { createCategory, listCategories } from "@/lib/admin/categories";
import { categoryCreateSchema } from "@/lib/validations/category";

/** GET /api/v1/admin/categories — all categories with non-archived product counts. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await listCategories());
});

/** POST /api/v1/admin/categories — { name, slug?, description? } */
export const POST = route(async (request: Request) => {
  await requireAdminToken(request);
  const input = parseOrThrow(categoryCreateSchema, await readJson(request));
  return ok(await createCategory(input), { status: 201 });
});
