import Image from "next/image";
import { ProductCard } from "@/components/store/products/ProductCard";
import { CardSlider } from "@/components/shared/CardSlider";

/**
 * Home "Bor-Approved Bestsellers" section from Figma "ANGIKA - Home" → Section 3 (node 1:875).
 * Static UI (SOP §15.1): six hard-coded products in a Swiper slider (CardSlider), moved by the arrows here.
 */
export function BestsellersSection() {
  return (
    <section aria-labelledby="bestsellers-heading" className="bg-blush-100 section-y">
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <p className="flex items-center gap-2 type-eyebrow text-coral">
              <Image src="/icons/home/sparkle.svg" alt="" width={20} height={20} />
              The crowd favorites
            </p>
            <h2 id="bestsellers-heading" className="pt-1 type-h2 text-ink">
              Bor-Approved Bestsellers
            </h2>
            <p className="type-body leading-[22px] text-cocoa-700">
              The drops running out fastest before Shashthi morning.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous products" className="bestsellers-prev btn-icon">
              <Image src="/icons/home/chevron-left.svg" alt="" width={20} height={20} />
            </button>
            <button type="button" aria-label="Next products" className="bestsellers-next btn-icon">
              <Image src="/icons/home/chevron-right.svg" alt="" width={20} height={20} />
            </button>
          </div>
        </div>

        <CardSlider prevEl=".bestsellers-prev" nextEl=".bestsellers-next" label="Bestseller products">
          <ProductCard />
          <ProductCard
            href="/products/phulia-tant-traditional-laal-paar"
            image="/images/shop/phulia-tant-laal-paar.jpg"
            imageAlt="Woman in a white Phulia Tant saree with red border at a Puja pandal"
            tag="Puja hit"
            label="Tant Saree"
            rating={{ value: "5.0", count: 95 }}
            title="Phulia Tant Traditional Laal-Paar Saree"
            price="₹2,199"
            compareAtPrice="₹2,800"
          />
          <ProductCard
            href="/products/sonartari-golden-silk-kurti"
            image="/images/shop/sonartari-golden-silk-kurti.jpg"
            imageAlt="Woman in a mustard Sonartari silk kurti in a courtyard"
            tag="Trending ✦"
            label="Fusion Kurti"
            rating={{ value: "4.8", count: 32 }}
            title="Sonartari Golden Silk Kurti"
            price="₹1,850"
            compareAtPrice="₹2,200"
          />
          <ProductCard
            href="/products/kashful-white-mulmul-saree"
            image="/images/shop/kashful-white-mulmul.jpg"
            imageAlt="Woman in a white mulmul saree in a field of kash flowers"
            tag="Bou-ready"
            label="Mulmul Saree"
            rating={{ value: "4.7", count: 27 }}
            title="Kashful White Mulmul Saree"
            price="₹3,250"
            compareAtPrice="₹3,999"
          />
          <ProductCard
            href="/products/adda-chic-short-angrakha-kurti"
            image="/images/shop/adda-chic-angrakha-kurti.jpg"
            imageAlt="Friends laughing on college steps, one in a rust Angrakha kurti"
            tag="Campus pick"
            label="Campus Ready"
            rating={{ value: "4.9", count: 61 }}
            title="Adda-Chic Short Angrakha Kurti"
            price="₹1,499"
            compareAtPrice="₹1,999"
          />
          <ProductCard
            href="/products/bishnupur-baluchari-saree"
            image="/images/shop/bishnupur-baluchari.jpg"
            imageAlt="Close-up of a maroon Baluchari silk saree with gold motifs"
            tag="Artisan weave"
            label="Baluchari Heritage"
            rating={{ value: "5.0", count: 18 }}
            title="Bishnupur Baluchari Silk Saree"
            price="₹6,800"
            compareAtPrice="₹8,500"
          />
        </CardSlider>
      </div>
    </section>
  );
}
