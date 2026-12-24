import React from "react";

export interface AnimatedLogoProps {
  /** Extra sizing classes. The mark keeps a 1:1 aspect ratio. */
  className?: string;
  /** Unique prefix for SVG gradient/clip IDs when rendered multiple times. */
  idPrefix?: string;
}

/**
 * Red-and-black circular identity mark.
 *
 * Layering keeps the outer black border and red eye stable while the inner
 * black pattern rotates clockwise like a slow Sharingan. All motion is
 * CSS-only (transform/opacity) so it stays composited and causes zero React
 * re-renders.
 */
export function AnimatedLogo({
  className = "h-24 w-24 sm:h-28 sm:w-28",
  idPrefix = "portfolio-logo",
}: AnimatedLogoProps) {
  const ringGradientId = `${idPrefix}-ring`;
  const redGradientId = `${idPrefix}-red`;

  return (
    <div
      role="img"
      aria-label="N. Bora logo"
      className={`relative aspect-square shrink-0 ${className}`}
    >
      {/* Soft red glow halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[32%] rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.4),transparent_66%)] opacity-70 animate-logo-glow will-change-[opacity,transform] motion-reduce:animate-none"
      />

      {/* Expanding depth pulse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[8%] rounded-full border border-red-500/30 animate-logo-pulse will-change-[opacity,transform] motion-reduce:animate-none"
      />

      {/* Rotating orbit rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[22%] animate-orbit-slow text-red-700/45 will-change-transform motion-reduce:animate-none"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full">
          <g fill="none" stroke="currentColor" strokeWidth="0.9">
            <ellipse cx="70" cy="70" rx="64" ry="24" opacity="0.8" />
            <ellipse
              cx="70"
              cy="70"
              rx="64"
              ry="24"
              transform="rotate(60 70 70)"
              opacity="0.5"
            />
            <ellipse
              cx="70"
              cy="70"
              rx="64"
              ry="24"
              transform="rotate(120 70 70)"
              opacity="0.7"
            />
          </g>
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[14%] animate-orbit-reverse text-red-600/40 will-change-transform motion-reduce:animate-none"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full">
          <circle
            cx="70"
            cy="70"
            r="61"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Continuously rotating outer decorative ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[10%] animate-spin-slow will-change-transform motion-reduce:animate-none"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full">
          <defs>
            <linearGradient
              id={ringGradientId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
              <stop offset="45%" stopColor="#ef4444" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <circle
            cx="70"
            cy="70"
            r="66"
            fill="none"
            stroke={`url(#${ringGradientId})`}
            strokeWidth="1.6"
            strokeDasharray="46 16 8 16"
            strokeLinecap="round"
          />
          <circle cx="70" cy="4" r="1.8" fill="#ef4444" />
          <circle cx="70" cy="136" r="1.2" fill="#b91c1c" />
        </svg>
      </div>

      {/* Stable logo disc — outer black border never rotates */}
      <div className="relative z-10 h-full w-full overflow-hidden rounded-full bg-[#070707] shadow-[0_14px_30px_-10px_rgba(8,4,23,0.55),0_0_22px_rgba(185,28,28,0.28),0_0_0_1px_rgba(255,255,255,0.08)]">
        <svg
          viewBox="0 0 120 120"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={redGradientId} cx="36%" cy="30%" r="80%">
              <stop offset="0%" stopColor="#d61b1b" />
              <stop offset="55%" stopColor="#b70c0c" />
              <stop offset="100%" stopColor="#8b0606" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="53.5" fill={`url(#${redGradientId})`} />
        </svg>

        {/* Gentle pulsing red background light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5.5%] rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(248,113,113,0.5),rgba(185,28,28,0.18)_45%,transparent_72%)] animate-logo-eye-pulse will-change-[opacity] motion-reduce:animate-none"
        />

        {/* Rotating inner black eye pattern (clockwise, 16s loop) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 origin-center animate-logo-blades will-change-transform motion-reduce:animate-none"
        >
          <svg viewBox="0 0 120 120" className="h-full w-full">
            <g transform="translate(60 60)">
              {/* Thin orbit lines */}
              <g
                fill="none"
                stroke="#070707"
                strokeWidth="2.2"
                opacity="0.96"
              >
                <ellipse cx="0" cy="0" rx="43" ry="13.5" />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="43"
                  ry="13.5"
                  transform="rotate(60)"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="43"
                  ry="13.5"
                  transform="rotate(120)"
                />
              </g>

              {/* Three sweeping pinwheel blades */}
              <g fill="#060606">
                {[0, 120, 240].map((rotation) => (
                  <path
                    key={rotation}
                    d="M 0 -48 C 15 -37 21 -20 16 -4 C 11 11 -3 24 -27 35 C -13 17 -6 2 -7 -12 C -8 -26 -5 -39 0 -48 Z"
                    transform={`rotate(${rotation})`}
                  />
                ))}
              </g>
            </g>
          </svg>
        </div>

        {/* Stable red centre dot */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[12%] w-[12%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b30a0a] shadow-[0_0_0_1px_rgba(0,0,0,0.45)]"
        />
      </div>
    </div>
  );
}

export default AnimatedLogo;
