"use client";

import Image from "next/image";
import { motion, type MotionValue } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ItachiEye } from "./ItachiEye";

interface CinematicPortraitProps {
  active: boolean;
  reduceMotion: boolean;
  baseSrc: string;
  transformedSrc: string;
  baseError: boolean;
  onBaseError: () => void;
  onImageLoad: (width: number, height: number) => void;
  imageAspectRatio: number;
  idPrefix: string;
  imageX: MotionValue<number>;
  imageY: MotionValue<number>;
}

const DURATION = 1500;
const WAVE_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const WAVE_OFFSETS = [0, 2.2, 3.2, 0, -2.8, -3.2, 0, 2.2, 0];
// The outline follows the silhouette in the existing Itachi artwork.
const SILHOUETTE = "M0 782 C12 691 15 601 40 535 Q58 480 93 398 L63 370 Q51 351 62 338 L90 312 Q74 295 60 275 L44 237 L31 254 Q32 180 56 149 Q75 112 122 87 Q166 65 219 70 Q312 68 370 143 L413 211 L435 259 L400 246 L417 284 Q463 288 477 307 Q484 368 468 405 Q519 444 554 493 Q591 540 609 617 Q614 684 625 796";

// Matching vertices let the image edge travel with the energy wave.
function waveClip(x: number) {
  const edge = WAVE_OFFSETS.map((offset, index) => `${x + offset}% ${index * 12.5}%`);
  return `polygon(0% 0%, ${edge.join(", ")}, 0% 100%)`;
}

const CLIP_FRAMES: Keyframe[] = [
  { clipPath: waveClip(-12), offset: 0 },
  { clipPath: waveClip(-12), offset: 0.14, easing: WAVE_EASE },
  { clipPath: waveClip(112), offset: 0.41 },
  { clipPath: waveClip(112), offset: 1 },
];

const SMOKE = [
  { left: "-26%", top: "24%", width: "85%", height: "42%", drift: "34%" },
  { left: "36%", top: "42%", width: "88%", height: "45%", drift: "-30%" },
  { left: "-12%", top: "67%", width: "105%", height: "35%", drift: "24%" },
];

const FEATHERS = [
  { x: "18%", y: "36%", dx: "-45px", dy: "-60px", angle: -65, size: 24 },
  { x: "42%", y: "48%", dx: "-22px", dy: "-90px", angle: 75, size: 19 },
  { x: "64%", y: "38%", dx: "38px", dy: "-72px", angle: -90, size: 28 },
  { x: "79%", y: "62%", dx: "28px", dy: "-65px", angle: 80, size: 20 },
];

const SPARKS = [
  { x: 12, y: 62, size: 3, duration: 3100 },
  { x: 24, y: 42, size: 2, duration: 3600 },
  { x: 36, y: 76, size: 3, duration: 2900 },
  { x: 48, y: 54, size: 2, duration: 3400 },
  { x: 60, y: 72, size: 3, duration: 3900 },
  { x: 72, y: 44, size: 2, duration: 3200 },
  { x: 84, y: 68, size: 3, duration: 3700 },
];

/** The reveal stays inside the existing portrait frame. */
export function CinematicPortrait({
  active, reduceMotion, baseSrc, transformedSrc, baseError, onBaseError,
  onImageLoad, imageAspectRatio, idPrefix, imageX, imageY,
}: CinematicPortraitProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const playing = active && loadedSrc === transformedSrc;
  const human = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDivElement>(null);
  const wave = useRef<HTMLDivElement>(null);
  const waveGlow = useRef<HTMLDivElement>(null);
  const burst = useRef<SVGRectElement>(null);
  const rim = useRef<SVGGElement>(null);
  const smoke = useRef<(HTMLDivElement | null)[]>([]);
  const feathers = useRef<(HTMLDivElement | null)[]>([]);
  const sparks = useRef<(HTMLSpanElement | null)[]>([]);
  const timeline = useRef<Animation[]>([]);

  useLayoutEffect(() => {
    const tracks: Animation[] = [];
    const add = (element: Element | null, frames: Keyframe[]) => {
      if (!element) return;
      const animation = element.animate(frames, { duration: DURATION, fill: "both" });
      animation.pause();
      animation.currentTime = 0;
      tracks.push(animation);
    };

    add(human.current, [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: 0.3 },
      { opacity: 0, offset: 0.72, easing: "ease-out" },
      { opacity: 0, offset: 1 },
    ]);
    add(shade.current, [
      { opacity: 0, offset: 0 },
      { opacity: 0.8, offset: 0.2, easing: "ease-out" },
      { opacity: 0.35, offset: 0.48, easing: "ease-out" },
      { opacity: 0, offset: 0.75 },
      { opacity: 0, offset: 1 },
    ]);
    add(reveal.current, CLIP_FRAMES);
    add(zoom.current, [
      { opacity: 0, transform: "scale(1.15) skewX(-2deg)", offset: 0 },
      { opacity: 0, transform: "scale(1.15) skewX(-2deg)", offset: 0.2, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      { opacity: 1, transform: "scale(1.06) skewX(0deg)", offset: 0.72 },
      { opacity: 1, transform: "scale(1.06) skewX(0deg)", offset: 1 },
    ]);
    add(wave.current, [
      { transform: "translate3d(-62%, 0, 0)", offset: 0 },
      { transform: "translate3d(-62%, 0, 0)", offset: 0.14, easing: WAVE_EASE },
      { transform: "translate3d(62%, 0, 0)", offset: 0.41 },
      { transform: "translate3d(62%, 0, 0)", offset: 1 },
    ]);
    add(waveGlow.current, [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: 0.13 },
      { opacity: 0.85, offset: 0.18 },
      { opacity: 0.85, offset: 0.35 },
      { opacity: 0, offset: 0.43 },
      { opacity: 0, offset: 1 },
    ]);
    add(burst.current, [
      { opacity: 0, transform: "scale(0.7)", offset: 0 },
      { opacity: 0, transform: "scale(0.7)", offset: 0.3 },
      { opacity: 0.78, transform: "scale(1.02)", offset: 0.55, easing: "ease-out" },
      { opacity: 0.2, transform: "scale(1.18)", offset: 0.85 },
      { opacity: 0.12, transform: "scale(1.18)", offset: 1 },
    ]);
    add(rim.current, [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: 0.3 },
      { opacity: 1, offset: 0.7, easing: "ease-out" },
      { opacity: 0.65, offset: 1 },
    ]);
    smoke.current.forEach((element, index) => {
      const drift = SMOKE[index].drift;
      add(element, [
        { opacity: 0, transform: "translate3d(0, 12%, 0) scale(0.85)", offset: 0 },
        { opacity: 0, transform: "translate3d(0, 12%, 0) scale(0.85)", offset: 0.15 },
        { opacity: 0.75, offset: 0.48 },
        { opacity: 0.28, transform: `translate3d(${drift}, -20%, 0) scale(1.2)`, offset: 0.9 },
        { opacity: 0.2, transform: `translate3d(${drift}, -20%, 0) scale(1.2)`, offset: 1 },
      ]);
    });
    feathers.current.forEach((element, index) => {
      const feather = FEATHERS[index];
      add(element, [
        { opacity: 0, transform: "translate3d(0, 0, 0) rotate(0deg)", offset: 0 },
        { opacity: 0, transform: "translate3d(0, 0, 0) rotate(0deg)", offset: 0.2 + index * 0.025 },
        { opacity: 0.9, offset: 0.43 + index * 0.02 },
        { opacity: 0, transform: `translate3d(${feather.dx}, ${feather.dy}, 0) rotate(${feather.angle}deg)`, offset: 0.95 },
        { opacity: 0, transform: `translate3d(${feather.dx}, ${feather.dy}, 0) rotate(${feather.angle}deg)`, offset: 1 },
      ]);
    });
    timeline.current = tracks;
    return () => {
      tracks.forEach((animation) => animation.cancel());
      timeline.current = [];
    };
  }, []);

  useLayoutEffect(() => {
    const now = document.timeline.currentTime;
    timeline.current.forEach((animation) => {
      const time = Number(animation.currentTime ?? 0);
      const end = playing ? DURATION : 0;
      if (reduceMotion || time === end) {
        animation.pause();
        animation.currentTime = end;
        return;
      }
      const rate = playing ? 1 : -1;
      animation.playbackRate = rate;
      animation.currentTime = time;
      animation.play();
      if (typeof now === "number") animation.startTime = now - time / rate;
    });
  }, [playing, reduceMotion]);

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const animations = sparks.current.flatMap((element, index) => {
      if (!element) return [];
      const animation = element.animate([
        { opacity: 0, transform: "translate3d(0, 8px, 0) scale(0.7)" },
        { opacity: 0.85, offset: 0.25 },
        { opacity: 0.55, offset: 0.7 },
        { opacity: 0, transform: `translate3d(${index % 2 ? -12 : 12}px, -55px, 0) scale(0.4)` },
      ], { duration: SPARKS[index].duration, delay: 100 + index * 140, iterations: Infinity, easing: "ease-in-out" });
      return [animation];
    });
    return () => animations.forEach((animation) => animation.cancel());
  }, [playing, reduceMotion]);

  const parallax = { x: reduceMotion ? 0 : imageX, y: reduceMotion ? 0 : imageY };

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div ref={human} className="absolute inset-0">
        <motion.div className="absolute inset-0" style={{ ...parallax, scale: reduceMotion ? 1 : 1.06 }}>
          {baseError ? (
            <div className="flex h-full w-full items-center justify-center bg-[#160609]">
              <span className="font-serif text-6xl italic text-red-400">B.</span>
            </div>
          ) : (
            <Image src={baseSrc} alt="N. Bora — full-stack developer" fill priority
              sizes="(max-width: 1024px) 90vw, 420px" onError={onBaseError}
              className="object-cover object-[center_34%]" />
          )}
        </motion.div>
      </div>

      <div ref={shade} aria-hidden="true" className="pointer-events-none absolute inset-0"
        style={{ opacity: 0, background: "radial-gradient(ellipse at 48% 38%, rgba(12,0,5,.25), rgba(4,0,3,.92) 85%)" }} />

      <div ref={reveal} aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ clipPath: waveClip(-12) }}>
        <motion.div className="absolute inset-0" style={parallax}>
          <div ref={zoom} className="absolute inset-0" style={{ opacity: 0, transform: "scale(1.15) skewX(-2deg)" }}>
            <Image src={transformedSrc} alt="" fill loading="eager"
              sizes="(max-width: 1024px) 90vw, 420px" className="object-cover object-left"
              onLoad={(event) => {
                onImageLoad(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight);
                setLoadedSrc(transformedSrc);
              }} />
            <svg aria-hidden="true" viewBox="0 0 750 796" preserveAspectRatio="xMinYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full">
              <defs>
                <mask id={`${idPrefix}-scene-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="750" height="796">
                  <rect width="750" height="796" fill="white" />
                  <path d={`${SILHOUETTE} L0 796 Z`} fill="black" />
                </mask>
                <radialGradient id={`${idPrefix}-burst`} cx="35%" cy="30%" r="75%">
                  <stop offset="0%" stopColor="#ff4932" stopOpacity=".95" />
                  <stop offset="42%" stopColor="#ed1227" stopOpacity=".48" />
                  <stop offset="100%" stopColor="#b60016" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g mask={`url(#${idPrefix}-scene-mask)`}>
                <rect ref={burst} width="750" height="796" fill={`url(#${idPrefix}-burst)`}
                  style={{ opacity: 0, transform: "scale(0.7)", transformBox: "view-box", transformOrigin: "260px 240px" }} />
              </g>
              <g ref={rim} style={{ opacity: 0 }} fill="none" stroke="#ff2931" strokeLinejoin="round" strokeLinecap="round">
                {[14, 7, 2].map((width, index) => (
                  <path key={width} d={SILHOUETTE} strokeWidth={width} strokeOpacity={[0.07, 0.14, 0.32][index]} />
                ))}
              </g>
            </svg>
            <ItachiEye active={playing} reduceMotion={reduceMotion} idPrefix={idPrefix}
              imageAspectRatio={imageAspectRatio} activationDelayMs={870} />
          </div>
        </motion.div>
      </div>

      {SMOKE.map((layer, index) => (
        <div key={index} ref={(element) => { smoke.current[index] = element; }} aria-hidden="true"
          className="pointer-events-none absolute rounded-[50%]"
          style={{ opacity: 0, left: layer.left, top: layer.top, width: layer.width, height: layer.height,
            background: "radial-gradient(ellipse, rgba(7,3,7,.95) 0%, rgba(12,4,9,.72) 35%, transparent 72%)" }} />
      ))}

      <div ref={waveGlow} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: 0 }}>
        <div ref={wave} className="absolute inset-0" style={{ transform: "translate3d(-62%, 0, 0)" }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
            {[12, 6, 2, 0.7].map((width, index) => (
              <path key={width} d="M50 0 C51 5 54 8 52.2 12.5 S55 21 53.2 25 S49 33 50 37.5 S46 46 47.2 50 S45 58 46.8 62.5 S51 71 50 75 S54 83 52.2 87.5 S51 96 50 100"
                fill="none" stroke={index === 3 ? "#ffb1a0" : "#ff242a"} strokeWidth={width}
                strokeOpacity={[0.08, 0.17, 0.5, 0.9][index]} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        </div>
      </div>

      {FEATHERS.map((feather, index) => (
        <div key={index} ref={(element) => { feathers.current[index] = element; }} aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ opacity: 0, left: feather.x, top: feather.y, width: feather.size, height: feather.size * 1.8 }}>
          <svg viewBox="0 0 24 44" className="h-full w-full">
            <path d="M12 42 C11 32 4 28 3 17 C2 10 8 3 15 1 C22 7 23 14 20 21 C17 30 13 34 12 42Z"
              fill="#100810" stroke="#6b2630" strokeWidth="0.8" />
            <path d="M12 40 Q13 19 15 5 M13 28 L6 20 M14 21 L20 14 M14 16 L8 10"
              fill="none" stroke="#71404a" strokeWidth="0.8" />
          </svg>
        </div>
      ))}

      {SPARKS.map((spark, index) => (
        <span key={index} ref={(element) => { sparks.current[index] = element; }} aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={{ left: `${spark.x}%`, top: `${spark.y}%`, width: spark.size, height: spark.size,
            opacity: 0, background: "#ff5345", boxShadow: "0 0 7px 2px rgba(255,32,24,.65)" }} />
      ))}
    </div>
  );
}
