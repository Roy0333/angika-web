"use client";

import { useEffect } from "react";

/** Scroll speed (px per ms) at which an element reaches its full boost. */
const FULL_BOOST_VELOCITY = 3;
/** How quickly the speed eases back to normal after scrolling stops (0–1 per frame; higher = faster). */
const EASE = 0.08;

/**
 * Speeds up looping CSS animations while the page is being scrolled, in proportion to how fast it scrolls,
 * then eases them back to their normal pace. Used by the banner alpona spin and the home marquee.
 *
 * Opt in with `data-scroll-boost="<max multiplier>"` on an element, e.g. data-scroll-boost="30": its looping
 * (infinite) CSS animations, and those of its children, play up to 30× faster at full scroll speed.
 * One-off animations (such as the alpona drawing itself) are left alone. Does nothing with reduced motion on.
 * Renders nothing; mounted once in app/layout.tsx.
 */
export function ScrollSpeedBoost() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let velocity = 0; // smoothed px per ms
    let boost = 0; // 0 = normal speed, 1 = full boost
    let frame = 0;

    const loopingAnimations = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-boost]")).flatMap((el) => {
        const max = Number(el.dataset.scrollBoost) || 1;
        return el
          .getAnimations({ subtree: true })
          .filter((animation) => animation.effect?.getComputedTiming().iterations === Infinity)
          .map((animation) => ({ animation, max }));
      });

    const tick = () => {
      // Target follows the latest scroll speed; velocity itself decays when scrolling stops.
      velocity *= 0.9;
      const target = Math.min(velocity / FULL_BOOST_VELOCITY, 1);
      boost += (target - boost) * EASE;

      for (const { animation, max } of loopingAnimations()) {
        animation.playbackRate = 1 + (max - 1) * boost;
      }

      if (boost > 0.002 || velocity > 0.01) {
        frame = requestAnimationFrame(tick);
      } else {
        boost = 0;
        for (const { animation } of loopingAnimations()) animation.playbackRate = 1;
        frame = 0;
      }
    };

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastTime, 1);
      const instant = Math.abs(window.scrollY - lastY) / dt;
      velocity = Math.max(velocity, instant);
      lastY = window.scrollY;
      lastTime = now;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
