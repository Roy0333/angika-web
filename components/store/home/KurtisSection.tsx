import Image from "next/image";
import Link from "next/link";
import { KurtiCard } from "@/components/store/products/KurtiCard";

/**
 * Home "Kurtis for Every Mood" section from Figma "ANGIKA - Home" → Section 4: Kurtis Section (node 615:3230).
 * Static UI (SOP §15.1): mood chips, the four kurti cards and all text are hard-coded.
 * The chips and "Add" buttons are not wired up yet; ordering goes through WhatsApp once the page is made dynamic.
 */
export function KurtisSection() {
  return (
    <section aria-labelledby="kurtis-heading" className="section-y">
      <div className="container-page flex flex-col gap-10">
        {/* Heading, intro and mood chips */}
        <div className="flex flex-col items-center text-center">
          <p className="pb-2 type-eyebrow text-coral">Modern silhouettes</p>
          <h2 id="kurtis-heading" className="type-h2 text-ink">
            Kurtis for Every Mood / মেজাজ
          </h2>
          <p className="max-w-xl pt-2 type-body leading-5.5 text-cocoa-700">
            From Coffee House debates to air-conditioned boardrooms—breezy cuts tailored for 35°C humidity with
            effortless chic.
          </p>

          <div
            role="group"
            aria-label="Filter kurtis by mood"
            className="flex flex-wrap items-center justify-center gap-2.5 pt-8"
          >
            <button
              type="button"
              aria-pressed="true"
              className="rounded-xl bg-ink px-4 py-2 text-small leading-4 font-semibold tracking-wide text-white drop-shadow-xs"
            >
              All Moods
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-blush-200 px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-300"
            >
              College Adda
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-blush-200 px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-300"
            >
              Office Ready
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-blush-200 px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-300"
            >
              Festive Glow
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="rounded-xl bg-blush-200 px-4 py-2 text-small leading-4 font-semibold tracking-wide text-ink transition-colors hover:bg-blush-300"
            >
              Everyday Chic
            </button>
          </div>
        </div>

        {/* 4-product grid with styling tips */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <KurtiCard
            href="/categories/kurtis"
            image="/images/home/kurtis/nirobota-pine.jpg"
            imageAlt="Nirobota Pine Kurti in deep green cotton"
            mood="Office ready"
            title="Nirobota Pine Kurti"
            styleTip="Pair with off-white cigarette pants and tan loafers."
            price="₹1,499"
          />
          <KurtiCard
            href="/categories/kurtis"
            image="/images/home/kurtis/golap-bari-flared.jpg"
            imageAlt="Golap-Bari Flared Kurti in red block print"
            mood="Festive glow"
            title="Golap-Bari Flared Kurti"
            styleTip="Layer with chunky silver bangles & juttis."
            price="₹1,899"
          />
          <KurtiCard
            href="/categories/kurtis"
            image="/images/home/kurtis/chhayanat-sunshine.jpg"
            imageAlt="Chhayanat Sunshine Kurti in mustard yellow"
            mood="College adda"
            title="Chhayanat Sunshine Kurti"
            styleTip="Throw over wide-leg vintage denims & canvas sneakers."
            price="₹1,199"
          />
          <KurtiCard
            href="/categories/kurtis"
            image="/images/home/kurtis/boipara-tunic.jpg"
            imageAlt="Boipara Asymmetric Tunic in off-white"
            mood="Everyday chic"
            title="Boipara Asymmetric Tunic"
            styleTip="Minimal brass hoops and a leather book satchel."
            price="₹1,550"
          />
        </div>

        {/* View all */}
        <div className="flex justify-center pt-2">
          <Link
            href="/categories/kurtis"
            className="flex items-center gap-2 border-b-2 border-sand-100 pb-1 type-button tracking-widest text-ink transition-colors hover:border-dusty-rose"
          >
            View all kurtis
            <Image src="/icons/home/arrow-dark.svg" alt="" width={18} height={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
