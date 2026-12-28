"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { SORT_OPTIONS } from "@/lib/shop-query";

/** Sort dropdown: changing it reloads the listing with ?sort=… (and back to page 1). */
export function SortSelect({ value, hrefs }: { value: string; hrefs: Record<string, string> }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="relative">
      <select
        id="shop-sort"
        name="sort"
        value={value}
        disabled={pending}
        onChange={(event) => {
          const href = hrefs[event.target.value];
          if (href) startTransition(() => router.push(href, { scroll: false }));
        }}
        className="appearance-none rounded-sm bg-white py-2 pr-20 pl-3 text-small leading-4 font-semibold text-ink shadow-xs focus-visible:outline-2 focus-visible:outline-dusty-rose disabled:opacity-60"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Image
        src="/icons/shop/chevron-down.svg"
        alt=""
        width={18}
        height={18}
        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2"
      />
    </div>
  );
}
