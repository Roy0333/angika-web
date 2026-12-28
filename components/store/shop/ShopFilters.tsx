"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { formatPrice } from "@/lib/utils";
import { PRICE_SLIDER, shopTagGroups } from "@/data/shop-filters";
import type { CategoryWithCount } from "@/types/category";

/**
 * Shop filter sidebar from Figma "ANGIKA - Shop Collections" → Aside - Filter Sidebar (node 615:2266).
 * A plain GET form: "Apply filters" reloads the page with the choices in the URL, which the server reads.
 * Search, category (hidden on category pages), tag groups from data/shop-filters.ts, a maximum price and
 * "available now". Each group can be collapsed.
 */

type ShopFiltersProps = {
  basePath: string;
  /** Category list; omit on a category page (the category is fixed by the URL). */
  categories?: CategoryWithCount[];
  selected: {
    q?: string;
    category?: string;
    tags: string[];
    maxPrice?: number;
    availableOnly: boolean;
    sort: string;
    view: string;
  };
};

const groupBox = "flex flex-col gap-3.5 rounded-lg bg-white p-5 drop-shadow-xs";
const heading = "text-small leading-4 font-bold tracking-[0.05em] text-ink uppercase";

function Group({ id, title, children, extra }: { id: string; title: string; children: ReactNode; extra?: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div role="group" aria-labelledby={`filter-${id}`} className={groupBox}>
      <div className="flex items-center justify-between gap-2">
        <h2 id={`filter-${id}`} className={heading}>
          {title}
        </h2>
        <div className="flex items-center gap-2">
          {extra}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`filter-${id}-body`}
            aria-label={`${open ? "Collapse" : "Expand"} ${title.toLowerCase()}`}
            onClick={() => setOpen((v) => !v)}
            className="flex"
          >
            <Image
              src="/icons/shop/chevron-up.svg"
              alt=""
              width={18}
              height={18}
              className={`transition-transform ${open ? "" : "rotate-180"}`}
            />
          </button>
        </div>
      </div>
      <div id={`filter-${id}-body`} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

export function ShopFilters({ basePath, categories, selected }: ShopFiltersProps) {
  const [maxPrice, setMaxPrice] = useState(selected.maxPrice ?? PRICE_SLIDER.max);
  const noLimit = maxPrice >= PRICE_SLIDER.max;
  const checked = new Set(selected.tags);

  return (
    <aside
      aria-label="Filters"
      className="flex min-w-0 flex-col gap-6 self-start rounded-xl bg-white p-5 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70"
    >
      <form action={basePath} method="get" className="flex flex-col gap-6">
        {/* Keep sort and grid view when applying filters. */}
        {selected.sort !== "newest" && <input type="hidden" name="sort" value={selected.sort} />}
        {selected.view !== "3" && <input type="hidden" name="view" value={selected.view} />}

        {/* Search */}
        <div className={groupBox}>
          <label htmlFor="filter-q" className={heading}>
            Search
          </label>
          <input
            id="filter-q"
            type="search"
            name="q"
            defaultValue={selected.q}
            maxLength={100}
            placeholder="Name, weave or product ID"
            className="w-full rounded-md bg-blush-100 px-3 py-2.5 type-small text-ink placeholder:text-cocoa-500/80 focus:bg-white focus:ring-2 focus:ring-dusty-rose focus:outline-none"
          />
        </div>

        {/* Category */}
        {categories && categories.length > 0 && (
          <Group id="category" title="Category">
            <div className="flex flex-col gap-2.5 type-small text-ink">
              <label className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="category"
                    value=""
                    defaultChecked={!selected.category}
                    className="size-4 accent-maroon"
                  />
                  All
                </span>
              </label>
              {categories.map((c) => (
                <label key={c.id} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2.5 font-medium">
                    <input
                      type="radio"
                      name="category"
                      value={c.slug}
                      defaultChecked={selected.category === c.slug}
                      className="size-4 accent-maroon"
                    />
                    {c.name}
                  </span>
                  <span className="text-xs text-cocoa-500">({c.productCount})</span>
                </label>
              ))}
            </div>
          </Group>
        )}

        {/* Tag groups */}
        {shopTagGroups
          .filter((g) => g.options.length > 0)
          .map((group) => (
            <Group key={group.id} id={group.id} title={group.title}>
              {group.style === "checkbox" && (
                <div className="flex flex-col gap-2 type-small text-ink">
                  {group.options.map((o) => (
                    <label key={o.tag} className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        name="tags"
                        value={o.tag}
                        defaultChecked={checked.has(o.tag)}
                        className="size-4 accent-maroon"
                      />
                      {o.label}
                    </label>
                  ))}
                </div>
              )}
              {group.style === "swatch" && (
                <div className="grid grid-cols-4 gap-2.5 text-center text-[9px] leading-[13.5px] text-cocoa-500">
                  {group.options.map((o) => (
                    <label key={o.tag} className="flex cursor-pointer flex-col items-center gap-1">
                      <input
                        type="checkbox"
                        name="tags"
                        value={o.tag}
                        defaultChecked={checked.has(o.tag)}
                        className="peer sr-only"
                      />
                      <span
                        style={{ backgroundColor: o.swatch }}
                        className="flex size-7 items-center justify-center rounded-xl shadow-xs ring-1 ring-blush-200 peer-checked:ring-2 peer-checked:ring-ink peer-checked:ring-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-dusty-rose"
                      />
                      {o.label}
                    </label>
                  ))}
                </div>
              )}
              {group.style === "pill" && (
                <div className="flex flex-wrap gap-2 text-label font-bold">
                  {group.options.map((o) => (
                    <label key={o.tag} className="cursor-pointer">
                      <input
                        type="checkbox"
                        name="tags"
                        value={o.tag}
                        defaultChecked={checked.has(o.tag)}
                        className="peer sr-only"
                      />
                      <span className="block rounded-sm bg-blush-200 px-2.5 py-1.5 text-ink hover:bg-blush-300 peer-checked:bg-maroon peer-checked:text-sand-100 peer-focus-visible:outline-2 peer-focus-visible:outline-dusty-rose">
                        {o.label}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </Group>
          ))}

        {/* Price range */}
        <Group
          id="price"
          title="Price range"
          extra={<p className="type-price text-crimson">{noLimit ? "Any price" : `Up to ${formatPrice(maxPrice)}`}</p>}
        >
          <div className="flex flex-col gap-3 pt-3">
            <label htmlFor="filter-price-max" className="sr-only">
              Maximum price
            </label>
            <input
              id="filter-price-max"
              type="range"
              // Only sent when below the top of the slider, which means "no limit".
              name={noLimit ? undefined : "maxPrice"}
              min={PRICE_SLIDER.min}
              max={PRICE_SLIDER.max}
              step={PRICE_SLIDER.step}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="h-1.5 w-full cursor-pointer accent-maroon"
            />
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="rounded-xs bg-blush-100 px-2.5 py-1 text-cocoa-700">
                {formatPrice(PRICE_SLIDER.min)}
              </span>
              <span className="text-cocoa-500">to</span>
              <span className="rounded-xs bg-maroon px-2.5 py-1 text-sand-100">
                {noLimit ? `${formatPrice(PRICE_SLIDER.max)}+` : formatPrice(maxPrice)}
              </span>
            </div>
          </div>
        </Group>

        {/* Availability */}
        <label className="flex items-center gap-2.5 rounded-lg bg-white p-5 type-small font-medium text-ink drop-shadow-xs">
          <input
            type="checkbox"
            name="availability"
            value="AVAILABLE"
            defaultChecked={selected.availableOnly}
            className="size-4 accent-maroon"
          />
          Available now only
        </label>

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-2">
          <button
            type="submit"
            className="rounded-sm bg-maroon py-3 text-small leading-4 font-bold tracking-widest text-sand-100 uppercase shadow-md transition-colors hover:bg-ink"
          >
            Apply filters
          </button>
          <Link
            href={basePath}
            className="rounded-sm bg-blush-200 py-2 text-center type-button text-khaki-700 transition-colors hover:bg-blush-300"
          >
            Reset all
          </Link>
        </div>
      </form>
    </aside>
  );
}
