import type { NextRequest } from "next/server";
import { noContent, ok, parseOrThrow, readJson, route } from "@/lib/api/http";
import { requireAdminToken } from "@/lib/admin-auth/guard";
import { deleteCategory, getCategory, updateCategory } from "@/lib/admin/categories";
import { categoryUpdateSchema } from "@/lib/validations/category";
import { cuidSchema } from "@/lib/validations/common";

type Ctx = RouteContext<"/api/v1/admin/categories/[id]">;
const categoryId = async (ctx: Ctx) => parseOrThrow(cuidSchema, (await ctx.params).id);

export const GET = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  return ok(await getCategory(await categoryId(ctx)));
});

export const PATCH = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  const id = await categoryId(ctx);
  const input = parseOrThrow(categoryUpdateSchema, await readJson(request));
  return ok(await updateCategory(id, input));
});

/** DELETE — 409 while any product (including archived) is assigned to the category. */
export const DELETE = route(async (request: NextRequest, ctx: Ctx) => {
  await requireAdminToken(request);
  await deleteCategory(await categoryId(ctx));
  return noContent();
});
