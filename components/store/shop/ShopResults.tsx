import Link from "next/link";
import { getPublishedProducts } from "@/lib/db/products";
import { getCategories } from "@/lib/db/categories";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { parseShopParams, toSearchParams, type RawSearchParams } from "@/lib/shop-query";
import { ProductCard } from "@/components/store/products/ProductCard";
import { ShopToolbar } from "@/components/store/shop/ShopToolbar";
import { ShopFilters } from "@/components/store/shop/ShopFilters";
import { ShopPagination } from "@/components/store/shop/ShopPagination";

type ShopResultsProps = {
  /** "/products" or "/categories/<slug>". */
  basePath: string;
  searchParams: Promise<RawSearchParams>;
  /** On a category page: the category slug, fixed by the URL. */
  fixedCategory?: string;
};

/**
 * Toolbar, filters, product grid and pagination for the Shop and category pages (SOP §11). Reads searchParams,
 * so pages render it inside <Suspense> with ShopResultsSkeleton.
 */
export async function ShopResults({ basePath, searchParams, fixedCategory }: ShopResultsProps) {
  const params = toSearchParams(await searchParams);
  if (fixedCategory) params.delete("category");
  const { filters, view } = parseShopParams(params, fixedCategory);

  const [result, categories, whatsappNumber] = await Promise.all([
    getPublishedProducts(filters),
    fixedCategory ? Promise.resolve(undefined) : getCategories(),
    getWhatsAppNumber(),
  ]);
  const categoryName = !fixedCategory ? categories?.find((c) => c.slug === filters.category)?.name : undefined;

  const grid =
    view === "4"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "grid gap-6 sm:grid-cols-2 xl:grid-cols-3";

  return (
    <>
      <ShopToolbar
        basePath={basePath}
        params={params}
        filters={filters}
        shown={result.products.length}
        total={result.total}
        view={view}
        categoryName={categoryName}
      />

      <div
        className={`grid grid-cols-1 gap-8 ${view === "4" ? "lg:grid-cols-[260px_1fr]" : "lg:grid-cols-[288px_1fr]"}`}
      >
        <ShopFilters
          // Remount when the URL changes so the form shows the applied filters.
          key={params.toString()}
          basePath={basePath}
          categories={categories}
          selected={{
            q: filters.q,
            category: filters.category,
            tags: filters.tags ?? [],
            maxPrice: filters.maxPrice,
            availableOnly: filters.availability === "AVAILABLE",
            sort: filters.sort,
            view,
          }}
        />

        <div className="flex flex-col gap-12">
          {result.products.length > 0 ? (
            <section aria-label="Products" className={grid}>
              {result.products.map((product, i) => (
                <ProductCard key={product.id} product={product} whatsappNumber={whatsappNumber} priority={i < 3} />
              ))}
            </section>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-blush-200/70">
              <p className="font-display text-[22px] leading-[30px] font-semibold text-ink">No pieces match yet</p>
              <p className="max-w-md type-body text-cocoa-700">
                Try removing a filter or two, or browse the whole collection.
              </p>
              <Link href={basePath} className="btn-solid rounded-md px-5 py-2.5">
                Clear filters
              </Link>
            </div>
          )}

          <ShopPagination
            basePath={basePath}
            params={params}
            page={result.page}
            pageCount={result.pageCount}
            pageSize={filters.pageSize}
            total={result.total}
          />
        </div>
      </div>
    </>
  );
}

/** Placeholder while ShopResults loads. */
export function ShopResultsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading products" className="flex flex-col gap-8">
      <div className="h-16 animate-pulse rounded-xl bg-white ring-1 ring-blush-200/70" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[288px_1fr]">
        <div className="hidden h-[36rem] animate-pulse rounded-xl bg-white ring-1 ring-blush-200/70 lg:block" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="aspect-[3/5] animate-pulse rounded-xl bg-blush-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
