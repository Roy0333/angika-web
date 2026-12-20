import type { Metadata } from "next";
import { ProductCard } from "@/components/store/products/ProductCard";
import Link from "next/link";
import { PageBanner } from "@/components/store/layout/PageBanner";
import { ShopRibbon } from "@/components/store/shop/ShopRibbon";
import { ShopToolbar } from "@/components/store/shop/ShopToolbar";
import { ShopFilters } from "@/components/store/shop/ShopFilters";
import { ShopPagination } from "@/components/store/shop/ShopPagination";
import { ShopGuarantees } from "@/components/store/shop/ShopGuarantees";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop handloom sarees and kurtis from Bengal's weaver clusters.",
};

/**
 * Shop page ("/products") from Figma "ANGIKA - Shop Collections" (node 615:2172).
 * Rendered inside app/(store)/layout.tsx, so the header and footer come from there.
 * Static UI (SOP §15.1): the 9 products, filters and pagination are hard-coded. Phase 7 replaces them with
 * search, filters and pagination from lib/db/products.ts.
 */
export default function ProductsPage() {
  return (
    <>
      <PageBanner
        headingId="shop-heading"
        crumb="Shop"
        eyebrow="Autumn • Puja 2025 live"
        title={
          <>
            Shop the <span className="font-semibold text-sand-100 italic">Collection</span>
          </>
        }
        description="Curated Bengal weaves, festive sarees, and easy-breezy daily kurtis crafted for Gen Z icons. From historic Dhakai looms to coffee-shop addas."
        primaryImage={{
          src: "/images/shop/phulia-tant-laal-paar.jpg",
          alt: "Woman in a white Phulia Tant saree with red border at a Puja pandal",
        }}
        secondaryImage={{
          src: "/images/shop/bishnupur-baluchari.jpg",
          alt: "Close-up of a maroon Baluchari silk saree with gold motifs",
        }}
      >
        <p className="pb-2.5 type-eyebrow text-sand-200">Handloom provenance</p>
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href="/categories/sarees"
              className="block rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              Phulia Tant
            </Link>
          </li>
          <li>
            <Link
              href="/categories/sarees"
              className="block rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              Dhakai Jamdani
            </Link>
          </li>
          <li>
            <Link
              href="/categories/sarees"
              className="block rounded-full bg-sand-100 px-3.5 py-1.5 text-small leading-4 font-semibold text-ink transition-colors hover:bg-white"
            >
              Bishnupur Silk
            </Link>
          </li>
          <li>
            <Link
              href="/categories/kurtis"
              className="block rounded-full bg-white/10 px-3.5 py-1.5 text-small leading-4 font-medium text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              Kantha Kurtis
            </Link>
          </li>
        </ul>
      </PageBanner>
      <ShopRibbon />

      <div className="container-page flex flex-col gap-8 pt-10 pb-16">
        <ShopToolbar />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[288px_1fr]">
          <ShopFilters />

          <div className="flex flex-col gap-12">
            <section aria-label="Products" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <ProductCard
                href="/products/aparajita-neel-jamdani-saree"
                image="/images/shop/aparajita-neel-jamdani.jpg"
                imageAlt="Woman in an indigo Aparajita Neel Jamdani saree"
                tag="Bor-approved ✦"
                provenance="Phulia handloom"
                label="Dhakai Jamdani"
                rating={{ value: "4.9", count: 48 }}
                title="Aparajita Neel Jamdani Saree"
                price="₹4,499"
                compareAtPrice="₹5,999"
                discount="25% off"
              />
              <ProductCard
                href="/products/sonartari-golden-silk-kurti"
                image="/images/shop/sonartari-golden-silk-kurti.jpg"
                imageAlt="Woman in a mustard Sonartari silk kurti in a courtyard"
                tag="Trending ✦"
                provenance="Raw silk blend"
                label="Fusion Kurti"
                rating={{ value: "4.8", count: 32 }}
                title="Sonartari Golden Silk Kurti"
                price="₹1,850"
                compareAtPrice="₹2,200"
                discount="16% off"
              />
              <ProductCard
                href="/products/phulia-tant-traditional-laal-paar"
                image="/images/shop/phulia-tant-laal-paar.jpg"
                imageAlt="Woman in a white Phulia Tant saree with red border at a Puja pandal"
                tag="Puja hit"
                provenance="Phulia loom"
                label="Tant Saree"
                rating={{ value: "5.0", count: 95 }}
                title="Phulia Tant Traditional Laal-Paar Saree"
                price="₹2,199"
                compareAtPrice="₹2,800"
                discount="21% off"
              />
              <ProductCard
                href="/products/kashful-white-mulmul-saree"
                image="/images/shop/kashful-white-mulmul.jpg"
                imageAlt="Woman in a white mulmul saree in a field of kash flowers"
                tag="Bou-ready"
                provenance="Pure mulmul"
                label="Mulmul Saree"
                rating={{ value: "4.7", count: 27 }}
                title="Kashful White Mulmul Saree"
                price="₹3,250"
                compareAtPrice="₹3,999"
                discount="18% off"
              />
              <ProductCard
                href="/products/adda-chic-short-angrakha-kurti"
                image="/images/shop/adda-chic-angrakha-kurti.jpg"
                imageAlt="Friends laughing on college steps, one in a rust Angrakha kurti"
                tag=""
                provenance="Breathable cotton"
                label="Campus Ready"
                rating={{ value: "4.9", count: 61 }}
                title="Adda-Chic Short Angrakha Kurti"
                price="₹1,499"
                compareAtPrice="₹1,999"
                discount="25% off"
              />
              <ProductCard
                href="/products/bishnupur-baluchari-saree"
                image="/images/shop/bishnupur-baluchari.jpg"
                imageAlt="Close-up of a maroon Baluchari silk saree with gold motifs"
                tag="Artisan weave"
                provenance="Bishnupur silk"
                label="Baluchari Heritage"
                rating={{ value: "5.0", count: 18 }}
                title="Bishnupur Baluchari Silk Saree"
                price="₹6,800"
                compareAtPrice="₹8,500"
                discount="20% off"
              />
              <ProductCard
                href="/products/nodi-tire-pastel-indigo-saree"
                image="/images/shop/nodi-tire-pastel-indigo.jpg"
                imageAlt="Woman in a pastel indigo saree sitting by the river"
                tag=""
                provenance="Handspun cotton"
                label="Everyday Drapes"
                rating={{ value: "4.6", count: 19 }}
                title="Nodi-Tire Pastel Indigo Saree"
                price="₹2,750"
                compareAtPrice="₹3,200"
                discount="14% off"
              />
              <ProductCard
                href="/products/festive-anarkali-kurti"
                image="/images/shop/festive-anarkali-kurti.jpg"
                imageAlt="Woman twirling in a cream Anarkali kurti with a kantha yoke"
                tag=""
                provenance="Hand kantha yoke"
                label="Kantha Stitch"
                rating={{ value: "4.8", count: 42 }}
                title="Festive Anarkali Kurti with Kantha Yoke"
                price="₹2,399"
                compareAtPrice="₹2,999"
                discount="20% off"
              />
              <ProductCard
                href="/products/ganga-jamuna-border-saree"
                image="/images/shop/ganga-jamuna-border.jpg"
                imageAlt="Woman in a cream saree with a green and red Ganga-Jamuna border"
                tag="Limited edition"
                provenance="Ganga Jamuna weave"
                label="Artisan Special"
                rating={{ value: "4.9", count: 53 }}
                title="Ganga-Jamuna Border Saree"
                price="₹3,899"
                compareAtPrice="₹4,600"
                discount="15% off"
              />
            </section>

            <ShopPagination />
          </div>
        </div>

        <ShopGuarantees />
      </div>
    </>
  );
}
