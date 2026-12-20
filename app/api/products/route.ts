import { NextResponse, type NextRequest } from "next/server";
import { getPublishedProducts } from "@/lib/db/products";
import { productFilterSchema } from "@/lib/validations/product";

/**
 * GET /api/products — public list of PUBLISHED products with search, filters and pagination.
 * Admin changes go through the token-protected /api/v1/admin/* endpoints.
 */
export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  // Visibility is never accepted from the public: lib/db/products always filters to PUBLISHED.
  const parsed = productFilterSchema.omit({ visibility: true, stock: true }).safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid filters", issues: parsed.error.issues }, { status: 400 });
  }
  return NextResponse.json(await getPublishedProducts(parsed.data));
}
