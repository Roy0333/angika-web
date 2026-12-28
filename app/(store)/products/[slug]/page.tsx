import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedProductBySlug, getRelatedProducts } from "@/lib/db/products";
import { getSiteSettings, getWhatsAppNumber } from "@/lib/db/settings";
import { ProductGallery } from "@/components/store/product/ProductGallery";
import { ProductSummary } from "@/components/store/product/ProductSummary";
import { ProductDetails } from "@/components/store/product/ProductDetails";
import { ProductSliderSection } from "@/components/store/products/ProductSliderSection";
import { BestsellersSection } from "@/components/store/home/BestsellersSection";

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getPublishedProductBySlug((await params).slug);
  if (!product) return { title: "Product not found" };
  const image = product.images[0];
  return {
    title: product.name,
    description: product.shortDescription ?? `${product.name} by Angika. Order on WhatsApp.`,
    openGraph: image ? { images: [{ url: image.imageUrl, alt: image.altText ?? product.name }] } : undefined,
  };
}

/**
 * Product details page ("/products/[slug]"): photo gallery with hover zoom, product summary with WhatsApp and
 * Add to cart buttons, details (description, specs, care, delivery) and related products (same category), or the
 * bestsellers when there are none. Only published products are shown; anything else is a 404 (SOP §11).
 */
export default function ProductDetailPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);
  if (!product) notFound();

  const [settings, whatsappNumber, related] = await Promise.all([
    getSiteSettings(),
    getWhatsAppNumber(),
    getRelatedProducts(product.id, product.category?.id ?? null, 8),
  ]);

  return (
    <>
      <section aria-label="Product" className="bg-blush-50">
        <div className="container-page grid grid-cols-1 items-start gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-14">
          <div className="lg:col-span-7">
            <ProductGallery
              images={product.images.map((image) => ({ src: image.imageUrl, alt: image.altText ?? product.name }))}
            />
          </div>
          <div className="lg:col-span-5">
            <ProductSummary product={product} whatsappNumber={whatsappNumber} deliveryNote={settings.deliveryNote} />
          </div>
        </div>
      </section>

      <ProductDetails product={product} deliveryNote={settings.deliveryNote} />

      {related.length > 0 ? (
        <ProductSliderSection
          id="related"
          eyebrow="Pairs beautifully"
          title="You May Also Like"
          products={related}
          whatsappNumber={whatsappNumber}
          label="Related products"
        />
      ) : (
        <BestsellersSection />
      )}
    </>
  );
}

function ProductSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading product" className="bg-blush-50">
      <div className="container-page grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-14">
        <div className="aspect-[4/5] animate-pulse rounded-2xl bg-blush-200 lg:col-span-7" />
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="h-4 w-40 animate-pulse rounded bg-blush-200" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-blush-200" />
          <div className="h-8 w-32 animate-pulse rounded bg-blush-200" />
          <div className="h-24 animate-pulse rounded bg-blush-100" />
          <div className="h-14 animate-pulse rounded-lg bg-blush-200" />
        </div>
      </div>
    </section>
  );
}
