import Image from "next/image";
import Link from "next/link";
import { getContent, getPlacementProducts } from "@/lib/db/content";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { SareeCard } from "@/components/store/products/SareeCard";
import { FilterChips } from "@/components/store/home/FilterChips";

/**
 * Home "Sarees That Tell Stories" section from Figma "ANGIKA - Home" → Section 5: Sarees Section (node 615:3323).
 * Text, weave chips and the "View all" link come from content "home.sarees"; the four cards are the admin's
 * HOME_SAREES list (SOP §8.7). Each chip opens the sarees listing filtered by that tag. Hidden while empty.
 */
export async function SareesSection() {
  const [content, products, whatsappNumber] = await Promise.all([
    getContent("home.sarees"),
    getPlacementProducts("HOME_SAREES"),
    getWhatsAppNumber(),
  ]);
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="sarees-heading" className="bg-blush-200 section-y">
      <div className="container-page flex flex-col gap-10">
        {/* Heading, intro and weave chips */}
        <div className="flex flex-col items-center text-center">
          {content.eyebrow && <p className="pb-2 type-eyebrow text-coral">{content.eyebrow}</p>}
          <h2 id="sarees-heading" className="type-h2 text-ink">
            {content.title}
          </h2>
          {content.description && (
            <p className="max-w-xl pt-2 type-body leading-5.5 text-cocoa-700">{content.description}</p>
          )}

          <FilterChips chips={content.chips} href={content.cta.href} label="Browse sarees by weave" tone="white" />
        </div>

        {/* Product grid with provenance */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <SareeCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
          ))}
        </div>

        {/* View all */}
        <div className="flex justify-center pt-2">
          <Link
            href={content.cta.href}
            className="flex items-center gap-2 border-b-2 border-sand-100 pb-1 type-button tracking-widest text-ink transition-colors hover:border-dusty-rose"
          >
            {content.cta.label}
            <Image src="/icons/home/arrow-dark.svg" alt="" width={18} height={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
