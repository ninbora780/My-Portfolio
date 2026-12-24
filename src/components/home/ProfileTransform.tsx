"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";
import { ItachiEye } from "./ItachiEye";
import { CinematicPortrait } from "./CinematicPortrait";
import { PerchedRaven } from "./PerchedRaven";

export interface ProfileTransformProps {
  /** Portrait shown in the resting state. */
  baseSrc?: string;
  /** Portrait revealed on hover / tap / keyboard activation. */
  transformedSrc?: string;
  /** Unique prefix for SVG gradient ids when rendered multiple times. */
  idPrefix?: string;
  className?: string;
  /** Tailwind max-width utility controlling the portrait frame size. */
  maxWidthClassName?: string;
  /** Enable the staged Human-to-Itachi reveal for the hero portrait. */
  cinematic?: boolean;
  /** Place a standing raven perched on the top edge of the portrait frame. */
  perchedRaven?: boolean;
  /** Optional start delay (ms) so multiple perched ravens move out of phase. */
  ravenDelayMs?: number;
}

const EMBERS = [
  { left: "14%", size: 4, duration: 3.6, delay: 0, drift: 16 },
  { left: "29%", size: 3, duration: 4.4, delay: 0.9, drift: -12 },
  { left: "47%", size: 5, duration: 3.9, delay: 1.7, drift: 20 },
  { left: "63%", size: 3, duration: 4.8, delay: 0.4, drift: -16 },
  { left: "78%", size: 4, duration: 3.3, delay: 2.2, drift: 12 },
  { left: "88%", size: 3, duration: 4.6, delay: 1.3, drift: -10 },
  { left: "37%", size: 2.5, duration: 4.1, delay: 2.8, drift: 8 },
];

/**
 * Interactive portrait: rests as Bora's own photo, then awakens into a
 * cinematic Itachi Uchiha / Sharingan state on hover, tap or keyboard toggle.
 * Runs entirely on CSS transforms/opacity and a tiny bit of local state.
 */
export function ProfileTransform({
  baseSrc = "/images/profile.jpg",
  transformedSrc = "/images/itachi-hover.jpg",
  idPrefix = "profile",
  className = "",
  maxWidthClassName = "max-w-[420px]",
  cinematic = false,
  perchedRaven = false,
  ravenDelayMs = 0,
}: ProfileTransformProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const [baseError, setBaseError] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState(750 / 796);
  const activeRef = useRef(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 22, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 22, mass: 0.6 });
  const rotateX = useTransform(smoothY, [-1, 1], [4, -4]);
  const rotateY = useTransform(smoothX, [-1, 1], [-5, 5]);
  const imageX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const imageY = useTransform(smoothY, [-1, 1], [-4, 4]);

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, x)));
    pointerY.set(Math.max(-1, Math.min(1, y)));
  };

  const activate = useCallback(() => {
    if (activeRef.current) return;
    activeRef.current = true;
    setActive(true);
  }, []);

  const deactivate = useCallback(() => {
    if (!activeRef.current) return;
    activeRef.current = false;
    setActive(false);
  }, []);

  const toggle = useCallback(() => {
    if (activeRef.current) {
      deactivate();
    } else {
      activate();
    }
  }, [activate, deactivate]);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") activate();
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    resetPointer();
    if (event.pointerType === "mouse") deactivate();
  };

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const pointerType = (event.nativeEvent as PointerEvent).pointerType;
    if (pointerType === "mouse") return;

    const touchLike =
      pointerType === "touch" ||
      pointerType === "pen" ||
      window.matchMedia("(pointer: coarse), (hover: none)").matches;

    if (touchLike) toggle();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <div className={`relative mx-auto w-full ${maxWidthClassName} ${className}`}>
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={active}
        aria-label="Awaken the Sharingan: reveal Itachi Uchiha over Bora's portrait. Hover, tap, or press Enter."
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={resetPointer}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          resetPointer();
          deactivate();
        }}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformPerspective: 1400,
        }}
        className="group/profile relative block cursor-pointer touch-manipulation select-none rounded-[2rem] outline-none focus-visible:ring-2 focus-visible:ring-red-500/70 focus-visible:ring-offset-4 focus-visible:ring-offset-night"
      >
        {perchedRaven ? (
          <PerchedRaven
            active={active}
            reduceMotion={reduceMotion}
            initialDelayMs={ravenDelayMs}
            className="absolute bottom-full left-0 z-40 w-[32%] translate-y-[9.2%]"
          />
        ) : null}
        <div
          className={`relative overflow-hidden rounded-[2rem] border bg-[#080305] shadow-[0_34px_80px_rgba(0,0,0,0.8)] transition-colors duration-700 ease-out ${
            active
              ? "border-red-500/60"
              : "border-red-500/20"
          }`}
        >
          {/* Inner hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 z-30 rounded-[1.55rem] border border-white/[0.06]"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            {cinematic ? (
              <CinematicPortrait
                active={active}
                reduceMotion={reduceMotion}
                baseSrc={baseSrc}
                transformedSrc={transformedSrc}
                baseError={baseError}
                onBaseError={() => setBaseError(true)}
                onImageLoad={(width, height) => {
                  if (width && height) setImageAspectRatio(width / height);
                }}
                imageAspectRatio={imageAspectRatio}
                idPrefix={idPrefix}
                imageX={imageX}
                imageY={imageY}
              />
            ) : (
              <>
            {/* Resting portrait: Bora */}
            <motion.div
              className="absolute inset-0"
              style={{ x: reduceMotion ? 0 : imageX, y: reduceMotion ? 0 : imageY }}
              initial={false}
              animate={
                reduceMotion
                  ? { scale: 1 }
                  : active
                    ? { scale: 1.1 }
                    : { scale: [1.06, 1.085, 1.06] }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : active
                    ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                    : { scale: { duration: 9, repeat: Infinity, ease: "easeInOut" } }
              }
            >
              {!baseError ? (
                <Image
                  src={baseSrc}
                  alt="N. Bora — full-stack developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  onError={() => setBaseError(true)}
                  className={`object-cover object-[center_34%] transition-[filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active ? "brightness-[0.72] saturate-[0.8]" : "brightness-100 saturate-100"
                  }`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#3a0a12,#080305_70%)]">
                  <span className="font-serif text-6xl italic text-red-400">B.</span>
                </div>
              )}
            </motion.div>

            {/* Awakened layer: Itachi Uchiha */}
            <div
              aria-hidden={!active}
              className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active
                  ? "scale-100 opacity-100"
                  : "scale-[1.08] opacity-0"
              }`}
            >
              <motion.div
                className="absolute inset-0"
                style={{
                  x: reduceMotion ? 0 : imageX,
                  y: reduceMotion ? 0 : imageY,
                  scale: reduceMotion ? 1 : 1.06,
                }}
              >
                <Image
                  src={transformedSrc}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-left"
                  onLoad={(event) => {
                    const { naturalWidth, naturalHeight } = event.currentTarget;
                    if (naturalWidth && naturalHeight) {
                      setImageAspectRatio(naturalWidth / naturalHeight);
                    }
                  }}
                />

                <ItachiEye
                  active={active}
                  idPrefix={idPrefix}
                  imageAspectRatio={imageAspectRatio}
                  reduceMotion={reduceMotion}
                />

                {/* Crimson rim — keeps the awakened face cinematic and cohesive. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(120,5,18,0.24)_76%,rgba(8,1,4,0.78)_100%)]"
                />
              </motion.div>
            </div>
              </>
            )}

            {/* A slow reflection crosses both portrait states. */}
            {!reduceMotion ? (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
                <motion.span
                  className="absolute -top-1/4 left-0 h-[150%] w-2/3 bg-[linear-gradient(115deg,transparent_30%,rgba(255,221,220,0.13)_48%,transparent_65%)]"
                  initial={{ x: "-170%" }}
                  animate={{ x: ["-170%", "240%"] }}
                  transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 5.5, ease: "easeInOut" }}
                />
              </div>
            ) : null}

            {/* Chakra embers rising inside the frame */}
            {active && !cinematic ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
              >
                {EMBERS.map((ember, index) => (
                  <span
                    key={index}
                    className="absolute bottom-0 rounded-full bg-red-400 shadow-[0_0_8px_2px_rgba(239,68,68,0.75)] [animation:ember-rise_linear_infinite] motion-reduce:hidden"
                    style={{
                      left: ember.left,
                      width: ember.size,
                      height: ember.size,
                      animationDuration: `${ember.duration}s`,
                      animationDelay: `-${ember.delay}s`,
                      ["--ember-drift" as string]: `${ember.drift}px`,
                    }}
                  />
                ))}
              </div>
            ) : null}

            {/* Bottom cinematic scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-[#050203] via-[#050203]/15 to-transparent"
            />

            {/* Bottom overlay */}
            <div className="absolute inset-x-4 bottom-4 z-30 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
              <div className="min-w-0">
                <p className="relative grid overflow-hidden font-serif text-2xl italic leading-none text-bone sm:text-[1.7rem]">
                  <span
                    className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-500 ease-out ${
                      active
                        ? "-translate-y-2 opacity-0"
                        : "translate-y-0 opacity-100"
                    }`}
                  >
                    <span className="[@media(pointer:coarse)]:hidden">
                      Hover to awaken
                    </span>
                    <span className="hidden [@media(pointer:coarse)]:inline">
                      Tap to awaken
                    </span>
                  </span>
                  <span
                    className={`col-start-1 row-start-1 whitespace-nowrap text-red-300 transition-all duration-500 ease-out ${
                      active
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-0"
                    }`}
                  >
                    Sharingan awakened
                  </span>
                </p>
              </div>
              <span
                aria-hidden="true"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-500 ease-out ${
                  active
                    ? "rotate-90 border-red-400/70 bg-red-600/25 text-red-200 shadow-[0_0_22px_rgba(225,29,46,0.55)]"
                    : "border-white/20 bg-white/5 text-bone/80 backdrop-blur-md"
                }`}
              >
                <span
                  className={`block transition-transform duration-500 ${
                    active ? "-rotate-90" : "rotate-0"
                  }`}
                >
                  {active ? "✦" : "↗"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </motion.div>

    </div>
  );
}

export default ProfileTransform;
