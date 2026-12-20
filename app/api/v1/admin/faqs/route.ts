import { ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { createFaq, listFaqs } from "@/lib/admin/collections";
import { faqCreateSchema } from "@/lib/validations/content";

/** GET /api/v1/admin/faqs — all contact page questions in display order, published or not. */
export const GET = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await listFaqs());
});

/** POST /api/v1/admin/faqs — add one; it goes to the end unless "position" is given. */
export const POST = route(async (request: Request) => {
  await requireAdminToken(request);
  return ok(await createFaq(parseOrThrow(faqCreateSchema, await readJson(request))), { status: 201 });
});
