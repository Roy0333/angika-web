import Image from "next/image";

/**
 * Shop filter sidebar from Figma "ANGIKA - Shop Collections" → Aside - Filter Sidebar (node 615:2266).
 * Static UI (SOP §15.1): native inputs with hard-coded options and default selections; nothing filters yet.
 */
export function ShopFilters() {
  return (
    <aside
      aria-label="Filters"
      className="flex min-w-0 flex-col gap-6 self-start rounded-xl bg-white p-5 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70"
    >
      <form className="flex flex-col gap-6">
        {/* Category */}
        <div
          role="group"
          aria-labelledby="filter-category"
          className="flex flex-col gap-3.5 rounded-lg bg-white p-5 drop-shadow-xs"
        >
          <div className="flex items-center justify-between">
            <h2 id="filter-category" className="text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase">
              Category
            </h2>
            <button type="button" aria-expanded="true" aria-label="Collapse category" className="flex">
              <Image src="/icons/shop/chevron-up.svg" alt="" width={18} height={18} />
            </button>
          </div>
          <div className="flex flex-col gap-2.5 type-small text-ink">
            <label className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2.5 font-medium">
                <input type="checkbox" name="category" value="sarees" defaultChecked className="size-4 accent-maroon" />
                Sarees
              </span>
              <span className="text-xs text-cocoa-500">(142)</span>
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2.5">
                <input type="checkbox" name="category" value="kurtis" className="size-4 accent-maroon" />
                Kurtis
              </span>
              <span className="text-xs text-cocoa-500">(88)</span>
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2.5">
                <input type="checkbox" name="category" value="co-ords" className="size-4 accent-maroon" />
                Co-ords &amp; Dupattas
              </span>
              <span className="text-xs text-cocoa-500">(24)</span>
            </label>
          </div>
        </div>

        {/* Weave & fabric */}
        <div
          role="group"
          aria-labelledby="filter-weave"
          className="flex flex-col gap-3.5 rounded-lg bg-white p-5 drop-shadow-xs"
        >
          <div className="flex items-center justify-between">
            <h2 id="filter-weave" className="text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase">
              Weave &amp; Fabric
            </h2>
            <button type="button" aria-expanded="true" aria-label="Collapse weave and fabric" className="flex">
              <Image src="/icons/shop/chevron-up.svg" alt="" width={18} height={18} />
            </button>
          </div>
          <div className="flex flex-col gap-2 type-small text-ink">
            <label className="flex items-center gap-2.5">
              <input type="checkbox" name="weave" value="pure-cotton" className="size-4 accent-maroon" />
              Pure Cotton
            </label>
            <label className="flex items-center gap-2.5">
              <input type="checkbox" name="weave" value="tant" className="size-4 accent-maroon" />
              Tant Handloom
            </label>
            <label className="flex items-center gap-2.5 font-medium">
              <input type="checkbox" name="weave" value="jamdani" defaultChecked className="size-4 accent-maroon" />
              Dhakai Jamdani
            </label>
            <label className="flex items-center gap-2.5">
              <input type="checkbox" name="weave" value="bishnupuri-silk" className="size-4 accent-maroon" />
              Bishnupuri Silk
            </label>
            <label className="flex items-center gap-2.5">
              <input type="checkbox" name="weave" value="linen-mulmul" className="size-4 accent-maroon" />
              Linen &amp; Mulmul
            </label>
            <label className="flex items-center gap-2.5">
              <input type="checkbox" name="weave" value="kantha" className="size-4 accent-maroon" />
              Kantha Work
            </label>
            <label className="flex items-center gap-2.5">
              <input type="checkbox" name="weave" value="georgette" className="size-4 accent-maroon" />
              Georgette Fusion
            </label>
          </div>
        </div>

        {/* Price range */}
        <div
          role="group"
          aria-labelledby="filter-price"
          className="flex flex-col gap-4 rounded-lg bg-white p-5 drop-shadow-xs"
        >
          <div className="flex items-center justify-between">
            <h2 id="filter-price" className="text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase">
              Price range
            </h2>
            <p className="type-price text-crimson">Up to ₹8,999</p>
          </div>
          <div className="flex flex-col gap-3 pt-3">
            <label htmlFor="filter-price-max" className="sr-only">
              Maximum price
            </label>
            <input
              id="filter-price-max"
              type="range"
              name="maxPrice"
              min={999}
              max={8999}
              step={100}
              defaultValue={4500}
              className="h-1.5 w-full cursor-pointer accent-maroon"
            />
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="rounded-xs bg-blush-100 px-2.5 py-1 text-cocoa-700">₹999</span>
              <span className="text-cocoa-500">to</span>
              <span className="rounded-xs bg-maroon px-2.5 py-1 text-sand-100">₹4,500</span>
            </div>
          </div>
        </div>

        {/* Palette */}
        <div
          role="group"
          aria-labelledby="filter-palette"
          className="flex flex-col gap-3.5 rounded-lg bg-white p-5 drop-shadow-xs"
        >
          <h2 id="filter-palette" className="text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase">
            Palette
          </h2>
          <div className="grid grid-cols-4 gap-2.5 text-center text-[9px] leading-[13.5px] text-cocoa-500">
            <button type="button" aria-pressed="true" className="flex flex-col items-center gap-1">
              <span className="flex size-7 items-center justify-center rounded-xl bg-maroon ring-2 ring-ink ring-offset-2">
                <Image src="/icons/shop/check.svg" alt="" width={14} height={14} />
              </span>
              Maroon
            </button>
            <button type="button" aria-pressed="false" className="flex flex-col items-center gap-1">
              <span className="size-7 rounded-xl bg-[#b3202a] shadow-xs" />
              Sindoor
            </button>
            <button type="button" aria-pressed="false" className="flex flex-col items-center gap-1">
              <span className="size-7 rounded-xl bg-sand-100 shadow-xs" />
              Cream
            </button>
            <button type="button" aria-pressed="false" className="flex flex-col items-center gap-1">
              <span className="size-7 rounded-xl bg-gold shadow-xs" />
              Mustard
            </button>
            <button type="button" aria-pressed="false" className="flex flex-col items-center gap-1">
              <span className="size-7 rounded-xl bg-[#1a365d] shadow-xs" />
              Indigo
            </button>
            <button type="button" aria-pressed="false" className="flex flex-col items-center gap-1">
              <span className="size-7 rounded-xl bg-[#c05621] shadow-xs" />
              Rust
            </button>
            <button type="button" aria-pressed="false" className="flex flex-col items-center gap-1">
              <span className="size-7 rounded-xl bg-[#22543d] shadow-xs" />
              Forest
            </button>
          </div>
        </div>

        {/* Occasion */}
        <div
          role="group"
          aria-labelledby="filter-occasion"
          className="flex flex-col gap-3.5 rounded-lg bg-white p-5 drop-shadow-xs"
        >
          <h2 id="filter-occasion" className="text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase">
            Occasion
          </h2>
          <div className="flex flex-wrap gap-2 text-label font-bold">
            <button type="button" aria-pressed="true" className="rounded-sm bg-maroon px-2.5 py-1.5 text-sand-100">
              Puja Special
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-sm bg-blush-200 px-2.5 py-1.5 text-ink hover:bg-blush-300"
            >
              College Adda
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-sm bg-blush-200 px-2.5 py-1.5 text-ink hover:bg-blush-300"
            >
              Wedding Guest
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-sm bg-blush-200 px-2.5 py-1.5 text-ink hover:bg-blush-300"
            >
              Office Formal
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-sm bg-blush-200 px-2.5 py-1.5 text-ink hover:bg-blush-300"
            >
              Weekend Brunch
            </button>
          </div>
        </div>

        {/* Kurti size */}
        <div
          role="group"
          aria-labelledby="filter-size"
          className="flex flex-col gap-3.5 rounded-lg bg-white p-5 drop-shadow-xs"
        >
          <div className="flex items-center justify-between">
            <h2 id="filter-size" className="text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase">
              Kurti size
            </h2>
            <a href="#" className="text-label text-crimson underline">
              Size Guide
            </a>
          </div>
          <div className="flex flex-wrap gap-1 text-xs font-semibold">
            <button
              type="button"
              aria-pressed="false"
              className="min-w-9 rounded-xs bg-blush-200 px-2 py-1.5 text-ink hover:bg-blush-300"
            >
              XS
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="min-w-9 rounded-xs bg-blush-200 px-2 py-1.5 text-ink hover:bg-blush-300"
            >
              S
            </button>
            <button
              type="button"
              aria-pressed="true"
              className="min-w-9 rounded-xs bg-maroon px-2 py-1.5 text-sand-100"
            >
              M
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="min-w-9 rounded-xs bg-blush-200 px-2 py-1.5 text-ink hover:bg-blush-300"
            >
              L
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="min-w-9 rounded-xs bg-blush-200 px-2 py-1.5 text-ink hover:bg-blush-300"
            >
              XL
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="min-w-9 rounded-xs bg-blush-200 px-2 py-1.5 text-ink hover:bg-blush-300"
            >
              XXL
            </button>
          </div>
        </div>

        {/* Festive discounts */}
        <div
          role="radiogroup"
          aria-labelledby="filter-discount"
          className="flex flex-col gap-3.5 rounded-lg bg-white p-5 drop-shadow-xs"
        >
          <h2 id="filter-discount" className="text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase">
            Festive discounts
          </h2>
          <div className="flex flex-col gap-2 type-small text-ink">
            <label className="flex items-center gap-2">
              <input type="radio" name="discount" value="10" className="size-3.5 accent-maroon" />
              10% and above
            </label>
            <label className="flex items-center gap-2 font-medium">
              <input type="radio" name="discount" value="20" defaultChecked className="size-3.5 accent-maroon" />
              20% and above
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="discount" value="30" className="size-3.5 accent-maroon" />
              30% and above
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-2">
          <button
            type="button"
            className="rounded-sm bg-maroon py-3 text-small leading-4 font-bold tracking-widest text-sand-100 uppercase shadow-md transition-colors hover:bg-ink"
          >
            Apply filters
          </button>
          <button
            type="reset"
            className="rounded-sm bg-blush-200 py-2 type-button text-khaki-700 transition-colors hover:bg-blush-300"
          >
            Reset all
          </button>
        </div>
      </form>
    </aside>
  );
}
