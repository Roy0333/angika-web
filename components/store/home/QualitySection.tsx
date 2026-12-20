import Image from "next/image";

/**
 * Home "Quality Is Our Focus" section from Figma "ANGIKA - Home" → Section 6 (node 615:3431).
 * Static UI (SOP §15.1): four icon blocks with kantha-stitch dashed borders; all text is hard-coded.
 */
export function QualitySection() {
  return (
    <section aria-labelledby="quality-heading" className="relative isolate overflow-hidden bg-maroon section-y">
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-coral/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] mask-b-from-20% bg-size-[20px_20px]"
      />
      <div className="container-page flex flex-col items-center gap-16">
        <div className="flex max-w-2xl flex-col items-center gap-2 text-center">
          <p className="type-eyebrow text-sand-200">Uncompromising craftsmanship</p>
          <h2 id="quality-heading" className="pt-1 type-h2 text-blush-50">
            Quality Is Our Focus
          </h2>
          <p className="type-body leading-5.5 text-blush-300/80">
            From cluster sourcing to your doorstep packaging, here is why our threads outlast fast-fashion trends.
          </p>
        </div>

        <ul className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Pillar 1 */}
          <li className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-sand-200/30 bg-oxblood/40 p-6 backdrop-blur-xs transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-oxblood/70">
            <span className="flex size-12 items-center justify-center rounded-sm bg-sand-100 shadow-md">
              <Image src="/icons/home/quality-handloom.svg" alt="" width={26} height={26} />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="type-title text-blush-50">Handloom Sourced</h3>
              <p className="type-small leading-[21px] text-blush-300/80">
                Procured directly from weaver clusters in Phulia, Santipur &amp; Bishnupur, cutting out three layers of
                middlemen.
              </p>
            </div>
            <p className="type-label text-sand-200">Direct loom guild</p>
          </li>

          {/* Pillar 2 */}
          <li className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-sand-200/30 bg-oxblood/40 p-6 backdrop-blur-xs transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-oxblood/70">
            <span className="flex size-12 items-center justify-center rounded-sm bg-sand-100 shadow-md">
              <Image src="/icons/home/quality-fabric.svg" alt="" width={26} height={26} />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="type-title text-blush-50">Skin-Friendly Fabrics</h3>
              <p className="type-small leading-[21px] text-blush-300/80">
                100% pure breathable cotton and zero-chemical dyes meant for high tropical humidity without skin
                chafing.
              </p>
            </div>
            <p className="type-label text-sand-200">Zero synthetic blend</p>
          </li>

          {/* Pillar 3 */}
          <li className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-sand-200/30 bg-oxblood/40 p-6 backdrop-blur-xs transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-oxblood/70">
            <span className="flex size-12 items-center justify-center rounded-sm bg-sand-100 shadow-md">
              <Image src="/icons/home/quality-artisan.svg" alt="" width={26} height={26} />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="type-title text-blush-50">Artisan Crafted</h3>
              <p className="type-small leading-[21px] text-blush-300/80">
                Slow fashion keeping centuries-old pit-looms operational, guaranteeing that each yard is individually
                hand-woven.
              </p>
            </div>
            <p className="type-label text-sand-200">Ancestral heritage</p>
          </li>

          {/* Pillar 4 */}
          <li className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-sand-200/30 bg-oxblood/40 p-6 backdrop-blur-xs transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-oxblood/70">
            <span className="flex size-12 items-center justify-center rounded-sm bg-sand-100 shadow-md">
              <Image src="/icons/home/quality-swaps.svg" alt="" width={26} height={26} />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="type-title text-blush-50">Easy Doorstep Swaps</h3>
              <p className="type-small leading-[21px] text-blush-300/80">
                Hassle-free 7-day pickup and size adjustments across 19,000+ pin codes across India with zero questions
                asked.
              </p>
            </div>
            <p className="type-label text-sand-200">Zero stress try-on</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
