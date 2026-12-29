"use client";

import { useTypewriter } from "../../lib/use-typewriter";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";
import { motion } from "motion/react";

const HEADLINES = [
  "Creative developer",
  "Fullstack developer",
  "Creative web designer",
] as const;

function HeadlineCursor() {
  return (
    <span className="ml-[0.05em] inline-block h-[0.72em] w-[0.045em] translate-y-[0.08em] animate-caret-blink bg-red-500 shadow-[0_0_14px_rgba(239,68,68,0.8)] motion-reduce:animate-none" />
  );
}

function FlameInk({ text, reduceMotion }: { text: string; reduceMotion: boolean }) {
  if (!text) return null;

  const textureStyle = (frame: number) => ({
    backgroundImage: `url('/images/navbar-flames-${frame}.webp')`,
    backgroundSize: "auto 58%",
    backgroundPosition: "center calc(100% + 0.08em)",
    backgroundRepeat: "repeat-x",
  });
  const overlayClass = "pointer-events-none absolute inset-0 bg-clip-text text-transparent [text-shadow:none]";

  return (
    <span className="relative isolate inline-block">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[4%] bottom-0 -z-10 h-[40%] rounded-full bg-[radial-gradient(ellipse,rgba(255,42,28,0.42),transparent_72%)] blur-lg"
      />
      {text}
      <motion.span
        aria-hidden="true"
        className={overlayClass}
        style={textureStyle(0)}
        initial={false}
        animate={{ opacity: reduceMotion ? 0.85 : [0.9, 0, 0.9] }}
        transition={{ duration: 4.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      >
        {text}
      </motion.span>
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className={overlayClass}
          style={textureStyle(1)}
          initial={false}
          animate={{ opacity: [0, 0.9, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        >
          {text}
        </motion.span>
      )}
    </span>
  );
}

export function TypewriterHeadline() {
  const text = useTypewriter(HEADLINES, 2600);
  const reduceMotion = usePrefersReducedMotion();
  const breakAt = text.indexOf(" ");
  const firstLine = breakAt < 0 ? text : text.slice(0, breakAt);
  const secondLine = breakAt < 0 ? "" : text.slice(breakAt + 1);
  const lineClass = "block min-h-[0.82em] whitespace-nowrap pb-[0.14em] -mb-[0.14em] pr-[0.04em]";

  return (
    <>
      <span aria-hidden="true" className={lineClass}>
        <FlameInk text={firstLine} reduceMotion={reduceMotion} />
        {breakAt < 0 && <HeadlineCursor />}
      </span>
      <span
        aria-hidden="true"
        className={`${lineClass} font-serif font-normal normal-case italic tracking-[-0.02em] text-ember`}
      >
        <FlameInk text={secondLine} reduceMotion={reduceMotion} />
        {breakAt >= 0 && <HeadlineCursor />}
      </span>
    </>
  );
}
