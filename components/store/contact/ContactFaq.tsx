import Image from "next/image";

/**
 * FAQ accordion and "Still have a question?" banner from Figma "ANGIKA - Contact Us" → Section 4 (node 615:3953).
 * Static UI (SOP §15.1): native <details> elements, so items open and close without JavaScript. The first item
 * is open by default as in the design. Only the first answer comes from the design; the other four are draft copy.
 */

const item =
  "group overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_0_rgb(67_21_31/0.04)] ring-1 ring-blush-200/60 transition-shadow duration-200 hover:shadow-[0_8px_24px_0_rgb(67_21_31/0.08)] open:shadow-[0_12px_28px_0_rgb(67_21_31/0.08)] open:ring-dusty-rose/30";

const question =
  "flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left type-title text-ink transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dusty-rose [&::-webkit-details-marker]:hidden";

const chevron =
  "flex size-8 shrink-0 items-center justify-center rounded-full bg-blush-100 transition-[background-color,transform] duration-300 group-open:rotate-180 group-open:bg-blush-200";

const answer = "px-6 pb-6 type-body leading-[24.4px] text-cocoa-700";

export function ContactFaq() {
  return (
    <section aria-labelledby="faq-heading" className="relative overflow-hidden py-16 lg:py-24">
      <div
        aria-hidden
        className="absolute top-1/3 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-blush-200/40 blur-[96px]"
      />
      <div className="relative container-page">
        <div className="mx-auto flex max-w-4xl flex-col gap-12">
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="type-eyebrow text-khaki-700">Frequently asked questions</p>
            <h2 id="faq-heading" className="type-h2 text-balance text-ink">
              Frequently Asked Questions
            </h2>
            <p className="max-w-lg type-body leading-5.5 text-pretty text-cocoa-700">
              Everything you need to know about our handcrafted sarees, delivery timelines, and atelier services.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <details open className={item}>
              <summary className={question}>
                How long does shipping take across India?
                <span aria-hidden className={chevron}>
                  <Image src="/icons/contact/faq-chevron.svg" alt="" width={22} height={22} />
                </span>
              </summary>
              <p className={answer}>
                Express delivery arrives in 2–4 business days across metro cities (Delhi, Mumbai, Bengaluru, Chennai,
                Hyderabad). Standard pan-India delivery takes 4–6 business days.{" "}
                <strong className="font-medium text-ink">Same-day rush delivery is available across Malda</strong> for
                orders placed before 1:00 PM!
              </p>
            </details>

            <details className={item}>
              <summary className={question}>
                Do you offer Fall, Pico, and Custom Blouse Stitching?
                <span aria-hidden className={chevron}>
                  <Image src="/icons/contact/faq-chevron.svg" alt="" width={22} height={22} />
                </span>
              </summary>
              <p className={answer}>
                Yes. Every saree can be finished with fall and pico before it ships, and our in-house tailors stitch
                blouses to your measurements. Share your size details on WhatsApp or at the studio.
              </p>
            </details>

            <details className={item}>
              <summary className={question}>
                What is your return &amp; exchange policy?
                <span aria-hidden className={chevron}>
                  <Image src="/icons/contact/faq-chevron.svg" alt="" width={22} height={22} />
                </span>
              </summary>
              <p className={answer}>
                Unworn pieces with their tags can be returned or exchanged within 7 days of delivery. Custom-stitched
                blouses and altered pieces cannot be returned.
              </p>
            </details>

            <details className={item}>
              <summary className={question}>
                Are these authentic Bengal handlooms?
                <span aria-hidden className={chevron}>
                  <Image src="/icons/contact/faq-chevron.svg" alt="" width={22} height={22} />
                </span>
              </summary>
              <p className={answer}>
                Yes. We source directly from weaving clusters in Nadia, Bishnupur, Phulia and Shantipur, and every
                handloom saree comes with its loom certificate.
              </p>
            </details>

            <details className={item}>
              <summary className={question}>
                Can I book a personalized styling session at the studio?
                <span aria-hidden className={chevron}>
                  <Image src="/icons/contact/faq-chevron.svg" alt="" width={22} height={22} />
                </span>
              </summary>
              <p className={answer}>
                Of course. Message our WhatsApp concierge to book a slot, and our stylists will help you drape and
                choose pieces over a cup of cha.
              </p>
            </details>
          </div>

          {/* Need more help */}
          <div className="relative flex flex-col gap-5 overflow-hidden rounded-xl bg-linear-to-r from-blush-200 to-blush-100 p-6 ring-1 ring-blush-300/60 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div
              aria-hidden
              className="absolute -right-10 -bottom-12 size-40 rounded-full border-2 border-dashed border-dusty-rose/25"
            />
            <div className="relative flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-sand-100 ring-4 ring-white/70">
                <Image src="/icons/contact/support-agent.svg" alt="" width={26} height={26} />
              </span>
              <div>
                <h3 className="font-display text-[22px] leading-[30px] font-semibold text-ink">
                  Still have a question?
                </h3>
                <p className="type-small text-cocoa-700">
                  Our Malda team is on standby to assist with styling and queries.
                </p>
              </div>
            </div>
            <a
              href="mailto:care@angika.in"
              className="relative btn-solid self-start rounded-md px-6 py-3 shadow-[0_8px_20px_-6px_rgb(39_2_11/0.45)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 sm:self-auto"
            >
              Email concierge
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
