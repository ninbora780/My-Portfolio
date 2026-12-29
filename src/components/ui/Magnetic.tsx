"use client";

import type { ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";

interface MagneticProps {
  children: ReactNode;
  /** How far the child drifts toward the pointer, as a fraction of the offset. */
  strength?: number;
  className?: string;
}

/**
 * Pulls its child toward the pointer. Transform-only, so it never triggers
 * layout — and it stays inert on touch and with reduced motion.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: MagneticProps) {
  const reduceMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 300, damping: 22, mass: 0.4 });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

export default Magnetic;
