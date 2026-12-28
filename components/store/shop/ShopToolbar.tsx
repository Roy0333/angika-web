import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { SORT_OPTIONS, shopHref, withoutTag, type ShopView } from "@/lib/shop-query";
import { tagLabel } from "@/data/shop-filters";
import { SortSelect } from "@/components/store/shop/SortSelect";
import type { ProductFilters } from "@/lib/validations/product";

/**
 * Shop result count, active filter chips (each removable), sort and grid view toggle, from Figma
 * "ANGIKA - Shop Collections" → Top Utility & Control Bar (node 615:2224). Everything is a link or updates the URL.
 */

type ShopToolbarProps = {
  basePath: string;
  params: URLSearchParams;
  filters: ProductFilters;
  shown: number;
  total: number;
  view: ShopView;
  /** Category name to show as a chip; omit on category pages. */
  categoryName?: string;
};

const chip = "flex items-center gap-1.5 rounded-xl bg-blush-200 px-2.5 py-1 text-xs font-bold text-ink";

export function ShopToolbar({ basePath, params, filters, shown, total, view, categoryName }: ShopToolbarProps) {
  const active: { label: string; href: string }[] = [];
  if (filters.q) active.push({ label: `“${filters.q}”`, href: shopHref(basePath, params, { q: null }) });
  if (categoryName) active.push({ label: categoryName, href: shopHref(basePath, params, { category: null }) });
  for (const tag of filters.tags ?? []) active.push({ label: tagLabel(tag), href: withoutTag(basePath, params, tag) });
  if (filters.minPrice !== undefined) {
    active.push({
      label: `From ${formatPrice(filters.minPrice)}`,
      href: shopHref(basePath, params, { minPrice: null }),
    });
  }
  if (filters.maxPrice !== undefined) {
    active.push({
      label: `Below ${formatPrice(filters.maxPrice)}`,
      href: shopHref(basePath, params, { maxPrice: null }),
    });
  }
  if (filters.availability) {
    active.push({ label: "Available now", href: shopHref(basePath, params, { availability: null }) });
  }

  const sortHrefs = Object.fromEntries(
    SORT_OPTIONS.map((o) => [o.value, shopHref(basePath, params, { sort: o.value === "newest" ? null : o.value })]),
  );
  const viewButton = (value: ShopView, label: string, icon: string) => (
    <Link
      href={shopHref(basePath, params, { view: value === "3" ? null : value, page: params.get("page") })}
      aria-label={label}
      aria-current={view === value ? "true" : undefined}
      scroll={false}
      className={`flex rounded-xs ${view === value ? "" : "opacity-50 hover:opacity-100"}`}
    >
      <Image src={icon} alt="" width={30} height={36} />
    </Link>
  );

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 lg:flex-row lg:items-center lg:justify-between lg:px-5">
      <div className="flex flex-wrap items-center gap-3">
        <p className="type-body leading-5.5 font-medium text-cocoa-700" aria-live="polite">
          Showing <strong className="font-bold text-ink">{shown}</strong> of{" "}
          <strong className="font-bold text-ink">{total}</strong> {total === 1 ? "item" : "items"}
        </p>

        {active.length > 0 && (
          <>
            <span aria-hidden className="hidden h-5 w-px bg-cocoa-200/60 sm:block" />
            <ul aria-label="Active filters" className="flex flex-wrap items-center gap-2">
              {active.map((f) => (
                <li key={f.href + f.label} className={chip}>
                  {f.label}
                  <Link href={f.href} aria-label={`Remove ${f.label} filter`} className="flex" scroll={false}>
                    <Image src="/icons/shop/close.svg" alt="" width={14} height={14} />
                  </Link>
                </li>
              ))}
              <li className="pl-1">
                <Link href={basePath} className="type-label text-crimson hover:underline">
                  Clear all
                </Link>
              </li>
            </ul>
          </>
        )}
      </div>

      <div className="flex items-center gap-3 lg:justify-end">
        <label htmlFor="shop-sort" className="text-small leading-4 font-semibold text-khaki-700">
          Sort by:
        </label>
        <SortSelect value={filters.sort} hrefs={sortHrefs} />

        <div
          role="group"
          aria-label="Grid view"
          className="ml-auto flex items-center gap-1 rounded-sm bg-white p-1 drop-shadow-xs lg:ml-0"
        >
          {viewButton("3", "3 per row", "/icons/shop/view-grid-3.svg")}
          {viewButton("4", "4 per row", "/icons/shop/view-grid-4.svg")}
        </div>
      </div>
    </div>
  );
}
