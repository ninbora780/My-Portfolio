import type Lenis from "lenis";

/**
 * Single shared Lenis instance. Components use `scrollToTarget` so anchor
 * navigation stays in sync with the smooth-scroll engine instead of fighting
 * native `window.scrollTo`.
 */
let instance: Lenis | null = null;
const SECTION_TRANSITION_EVENT = "portfolio:section-transition";

/** Clearance for the floating nav. */
const NAV_OFFSET = 96;
const DURATION = 1.15;

export function setLenis(next: Lenis | null) {
  instance = next;
}

/**
 * Scroll to a section (or absolute pixel position). Element targets are
 * measured in JS so the result does not depend on CSS scroll-padding, which
 * Lenis would otherwise subtract again.
 */
export function scrollToTarget(target: string | number) {
  let top: number;

  if (typeof target === "number") {
    top = target;
  } else {
    const element = document.querySelector(target);
    if (!element) return;
    top = Math.max(
      0,
      element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
    );
  }

  if (instance) {
    instance.scrollTo(top, { duration: DURATION });
    return;
  }

  window.scrollTo({ top, behavior: "smooth" });
}

/** Run the cinematic transition for primary sections, then use the existing smooth scroll. */
export function navigateToSection(target: string | number) {
  if (typeof target === "string" && typeof window !== "undefined") {
    const sectionId = target.replace(/^#/, "");
    if (["about", "work", "skills", "contact"].includes(sectionId)) {
      window.dispatchEvent(new Event(SECTION_TRANSITION_EVENT));
    }
  }

  scrollToTarget(target);
}
