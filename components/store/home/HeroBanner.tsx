import Image from "next/image";
import Link from "next/link";
import { AlponaBackground } from "@/components/shared/AlponaBackground";

import { getContent } from "@/lib/db/content";

/**
 * Home hero banner from Figma "ANGIKA - Home" → Section 1: Hero Banner (node 1:770).
 * Text, counters, links, image and marquee come from content "home.hero" (edited in the admin app, SOP §8.7);
 * empty optional fields are hidden.
 */

export async function HeroBanner() {
  const hero = await getContent("home.hero");
  const marqueeItems = hero.marquee;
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
          {hero.chip && (
            <p className="chip">
              <span aria-hidden className="size-2 rounded-xl bg-coral" />
              {hero.chip}
            </p>
          )}

          <div className="flex flex-col gap-3">
            {hero.kicker && <p className="type-kicker text-sand-200">{hero.kicker}</p>}
            <h1 id="hero-heading" className="type-display text-blush-50">
              {hero.title}{" "}
              {hero.titleHighlight && <span className="font-semibold text-sand-100 italic">{hero.titleHighlight}</span>}
            </h1>
          </div>

          {hero.description && <p className="max-w-xl type-lead text-blush-300">{hero.description}</p>}

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link href={hero.primaryCta.href} className="btn-cream">
              {hero.primaryCta.label}
              <Image src="/icons/home/arrow-dark.svg" alt="" width={18} height={18} />
            </Link>
            <Link href={hero.secondaryCta.href} className="btn-outline-gold">
              {hero.secondaryCta.label}
              <Image src="/icons/home/arrow-light.svg" alt="" width={18} height={18} />
            </Link>
          </div>

          <dl className="grid w-full max-w-md grid-cols-3 gap-6 pt-8">
            {hero.counters.map((c) => (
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
                src={hero.image.url}
                alt={hero.image.alt}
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
                {hero.imageLabel && <span className="type-label text-khaki-700">{hero.imageLabel}</span>}
                {hero.imageCaption && <span className="type-title text-ink">{hero.imageCaption}</span>}
              </figcaption>
            </div>

            {/* Tilted sticker, overlapping the card's top-right corner */}
            <p className="absolute -top-4 -right-3.5 flex rotate-6 flex-col items-center rounded-xl bg-oxblood px-4 py-3 text-center text-blush-50 shadow-lg">
              {hero.stickerTop && <span className="type-eyebrow">{hero.stickerTop}</span>}
              {hero.stickerBottom && (
                <span className="font-display text-small leading-[1.25] font-semibold italic">{hero.stickerBottom}</span>
              )}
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
