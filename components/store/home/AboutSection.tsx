import Image from "next/image";
import { getContent } from "@/lib/db/content";

/**
 * Home "About us" section from Figma "ANGIKA - Home" → Section 2: About Us (node 1:837).
 * Text, quote and image come from content "home.story" (SOP §8.7); empty optional fields are hidden.
 */
export async function AboutSection() {
  const story = await getContent("home.story");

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
                src={story.image.url}
                alt={story.image.alt}
                fill
                sizes="(min-width: 1024px) 512px, 100vw"
                className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
            </div>

            {story.quote && (
              <figure className="absolute -bottom-6 right-0 flex max-w-xs flex-col gap-2.5 rounded-lg bg-white p-6 shadow-xl sm:-right-8">
                <span aria-hidden className="flex size-7 items-center justify-center">
                  <Image src="/icons/home/quote.svg" alt="" width={20} height={14} />
                </span>
                <blockquote className="type-quote text-ink">“{story.quote}”</blockquote>
                {story.quoteSource && (
                  <figcaption className="pt-0.5 type-label text-khaki-700">{story.quoteSource}</figcaption>
                )}
              </figure>
            )}
          </div>
        </div>

        {/* Narrative */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <div className="flex flex-col gap-3">
            {story.eyebrow && <p className="type-eyebrow text-coral">{story.eyebrow}</p>}
            <h2 id="about-heading" className="type-h2 text-ink">
              {story.title}
            </h2>
          </div>

          {story.lead && <p className="type-lead text-cocoa-700">{story.lead}</p>}
          {story.body && <p className="type-body text-cocoa-700">{story.body}</p>}

          {(story.founderName || story.badge) && (
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {story.founderName && (
                <div>
                  <p className="font-display text-title font-semibold tracking-[0.025em] text-ink">
                    {story.founderName}
                  </p>
                  {story.founderRole && <p className="type-meta text-khaki-700">{story.founderRole}</p>}
                </div>
              )}
              {story.founderName && story.badge && <span aria-hidden className="mx-2 h-8 w-px bg-cocoa-200/60" />}
              {story.badge && <p className="rounded-xl bg-blush-200 px-3 py-1.5 type-label text-ink">{story.badge}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
