import type { Metadata } from "next";
import { PageBanner } from "@/components/store/layout/PageBanner";
import { WeddingServices } from "@/components/store/exclusive/WeddingServices";
import { ProductCard } from "@/components/store/products/ProductCard";
import { ShopToolbar } from "@/components/store/shop/ShopToolbar";
import { ShopPagination } from "@/components/store/shop/ShopPagination";
import { ShopGuarantees } from "@/components/store/shop/ShopGuarantees";

export const metadata: Metadata = {
  title: "Exclusive",
  description:
    "Personalised Bengali wedding pieces by Angika: hand-painted biyer piri, gach kouto, customised panjabi and alpona at your home.",
};

const whatsappCta =
  "btn rounded-md bg-sand-100 px-6 py-3 text-ink hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_28px_-10px_rgb(0_0_0/0.5)]";

/**
 * Exclusive page ("/exclusive"): personalised Bengali wedding pieces, then a grid of top-selling products.
 * There is no Figma frame for it yet; it reuses the Shop page layout and components.
 * Static UI (SOP §15.1): all content is hard-coded; sorting and pagination are not wired up.
 */
export default function ExclusivePage() {
  return (
    <>
      <PageBanner
        headingId="exclusive-heading"
        crumb="Exclusive"
        eyebrow="Bespoke wedding atelier"
        title={
          <>
            Made for Your <span className="font-semibold text-sand-100 italic">Biye</span>
          </>
        }
        description="Personalised Bengali wedding pieces, hand-made by our artisans: biyer piri, gach kouto, customised panjabi and alpona painted at your home."
        primaryImage={{
          src: "/images/shop/kashful-white-mulmul.jpg",
          alt: "Woman in a white mulmul saree in a field of kash flowers",
        }}
        secondaryImage={{
          src: "/images/home/sarees/katha-chitro-baluchari.jpg",
          alt: "Baluchari silk saree with woven story motifs",
        }}
      >
        <a
          href="https://wa.me/916295351954?text=Hello%2C%20I%27d%20like%20to%20plan%20personalised%20wedding%20pieces."
          target="_blank"
          rel="noopener noreferrer"
          className={whatsappCta}
        >
          Plan your wedding pieces
          <span className="sr-only">on WhatsApp (opens in a new tab)</span>
        </a>
      </PageBanner>

      <WeddingServices />

      <div className="container-page flex flex-col gap-8 pt-14 pb-16">
        <div className="flex flex-col gap-1">
          <p className="type-eyebrow text-coral">Most loved</p>
          <h2 className="type-h2 text-ink">Top Selling</h2>
          <p className="type-body text-cocoa-700">The sarees and kurtis our customers reorder most.</p>
        </div>

        <ShopToolbar />

        <div className="flex flex-col gap-12">
          <section aria-label="Top selling products" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ProductCard
              href="/products/aparajita-neel-jamdani-saree"
              image="/images/shop/aparajita-neel-jamdani.jpg"
              imageAlt="Woman in an indigo Aparajita Neel Jamdani saree"
              tag="Bestseller"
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
              tag="Top rated"
              provenance="Phulia loom"
              label="Tant Saree"
              rating={{ value: "5.0", count: 95 }}
              title="Phulia Tant Traditional Laal-Paar Saree"
              price="₹2,199"
              compareAtPrice="₹2,800"
              discount="21% off"
            />
            <ProductCard
              href="/products/adda-chic-short-angrakha-kurti"
              image="/images/shop/adda-chic-angrakha-kurti.jpg"
              imageAlt="Friends laughing on college steps, one in a rust Angrakha kurti"
              tag="Bestseller"
              provenance="Breathable cotton"
              label="Campus Ready"
              rating={{ value: "4.9", count: 61 }}
              title="Adda-Chic Short Angrakha Kurti"
              price="₹1,499"
              compareAtPrice="₹1,999"
              discount="25% off"
            />
            <ProductCard
              href="/products/kashful-white-mulmul-saree"
              image="/images/shop/kashful-white-mulmul.jpg"
              imageAlt="Woman in a white mulmul saree in a field of kash flowers"
              tag="Fan favourite"
              provenance="Pure mulmul"
              label="Mulmul Saree"
              rating={{ value: "4.7", count: 27 }}
              title="Kashful White Mulmul Saree"
              price="₹3,250"
              compareAtPrice="₹3,999"
              discount="18% off"
            />
            <ProductCard
              href="/products/nodi-tire-pastel-indigo-saree"
              image="/images/shop/nodi-tire-pastel-indigo.jpg"
              imageAlt="Woman in a pastel indigo saree sitting by the river"
              tag="Restocked"
              provenance="Handspun cotton"
              label="Everyday Drapes"
              rating={{ value: "4.6", count: 19 }}
              title="Nodi-Tire Pastel Indigo Saree"
              price="₹2,750"
              compareAtPrice="₹3,200"
              discount="14% off"
            />
          </section>

          <ShopPagination />
        </div>

        <ShopGuarantees />
      </div>
    </>
  );
}
