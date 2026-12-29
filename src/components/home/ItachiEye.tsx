import { useEffect, useRef } from "react";

interface ItachiEyeProps {
  active: boolean;
  idPrefix: string;
  imageAspectRatio: number;
  reduceMotion: boolean;
  activationDelayMs?: number;
}

// Coordinates in the original 750 × 796 Itachi artwork.
const EYE_X = 145 / 750;
const EYE_Y = 264 / 796;
const EFFECT_WIDTH = 64 / 750;
const CARD_ASPECT_RATIO = 4 / 5;
// Follow the painted iris and its slanted eyelids in the original artwork.
const IRIS_SHAPE = "M25 34 C25 29 27.5 25.5 31.7 24.2 L37.9 22.6 Q41 26.6 39.4 32.3 Q37.6 38.2 32.8 39.7 Q28.6 40.6 26.5 38.3 Z";

export function ItachiEye({ active, idPrefix, imageAspectRatio, reduceMotion, activationDelayMs = 0 }: ItachiEyeProps) {
  const rotorRef = useRef<SVGGElement>(null);
  const rotationRef = useRef<Animation | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      rotationRef.current?.cancel();
      rotationRef.current = null;
      return;
    }

    if (!active) {
      rotationRef.current?.pause();
      return;
    }

    if (!rotationRef.current && rotorRef.current) {
      rotationRef.current = rotorRef.current.animate(
        [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
        { duration: 18000, delay: activationDelayMs, iterations: Infinity, easing: "linear" },
      );
    }
    rotationRef.current?.play();

  }, [active, reduceMotion, activationDelayMs]);

  useEffect(() => () => {
    rotationRef.current?.cancel();
    rotationRef.current = null;
  }, []);

  // Match the portrait's object-cover, object-left crop at every card size.
  const widthFactor = Math.max(1, imageAspectRatio / CARD_ASPECT_RATIO);
  const heightFactor = Math.max(1, CARD_ASPECT_RATIO / imageAspectRatio);
  const irisId = `${idPrefix}-eye-iris`;
  const clipId = `${idPrefix}-eye-clip`;
  const glowId = `${idPrefix}-eye-glow`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      data-active={active ? "true" : "false"}
      style={{
        position: "absolute",
        height: "auto",
        aspectRatio: "1",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        overflow: "visible",
        left: `${EYE_X * widthFactor * 100}%`,
        top: `${(0.5 + (EYE_Y - 0.5) * heightFactor) * 100}%`,
        width: `${EFFECT_WIDTH * widthFactor * 100}%`,
      }}
    >
      <defs>
        <linearGradient id={irisId} x1="0%" y1="100%" x2="85%" y2="0%">
          <stop offset="0%" stopColor="#ff4b32" />
          <stop offset="38%" stopColor="#e71822" />
          <stop offset="75%" stopColor="#a70a19" />
          <stop offset="100%" stopColor="#690814" />
        </linearGradient>
        <clipPath id={clipId}><path d={IRIS_SHAPE} /></clipPath>
        <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      <g style={{
        opacity: active ? 1 : 0,
        transition: reduceMotion ? "none" : `opacity 550ms ease-out ${active ? activationDelayMs : 0}ms`,
      }}>
        <path d={IRIS_SHAPE} fill="#ff241c" opacity="0.8" filter={`url(#${glowId})`} />
        <path d={IRIS_SHAPE} fill={`url(#${irisId})`} opacity="0.82" />
        <g clipPath={`url(#${clipId})`}>
          <g ref={rotorRef} style={{ transformBox: "view-box", transformOrigin: "32px 32px" }} fill="#28050b">
            {[0, 120, 240].map((angle) => (
              <path key={angle} transform={`rotate(${angle} 32 32)`}
                d="M32 32 C32.9 29.3 31.5 27 28.8 26.5 C31.9 24.9 35.2 26.5 36.1 29.6 C34.4 28.9 33 30.1 32 32 Z" />
            ))}
            <path d="M32 30.4 L33.5 32 L32 33.6 L30.6 32 Z" fill="#1d0308" />
          </g>
          <path d="M27.5 35.8 Q29.1 37.5 31.4 37.6" fill="none" stroke="#ff6650" strokeWidth="0.8" opacity="0.75" />
        </g>
      </g>
    </svg>
  );
}
