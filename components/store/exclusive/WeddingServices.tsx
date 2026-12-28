import Image from "next/image";
import { WhatsAppEnquiry } from "@/components/shared/WhatsAppEnquiry";
import { getContent, getWeddingServices } from "@/lib/db/content";
import { getWhatsAppNumber } from "@/lib/db/settings";

/**
 * Exclusive page: Angika's made-to-order Bengali wedding pieces (biyer piri, gach kouto, customised panjabi,
 * alpona at home). Intro and "how it works" steps come from content "exclusive.services"; the cards are the
 * admin's published wedding services (SOP §8.7). A service with a photo shows it; otherwise its card uses one of
 * four coloured panels with the Bengali name and an alpana motif. Each card has a WhatsApp enquiry button.
 */

const card =
  "group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/60 transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-20px_rgb(67_21_31/0.35)]";

const panel = "relative flex aspect-[4/3] items-center justify-center overflow-hidden";

const motif =
  "absolute -right-6 -bottom-6 size-36 opacity-25 transition-transform duration-700 ease-out motion-safe:group-hover:rotate-45";

const bengali = "relative font-display text-[2.5rem] leading-none font-bold";

/** The four coloured panel looks, used in turn for services without a photo. */
const panels = [
  {
    bg: "bg-linear-135 from-maroon to-oxblood",
    text: "text-sand-100",
    tag: "bg-sand-100 text-ink",
    invert: true,
  },
  {
    bg: "bg-linear-135 from-sand-100 to-[#e2d3b3]",
    text: "text-maroon",
    tag: "bg-maroon text-sand-100",
    invert: false,
  },
  {
    bg: "bg-linear-135 from-ink to-maroon",
    text: "text-gold",
    tag: "bg-gold text-ink",
    invert: true,
  },
  {
    bg: "bg-linear-135 from-blush-300 to-blush-400",
    text: "text-oxblood",
    tag: "bg-white text-ink",
    invert: false,
  },
];

export async function WeddingServices() {
  const [content, services, whatsappNumber] = await Promise.all([
    getContent("exclusive.services"),
    getWeddingServices(),
    getWhatsAppNumber(),
  ]);
  if (services.length === 0 && content.steps.length === 0) return null;

  return (
    <section aria-labelledby="wedding-heading" className="relative isolate overflow-hidden bg-blush-100 section-y">
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-blush-300/40 blur-[120px]"
      />

      <div className="container-page flex flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <Image src="/icons/home/alpana-motif.svg" alt="" width={56} height={56} />
          {content.eyebrow && <p className="type-eyebrow text-coral">{content.eyebrow}</p>}
          <h2 id="wedding-heading" className="type-h2 text-balance text-ink">
            {content.title}
          </h2>
          {content.description && <p className="type-lead text-pretty text-cocoa-700">{content.description}</p>}
        </div>

        {services.length > 0 && (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => {
              const look = panels[i % panels.length];
              return (
                <li key={service.id} className={card}>
                  <div className={`${panel} ${look.bg}`}>
                    {service.imageUrl ? (
                      <Image
                        src={service.imageUrl}
                        alt={service.name}
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <Image
                          src="/icons/home/alpana-motif.svg"
                          alt=""
                          width={144}
                          height={144}
                          className={`${motif} ${look.invert ? "brightness-0 invert" : ""}`}
                        />
                        <span lang="bn" className={`${bengali} px-4 text-center ${look.text}`}>
                          {service.bengaliName || service.name}
                        </span>
                      </>
                    )}
                    {service.note && <span className={`absolute top-3 left-3 tag ${look.tag}`}>{service.note}</span>}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h3 className="type-title text-ink">{service.name}</h3>
                    <p className="flex-1 type-small text-cocoa-700">{service.description}</p>
                    <div className="flex items-center justify-between gap-3 border-t border-dashed border-cocoa-200/30 pt-4">
                      <p className="type-label text-khaki-700">{service.note || "Made to order"}</p>
                      <WhatsAppEnquiry
                        number={whatsappNumber}
                        name={service.name}
                        imagePath={service.imageUrl ?? undefined}
                        href="/exclusive"
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* How bespoke works */}
        {content.steps.length > 0 && (
          <ol className="grid gap-4 rounded-2xl bg-white p-6 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/60 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {content.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-title font-bold text-sand-100">
                  {i + 1}
                </span>
                <p className="type-small text-cocoa-700">
                  <strong className="block font-semibold text-ink">{step.title}</strong>
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
