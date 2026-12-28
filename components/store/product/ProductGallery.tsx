"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

type GalleryImage = { src: string; alt: string };

type ProductGalleryProps = {
  images: GalleryImage[];
  /** Zoom level for the hover magnifier. */
  zoom?: number;
};

/**
 * Product photo gallery: a large photo with previous/next arrows, and a strip of thumbnails below.
 * Hovering the large photo with a mouse magnifies the part under the pointer (the photo scales up around the
 * pointer). Touch devices get no magnifier; they swipe the thumbnail strip and tap to switch.
 */
export function ProductGallery({ images, zoom = 2.2 }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const [zooming, setZooming] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);

  const current = images[index];

  const select = (next: number) => {
    const wrapped = (next + images.length) % images.length;
    setIndex(wrapped);
    // Keep the active thumbnail in view in the strip.
    thumbsRef.current?.children[wrapped]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  // Move the zoom origin to the pointer (as % of the frame) via CSS variables: no re-render per mouse move.
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    frameRef.current.style.setProperty("--zoom-x", `${x}%`);
    frameRef.current.style.setProperty("--zoom-y", `${y}%`);
  };

  const arrow =
    "absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg bg-blush-50/90 text-ink shadow-md ring-1 ring-blush-200 backdrop-blur-sm transition-[background-color,opacity] hover:bg-white focus-visible:outline-2 focus-visible:outline-dusty-rose";

  if (!current) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-linear-135 from-blush-200 to-blush-300 ring-1 ring-blush-200/70">
        <span className="type-small font-semibold text-maroon/60">Photos coming soon</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4" aria-roledescription="carousel" aria-label="Product photos">
      {/* Large photo with hover magnifier */}
      <div
        ref={frameRef}
        onPointerEnter={(event) => event.pointerType === "mouse" && setZooming(true)}
        onPointerLeave={() => setZooming(false)}
        onPointerMove={onPointerMove}
        className={`group relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush-200 shadow-[0_20px_44px_-24px_rgb(67_21_31/0.45)] ring-1 ring-blush-200/70 ${
          zooming ? "cursor-zoom-in" : ""
        }`}
      >
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority={index === 0}
          sizes="(min-width: 1024px) 600px, 100vw"
          style={{
            transformOrigin: "var(--zoom-x, 50%) var(--zoom-y, 50%)",
            transform: zooming ? `scale(${zoom})` : "scale(1)",
          }}
          className="object-cover transition-transform duration-200 ease-out"
        />

        {/* Hint, hidden while zooming */}
        <span
          aria-hidden
          className={`pointer-events-none absolute right-3 bottom-3 hidden items-center gap-1.5 rounded-lg bg-ink/60 px-2.5 py-1.5 type-label text-white backdrop-blur-sm transition-opacity md:flex ${
            zooming ? "opacity-0" : "opacity-100"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-3.5"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-4.3-4.3M11 8.5v5M8.5 11h5" />
          </svg>
          Hover to zoom
        </span>

        <span className="absolute top-3 left-3 rounded-lg bg-blush-50/90 px-2.5 py-1 type-label text-ink">
          {index + 1} / {images.length}
        </span>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => select(index - 1)}
              className={`${arrow} left-3 ${zooming ? "opacity-0" : ""}`}
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => select(index + 1)}
              className={`${arrow} right-3 ${zooming ? "opacity-0" : ""}`}
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Thumbnail slider */}
      <ul
        ref={thumbsRef}
        aria-label="Choose a photo"
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:thin]"
      >
        {images.map((image, i) => (
          <li key={image.src} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => select(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={`relative block aspect-[4/5] w-20 overflow-hidden rounded-xl bg-blush-200 transition-[box-shadow,opacity] sm:w-24 ${
                i === index
                  ? "ring-2 ring-maroon ring-offset-2 ring-offset-blush-50"
                  : "opacity-70 ring-1 ring-blush-200 hover:opacity-100"
              }`}
            >
              <Image src={image.src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
