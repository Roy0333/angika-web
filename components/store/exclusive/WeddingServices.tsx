import Image from "next/image";
import { WhatsAppEnquiry } from "@/components/shared/WhatsAppEnquiry";

/**
 * Exclusive page: first glimpse of Angika's made-to-order Bengali wedding pieces
 * (biyer piri, gach kouto, customised panjabi, alpona at home).
 * Static UI (SOP §15.1): all text is hard-coded. There are no photos of these pieces yet, so each card uses a
 * coloured panel with the Bengali name and an alpana motif; swap in real photos when they are available.
 */

const card =
  "group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/60 transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-20px_rgb(67_21_31/0.35)]";

const panel = "relative flex aspect-[4/3] items-center justify-center overflow-hidden";

const motif =
  "absolute -right-6 -bottom-6 size-36 opacity-25 transition-transform duration-700 ease-out motion-safe:group-hover:rotate-45";

const bengali = "relative font-display text-[2.5rem] leading-none font-bold";

export function WeddingServices() {
  return (
    <section aria-labelledby="wedding-heading" className="relative isolate overflow-hidden bg-blush-100 section-y">
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-blush-300/40 blur-[120px]"
      />

      <div className="container-page flex flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <Image src="/icons/home/alpana-motif.svg" alt="" width={56} height={56} />
          <p className="type-eyebrow text-coral">শুভ বিবাহ • Made to order</p>
          <h2 id="wedding-heading" className="type-h2 text-balance text-ink">
            Personalised for Your Bengali Wedding
          </h2>
          <p className="type-lead text-pretty text-cocoa-700">
            From the piri you sit on to the alpona at your doorstep, our artisans hand-make every ritual piece with your
            names, colours and family traditions.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Biyer Piri */}
          <li className={card}>
            <div className={`${panel} bg-linear-135 from-maroon to-oxblood`}>
              <Image
                src="/icons/home/alpana-motif.svg"
                alt=""
                width={144}
                height={144}
                className={`${motif} brightness-0 invert`}
              />
              <span lang="bn" className={`${bengali} text-sand-100`}>
                বিয়ের পিঁড়ি
              </span>
              <span className="absolute top-3 left-3 tag bg-sand-100 text-ink">Hand-painted</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="type-title text-ink">Biyer Piri</h3>
              <p className="flex-1 type-small text-cocoa-700">
                Wooden wedding seats for the bride and groom, painted with alpona motifs and your names.
              </p>
              <div className="flex items-center justify-between gap-3 border-t border-dashed border-cocoa-200/30 pt-4">
                <p className="type-label text-khaki-700">Made to order</p>
                <WhatsAppEnquiry name="Personalised Biyer Piri" />
              </div>
            </div>
          </li>

          {/* Gach Kouto */}
          <li className={card}>
            <div className={`${panel} bg-linear-135 from-sand-100 to-[#e2d3b3]`}>
              <Image src="/icons/home/alpana-motif.svg" alt="" width={144} height={144} className={motif} />
              <span lang="bn" className={`${bengali} text-maroon`}>
                গাছ কৌটো
              </span>
              <span className="absolute top-3 left-3 tag bg-maroon text-sand-100">Personalised</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="type-title text-ink">Gach Kouto</h3>
              <p className="flex-1 type-small text-cocoa-700">
                The traditional tree-shaped sindoor kouto, hand-painted and finished with the couple&apos;s initials.
              </p>
              <div className="flex items-center justify-between gap-3 border-t border-dashed border-cocoa-200/30 pt-4">
                <p className="type-label text-khaki-700">Made to order</p>
                <WhatsAppEnquiry name="Personalised Gach Kouto" />
              </div>
            </div>
          </li>

          {/* Customised Panjabi */}
          <li className={card}>
            <div className={`${panel} bg-linear-135 from-ink to-maroon`}>
              <Image
                src="/icons/home/alpana-motif.svg"
                alt=""
                width={144}
                height={144}
                className={`${motif} brightness-0 invert`}
              />
              <span lang="bn" className={`${bengali} text-gold`}>
                পাঞ্জাবি
              </span>
              <span className="absolute top-3 left-3 tag bg-gold text-ink">Tailored</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="type-title text-ink">Customised Panjabi</h3>
              <p className="flex-1 type-small text-cocoa-700">
                Panjabis for the groom and family, stitched to measure with kantha or zari work matched to the
                bride&apos;s saree.
              </p>
              <div className="flex items-center justify-between gap-3 border-t border-dashed border-cocoa-200/30 pt-4">
                <p className="type-label text-khaki-700">Made to order</p>
                <WhatsAppEnquiry name="Customised Panjabi" />
              </div>
            </div>
          </li>

          {/* Alpona at home */}
          <li className={card}>
            <div className={`${panel} bg-linear-135 from-blush-300 to-blush-400`}>
              <Image src="/icons/home/alpana-motif.svg" alt="" width={144} height={144} className={motif} />
              <span lang="bn" className={`${bengali} text-oxblood`}>
                আলপনা
              </span>
              <span className="absolute top-3 left-3 tag bg-white text-ink">At your home</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="type-title text-ink">Alpona at Your Home</h3>
              <p className="flex-1 type-small text-cocoa-700">
                Our artists come to your home to paint traditional alpona for gaye holud, biye and bou bhaat.
              </p>
              <div className="flex items-center justify-between gap-3 border-t border-dashed border-cocoa-200/30 pt-4">
                <p className="type-label text-khaki-700">Made to order</p>
                <WhatsAppEnquiry name="Alpona at Your Home" />
              </div>
            </div>
          </li>
        </ul>

        {/* How bespoke works */}
        <ol className="grid gap-4 rounded-2xl bg-white p-6 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/60 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          <li className="flex gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-title font-bold text-sand-100">
              1
            </span>
            <p className="type-small text-cocoa-700">
              <strong className="block font-semibold text-ink">Share your idea</strong>
              Message us your date, names, colours and the pieces you need.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-title font-bold text-sand-100">
              2
            </span>
            <p className="type-small text-cocoa-700">
              <strong className="block font-semibold text-ink">Approve the design</strong>
              We send you a sketch and a quote before any work starts.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-title font-bold text-sand-100">
              3
            </span>
            <p className="type-small text-cocoa-700">
              <strong className="block font-semibold text-ink">Handmade for you</strong>
              Our artisans paint, stitch and finish every piece by hand.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-maroon font-display text-title font-bold text-sand-100">
              4
            </span>
            <p className="type-small text-cocoa-700">
              <strong className="block font-semibold text-ink">Delivered or painted at home</strong>
              Pieces arrive before the big day; alpona is painted on site.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
