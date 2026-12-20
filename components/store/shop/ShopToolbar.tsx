import Image from "next/image";

/**
 * Shop result count, active filter chips, sort and grid view toggle, from Figma "ANGIKA - Shop Collections" →
 * Top Utility & Control Bar (node 615:2224).
 * Static UI (SOP §15.1): nothing is wired up yet; the counts, chips and selected options are hard-coded.
 */
export function ShopToolbar() {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 lg:px-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <p className="type-body leading-5.5 font-medium text-cocoa-700">
          Showing <strong className="font-bold text-ink">24</strong> of{" "}
          <strong className="font-bold text-ink">230</strong> items
        </p>
        <span aria-hidden className="hidden h-5 w-px bg-cocoa-200/60 sm:block" />

        {/* Active filter chips */}
        <ul aria-label="Active filters" className="flex flex-wrap items-center gap-2">
          <li className="flex items-center gap-1.5 rounded-xl bg-blush-200 px-2.5 py-1 text-xs font-bold text-ink">
            Dhakai Jamdani
            <button type="button" aria-label="Remove Dhakai Jamdani filter" className="flex">
              <Image src="/icons/shop/close.svg" alt="" width={14} height={14} />
            </button>
          </li>
          <li className="flex items-center gap-1.5 rounded-xl bg-blush-200 px-2.5 py-1 text-xs font-bold text-ink">
            Below ₹4,500
            <button type="button" aria-label="Remove Below ₹4,500 filter" className="flex">
              <Image src="/icons/shop/close.svg" alt="" width={14} height={14} />
            </button>
          </li>
          <li className="flex items-center gap-1.5 rounded-xl bg-blush-200 px-2.5 py-1 text-xs font-bold text-ink">
            Puja Special
            <button type="button" aria-label="Remove Puja Special filter" className="flex">
              <Image src="/icons/shop/close.svg" alt="" width={14} height={14} />
            </button>
          </li>
          <li className="pl-1">
            <button type="button" className="type-label text-crimson hover:underline">
              Clear all
            </button>
          </li>
        </ul>
      </div>

      <div className="flex items-center gap-3 lg:justify-end">
        {/* Sort */}
        <label htmlFor="shop-sort" className="text-small leading-4 font-semibold text-khaki-700">
          Sort by:
        </label>
        <div className="relative">
          <select
            id="shop-sort"
            name="sort"
            defaultValue="new"
            className="appearance-none rounded-sm bg-white py-2 pr-20 pl-3 text-small leading-4 font-semibold text-ink shadow-xs focus-visible:outline-2 focus-visible:outline-dusty-rose"
          >
            <option value="new">New Arrivals</option>
            <option value="popular">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <Image
            src="/icons/shop/chevron-down.svg"
            alt=""
            width={18}
            height={18}
            className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2"
          />
        </div>

        {/* Grid view mode */}
        <div
          role="group"
          aria-label="Grid view"
          className="ml-auto flex items-center gap-1 rounded-sm bg-white p-1 drop-shadow-xs lg:ml-0"
        >
          <button type="button" aria-label="3 per row" aria-pressed="true" className="flex">
            <Image src="/icons/shop/view-grid-3.svg" alt="" width={30} height={36} />
          </button>
          <button type="button" aria-label="4 per row" aria-pressed="false" className="flex">
            <Image src="/icons/shop/view-grid-4.svg" alt="" width={30} height={36} />
          </button>
          <button type="button" aria-label="List view" aria-pressed="false" className="flex">
            <Image src="/icons/shop/view-list.svg" alt="" width={30} height={36} />
          </button>
        </div>
      </div>
    </div>
  );
}
