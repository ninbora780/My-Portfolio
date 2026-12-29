"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";

export interface WordSegment {
  text: string;
  className?: string;
}

interface ScrollWordsProps {
  segments: WordSegment[];
  className?: string;
}

interface WordProps {
  word: string;
  wordClassName?: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  reduceMotion: boolean;
}

function Word({
  word,
  wordClassName,
  progress,
  start,
  end,
  reduceMotion,
}: WordProps) {
  const opacity = useTransform(
    progress,
    [start, end],
    reduceMotion ? [1, 1] : [0.3, 1]
  );
  const y = useTransform(progress, [start, end], reduceMotion ? [0, 0] : [16, 0]);

  return (
    <>
      <span className="inline-block">
        <motion.span
          style={{ opacity, y }}
          className={`inline-block ${wordClassName ?? ""}`}
        >
          {word}
        </motion.span>
      </span>{" "}
    </>
  );
}

/**
 * Word-by-word scroll reveal, like the reference's editorial headings: each
 * word lifts and brightens as the section travels up the viewport.
 */
export function ScrollWords({ segments, className }: ScrollWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.38"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.35,
  });

  const words = segments.flatMap((segment) =>
    segment.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, className: segment.className }))
  );

  return (
    <span ref={ref} className={`block ${className ?? ""}`}>
      {words.map((item, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.7 / words.length);

        return (
          <Word
            key={`${item.word}-${index}`}
            word={item.word}
            wordClassName={item.className}
            progress={smoothProgress}
            start={start}
            end={end}
            reduceMotion={reduceMotion}
          />
        );
      })}
    </span>
  );
}
