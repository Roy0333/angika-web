import type { ProductDetail } from "@/types/product";

/**
 * Product page section under the gallery: description (with the product's tags), specs, care, and delivery &
 * returns. Cards without data are left out; the delivery & returns card is the shop-wide policy.
 */

const card = "rounded-2xl bg-white p-6 shadow-[0_1px_2px_0_rgb(67_21_31/0.06)] ring-1 ring-blush-200/70 sm:p-8";
const cardTitle = "font-display text-[22px] leading-[30px] font-semibold text-ink";
const specRow = "flex justify-between gap-4 border-b border-dashed border-blush-200 py-3 last:border-0";

const deliveryNotes = [
  "Shipped across India, usually within 2 working days of confirming your order on WhatsApp.",
  "Small colour variations and slubs are natural to handloom and are not defects.",
  "Unworn pieces with tags can be exchanged within 7 days; message us on WhatsApp to start.",
];

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="text-gold">
        ✦
      </span>
      {children}
    </li>
  );
}

export function ProductDetails({ product, deliveryNote }: { product: ProductDetail; deliveryNote: string | null }) {
  const paragraphs = (product.description ?? product.shortDescription ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const specs = [...(product.origin ? [{ label: "Origin", value: product.origin }] : []), ...product.specs];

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
          {(paragraphs.length > 0 || product.tags.length > 0) && (
            <article className={`${card} flex flex-col gap-4 ${specs.length ? "lg:col-span-7" : "lg:col-span-12"}`}>
              <h3 className={cardTitle}>Description</h3>
              {paragraphs.map((p, i) => (
                <p key={i} className="type-body leading-7 whitespace-pre-line text-cocoa-700">
                  {p}
                </p>
              ))}
              {product.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2 pt-2">
                  {product.tags.map((tag) => (
                    <li key={tag} className="chip capitalize">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          )}

          {/* Material & craft */}
          {specs.length > 0 && (
            <article
              className={`${card} ${paragraphs.length || product.tags.length ? "lg:col-span-5" : "lg:col-span-12"}`}
            >
              <h3 className={cardTitle}>Material &amp; Craft</h3>
              <dl className="mt-3 type-small">
                {specs.map((spec) => (
                  <div key={spec.label} className={specRow}>
                    <dt className="text-cocoa-500">{spec.label}</dt>
                    <dd className="text-right font-semibold text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          )}

          {/* Care */}
          {product.careInstructions.length > 0 && (
            <article className={`${card} lg:col-span-6`}>
              <h3 className={cardTitle}>Care</h3>
              <ul className="mt-4 flex flex-col gap-3 type-small text-cocoa-700">
                {product.careInstructions.map((line) => (
                  <Bullet key={line}>{line}</Bullet>
                ))}
              </ul>
            </article>
          )}

          {/* Delivery & returns */}
          <article className={`${card} ${product.careInstructions.length ? "lg:col-span-6" : "lg:col-span-12"}`}>
            <h3 className={cardTitle}>Delivery &amp; Returns</h3>
            <ul className="mt-4 flex flex-col gap-3 type-small text-cocoa-700">
              {deliveryNote && <Bullet>{deliveryNote}</Bullet>}
              {deliveryNotes.map((line) => (
                <Bullet key={line}>{line}</Bullet>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
