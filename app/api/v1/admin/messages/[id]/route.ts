import type { NextRequest } from "next/server";
import { noContent, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { deleteMessage, getMessage, setMessageStatus } from "@/lib/admin/messages";
import { messageUpdateSchema } from "@/lib/validations/content";

type Ctx = RouteContext<"/api/v1/admin/messages/[id]">;

/** GET /api/v1/admin/messages/:id */
export const GET = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  return ok(await getMessage((await ctx.params).id));
});

/** PATCH /api/v1/admin/messages/:id — { status: "READ" | "ARCHIVED" | "NEW" }. */
export const PATCH = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const { status } = parseOrThrow(messageUpdateSchema, await readJson(request));
  return ok(await setMessageStatus((await ctx.params).id, status));
});

/** DELETE /api/v1/admin/messages/:id — permanent. */
export const DELETE = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  await deleteMessage((await ctx.params).id);
  return noContent();
});
