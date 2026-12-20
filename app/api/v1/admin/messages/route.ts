import type { NextRequest } from "next/server";
import { ok, parseOrThrow, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { listMessages } from "@/lib/admin/messages";
import { messageFilterSchema } from "@/lib/validations/content";

/** GET /api/v1/admin/messages — contact form messages, newest first. ?status=NEW|READ|ARCHIVED, page, pageSize. */
export const GET = route(async (request: NextRequest) => {
  await requireAdminToken(request);
  const filters = parseOrThrow(messageFilterSchema, Object.fromEntries(request.nextUrl.searchParams));
  const { items, meta } = await listMessages(filters);
  return ok(items, { meta });
});
