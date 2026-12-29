"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

export function useTypewriter(
  phrases: readonly [string, ...string[]],
  holdMs = 1800
) {
  const reduceMotion = usePrefersReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [length, setLength] = useState(phrases[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const phrase = phrases[phraseIndex];
    const finished = !deleting && length === phrase.length;
    const erased = deleting && length === 0;
    const delay = finished ? holdMs : erased ? 300 : deleting ? 45 : 85;
    const timer = window.setTimeout(() => {
      if (finished) {
        setDeleting(true);
      } else if (erased) {
        setDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      } else {
        setLength((count) => count + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, holdMs, length, phraseIndex, phrases, reduceMotion]);

  return reduceMotion ? phrases[0] : phrases[phraseIndex].slice(0, length);
}
