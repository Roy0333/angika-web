import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContentBanner } from "@/components/store/layout/ContentBanner";
import { ShopRibbon } from "@/components/store/shop/ShopRibbon";
import { ShopGuarantees } from "@/components/store/shop/ShopGuarantees";
import { ShopResults, ShopResultsSkeleton } from "@/components/store/shop/ShopResults";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop handloom sarees and kurtis from Bengal's weaver clusters.",
};

/**
 * Shop page ("/products") from Figma "ANGIKA - Shop Collections" (node 615:2172).
 * Banner from content "shop.banner"; search, filters, sort and pagination read the URL inside <Suspense>
 * (ShopResults) and list published products from lib/db/products.ts (SOP §11).
 */
export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <>
      <ContentBanner contentKey="shop.banner" headingId="shop-heading" crumb="Shop">
        <p className="pb-2.5 type-eyebrow text-sand-200">Handloom provenance</p>
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href="/products?tags=tant"
              className="block rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              Phulia Tant
            </Link>
          </li>
          <li>
            <Link
              href="/products?tags=jamdani"
              className="block rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              Dhakai Jamdani
            </Link>
          </li>
          <li>
            <Link
              href="/products?tags=bishnupur%20silk"
              className="block rounded-full bg-sand-100 px-3.5 py-1.5 text-small leading-4 font-semibold text-ink transition-colors hover:bg-white"
            >
              Bishnupur Silk
            </Link>
          </li>
          <li>
            <Link
              href="/categories/kurtis?tags=kantha"
              className="block rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              Kantha Kurtis
            </Link>
          </li>
        </ul>
      </ContentBanner>
      <ShopRibbon />

      <div className="container-page flex flex-col gap-8 pt-10 pb-16">
        <Suspense fallback={<ShopResultsSkeleton />}>
          <ShopResults basePath="/products" searchParams={searchParams} />
        </Suspense>

        <ShopGuarantees />
      </div>
    </>
  );
}
