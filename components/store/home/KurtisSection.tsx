import Image from "next/image";
import Link from "next/link";
import { getContent, getPlacementProducts } from "@/lib/db/content";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { KurtiCard } from "@/components/store/products/KurtiCard";
import { FilterChips } from "@/components/store/home/FilterChips";

/**
 * Home "Kurtis for Every Mood" section from Figma "ANGIKA - Home" → Section 4: Kurtis Section (node 615:3230).
 * Text, mood chips and the "View all" link come from content "home.kurtis"; the four cards are the admin's
 * HOME_KURTIS list (SOP §8.7). Each chip opens the kurtis listing filtered by that tag. Hidden while empty.
 */
export async function KurtisSection() {
  const [content, products, whatsappNumber] = await Promise.all([
    getContent("home.kurtis"),
    getPlacementProducts("HOME_KURTIS"),
    getWhatsAppNumber(),
  ]);
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="kurtis-heading" className="section-y">
      <div className="container-page flex flex-col gap-10">
        {/* Heading, intro and mood chips */}
        <div className="flex flex-col items-center text-center">
          {content.eyebrow && <p className="pb-2 type-eyebrow text-coral">{content.eyebrow}</p>}
          <h2 id="kurtis-heading" className="type-h2 text-ink">
            {content.title}
          </h2>
          {content.description && (
            <p className="max-w-xl pt-2 type-body leading-5.5 text-cocoa-700">{content.description}</p>
          )}

          <FilterChips chips={content.chips} href={content.cta.href} label="Browse kurtis by mood" tone="blush" />
        </div>

        {/* Product grid with styling tips */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <KurtiCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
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
