import Image from "next/image";
import Link from "next/link";

/**
 * "Load more" button and page links under the Shop grid, from Figma "ANGIKA - Shop Collections" →
 * Pagination & Load More Section (node 615:2739). Static UI (SOP §15.1): page 1 of 8 is hard-coded.
 */
export function ShopPagination() {
  return (
    <div className="flex flex-col items-center gap-6">
      <button
        type="button"
        className="flex items-center gap-2.5 rounded-xl bg-maroon px-8 py-3.5 text-small leading-4 font-bold tracking-widest text-sand-100 uppercase shadow-md transition-colors hover:bg-ink"
      >
        <Image src="/icons/shop/refresh.svg" alt="" width={20} height={20} />
        Load more Bou favorites
      </button>

      <nav aria-label="Shop pages">
        <ul className="flex items-center gap-1.5 type-price text-ink">
          <li>
            <span aria-disabled="true" className="flex">
              <span className="sr-only">Previous page</span>
              <Image src="/icons/shop/page-prev.svg" alt="" width={34} height={37} />
            </span>
          </li>
          <li>
            <Link
              href="/products"
              aria-current="page"
              className="flex size-9 items-center justify-center rounded-sm bg-gold drop-shadow-xs"
            >
              1
            </Link>
          </li>
          <li>
            <Link
              href="/products?page=2"
              className="flex size-9 items-center justify-center rounded-sm hover:bg-blush-200"
            >
              2
            </Link>
          </li>
          <li>
            <Link
              href="/products?page=3"
              className="flex size-9 items-center justify-center rounded-sm hover:bg-blush-200"
            >
              3
            </Link>
          </li>
          <li aria-hidden className="px-2 text-cocoa-500">
            …
          </li>
          <li>
            <Link
              href="/products?page=8"
              className="flex size-9 items-center justify-center rounded-sm hover:bg-blush-200"
            >
              8
            </Link>
          </li>
          <li>
            <Link href="/products?page=2" aria-label="Next page" className="flex">
              <Image src="/icons/shop/page-next.svg" alt="" width={34} height={37} />
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
