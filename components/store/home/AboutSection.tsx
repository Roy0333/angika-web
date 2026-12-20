import Image from "next/image";

/**
 * Home "About us" section from Figma "ANGIKA - Home" → Section 2: About Us (node 1:837).
 * Static UI (SOP §15.1): all text and the image are hard-coded.
 */
export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="section-y-lg">
      <div className="container-page grid items-center gap-16 lg:grid-cols-12">
        {/* Image spread with offset card and floating pull quote */}
        <div className="px-6 lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 -rotate-2 rounded-2xl bg-sand-100"
            />
            <div className="group relative size-full overflow-hidden rounded-2xl bg-blush-200 shadow-xl">
              <Image
                src="/images/home/about-our-story.jpg"
                alt="Handloom saree from the Santipur loom guild"
                fill
                sizes="(min-width: 1024px) 512px, 100vw"
                className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
            </div>

            <figure className="absolute -bottom-6 right-0 flex max-w-xs flex-col gap-2.5 rounded-lg bg-white p-6 shadow-xl sm:-right-8">
              <span aria-hidden className="flex size-7 items-center justify-center">
                <Image src="/icons/home/quote.svg" alt="" width={20} height={14} />
              </span>
              <blockquote className="type-quote text-ink">
                “We don&apos;t just wear Bengal cotton; we carry centuries of rhythm in every pleat.”
              </blockquote>
              <figcaption className="pt-0.5 type-label text-khaki-700">Santipur Loom Guild</figcaption>
            </figure>
          </div>
        </div>

        {/* Narrative */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <div className="flex flex-col gap-3">
            <p className="type-eyebrow text-coral">Heritage reimagined</p>
            <h2 id="about-heading" className="type-h2 text-ink">
              Our Story / আমাদের গল্প
            </h2>
          </div>

          <p className="type-lead text-cocoa-700">
            ANGIKA was born at the crossroad of traditional Bengal master-looms and Gen Z self-expression. We bridge the
            generational gap between the legendary artisans of Shantipur, Phulia, and Bishnupur and the bold wardrobes
            of today&apos;s youth.
          </p>

          <p className="type-body text-cocoa-700">
            From breathable Tant and delicate Dhakai Jamdani to hand-embroidered Kantha silk, we strip away stiffness
            and celebrate pure draping freedom. Saree shouldn&apos;t be an exam you dread draping—it is wearable fine
            art you celebrate with sneakers, sunglasses, and midnight rolls.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <div>
              <p className="font-display text-title font-semibold tracking-[0.025em] text-ink">Angana Mandal</p>
              <p className="type-meta text-khaki-700">Founder & Owner • Angika Malda</p>
            </div>
            <span aria-hidden className="mx-2 h-8 w-px bg-cocoa-200/60" />
            <p className="rounded-xl bg-blush-200 px-3 py-1.5 type-label text-ink">100% Ethical Looms</p>
          </div>
        </div>
      </div>
    </section>
  );
}
