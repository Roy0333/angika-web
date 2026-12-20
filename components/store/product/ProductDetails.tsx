/**
 * Product page section under the gallery: description, fabric and craft specs, care, and delivery & returns.
 * Static UI (SOP §15.1): text is hard-coded; Phase 7 fills it from the product record.
 */

const card = "rounded-2xl bg-white p-6 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 sm:p-8";
const cardTitle = "font-display text-[22px] leading-[30px] font-semibold text-ink";
const specRow = "flex justify-between gap-4 border-b border-dashed border-blush-200 py-3 last:border-0";

export function ProductDetails() {
  return (
    <section aria-labelledby="details-heading" className="bg-sand-100/40 section-y">
      <div className="container-page flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <p className="type-eyebrow text-coral">The story of this weave</p>
          <h2 id="details-heading" className="type-h2 text-ink">
            Product Details
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Description */}
          <article className={`${card} flex flex-col gap-4 lg:col-span-7`}>
            <h3 className={cardTitle}>Description</h3>
            <p className="type-body leading-7 text-cocoa-700">
              Aparajita is named after the blue butterfly-pea flower that blooms along Bengal&apos;s courtyard walls.
              Our Phulia weavers take close to a week on each saree, lifting the jamdani butis by hand on the loom so
              every motif sits slightly raised, like embroidery, but is part of the weave itself.
            </p>
            <p className="type-body leading-7 text-cocoa-700">
              The body is a soft, sheer 100-count cotton that keeps you cool through long Puja evenings, finished with a
              contrast pallu of scattered stars and a slim temple border. Pair it with a white sleeveless blouse and
              silver jhumkas, or with sneakers for a campus adda.
            </p>
            <ul className="flex flex-wrap gap-2 pt-2">
              <li className="chip">Hand-woven</li>
              <li className="chip">Lightweight</li>
              <li className="chip">Festive &amp; everyday</li>
            </ul>
          </article>

          {/* Fabric & craft */}
          <article className={`${card} lg:col-span-5`}>
            <h3 className={cardTitle}>Material &amp; Craft</h3>
            <dl className="mt-3 type-small">
              <div className={specRow}>
                <dt className="text-cocoa-500">Fabric</dt>
                <dd className="text-right font-semibold text-ink">Fine cotton, 100 count</dd>
              </div>
              <div className={specRow}>
                <dt className="text-cocoa-500">Weave</dt>
                <dd className="text-right font-semibold text-ink">Dhakai Jamdani (hand-loom)</dd>
              </div>
              <div className={specRow}>
                <dt className="text-cocoa-500">Origin</dt>
                <dd className="text-right font-semibold text-ink">Phulia, Nadia, West Bengal</dd>
              </div>
              <div className={specRow}>
                <dt className="text-cocoa-500">Length</dt>
                <dd className="text-right font-semibold text-ink">6.3 m including 0.8 m blouse piece</dd>
              </div>
              <div className={specRow}>
                <dt className="text-cocoa-500">Width</dt>
                <dd className="text-right font-semibold text-ink">46 inches</dd>
              </div>
              <div className={specRow}>
                <dt className="text-cocoa-500">Colour</dt>
                <dd className="text-right font-semibold text-ink">Aparajita blue with white butis</dd>
              </div>
              <div className={specRow}>
                <dt className="text-cocoa-500">Weight</dt>
                <dd className="text-right font-semibold text-ink">About 420 g</dd>
              </div>
            </dl>
          </article>

          {/* Care */}
          <article className={`${card} lg:col-span-6`}>
            <h3 className={cardTitle}>Care</h3>
            <ul className="mt-4 flex flex-col gap-3 type-small text-cocoa-700">
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Dry clean for the first wash; after that, a gentle hand wash in cold water.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Dry in shade, away from direct sun, to keep the blue rich.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Iron on medium heat from the reverse side; never iron directly over the butis.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Store folded in a muslin cloth and refold every few months.
              </li>
            </ul>
          </article>

          {/* Delivery & returns */}
          <article className={`${card} lg:col-span-6`}>
            <h3 className={cardTitle}>Delivery &amp; Returns</h3>
            <ul className="mt-4 flex flex-col gap-3 type-small text-cocoa-700">
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Shipped across India by Delhivery, usually within 2 working days of confirming your order on WhatsApp.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Free delivery on orders above ₹1,499.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Small colour variations and slubs are natural to handloom and are not defects.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                Unworn pieces with tags can be exchanged within 7 days; message us on WhatsApp to start.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
