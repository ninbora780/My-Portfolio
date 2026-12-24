import React from "react";

export interface SharinganProps {
  /** Sizing classes; the mark keeps a 1:1 aspect ratio. */
  className?: string;
  /** Unique prefix for SVG gradient ids when rendered multiple times. */
  idPrefix?: string;
  /** Seconds per full tomoe rotation. */
  spinSeconds?: number;
  /** Pulsing red glow + expanding ring. */
  glow?: boolean;
}

/**
 * Three-tomoe Sharingan emblem.
 *
 * Purely CSS/SVG: the inner tomoe group rotates on the compositor, the halo
 * breathes with opacity/transform, and static artwork never re-renders.
 */
export function Sharingan({
  className = "h-12 w-12",
  idPrefix = "sharingan",
  spinSeconds = 18,
  glow = true,
}: SharinganProps) {
  const irisId = `${idPrefix}-iris`;
  const tomoeRotations = [0, 120, 240];

  return (
    <span
      role="img"
      aria-label="Sharingan"
      className={`relative inline-flex aspect-square shrink-0 items-center justify-center ${className}`}
    >
      {glow ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[34%] animate-logo-glow rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.5),transparent_66%)] motion-reduce:animate-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[10%] animate-logo-pulse rounded-full border border-crimson/35 motion-reduce:animate-none"
          />
        </>
      ) : null}

      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_0_10px_rgba(225,29,46,0.65)]"
      >
        <defs>
          <radialGradient id={irisId} cx="38%" cy="32%" r="78%">
            <stop offset="0%" stopColor="#ff5a63" />
            <stop offset="48%" stopColor="#e11d2e" />
            <stop offset="100%" stopColor="#7a0713" />
          </radialGradient>
        </defs>

        {/* Dark outer limbal ring */}
        <circle cx="60" cy="60" r="57" fill="#080204" />
        <circle
          cx="60"
          cy="60"
          r="50"
          fill={`url(#${irisId})`}
          stroke="#ff7b84"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Three tomoe — slow rotation */}
        <g
          className="animate-logo-blades will-change-transform motion-reduce:animate-none"
          style={{
            animationDuration: `${spinSeconds}s`,
            transformBox: "view-box",
            transformOrigin: "center",
          }}
        >
          {tomoeRotations.map((rotation) => (
            <g key={rotation} transform={`rotate(${rotation} 60 60)`}>
              <circle cx="60" cy="27" r="8.6" fill="#070203" />
              <path
                d="M 52.4 31.5 C 55.5 39.5 62 43 60 50.5"
                fill="none"
                stroke="#070203"
                strokeWidth="7.2"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>

        {/* Iris details + pupil */}
        <circle
          cx="60"
          cy="60"
          r="46.5"
          fill="none"
          stroke="#070203"
          strokeOpacity="0.55"
          strokeWidth="2.4"
        />
        <circle cx="60" cy="60" r="6.4" fill="#070203" />
        <circle cx="58.4" cy="57.8" r="1.8" fill="#ff7b84" opacity="0.8" />
      </svg>
    </span>
  );
}

export default Sharingan;
