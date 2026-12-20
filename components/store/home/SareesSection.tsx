import Image from "next/image";
import Link from "next/link";
import { SareeCard } from "@/components/store/products/SareeCard";

/**
 * Home "Sarees That Tell Stories" section from Figma "ANGIKA - Home" → Section 5: Sarees Section (node 615:3323).
 * Static UI (SOP §15.1): weave chips, the four saree cards with provenance and all text are hard-coded.
 * The chips and "Drape it" buttons are not wired up yet; ordering goes through WhatsApp once the page is made dynamic.
 */
export function SareesSection() {
  return (
    <section aria-labelledby="sarees-heading" className="bg-blush-200 section-y">
      <div className="container-page flex flex-col gap-10">
        {/* Heading, intro and weave chips */}
        <div className="flex flex-col items-center text-center">
          <p className="pb-2 type-eyebrow text-coral">Heritage weave archive</p>
          <h2 id="sarees-heading" className="type-h2 text-ink">
            Sarees That Tell Stories / বারো হাত গল্প
          </h2>
          <p className="max-w-xl pt-2 type-body leading-5.5 text-cocoa-700">
            Twelve yards of unspoken poetry. Each drape holds the signature rhythm of artisan looms across the Bengal
            delta.
          </p>

          <div
            role="group"
            aria-label="Filter sarees by weave"
            className="flex flex-wrap items-center justify-center gap-2 pt-8"
          >
            <button
              type="button"
              aria-pressed="true"
              className="rounded-xl bg-ink px-4 py-2 text-small leading-4 font-semibold tracking-wide text-white drop-shadow-xs"
            >
              All Weaves
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-white px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-50"
            >
              Tant
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-white px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-50"
            >
              Jamdani
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-white px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-50"
            >
              Bishnupur Silk
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-white px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-50"
            >
              Baluchari
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-white px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-50"
            >
              Kantha Stitch
            </button>
          </div>
        </div>

        {/* 4-product grid with provenance */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <SareeCard
            href="/categories/sarees"
            image="/images/home/sarees/glantha-shefali-jamdani.jpg"
            imageAlt="Glantha Shefali Jamdani saree in blush pink"
            badge="Handwoven in Phulia"
            origin="Nadia District • Jamdani"
            title="Glantha Shefali Jamdani"
            description="Takes 22 days of manual loom shuttle labor with 100-count combed cotton."
            price="₹4,600"
          />
          <SareeCard
            href="/categories/sarees"
            image="/images/home/sarees/boshonto-baul-tant.jpg"
            imageAlt="Boshonto Baul Tant saree in mustard with black border"
            badge="Artisans of Dhaniakhali"
            origin="Hooghly District • Tant"
            title="Boshonto Baul Tant"
            description="Stiff breathable weave that softens organically after the first gentle rice wash."
            price="₹2,850"
          />
          <SareeCard
            href="/categories/sarees"
            image="/images/home/sarees/mayurpankhi-bishnupur-silk.jpg"
            imageAlt="Mayurpankhi Bishnupur Silk saree in purple and gold"
            badge="Silk Mark Certified"
            origin="Bankura • Mulberry Silk"
            title="Mayurpankhi Bishnupur Silk"
            description="Featherlight pure mulberry silk that glides across shoulders effortlessly."
            price="₹6,900"
          />
          <SareeCard
            href="/categories/sarees"
            image="/images/home/sarees/katha-chitro-baluchari.jpg"
            imageAlt="Katha-Chitro Baluchari silk saree in rust with narrative motifs"
            badge="Baluchar Heritage Guild"
            origin="Murshidabad • Baluchari"
            title="Katha-Chitro Baluchari"
            description="Narrative jacquard silk depicting centuries of folk lore, woven for milestone celebrations."
            price="₹8,499"
          />
        </div>

        {/* View all */}
        <div className="flex justify-center pt-2">
          <Link
            href="/categories/sarees"
            className="flex items-center gap-2 border-b-2 border-sand-100 pb-1 type-button tracking-widest text-ink transition-colors hover:border-dusty-rose"
          >
            View all sarees
            <Image src="/icons/home/arrow-dark.svg" alt="" width={18} height={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
