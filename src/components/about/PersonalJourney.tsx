"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationControls,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  JOURNEY_STAGES,
  type JourneyIcon,
  type JourneyStatus,
  type JourneyVisual,
} from "./about-content";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";
import { useJourneyTimelinePath } from "./useJourneyTimelinePath";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
type Direction = -1 | 1;

function CapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 9.2 12 4.5l9.5 4.7L12 13.9 2.5 9.2Z" />
      <path d="M6.4 11.3v4.3c0 1.7 2.5 3.1 5.6 3.1s5.6-1.4 5.6-3.1v-4.3" />
      <path d="M21.5 9.2v5.1" />
      <path d="M21.5 14.3v2.2" />
    </svg>
  );
}

function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5v1.5A2.5 2.5 0 0 0 7.5 10H8" />
      <path d="M16 6h3v1.5A2.5 2.5 0 0 1 16.5 10H16" />
      <path d="M12 12v4" />
      <path d="M9.5 20h5" />
      <path d="M10 16h4v4h-4z" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 3.8 2.5 5.1 5.6.8-4 4 .9 5.6L12 16.6l-5 2.7.9-5.6-4-4 5.6-.8L12 3.8Z" />
    </svg>
  );
}

function JourneyIconGlyph({ icon }: { icon: JourneyIcon }) {
  if (icon === "trophy") return <TrophyIcon className="h-full w-full" />;
  if (icon === "star") return <StarIcon className="h-full w-full" />;
  return <CapIcon className="h-full w-full" />;
}

function GraduationArtwork() {
  return (
    <svg
      viewBox="0 0 800 640"
      role="img"
      aria-label="Graduation cap and diploma illustration"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id="next-step-bg" cx="48%" cy="42%" r="72%">
          <stop offset="0%" stopColor="#3a0c16" />
          <stop offset="48%" stopColor="#18070b" />
          <stop offset="100%" stopColor="#070203" />
        </radialGradient>
        <linearGradient id="next-step-cap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34343b" />
          <stop offset="45%" stopColor="#17171c" />
          <stop offset="100%" stopColor="#070709" />
        </linearGradient>
        <linearGradient id="next-step-cap-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5a5a66" />
          <stop offset="100%" stopColor="#101014" />
        </linearGradient>
        <linearGradient id="next-step-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7e8" />
          <stop offset="55%" stopColor="#efd8b6" />
          <stop offset="100%" stopColor="#c9a475" />
        </linearGradient>
        <linearGradient id="next-step-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff5c78" />
          <stop offset="45%" stopColor="#DC143C" />
          <stop offset="100%" stopColor="#860b23" />
        </linearGradient>
        <filter id="next-step-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="38" />
        </filter>
        <filter id="next-step-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity="0.55" />
        </filter>
      </defs>

      <rect width="800" height="640" fill="url(#next-step-bg)" />
      <ellipse cx="400" cy="332" rx="280" ry="190" fill="#DC143C" opacity="0.22" filter="url(#next-step-blur)" />
      <circle cx="400" cy="318" r="232" fill="none" stroke="#DC143C" strokeOpacity="0.12" strokeWidth="1.5" />
      <circle cx="400" cy="318" r="196" fill="none" stroke="#DC143C" strokeOpacity="0.08" strokeWidth="1" />
      <g opacity="0.55" fill="#ffd7dd">
        <circle cx="164" cy="142" r="2.5" />
        <circle cx="638" cy="186" r="2" />
        <circle cx="676" cy="402" r="2.4" />
        <circle cx="126" cy="384" r="1.8" />
      </g>
      <ellipse cx="390" cy="496" rx="238" ry="40" fill="#000" opacity="0.45" filter="url(#next-step-blur)" />

      <g filter="url(#next-step-shadow)">
        {/* Graduation cap */}
        <g>
          <path
            d="M268 300c4 60 42 96 122 100 80-4 118-40 122-100l-244 0Z"
            fill="url(#next-step-cap)"
            stroke="#2a2a31"
            strokeWidth="1.5"
          />
          <path
            d="M296 360c36 18 152 18 188 0"
            fill="none"
            stroke="#DC143C"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
          <path d="M400 340 630 250v18L400 362 170 268v-18Z" fill="#09090c" />
          <path
            d="M400 156 648 254c8 3 8 12 0 15l-248 96-248-96c-8-3-8-12 0-15Z"
            fill="url(#next-step-cap)"
            stroke="url(#next-step-cap-edge)"
            strokeWidth="2.6"
          />
          <path
            d="M400 170 622 258 400 346 178 258Z"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.06"
            strokeWidth="1.5"
          />
          <circle cx="400" cy="258" r="10" fill="url(#next-step-red)" stroke="#ff8ca0" strokeOpacity="0.45" strokeWidth="1.4" />
          <path
            d="M400 258c74 4 136 34 156 92"
            fill="none"
            stroke="url(#next-step-red)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M556 350c8 22 9 46 3 72"
            fill="none"
            stroke="#DC143C"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M559 422c-14 0-24 7-26 15l8 2c3-6 10-10 18-10s15 4 18 10l8-2c-2-8-12-15-26-15Z"
            fill="url(#next-step-red)"
          />
          <path d="M538 438h42l12 52h-66Z" fill="url(#next-step-red)" />
          <path
            d="M548 446v34M559 446v36M570 446v34"
            stroke="#ffb3c1"
            strokeOpacity="0.35"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* Diploma */}
        <g transform="rotate(-9 540 492)">
          <rect
            x="356"
            y="438"
            width="330"
            height="86"
            rx="43"
            fill="url(#next-step-paper)"
            stroke="#a87f54"
            strokeWidth="2.5"
          />
          <ellipse cx="372" cy="481" rx="28" ry="43" fill="#f7e5c7" stroke="#a87f54" strokeWidth="2.5" />
          <path
            d="M372 462c11 0 18 8 18 19s-7 19-18 19"
            fill="none"
            stroke="#c5a071"
            strokeWidth="3"
          />
          <path
            d="M372 472c5 0 8 4 8 9s-3 9-8 9"
            fill="none"
            stroke="#c5a071"
            strokeWidth="2.4"
          />
          <rect x="516" y="432" width="38" height="98" rx="4" fill="url(#next-step-red)" />
          <path d="M516 530c-6 20-12 32-22 42 15-4 27-13 34-27" fill="#a20f2d" />
          <path d="M554 530c7 18 14 29 25 38-16-2-29-11-37-24" fill="#c9143a" />
          <circle cx="535" cy="514" r="21" fill="url(#next-step-red)" stroke="#ff8ca0" strokeOpacity="0.4" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
}

function ImagePlaceholder({ alt }: { alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(220,20,60,0.14),transparent_70%)] px-6 text-center"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.025)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.025)_50%,rgba(255,255,255,0.025)_75%,transparent_75%)] bg-[length:28px_28px] opacity-60"
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DC143C]/35 bg-[#DC143C]/10 text-[#ff6b81] shadow-[0_0_24px_-10px_rgba(220,20,60,0.7)] sm:h-16 sm:w-16">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
        </svg>
      </span>
      <span className="relative font-mono text-xs uppercase tracking-[0.2em] text-white/65 sm:text-sm">
        Photo coming soon
      </span>
    </div>
  );
}

const STATUS_STYLES: Record<JourneyStatus, { label: string; className: string; dotClassName: string }> = {
  completed: {
    label: "Completed",
    className:
      "border-[#DC143C]/60 bg-[#DC143C]/15 text-white shadow-[0_0_18px_-8px_rgba(220,20,60,0.85)]",
    dotClassName: "bg-[#ff4d6d] shadow-[0_0_8px_rgba(255,77,109,0.85)]",
  },
  "in-progress": {
    label: "In Progress",
    className:
      "border-[#ff6b81]/55 bg-transparent text-[#ff9aaa] shadow-[0_0_18px_-10px_rgba(255,107,129,0.55)]",
    dotClassName: "border border-[#ff6b81] bg-transparent",
  },
  future: {
    label: "Future Goal",
    className: "border-white/15 bg-white/[0.03] text-white/65",
    dotClassName: "bg-white/35",
  },
};

function JourneyVisualMedia({
  visual,
  reduceMotion,
}: {
  visual: JourneyVisual;
  reduceMotion: boolean;
}) {
  if (visual.kind === "graduation-art") {
    return <GraduationArtwork />;
  }

  if (visual.kind === "placeholder") {
    return <ImagePlaceholder alt={visual.alt} />;
  }

  return (
    <>
      {visual.fit === "contain" && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          initial={reduceMotion ? false : { scale: 1.12 }}
          whileInView={reduceMotion ? undefined : { scale: [1.12, 1.04, 1.12] }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={visual.src}
            alt=""
            fill
            sizes="(max-width: 1024px) 92vw, 520px"
            className="scale-110 object-cover object-center blur-xl brightness-[0.38] saturate-[0.7]"
          />
          <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(80,5,22,0.6)_100%)]" />
        </motion.div>
      )}
      <Image
        src={visual.src}
        alt={visual.alt}
        fill
        quality={95}
        sizes="(max-width: 1024px) 92vw, 520px"
        className={`object-center ${
          visual.fit === "contain"
            ? "object-contain"
            : "object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        }`}
      />
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span
            className="absolute -inset-y-1/2 left-0 w-1/3 -rotate-12 bg-[linear-gradient(90deg,transparent,rgba(255,205,216,0.26),transparent)]"
            variants={{
              hidden: { x: "-180%", opacity: 0 },
              show: {
                x: "420%",
                opacity: [0, 0.75, 0],
                transition: { duration: 1.35, delay: 0.25, ease: EASE },
              },
            }}
          />
        </motion.span>
      )}
    </>
  );
}

function makeMediaVariants(dir: Direction): Variants {
  return {
    hidden: { opacity: 0, x: dir * 52, y: 24, scale: 0.97 },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.85, ease: EASE },
    },
  };
}

const COPY_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

function makeCopyItemVariants(dir: Direction): Variants {
  return {
    hidden: { opacity: 0, x: dir * 28, y: 16 },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.68, ease: EASE } },
  };
}

const RULE_VARIANTS: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: { scaleX: 1, opacity: 1, transition: { duration: 0.7, ease: EASE } },
};

const NODE_VARIANTS: Variants = { rest: {}, activate: {} };

const EDUCATION_RING: Variants = {
  rest: { opacity: 0, scale: 0.85 },
  activate: {
    opacity: [0, 0.75, 0],
    scale: [0.85, 1.85],
    transition: { duration: 0.85, ease: EASE },
  },
};

const ACHIEVEMENT_RING: Variants = {
  rest: { opacity: 0, scale: 0.85 },
  activate: {
    opacity: [0, 1, 0],
    scale: [0.85, 2.15],
    transition: { duration: 0.9, ease: EASE },
  },
};

const ACHIEVEMENT_ECHO: Variants = {
  rest: { opacity: 0, scale: 0.85 },
  activate: {
    opacity: [0, 0.7, 0],
    scale: [0.85, 2.5],
    transition: { duration: 0.95, delay: 0.16, ease: EASE },
  },
};

const ACHIEVEMENT_BURST: Variants = {
  rest: { opacity: 0, scale: 0.75 },
  activate: {
    opacity: [0, 0.95, 0],
    scale: [0.75, 1.8],
    transition: { duration: 0.8, ease: EASE },
  },
};

const NODE_SHINE: Variants = {
  rest: { x: "-180%", opacity: 0 },
  activate: {
    x: ["-180%", "300%"],
    opacity: [0, 0.8, 0],
    transition: { duration: 0.65, delay: 0.08, ease: EASE },
  },
};

function JourneyTimelineNode({
  icon,
  reduceMotion,
}: {
  icon: JourneyIcon;
  reduceMotion: boolean;
}) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const activated = useRef(false);
  const controls = useAnimationControls();
  const isAchievement = icon === "trophy";
  const { scrollYProgress } = useScroll({
    target: nodeRef,
    offset: ["center 0.84", "center 0.7"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, mass: 0.35 });
  const scale = useTransform(progress, [0, 1], [0.8, 1]);
  const rotate = useTransform(progress, [0, 1], [isAchievement ? -8 : 0, 0]);
  const glow = useTransform(progress, [0, 1], [0.12, isAchievement ? 1 : 0.8]);

  useMotionValueEvent(progress, "change", (value) => {
    if (reduceMotion) return;
    if (value >= 0.92 && !activated.current) {
      activated.current = true;
      void controls.start("activate");
    } else if (value <= 0.12 && activated.current) {
      activated.current = false;
      controls.stop();
      controls.set("rest");
    }
  });

  useEffect(() => {
    if (reduceMotion) {
      activated.current = false;
      controls.stop();
      controls.set("rest");
    }
  }, [controls, reduceMotion]);

  return (
    <div
      ref={nodeRef}
      className="absolute left-5 top-7 z-20 -translate-x-1/2 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
    >
      <motion.div
        initial="rest"
        animate={reduceMotion ? "rest" : controls}
        variants={NODE_VARIANTS}
        style={reduceMotion ? undefined : { scale, rotate }}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#DC143C]/70 bg-[#0d0507] text-[#ffd7dd] shadow-[0_0_24px_rgba(220,20,60,0.45),inset_0_0_16px_rgba(220,20,60,0.2)] lg:h-14 lg:w-14"
      >
        <motion.span
          aria-hidden="true"
          style={{ opacity: reduceMotion ? 0.65 : glow }}
          className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(255,40,80,0.55),transparent_68%)]"
        />
        {!reduceMotion && (
          <>
            {isAchievement && (
              <motion.span
                aria-hidden="true"
                variants={ACHIEVEMENT_BURST}
                className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(255,112,137,0.8),rgba(220,20,60,0.35)_40%,transparent_72%)]"
              />
            )}
            <motion.span
              aria-hidden="true"
              variants={isAchievement ? ACHIEVEMENT_RING : EDUCATION_RING}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#ff6680] shadow-[0_0_12px_rgba(255,38,77,0.85)]"
            />
            {isAchievement && (
              <motion.span
                aria-hidden="true"
                variants={ACHIEVEMENT_ECHO}
                className="pointer-events-none absolute inset-0 rounded-full border border-[#ff365c] shadow-[0_0_10px_rgba(255,38,77,0.7)]"
              />
            )}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
              <motion.span
                variants={NODE_SHINE}
                className="absolute -inset-y-2 left-0 w-2/5 -skew-x-12 bg-gradient-to-r from-transparent via-[#ffc1cc] to-transparent"
              />
            </span>
          </>
        )}
        <span className="relative flex h-5 w-5 items-center justify-center lg:h-6 lg:w-6">
          <JourneyIconGlyph icon={icon} />
        </span>
      </motion.div>
    </div>
  );
}

export function PersonalJourney() {
  const reduceMotion = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const timelineMask = useJourneyTimelinePath(listRef);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.7", "end 0.7"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  });
  const beamTop = useTransform(lineScale, [0, 1], ["0%", "100%"]);
  const beamOpacity = useTransform(lineScale, [0, 0.015, 0.98, 1], [0, 1, 1, 0]);
  const timelineInView = useInView(listRef);

  return (
    <section
      id="about-journey"
      aria-labelledby="journey-title"
      className="relative left-1/2 isolate mb-0 mt-12 w-screen -ml-[50vw] overflow-hidden border-y border-white/[0.06] pb-12 pt-16 text-white [clip-path:inset(0)] sm:mt-16 sm:pt-20 lg:mt-20 lg:pb-14 lg:pt-24"
    >
      {/* Atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,20,60,0.13),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.1),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-1/4 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.08),transparent_68%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif text-[22vw] italic uppercase leading-none tracking-[-0.04em] text-white/[0.018] lg:block"
      >
        Journey
      </span>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, ease: EASE }}
          className="text-center"
        >
          <p className="flex items-center justify-center gap-4 font-mono text-[14px] uppercase tracking-[0.4em] text-white/80 sm:text-xs">
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-[#DC143C]/80 sm:w-20" />
            <span className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#DC143C] shadow-[0_0_12px_rgba(220,20,60,0.9)]" />
              My Journey
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-[#DC143C]/80 sm:w-20" />
          </p>

          <h2
            id="journey-title"
            className="mt-5 font-serif text-[clamp(3.4rem,9vw,6.8rem)] italic leading-[0.9] tracking-[-0.035em] text-white"
          >
            My{" "}
            <span className="text-[#DC143C] drop-shadow-[0_0_28px_rgba(220,20,60,0.35)]">
              Journey
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            A path of growth, learning, and achievement.
          </p>

          <div aria-hidden="true" className="mx-auto mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#DC143C]/60" />
            <span className="h-1 w-1 rotate-45 bg-[#DC143C] shadow-[0_0_12px_rgba(220,20,60,0.8)]" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#DC143C]/60" />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          {/* The beam and illuminated rail share the same scroll progress. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [filter:drop-shadow(0_0_5px_rgba(220,20,60,0.55))]"
          >
            <div
              className="absolute inset-0 [mask-repeat:no-repeat] [mask-size:100%_100%]"
              style={{
                maskImage: timelineMask,
                WebkitMaskImage: timelineMask,
                visibility: timelineMask ? "visible" : "hidden",
              }}
            >
            <div className="absolute inset-0 bg-gradient-to-b from-[#DC143C]/15 via-[#DC143C]/40 to-[#DC143C]/15 shadow-[0_0_8px_rgba(220,20,60,0.3)]" />
            <motion.div
              className="absolute inset-0 origin-top bg-gradient-to-b from-[#DC143C] via-[#ff6680] to-[#ff3156] shadow-[0_0_8px_rgba(255,49,86,0.9),0_0_18px_rgba(220,20,60,0.65)]"
              style={{ scaleY: reduceMotion ? 1 : lineScale }}
            />
            {!reduceMotion && (
              <motion.div style={{ y: beamTop, opacity: beamOpacity }} className="absolute inset-0">
                <div className="absolute left-0 top-0 h-9 w-full -translate-y-1/2 bg-gradient-to-b from-transparent via-[#fff1f4] to-transparent">
                  <motion.span
                    animate={timelineInView ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.55 }}
                    transition={{ duration: 2.4, repeat: timelineInView ? Infinity : 0, ease: "easeInOut" }}
                    className="absolute left-0 top-1/2 h-12 w-full -translate-y-1/2 bg-gradient-to-b from-transparent via-[#ff7089] to-transparent"
                  />
                </div>
              </motion.div>
            )}
            </div>
          </div>

          <ol ref={listRef} className="relative space-y-14 sm:space-y-16 lg:space-y-24">
            {JOURNEY_STAGES.map((stage, index) => {
              const imageLeft = index % 2 === 0;
              const mediaDir: Direction = imageLeft ? -1 : 1;
              const copyDir: Direction = imageLeft ? 1 : -1;
              const mediaVariants = makeMediaVariants(mediaDir);
              const copyItemVariants = makeCopyItemVariants(copyDir);

              const mediaColumn = imageLeft
                ? "lg:col-start-1 lg:row-start-1 lg:pr-2"
                : "lg:col-start-2 lg:row-start-1 lg:pl-2";
              const copyColumn = imageLeft
                ? "lg:col-start-2 lg:row-start-1 lg:pl-2"
                : "lg:col-start-1 lg:row-start-1 lg:pr-2";

              const accentIndex = stage.title.lastIndexOf(stage.titleAccent);
              const titleLead = accentIndex > 0 ? stage.title.slice(0, accentIndex) : stage.title;
              const titleAccent = accentIndex > 0 ? stage.title.slice(accentIndex) : "";

              const aspectStyle = { aspectRatio: "4 / 3" };

              const status = stage.status ? STATUS_STYLES[stage.status] : null;
              const showMilestone = !status && index > 1;
              const showSeparator = Boolean(status) || showMilestone || Boolean(stage.period);

              return (
                <li
                  key={stage.title}
                  className="relative grid grid-cols-1 gap-7 pl-16 sm:pl-20 lg:grid-cols-[minmax(0,41%)_minmax(0,41%)] lg:justify-between lg:gap-x-0 lg:gap-y-0 lg:pl-0"
                >
                  {/* Timeline node */}
                  <JourneyTimelineNode icon={stage.icon} reduceMotion={reduceMotion} />

                  {/* Media */}
                  <motion.div
                    initial={reduceMotion ? false : "hidden"}
                    whileInView={reduceMotion ? undefined : "show"}
                    viewport={{ once: true, amount: 0.2 }}
                    variants={reduceMotion ? undefined : mediaVariants}
                    className={`relative flex w-full flex-col ${mediaColumn}`}
                  >
                    <div
                      className={`group relative flex flex-1 flex-col transition-transform duration-700 ease-out ${
                        imageLeft
                          ? "lg:-rotate-[1.1deg] lg:hover:rotate-0"
                          : "lg:rotate-[1.1deg] lg:hover:rotate-0"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(220,20,60,0.18),transparent_70%)] blur-2xl"
                      />
                      <div className="relative flex flex-1 flex-col overflow-hidden rounded-[1.75rem] border border-[#DC143C]/45 bg-[#0f0608] p-2 shadow-[0_30px_70px_-32px_rgba(0,0,0,0.95),0_0_36px_-16px_rgba(220,20,60,0.5)] sm:p-2.5">
                        <div
                          className="relative w-full grow overflow-hidden rounded-[1.35rem] bg-[#0b0506]"
                          style={aspectStyle}
                        >
                          <JourneyVisualMedia visual={stage.visual} reduceMotion={reduceMotion} />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[1.35rem] ring-1 ring-inset ring-white/10"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Copy */}
                  <motion.div
                    initial={reduceMotion ? false : "hidden"}
                    whileInView={reduceMotion ? undefined : "show"}
                    viewport={{ once: true, amount: 0.2 }}
                    variants={reduceMotion ? undefined : COPY_CONTAINER_VARIANTS}
                    className={`relative flex flex-col justify-center ${copyColumn}`}
                  >
                    <motion.div
                      variants={reduceMotion ? undefined : copyItemVariants}
                      className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-[#ff6b81] sm:text-[15px]"
                    >
                      {status ? (
                        <span
                          className={`inline-flex h-8 items-center gap-2 rounded-full border px-3.5 ${status.className}`}
                        >
                          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${status.dotClassName}`} />
                          {status.label}
                        </span>
                      ) : showMilestone ? (
                        <span className="inline-flex h-8 items-center rounded-full border border-[#DC143C]/35 bg-[#DC143C]/10 px-3.5 text-white/90 shadow-[0_0_18px_-8px_rgba(220,20,60,0.8)]">
                          Milestone {String(index + 1).padStart(2, "0")}
                        </span>
                      ) : null}
                      {stage.period && <span>{stage.period}</span>}
                      {stage.timeframe && (
                        <>
                          {showSeparator && (
                            <span aria-hidden="true" className="h-px w-4 bg-[#DC143C]/50" />
                          )}
                          <span className="text-white/80">{stage.timeframe}</span>
                        </>
                      )}
                    </motion.div>

                    <motion.h3
                      variants={reduceMotion ? undefined : copyItemVariants}
                      className="mt-4 font-serif text-[clamp(2.5rem,4.4vw,4rem)] italic leading-[0.95] tracking-[-0.02em] text-white"
                    >
                      <span>{titleLead}</span>
                      <span className="text-[#DC143C]">{titleAccent}</span>
                    </motion.h3>

                    <motion.span
                      aria-hidden="true"
                      variants={reduceMotion ? undefined : RULE_VARIANTS}
                      style={{ originX: 0 }}
                      className="mt-5 block h-[2px] w-14 bg-gradient-to-r from-[#DC143C] via-[#ff4d6d] to-transparent shadow-[0_0_12px_rgba(220,20,60,0.45)]"
                    />

                    <motion.p
                      variants={reduceMotion ? undefined : copyItemVariants}
                      className="mt-5 max-w-[38rem] text-[19px] leading-[1.75] text-white/85 sm:text-lg"
                    >
                      {stage.description}
                    </motion.p>

                    {stage.technologies && stage.technologies.length > 0 && (
                      <motion.ul
                        variants={reduceMotion ? undefined : copyItemVariants}
                        className="mt-5 flex flex-wrap gap-2"
                      >
                        {stage.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-full border border-[#DC143C]/30 bg-[#DC143C]/[0.08] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/85"
                          >
                            {technology}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default PersonalJourney;
