import type { CSSProperties } from "react";

/**
 * Decorative Bengali alpona that draws itself behind page banners (home hero, PageBanner, AccountHeader).
 *
 * How it moves (CSS in app/globals.css, "Alpona drawing"):
 * 1. Every line "paints" itself from the centre outwards, like rice-paste alpona made by hand (.alpona-stroke),
 *    dots and drops pop in (.alpona-dot) and petals fill with a soft wash of colour (.alpona-fill).
 * 2. Once finished, the inner lotus turns gently one way (.alpona-counter) and the whole pattern the other,
 *    both around the centre.
 *
 * Scrolling speeds up the turning (ScrollSpeedBoost, via data-scroll-boost).
 * Pure SVG + CSS: a Server Component with no browser JavaScript. With reduced motion on, the finished pattern is
 * shown still. Colour comes from `currentColor`; size and position from `className`.
 */

type Props = {
  className?: string;
  /** Multiplies every start delay: 1 = normal (about 12s to finish), 0.25 = four times faster (splash screen). */
  tempo?: number;
};

/** Delay helper: each layer starts after the previous one, so the pattern grows outwards. */
const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds.toFixed(2)}s` });

const around = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i);

/* Shapes, drawn pointing up from the centre and rotated into place. Rotation always sits on a wrapping <g>:
   the CSS transform used by .alpona-dot would otherwise replace an SVG transform on the same element. */
const innerPetal = "M0,-48 C26,-70 30,-108 0,-136 C-30,-108 -26,-70 0,-48 Z";
const innerVein = "M0,-60 L0,-120";
const outerPetal = "M0,-196 C42,-224 48,-286 0,-326 C-48,-286 -42,-224 0,-196 Z";
const outerPetalInner = "M0,-214 C22,-234 24,-276 0,-300 C-24,-276 -22,-234 0,-214";
const leafCurl = "M0,-392 Q22,-418 6,-446 Q-6,-462 -14,-448";
const flame = "M0,-152 Q10,-166 0,-180 Q-10,-166 0,-152 Z";
const tick = "M0,-374 L0,-386";

export function AlponaBackground({ className = "", tempo = 1 }: Props) {
  const d = (seconds: number) => delay(seconds * tempo);

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="-500 -500 1000 1000"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      data-scroll-boost="30"
      className={`pointer-events-none motion-safe:animate-alpona-spin ${className}`}
    >
      {/* Inner lotus: turns against the rest of the pattern */}
      <g className="alpona-counter">
        {/* Centre: bindu and first rings */}
        <circle r="10" fill="currentColor" stroke="none" className="alpona-dot" style={d(0)} />
        <circle r="24" strokeWidth="3" pathLength={1} className="alpona-stroke" style={d(0.2)} />
        <circle r="40" strokeWidth="2" pathLength={1} className="alpona-stroke" style={d(0.5)} />

        {/* 8 lotus petals: soft fill, outline and centre vein */}
        {around(8).map((angle, i) => (
          <g key={`ip-${angle}`} transform={`rotate(${angle})`}>
            <path
              d={innerPetal}
              fill="currentColor"
              stroke="none"
              className="alpona-fill"
              style={{ ...d(1.9 + i * 0.12), "--alpona-fill": 0.28 } as CSSProperties}
            />
            <path d={innerPetal} strokeWidth="3" pathLength={1} className="alpona-stroke" style={d(0.9 + i * 0.12)} />
            <path d={innerVein} strokeWidth="1.5" pathLength={1} className="alpona-stroke" style={d(1.5 + i * 0.12)} />
          </g>
        ))}

        {/* Ring with 16 flame drops */}
        <circle r="146" strokeWidth="2.5" pathLength={1} className="alpona-stroke" style={d(2.6)} />
        {around(16).map((angle, i) => (
          <g key={`fl-${angle}`} transform={`rotate(${angle + 11.25})`}>
            <path d={flame} fill="currentColor" stroke="none" className="alpona-dot" style={d(3.4 + i * 0.05)} />
          </g>
        ))}
        <circle r="186" strokeWidth="1.5" strokeDasharray="2 10" opacity="0.9" />
      </g>

      {/* 16 large lotus petals: soft fill, outline and inner outline */}
      {around(16).map((angle, i) => (
        <g key={`op-${angle}`} transform={`rotate(${angle})`}>
          <path
            d={outerPetal}
            fill="currentColor"
            stroke="none"
            className="alpona-fill"
            style={{ ...d(5.6 + i * 0.1), "--alpona-fill": 0.14 } as CSSProperties}
          />
          <path d={outerPetal} strokeWidth="3" pathLength={1} className="alpona-stroke" style={d(4.2 + i * 0.1)} />
          <path d={outerPetalInner} strokeWidth="1.5" pathLength={1} className="alpona-stroke" style={d(5 + i * 0.1)} />
        </g>
      ))}

      {/* Dots between the big petals */}
      {around(16).map((angle, i) => (
        <g key={`dt-${angle}`} transform={`rotate(${angle + 11.25})`}>
          <circle cy="-300" r="6" fill="currentColor" stroke="none" className="alpona-dot" style={d(6.6 + i * 0.05)} />
        </g>
      ))}

      {/* Double border ring with fine ticks */}
      <circle r="350" strokeWidth="3" pathLength={1} className="alpona-stroke" style={d(7.4)} />
      <circle r="366" strokeWidth="1.5" pathLength={1} className="alpona-stroke" style={d(7.8)} />
      {around(64).map((angle, i) => (
        <g key={`tk-${angle}`} transform={`rotate(${angle})`}>
          <path d={tick} strokeWidth="2" pathLength={1} className="alpona-stroke" style={d(8.4 + i * 0.02)} />
        </g>
      ))}

      {/* 32 leaf curls around the edge */}
      {around(32).map((angle, i) => (
        <g key={`lc-${angle}`} transform={`rotate(${angle})`}>
          <path d={leafCurl} strokeWidth="2.5" pathLength={1} className="alpona-stroke" style={d(9 + i * 0.05)} />
        </g>
      ))}

      {/* Outer dotted halo */}
      {around(48).map((angle, i) => (
        <g key={`hd-${angle}`} transform={`rotate(${angle})`}>
          <circle cy="-478" r="4" fill="currentColor" stroke="none" className="alpona-dot" style={d(10.6 + i * 0.03)} />
        </g>
      ))}
    </svg>
  );
}
