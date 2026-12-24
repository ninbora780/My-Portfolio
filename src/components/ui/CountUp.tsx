"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";

interface CountUpProps {
  /** Value like "02+", "10+", "120" — digits animate, affixes are preserved. */
  value: string;
  duration?: number;
  className?: string;
}

export function CountUp({ value, duration = 1500, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduceMotion = usePrefersReducedMotion();

  const match = /^(\D*)(\d+)(.*)$/.exec(value);
  const prefix = match?.[1] ?? "";
  const digits = match?.[2] ?? "0";
  const suffix = match?.[3] ?? "";
  const target = Number(digits);

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    let frame = 0;
    let fallback = 0;

    const start = () => {
      const begin = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - begin) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(target * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    if (inView) {
      start();
    } else {
      // Safety net: never leave the number stuck at zero if the observer
      // never fires (short pages, unusual containers).
      fallback = window.setTimeout(start, 3500);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
    };
  }, [duration, inView, reduceMotion, target]);

  const shown = reduceMotion ? target : display;

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {prefix}
      {String(shown).padStart(digits.length, "0")}
      {suffix}
    </span>
  );
}
