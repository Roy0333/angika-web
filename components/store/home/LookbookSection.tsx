import Image from "next/image";

/**
 * Home "Where Style Meets Art" community lookbook from Figma "ANGIKA - Home" →
 * Section 7: Editorial Collage & Masonry Gallery (node 615:3488).
 * Static UI (SOP §15.1): a 12-column bento grid of four hard-coded photo cards.
 */
export function LookbookSection() {
  return (
    <section aria-labelledby="lookbook-heading" className="section-y-lg">
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <p className="flex items-center gap-2 type-eyebrow text-coral">
              <Image src="/icons/home/camera.svg" alt="" width={20} height={20} />
              Community lookbook
            </p>
            <h2 id="lookbook-heading" className="pt-1 type-h2 text-ink">
              Where Style Meets Art / #BouByAngika
            </h2>
            <p className="type-body leading-5.5 text-cocoa-700">
              Real Bengali women celebrating festivals, campus halls, and rooftop chai in our drapes.
            </p>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 type-button text-ink hover:underline"
          >
            Tag us on Instagram to be featured
            <Image src="/icons/home/external-link.svg" alt="" width={16} height={16} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {/* Masonry-style bento grid: 7+5 columns, then 5+7 */}
        <div className="grid gap-6 lg:grid-cols-12 lg:grid-rows-[510px_510px]">
          {/* Card 1: Pandal hopping (large) */}
          <figure className="group relative h-96 overflow-hidden rounded-2xl bg-blush-200 shadow-md ring-1 ring-blush-200/60 transition-shadow duration-300 hover:shadow-2xl sm:h-[510px] lg:col-span-7 lg:h-auto">
            <Image
              src="/images/home/lookbook/pandal-hopping.jpg"
              alt="Two women in white and red sarees laughing in front of a Durga Puja pandal"
              fill
              sizes="(min-width: 1024px) 690px, 100vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/0 via-50% to-ink/0" />
            <span className="absolute top-4 left-4 rounded-xl bg-blush-50/90 px-3 py-1 text-label font-bold text-ink uppercase backdrop-blur-xs">
              Maddox Square • Saptami night
            </span>
            <figcaption className="absolute inset-x-6 bottom-6">
              <p className="font-display text-[22px] leading-[30px] font-medium text-blush-50">
                Pandal Hopping in Sneaker Drapes
              </p>
              <p className="type-small text-blush-300/90">@ananya_kolkata in our Alpana Dhakai</p>
            </figcaption>
          </figure>

          {/* Card 2: Campus adda */}
          <figure className="group relative h-96 overflow-hidden rounded-2xl bg-blush-200 shadow-md ring-1 ring-blush-200/60 transition-shadow duration-300 hover:shadow-2xl sm:h-[510px] lg:col-span-5 lg:h-auto">
            <Image
              src="/images/home/lookbook/campus-adda.jpg"
              alt="Three friends in colourful kurtis sharing coffee on campus steps"
              fill
              sizes="(min-width: 1024px) 482px, 100vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/0 via-50% to-ink/0" />
            <span className="absolute top-4 right-4 rounded-xl bg-oxblood px-3 py-1 text-label font-bold text-blush-50 uppercase">
              #CollegeAdda
            </span>
            <figcaption className="absolute inset-x-6 bottom-6">
              <p className="type-title text-blush-50">Jadavpur Coffee Club</p>
              <p className="type-small text-blush-300/90">@titas_creative in Chhayanat Kurti</p>
            </figcaption>
          </figure>

          {/* Card 3: Rooftop chai */}
          <figure className="group relative h-96 overflow-hidden rounded-2xl bg-blush-200 shadow-md ring-1 ring-blush-200/60 transition-shadow duration-300 hover:shadow-2xl sm:h-[510px] lg:col-span-5 lg:h-auto">
            <Image
              src="/images/home/lookbook/rooftop-chai.jpg"
              alt="Woman in an indigo saree holding chai on a rooftop at sunset"
              fill
              sizes="(min-width: 1024px) 482px, 100vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/0 via-50% to-ink/0" />
            <span className="absolute top-4 left-4 rounded-xl bg-blush-50/90 px-3 py-1 text-label font-bold text-ink uppercase backdrop-blur-xs">
              Rooftop chai • 5:45 PM
            </span>
            <figcaption className="absolute inset-x-6 bottom-6">
              <p className="type-title text-blush-50">Golden Hour Monologue</p>
              <p className="type-small text-blush-300/90">@shreya_drapes in Meghbalika Indigo</p>
            </figcaption>
          </figure>

          {/* Card 4: Bridesmaid glam (large) */}
          <figure className="group relative h-96 overflow-hidden rounded-2xl bg-blush-200 shadow-md ring-1 ring-blush-200/60 transition-shadow duration-300 hover:shadow-2xl sm:h-[510px] lg:col-span-7 lg:h-auto">
            <Image
              src="/images/home/lookbook/bridesmaid-glam.jpg"
              alt="Woman in a red silk saree adjusting her hair in front of an ornate mirror"
              fill
              sizes="(min-width: 1024px) 690px, 100vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/0 via-50% to-ink/0" />
            <span className="absolute top-4 right-4 rounded-xl bg-sand-100 px-3 py-1 text-label font-bold text-maroon uppercase">
              Bor-side glam
            </span>
            <figcaption className="absolute inset-x-6 bottom-6">
              <p className="font-display text-[22px] leading-[30px] font-medium text-blush-50">
                Bridesmaid Energy on Max
              </p>
              <p className="type-small text-blush-300/90">@ishani_b in Mon-Kemon Mulberry</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
