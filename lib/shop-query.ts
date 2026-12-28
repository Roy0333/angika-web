import { productFilterSchema, type ProductFilters } from "@/lib/validations/product";

/**
 * Shop URL helpers. Filters, sort, view and pagination all live in the query string, so the Shop and category
 * pages are plain links and GET forms that the server reads (no client state).
 */
export type RawSearchParams = Record<string, string | string[] | undefined>;

/** Query keys the storefront understands; anything else is dropped from generated links. */
const KEYS = ["q", "category", "type", "tags", "availability", "minPrice", "maxPrice", "sort", "page", "pageSize", "view"];

/** Flattens Next.js searchParams into URLSearchParams; repeated keys (checkboxes) are joined with commas. */
export function toSearchParams(raw: RawSearchParams) {
  const params = new URLSearchParams();
  for (const key of KEYS) {
    const value = raw[key];
    const joined = Array.isArray(value) ? value.filter(Boolean).join(",") : value;
    if (joined) params.set(key, joined);
  }
  return params;
}

export type ShopView = "3" | "4";

/** Validated filters (invalid values fall back to defaults) plus the grid view. */
export function parseShopParams(params: URLSearchParams, fixedCategory?: string) {
  const input = Object.fromEntries(params.entries());
  delete input.view;
  if (fixedCategory) input.category = fixedCategory;
  const parsed = productFilterSchema.safeParse(input);
  let filters: ProductFilters;
  if (parsed.success) {
    filters = parsed.data;
  } else {
    // Drop only the bad keys, keep the rest.
    const bad = new Set(parsed.error.issues.map((i) => String(i.path[0])));
    filters = productFilterSchema.parse(Object.fromEntries(Object.entries(input).filter(([k]) => !bad.has(k))));
  }
  // The public site never filters by admin-only fields.
  filters.visibility = undefined;
  filters.stock = undefined;
  const view: ShopView = params.get("view") === "4" ? "4" : "3";
  return { filters, view };
}

/**
 * Link to `basePath` with the current params changed: `null` removes a key. Changing anything but the page
 * resets to page 1.
 */
export function shopHref(basePath: string, params: URLSearchParams, changes: Record<string, string | null>) {
  const next = new URLSearchParams(params);
  for (const [key, value] of Object.entries(changes)) {
    if (value === null || value === "") next.delete(key);
    else next.set(key, value);
  }
  if (!("page" in changes)) next.delete("page");
  const query = next.toString();
  return query ? `${basePath}?${query}` : basePath;
}

/** Link with one tag removed from the comma-separated `tags` value. */
export function withoutTag(basePath: string, params: URLSearchParams, tag: string) {
  const remaining = (params.get("tags") ?? "")
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t && t !== tag);
  return shopHref(basePath, params, { tags: remaining.length ? remaining.join(",") : null });
}

/** Sort choices shown in the Shop toolbar. */
export const SORT_OPTIONS = [
  { value: "newest", label: "New Arrivals" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
] as const;
