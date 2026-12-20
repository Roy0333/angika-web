"use client";

import { Children, useId, useSyncExternalStore, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import "swiper/css";

type CardSliderProps = {
  children: ReactNode;
  /** CSS selectors of the section's own Previous/Next buttons (they can sit anywhere, e.g. in the heading row). */
  prevEl: string;
  nextEl: string;
  /** Accessible name of the carousel. */
  label: string;
};

/**
 * Swiper carousel for product cards: 1.15 cards on phones (the next card peeks in), 2 on tablets, 3 on desktop.
 * Swipe, drag, the arrow keys or the section's Previous/Next buttons move it; dots below show the position.
 * Each child becomes one slide, so server-rendered cards can be passed straight in.
 *
 * Swiper reads the clock while rendering, which Next.js does not allow during prerendering, so Swiper mounts
 * only in the browser. Until then the cards show in a row with the same widths, so nothing jumps.
 */
const subscribe = () => () => {};
export function CardSlider({ children, prevEl, nextEl, label }: CardSliderProps) {
  // A class unique to this slider for its dots, so two sliders on one page never share them. (A selector, not a
  // ref: Swiper looks the element up again when it switches breakpoints.)
  const dotsClass = `card-slider-dots-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  // false on the server and during hydration, true afterwards.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const slides = Children.toArray(children);

  if (!mounted) {
    return (
      <div className="card-slider">
        <div className="-mx-2 flex gap-4 overflow-hidden px-2 pt-2 pb-6 sm:gap-6 lg:gap-8">
          {slides.map((child, i) => (
            <div
              key={i}
              className="flex shrink-0 basis-[calc((100%-2.4px)/1.15)] *:w-full sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-64px)/3)]"
            >
              {child}
            </div>
          ))}
        </div>
        <div className="mt-2 h-2" />
      </div>
    );
  }

  return (
    <div className="card-slider">
      <Swiper
        modules={[Navigation, Pagination, Keyboard, A11y]}
        navigation={{ prevEl, nextEl, disabledClass: "swiper-button-off" }}
        pagination={{
          el: `.${dotsClass}`,
          clickable: true,
          bulletClass: "card-slider-dot",
          bulletActiveClass: "is-active",
        }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ containerMessage: label, prevSlideMessage: "Previous products", nextSlideMessage: "Next products" }}
        spaceBetween={16}
        slidesPerView={1.15}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 24 },
          1024: { slidesPerView: 3, spaceBetween: 32 },
        }}
        grabCursor
        // Room for the cards' hover lift and shadow, which the slider would otherwise clip.
        className="-mx-2! px-2! pt-2! pb-6!"
      >
        {slides.map((child, i) => (
          <SwiperSlide key={i} className="flex! h-auto! *:w-full">
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={`${dotsClass} mt-2 flex justify-center gap-2`} />
    </div>
  );
}
