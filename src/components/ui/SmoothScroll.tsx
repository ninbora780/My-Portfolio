"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { navigateToSection, setLenis } from "../../lib/smooth-scroll";

/**
 * Lenis-powered inertial scrolling, mirroring the reference site's feel.
 * Disabled entirely when the visitor prefers reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    setLenis(lenis);

    // Intercept same-page anchors so every link uses the same easing + offset.
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      const hash = anchor?.getAttribute("href");
      if (!anchor || !hash || hash === "#") return;

      if (!document.querySelector(hash)) return;

      event.preventDefault();
      navigateToSection(hash);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
