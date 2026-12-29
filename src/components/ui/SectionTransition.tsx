"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";

const TRANSITION_EVENT = "portfolio:section-transition";
const DURATION = 920;

/** Brief smoke and crimson sweep layered over the site's smooth section scroll. */
export function SectionTransition() {
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const [cycle, setCycle] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const start = () => {
      if (reduceMotion) return;
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      setCycle((value) => value + 1);
      setActive(true);
      timerRef.current = window.setTimeout(() => {
        setActive(false);
        timerRef.current = null;
      }, DURATION);
    };

    window.addEventListener(TRANSITION_EVENT, start);
    return () => {
      window.removeEventListener(TRANSITION_EVENT, start);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [reduceMotion]);

  if (!active || reduceMotion) return null;

  return (
    <motion.div
      key={cycle}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: DURATION / 1000, times: [0, 0.18, 1], ease: "easeOut" }}
    >
      <motion.div
        className="absolute inset-0 bg-[#080305]"
        initial={{ opacity: 0, scale: 1.025 }}
        animate={{ opacity: [0, 0.22, 0], scale: [1.025, 1, 1] }}
        transition={{
          duration: DURATION / 1000,
          times: [0, 0.24, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      />
      <motion.div
        className="absolute -left-[34%] top-[-28%] h-[156%] w-[76%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(30,17,20,0.78),rgba(8,5,7,0.48)_48%,transparent_72%)] blur-2xl"
        initial={{ x: "-12vw", opacity: 0.1, scale: 0.92 }}
        animate={{ x: "118vw", opacity: [0.05, 0.78, 0], scale: [0.92, 1.06, 1.18] }}
        transition={{ duration: DURATION / 1000, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(110deg,rgba(2,1,2,0.12),rgba(2,1,2,0.38)_52%,rgba(2,1,2,0.08))]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.72, 0] }}
        transition={{ duration: DURATION / 1000, times: [0, 0.24, 1], ease: "easeOut" }}
      />
      <motion.div
        className="absolute inset-y-[-15%] left-0 w-[24vw] min-w-24 max-w-72 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,28,48,0.05)_16%,rgba(255,45,61,0.48)_48%,rgba(255,28,48,0.12)_74%,transparent)] blur-md"
        initial={{ x: "-40vw", opacity: 0 }}
        animate={{ x: "125vw", opacity: [0, 0.9, 0.6, 0] }}
        transition={{ duration: 0.58, delay: 0.04, ease: [0.22, 1, 0.36, 1], opacity: { times: [0, 0.24, 0.74, 1] } }}
      />
    </motion.div>
  );
}
