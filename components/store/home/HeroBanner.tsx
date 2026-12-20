import Image from "next/image";
import Link from "next/link";
import { AlponaBackground } from "@/components/shared/AlponaBackground";

/**
 * Home hero banner from Figma "ANGIKA - Home" → Section 1: Hero Banner (node 1:770).
 * Static UI (SOP §15.1): all text, numbers and the image are hard-coded.
 */

const marqueeItems = [
  "✦ Bengali handloom",
  "✦ Puja special",
  "✦ Bor-approved drapes",
  "✦ Tant & Jamdani",
  "✦ Zero hassle drapes",
];

const counters = [
  { value: "850+", label: "Weaver Families" },
  { value: "100%", label: "Pure Bengal Looms" },
  { value: "4.9★", label: "Gen Z Bou Rating" },
];

export function HeroBanner() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-maroon">
      <div aria-hidden className="absolute -top-40 -left-32 -z-10 size-[32rem] rounded-full bg-coral/20 blur-[120px]" />
      <div aria-hidden className="absolute top-1/3 -right-40 -z-10 size-[30rem] rounded-full bg-gold/15 blur-[120px]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] mask-l-from-30% bg-size-[22px_22px]"
      />
      {/* Bengali alpona drawing itself, centred behind the hero */}
      <AlponaBackground className="absolute top-1/2 left-1/2 -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 text-white/30 sm:size-[50rem] lg:size-[56rem]" />
      <div className="container-page grid items-center gap-12 section-y-hero lg:grid-cols-12">
        {/* Left: copy, CTAs, counters */}
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <p className="chip">
            <span aria-hidden className="size-2 rounded-xl bg-coral" />
            নতুন আগমন ✦ New drops
          </p>

          <div className="flex flex-col gap-3">
            <p className="type-kicker text-sand-200">Autumn / Festive Drop &apos;25</p>
            <h1 id="hero-heading" className="type-display text-blush-50">
              Bou Mode: <span className="font-semibold text-sand-100 italic">On</span>
            </h1>
          </div>

          <p className="max-w-xl type-lead text-blush-300">
            Handpicked sarees &amp; kurtis for the modern Bengali girl. Traditional weaves meets unapologetic Gen Z
            drip, crafted for pandal trails and sunlit rooftop addas.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link href="/categories/sarees" className="btn-cream">
              Shop sarees
              <Image src="/icons/home/arrow-dark.svg" alt="" width={18} height={18} />
            </Link>
            <Link href="/categories/kurtis" className="btn-outline-gold">
              Shop kurtis
              <Image src="/icons/home/arrow-light.svg" alt="" width={18} height={18} />
            </Link>
          </div>

          <dl className="grid w-full max-w-md grid-cols-3 gap-6 pt-8">
            {counters.map((c) => (
              <div key={c.label} className="flex flex-col gap-[7.5px]">
                <dt className="sr-only">{c.label}</dt>
                <dd className="type-stat text-blush-50">{c.value}</dd>
                <dd aria-hidden className="type-small text-sand-200">
                  {c.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: editorial look card */}
        <div className="flex justify-center lg:col-span-5">
          <figure className="group relative w-full max-w-md">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-4 ring-white/10">
              <Image
                src="/images/home/hero-look-of-the-week.jpg"
                alt="Model in a Phulia Chanderi saree, Bor Edition"
                fill
                priority
                sizes="(min-width: 1024px) 448px, (min-width: 448px) 448px, 100vw"
                className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-ink via-ink/0 via-50% to-ink/0 opacity-60"
              />

              <figcaption className="absolute inset-x-6 bottom-6 flex flex-col gap-0.5 rounded-lg bg-blush-50/90 p-4 shadow-md ring-1 ring-white/60 backdrop-blur-md">
                <span className="type-label text-khaki-700">Look of the week</span>
                <span className="type-title text-ink">Phulia Chanderi • Bor Edition</span>
              </figcaption>
            </div>

            {/* Tilted sticker, overlapping the card's top-right corner */}
            <p className="absolute -top-4 -right-3.5 flex rotate-6 flex-col items-center rounded-xl bg-oxblood px-4 py-3 text-center text-blush-50 shadow-lg">
              <span className="type-eyebrow">PUJO &apos;25</span>
              <span className="font-display text-small leading-[1.25] font-semibold italic">Exclusive</span>
            </p>
          </figure>
        </div>
      </div>

      {/* Continuous marquee ribbon */}
      <div className="overflow-hidden bg-oxblood py-3 inset-shadow-sm">
        <ul aria-label="Highlights" data-scroll-boost="6" className="flex w-max animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= marqueeItems.length}
              className="pr-8 type-marquee whitespace-nowrap text-blush-50"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
