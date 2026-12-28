import Image from "next/image";
import { getContent } from "@/lib/db/content";

/**
 * Home "Quality Is Our Focus" section from Figma "ANGIKA - Home" → Section 6 (node 615:3431).
 * Four pillars with kantha-stitch dashed borders. Text comes from content "home.quality" (SOP §8.7); the
 * schema keeps exactly four pillars because the icons are fixed by position.
 */
const icons = [
  "/icons/home/quality-handloom.svg",
  "/icons/home/quality-fabric.svg",
  "/icons/home/quality-artisan.svg",
  "/icons/home/quality-swaps.svg",
];

export async function QualitySection() {
  const quality = await getContent("home.quality");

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
          {quality.eyebrow && <p className="type-eyebrow text-sand-200">{quality.eyebrow}</p>}
          <h2 id="quality-heading" className="pt-1 type-h2 text-blush-50">
            {quality.title}
          </h2>
          {quality.description && (
            <p className="type-body leading-5.5 text-blush-300/80">{quality.description}</p>
          )}
        </div>

        <ul className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {quality.items.map((item, i) => (
            <li
              key={item.title}
              className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-sand-200/30 bg-oxblood/40 p-6 backdrop-blur-xs transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-oxblood/70"
            >
              <span className="flex size-12 items-center justify-center rounded-sm bg-sand-100 shadow-md">
                <Image src={icons[i % icons.length]} alt="" width={26} height={26} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="type-title text-blush-50">{item.title}</h3>
                <p className="type-small leading-[21px] text-blush-300/80">{item.description}</p>
              </div>
              {item.tag && <p className="type-label text-sand-200">{item.tag}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
