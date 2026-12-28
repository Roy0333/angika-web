import type { Metadata } from "next";
import { getContent, getPlacementProducts } from "@/lib/db/content";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ContentBanner } from "@/components/store/layout/ContentBanner";
import { WeddingServices } from "@/components/store/exclusive/WeddingServices";
import { ProductCard } from "@/components/store/products/ProductCard";
import { ShopGuarantees } from "@/components/store/shop/ShopGuarantees";

export const metadata: Metadata = {
  title: "Exclusive",
  description:
    "Personalised Bengali wedding pieces by Angika: hand-painted biyer piri, gach kouto, customised panjabi and alpona at your home.",
};

const whatsappCta =
  "btn rounded-md bg-sand-100 px-6 py-3 text-ink hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_28px_-10px_rgb(0_0_0/0.5)]";

/**
 * Exclusive page ("/exclusive"): personalised Bengali wedding pieces, then the admin's hand-picked
 * EXCLUSIVE_TOP_SELLING products. Banner, services intro and headings are editable content (SOP §8.7).
 * There is no Figma frame for it; it reuses the Shop page layout and components.
 */
export default async function ExclusivePage() {
  const [topSelling, products, whatsappNumber] = await Promise.all([
    getContent("exclusive.topSelling"),
    getPlacementProducts("EXCLUSIVE_TOP_SELLING"),
    getWhatsAppNumber(),
  ]);
  const planUrl = buildWhatsAppUrl(whatsappNumber, "Hello, I'd like to plan personalised wedding pieces.");

  return (
    <>
      <ContentBanner contentKey="exclusive.banner" headingId="exclusive-heading" crumb="Exclusive">
        {planUrl && (
          <a href={planUrl} target="_blank" rel="noopener noreferrer" className={whatsappCta}>
            Plan your wedding pieces
            <span className="sr-only">on WhatsApp (opens in a new tab)</span>
          </a>
        )}
      </ContentBanner>

      <WeddingServices />

      <div className="container-page flex flex-col gap-8 pt-14 pb-16">
        {products.length > 0 && (
          <>
            <div className="flex flex-col gap-1">
              {topSelling.eyebrow && <p className="type-eyebrow text-coral">{topSelling.eyebrow}</p>}
              <h2 className="type-h2 text-ink">{topSelling.title}</h2>
              {topSelling.description && <p className="type-body text-cocoa-700">{topSelling.description}</p>}
            </div>

            <section aria-label="Top selling products" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
              ))}
            </section>
          </>
        )}

        <ShopGuarantees />
      </div>
    </>
  );
}
