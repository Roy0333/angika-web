import Image from "next/image";

/**
 * FAQ accordion and "Still have a question?" banner from Figma "ANGIKA - Contact Us" → Section 4 (node 615:3953).
 * Questions are the admin's published FAQs (SOP §8.7), shown as native <details> elements (no JavaScript needed);
 * the first is open by default as in the design.
 */

const item =
  "group overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_0_rgb(67_21_31/0.04)] ring-1 ring-blush-200/60 transition-shadow duration-200 hover:shadow-[0_8px_24px_0_rgb(67_21_31/0.08)] open:shadow-[0_12px_28px_0_rgb(67_21_31/0.08)] open:ring-dusty-rose/30";

const question =
  "flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left type-title text-ink transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dusty-rose [&::-webkit-details-marker]:hidden";

const chevron =
  "flex size-8 shrink-0 items-center justify-center rounded-full bg-blush-100 transition-[background-color,transform] duration-300 group-open:rotate-180 group-open:bg-blush-200";

const answer = "px-6 pb-6 type-body leading-[24.4px] text-cocoa-700";

type ContactFaqProps = {
  faqs: { id: string; question: string; answer: string }[];
  email: string | null;
};

export function ContactFaq({ faqs, email }: ContactFaqProps) {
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

          {faqs.length > 0 && (
            <div className="flex flex-col gap-4">
              {faqs.map((faq, i) => (
                <details key={faq.id} open={i === 0} className={item}>
                  <summary className={question}>
                    {faq.question}
                    <span aria-hidden className={chevron}>
                      <Image src="/icons/contact/faq-chevron.svg" alt="" width={22} height={22} />
                    </span>
                  </summary>
                  <p className={`${answer} whitespace-pre-line`}>{faq.answer}</p>
                </details>
              ))}
            </div>
          )}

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
            {email && (
              <a
                href={`mailto:${email}`}
                className="relative btn-solid self-start rounded-md px-6 py-3 shadow-[0_8px_20px_-6px_rgb(39_2_11/0.45)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 sm:self-auto"
              >
                Email concierge
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
