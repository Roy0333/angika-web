import Image from "next/image";
import Link from "next/link";
import { shopHref } from "@/lib/shop-query";

/**
 * "Load more" and page links under the Shop grid, from Figma "ANGIKA - Shop Collections" →
 * Pagination & Load More Section (node 615:2739). "Load more" shows more products on the same page (a larger
 * page size, up to 100); the numbers move between pages. Hidden when everything fits on one page.
 */

type ShopPaginationProps = {
  basePath: string;
  params: URLSearchParams;
  page: number;
  pageCount: number;
  pageSize: number;
  total: number;
};

const DEFAULT_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 100;

/** Page numbers with gaps: 1 … 4 5 6 … 12 */
function pageList(page: number, pageCount: number): (number | "gap")[] {
  const pages = new Set([1, pageCount, page - 1, page, page + 1].filter((p) => p >= 1 && p <= pageCount));
  const sorted = [...pages].sort((a, b) => a - b);
  const result: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push("gap");
    result.push(p);
  });
  return result;
}

export function ShopPagination({ basePath, params, page, pageCount, pageSize, total }: ShopPaginationProps) {
  if (pageCount <= 1) return null;

  const pageHref = (p: number) => shopHref(basePath, params, { page: p === 1 ? null : String(p) });
  const canLoadMore = page === 1 && pageSize < MAX_PAGE_SIZE && total > pageSize;
  const loadMoreHref = shopHref(basePath, params, {
    pageSize: String(Math.min(MAX_PAGE_SIZE, pageSize + DEFAULT_PAGE_SIZE)),
  });

  return (
    <div className="flex flex-col items-center gap-6">
      {canLoadMore && (
        <Link
          href={loadMoreHref}
          scroll={false}
          className="flex items-center gap-2.5 rounded-xl bg-maroon px-8 py-3.5 text-small leading-4 font-bold tracking-widest text-sand-100 uppercase shadow-md transition-colors hover:bg-ink"
        >
          <Image src="/icons/shop/refresh.svg" alt="" width={20} height={20} />
          Load more Bou favorites
        </Link>
      )}

      <nav aria-label="Shop pages">
        <ul className="flex items-center gap-1.5 type-price text-ink">
          <li>
            {page > 1 ? (
              <Link href={pageHref(page - 1)} aria-label="Previous page" className="flex">
                <Image src="/icons/shop/page-prev.svg" alt="" width={34} height={37} />
              </Link>
            ) : (
              <span aria-disabled="true" className="flex opacity-40">
                <span className="sr-only">Previous page</span>
                <Image src="/icons/shop/page-prev.svg" alt="" width={34} height={37} />
              </span>
            )}
          </li>
          {pageList(page, pageCount).map((p, i) =>
            p === "gap" ? (
              <li key={`gap-${i}`} aria-hidden className="px-2 text-cocoa-500">
                …
              </li>
            ) : (
              <li key={p}>
                <Link
                  href={pageHref(p)}
                  aria-current={p === page ? "page" : undefined}
                  className={`flex size-9 items-center justify-center rounded-sm ${
                    p === page ? "bg-gold drop-shadow-xs" : "hover:bg-blush-200"
                  }`}
                >
                  {p}
                </Link>
              </li>
            ),
          )}
          <li>
            {page < pageCount ? (
              <Link href={pageHref(page + 1)} aria-label="Next page" className="flex">
                <Image src="/icons/shop/page-next.svg" alt="" width={34} height={37} />
              </Link>
            ) : (
              <span aria-disabled="true" className="flex opacity-40">
                <span className="sr-only">Next page</span>
                <Image src="/icons/shop/page-next.svg" alt="" width={34} height={37} />
              </span>
            )}
          </li>
        </ul>
      </nav>
    </div>
  );
}
