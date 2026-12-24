"use client";

import { useEffect, useState } from "react";

/**
 * Hydration-safe `prefers-reduced-motion` hook.
 *
 * Always starts as `false` on the server and first client render so markup
 * matches during hydration, then resolves to the user's preference after mount
 * and stays in sync with media-query changes.
 */
export function usePrefersReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduceMotion;
}
