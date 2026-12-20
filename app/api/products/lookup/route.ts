import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getPublishedProductsByIds } from "@/lib/db/products";

const idsSchema = z
  .string()
  .max(1000)
  .transform((v) => v.split(",").filter(Boolean).map(Number))
  .pipe(z.array(z.number().int().positive()).max(50));

/**
 * GET /api/products/lookup?ids=1,2,3 — current data for products saved in the browser (cart, guest wishlist).
 * Only PUBLISHED products are returned; missing IDs are no longer available.
 */
export async function GET(request: NextRequest) {
  const parsed = idsSchema.safeParse(request.nextUrl.searchParams.get("ids") ?? "");
  if (!parsed.success) return NextResponse.json({ error: "Invalid ids" }, { status: 400 });
  return NextResponse.json({ data: await getPublishedProductsByIds([...new Set(parsed.data)]) });
}
