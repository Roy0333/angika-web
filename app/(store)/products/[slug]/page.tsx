import type { Metadata } from "next";
import { ProductGallery } from "@/components/store/product/ProductGallery";
import { ProductSummary } from "@/components/store/product/ProductSummary";
import { ProductDetails } from "@/components/store/product/ProductDetails";
import { BestsellersSection } from "@/components/store/home/BestsellersSection";

export const metadata: Metadata = {
  title: "Aparajita Neel Jamdani Saree",
  description: "Hand-woven Dhakai Jamdani saree in aparajita blue from Phulia looms. Order on WhatsApp.",
};

/**
 * Product details page ("/products/[slug]"): photo gallery with hover zoom, product summary with WhatsApp and
 * Add to cart buttons, details (description, material, care, delivery) and bestsellers.
 * Static UI (SOP §15.1): every slug shows the same hard-coded product, and the extra gallery photos are
 * placeholders from other products. Phase 7 reads the slug (inside <Suspense>), loads the product with
 * getPublishedProductBySlug(), calls notFound() when missing, adds generateMetadata and related products.
 */
export default function ProductDetailPage() {
  return (
    <>
      <section aria-label="Product" className="bg-blush-50">
        <div className="container-page grid grid-cols-1 items-start gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-14">
          <div className="lg:col-span-7">
            <ProductGallery
              images={[
                {
                  src: "/images/shop/aparajita-neel-jamdani.jpg",
                  alt: "Woman in an indigo Aparajita Neel Jamdani saree",
                },
                {
                  src: "/images/shop/nodi-tire-pastel-indigo.jpg",
                  alt: "Indigo saree draped while sitting by the river",
                },
                {
                  src: "/images/home/sarees/glantha-shefali-jamdani.jpg",
                  alt: "Close-up of jamdani butis woven into the saree",
                },
                {
                  src: "/images/home/sarees/boshonto-baul-tant.jpg",
                  alt: "Saree pallu with woven border",
                },
                {
                  src: "/images/shop/ganga-jamuna-border.jpg",
                  alt: "Saree border detail",
                },
              ]}
            />
          </div>
          <div className="lg:col-span-5">
            <ProductSummary />
          </div>
        </div>
      </section>

      <ProductDetails />
      <BestsellersSection />
    </>
  );
}
