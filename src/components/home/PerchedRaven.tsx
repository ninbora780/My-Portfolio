"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";

export interface PerchedRavenProps {
  /** Mirrors the portrait's awakened Itachi state. */
  active?: boolean;
  /** Respect the user's reduced-motion preference. */
  reduceMotion?: boolean;
  /** Optional starting delay (ms) so multiple ravens move out of phase. */
  initialDelayMs?: number;
  className?: string;
}

type Facing = "left" | "right";
type RavenMode = "inspect" | "walk" | "hop" | "peck" | "turn";

interface RavenStep {
  mode: RavenMode;
  /** Horizontal offset in % of the raven's own width (32% of card width). */
  x: string;
  facing: Facing;
  ms: number;
}

// Claws span 17%..56.3% of raven width (center 36.6%).
// On a w-[32%] raven above a rounded-[2rem] card, 50%..178% keeps both claws
// strictly on the flat straight horizontal top border.
const RIGHT_X = "178%";
const MID_X = "108%";
const LEFT_X = "50%";

const PATROL: RavenStep[] = [
  { mode: "inspect", x: RIGHT_X, facing: "left", ms: 2600 },
  { mode: "walk", x: MID_X, facing: "left", ms: 2000 },
  { mode: "peck", x: MID_X, facing: "left", ms: 1700 },
  { mode: "hop", x: LEFT_X, facing: "left", ms: 720 },
  { mode: "inspect", x: LEFT_X, facing: "left", ms: 2100 },
  { mode: "turn", x: LEFT_X, facing: "right", ms: 520 },
  { mode: "walk", x: MID_X, facing: "right", ms: 1900 },
  { mode: "inspect", x: MID_X, facing: "right", ms: 1700 },
  { mode: "walk", x: RIGHT_X, facing: "right", ms: 1900 },
  { mode: "turn", x: RIGHT_X, facing: "left", ms: 520 },
  { mode: "peck", x: RIGHT_X, facing: "left", ms: 1600 },
];

const IMAGE_PROPS = {
  width: 560,
  height: 518,
  priority: true,
  unoptimized: true,
  draggable: false,
} as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Articulated perched raven that walks, hops, turns on its claws, pecks the
 * portrait border, looks around, blinks, and locks alert when awakened.
 */
export function PerchedRaven({
  active = false,
  reduceMotion = false,
  initialDelayMs = 0,
  className = "",
}: PerchedRavenProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (reduceMotion || active) return;

    const current = PATROL[stepIndex];
    const delay =
      !hasStartedRef.current && initialDelayMs > 0
        ? initialDelayMs
        : current.ms;
    hasStartedRef.current = true;

    const timer = window.setTimeout(() => {
      setStepIndex((index) => (index + 1) % PATROL.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [active, initialDelayMs, reduceMotion, stepIndex]);

  const step = reduceMotion ? PATROL[0] : PATROL[stepIndex];
  const mode: RavenMode = active ? "inspect" : step.mode;
  const isWalking = !reduceMotion && !active && mode === "walk";
  const isHopping = !reduceMotion && !active && mode === "hop";
  const isPecking = !reduceMotion && !active && mode === "peck";

  // Horizontal travel wrapper sits outside the flip so motion never fights scaleX.
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.55)] ${className}`}
      initial={false}
      animate={{ x: step.x }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : isWalking
            ? { duration: step.ms / 1000, ease: "linear" }
            : isHopping
              ? { duration: step.ms / 1000, ease: [0.35, 0, 0.25, 1] }
              : { duration: 0.35, ease: EASE_OUT }
      }
    >
      {/* Flip smoothly around the center of the claws (36.6%) so turning never teleports. */}
      <motion.div
        className="relative aspect-[560/518] w-full"
        style={{ transformOrigin: "36.6% 50%" }}
        initial={false}
        animate={{ scaleX: step.facing === "right" ? -1 : 1 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.28, ease: [0.4, 0, 0.2, 1] }
        }
      >
        {/* Whole-body hop arc, walking stride bounce, and pecking lean */}
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: "38% 92%" }}
          initial={false}
          animate={
            reduceMotion
              ? { y: "0%", rotate: 0 }
              : active
                ? { y: "0%", rotate: -1 }
                : isWalking
                  ? {
                      y: ["0%", "-2.4%", "0%", "-2.2%", "0%"],
                      rotate: [-1.5, -3.2, -1.2, -3.0, -1.5],
                    }
                  : isHopping
                    ? {
                        y: ["0%", "1.4%", "-9.5%", "-8.0%", "1.0%", "0%"],
                        rotate: [0, -4, -6, 3, -1.5, 0],
                      }
                    : isPecking
                      ? {
                          y: ["0%", "0.6%", "2.8%", "0.2%", "2.6%", "0%"],
                          rotate: [0, -2, -9.5, -1, -8.5, 0],
                        }
                      : { y: "0%", rotate: 0 }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : isWalking
                ? { duration: 0.66, repeat: Infinity, ease: "easeInOut" }
                : isHopping
                  ? {
                      duration: step.ms / 1000,
                      times: [0, 0.14, 0.45, 0.65, 0.88, 1],
                      ease: "easeInOut",
                    }
                  : isPecking
                    ? {
                        duration: step.ms / 1000,
                        times: [0, 0.16, 0.3, 0.48, 0.64, 1],
                        ease: EASE_OUT,
                      }
                    : { duration: 0.35, ease: EASE_OUT }
          }
        >
          {/* Back leg (further foot) steps alternately during walk */}
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: "40.5% 76%" }}
            initial={false}
            animate={
              reduceMotion
                ? { rotate: 0 }
                : isWalking
                  ? { rotate: [-11, 13, -11] }
                  : isHopping
                    ? { rotate: [0, 8, -10, 0] }
                    : { rotate: 0 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : isWalking
                  ? { duration: 0.66, repeat: Infinity, ease: "easeInOut" }
                  : isHopping
                    ? { duration: step.ms / 1000, ease: "easeInOut" }
                    : { duration: 0.25, ease: EASE_OUT }
            }
          >
            <Image
              src="/images/perched-raven-leg-back.webp"
              alt=""
              {...IMAGE_PROPS}
              className="absolute inset-0 h-full w-full"
            />
          </motion.div>

          {/* Front leg (closer foot) counter-steps opposite the back leg */}
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: "52% 77.5%" }}
            initial={false}
            animate={
              reduceMotion
                ? { rotate: 0 }
                : isWalking
                  ? { rotate: [13, -11, 13] }
                  : isHopping
                    ? { rotate: [0, 10, -8, 0] }
                    : { rotate: 0 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : isWalking
                  ? { duration: 0.66, repeat: Infinity, ease: "easeInOut" }
                  : isHopping
                    ? { duration: step.ms / 1000, ease: "easeInOut" }
                    : { duration: 0.25, ease: EASE_OUT }
            }
          >
            <Image
              src="/images/perched-raven-leg-front.webp"
              alt=""
              {...IMAGE_PROPS}
              className="absolute inset-0 h-full w-full"
            />
          </motion.div>

          {/* Upper body, tail, and head share one calm breathing motion. */}
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: "45% 75%" }}
            initial={false}
            animate={
              reduceMotion
                ? { scaleX: 1, scaleY: 1 }
                : active
                  ? { scaleX: 1.01, scaleY: 1.024 }
                  : { scaleX: [1, 1.005, 1], scaleY: [1, 1.015, 1] }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : active
                  ? { duration: 0.45, ease: EASE_OUT }
                  : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            {/* Tail feathers tuck cleanly behind the folded wing edge. */}
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: "69% 65%" }}
              initial={false}
              animate={
                reduceMotion
                  ? { rotate: 0 }
                  : active
                    ? { rotate: -2.6 }
                    : isWalking
                      ? { rotate: [-2.0, 2.2, -2.0] }
                      : isHopping
                        ? { rotate: [0, -3.5, 2.5, 0] }
                        : isPecking
                          ? { rotate: [0, 3.0, 0.5, 2.8, 0] }
                          : { rotate: [0, 0, 2.2, -1.8, 0.8, 0, 0] }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : active
                    ? { duration: 0.45, ease: EASE_OUT }
                    : isWalking
                      ? { duration: 0.66, repeat: Infinity, ease: "easeInOut" }
                      : isHopping || isPecking
                        ? { duration: step.ms / 1000, ease: "easeInOut" }
                        : {
                            duration: 7.2,
                            times: [0, 0.45, 0.5, 0.56, 0.62, 0.68, 1],
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
              }
            >
              <Image
                src="/images/perched-raven-tail.webp"
                alt=""
                {...IMAGE_PROPS}
                className="absolute inset-0 h-full w-full"
              />
            </motion.div>

            {/* Torso and folded wings */}
            <Image
              src="/images/perched-raven-body.webp"
              alt=""
              {...IMAGE_PROPS}
              className="absolute inset-0 h-full w-full"
            />

            {/* Head, neck ruff, crimson eye glint, and blinking eyelid */}
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: "29% 19%" }}
              initial={false}
              animate={
                reduceMotion
                  ? { rotate: 0, y: "0%" }
                  : active
                    ? { rotate: -6.0, y: "0.4%" }
                    : isWalking
                      ? {
                          rotate: [-2.0, 1.5, -2.0],
                          y: ["0%", "0.6%", "0%"],
                        }
                      : isHopping
                        ? { rotate: [-4, 4, 0], y: "0%" }
                        : isPecking
                          ? {
                              rotate: [0, -2, -10.5, 1, -9.5, 0],
                              y: ["0%", "0%", "0.9%", "0%", "0.8%", "0%"],
                            }
                          : {
                              rotate: [0, -6.5, -6.5, 4.8, 4.8, -2.5, 0],
                              y: [
                                "0%",
                                "0.4%",
                                "0.4%",
                                "-0.3%",
                                "-0.3%",
                                "0.4%",
                                "0%",
                              ],
                            }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : active
                    ? { duration: 0.4, ease: EASE_OUT }
                    : isWalking
                      ? { duration: 0.66, repeat: Infinity, ease: "easeInOut" }
                      : isHopping
                        ? { duration: step.ms / 1000, ease: "easeInOut" }
                        : isPecking
                          ? {
                              duration: step.ms / 1000,
                              times: [0, 0.16, 0.3, 0.48, 0.64, 1],
                              ease: EASE_OUT,
                            }
                          : {
                              duration: 4.8,
                              times: [0, 0.14, 0.36, 0.48, 0.72, 0.84, 1],
                              repeat: Infinity,
                              ease: [0.35, 0, 0.2, 1],
                            }
              }
            >
              <Image
                src="/images/perched-raven-head.webp"
                alt=""
                {...IMAGE_PROPS}
                className="absolute inset-0 h-full w-full"
              />

              {/* Subtle crimson iris glow — intensifies when Sharingan awakens */}
              <motion.span
                className="absolute rounded-full bg-[radial-gradient(circle,rgba(255,58,64,0.92)_0%,rgba(225,20,30,0.45)_52%,transparent_75%)]"
                style={{
                  left: "22.1%",
                  top: "8.44%",
                  width: "3.4%",
                  height: "3.6%",
                  translate: "-50% -50%",
                }}
                initial={false}
                animate={
                  reduceMotion
                    ? { opacity: active ? 0.85 : 0.25 }
                    : active
                      ? { opacity: [0.75, 1, 0.75], scale: [1, 1.25, 1] }
                      : { opacity: [0.16, 0.44, 0.16], scale: 1 }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : active
                      ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
                }
              />

              {/* Natural eyelid blink (single blink + occasional double blink) */}
              {!reduceMotion ? (
                <motion.span
                  className="absolute rounded-full bg-[#09090d]"
                  style={{
                    left: "21.95%",
                    top: "8.25%",
                    width: "3.9%",
                    height: "3.6%",
                    translate: "-50% -50%",
                    transformOrigin: "50% 45%",
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: [0, 0, 1, 0, 0, 1, 0, 1, 0, 0] }}
                  transition={{
                    duration: 7.4,
                    times: [
                      0, 0.34, 0.355, 0.375, 0.72, 0.735, 0.75, 0.765, 0.785, 1,
                    ],
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ) : null}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default PerchedRaven;
