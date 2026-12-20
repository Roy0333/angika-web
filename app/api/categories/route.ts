import { connection, NextResponse } from "next/server";
import { getCategories } from "@/lib/db/categories";

/** GET /api/categories — public list of categories with published product counts. */
export async function GET() {
  await connection(); // run at request time, not during the build
  return NextResponse.json(await getCategories());
}
