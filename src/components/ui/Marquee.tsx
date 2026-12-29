"use client";

import type { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}

/**
 * CSS-only infinite marquee. Children are rendered twice so the animation
 * loops seamlessly; the duplicate is hidden from assistive technology.
 */
export function Marquee({
  children,
  reverse = false,
  className = "",
  itemClassName = "",
}: MarqueeProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        <div className={`flex shrink-0 items-center ${itemClassName}`}>
          {children}
        </div>
        <div
          className={`flex shrink-0 items-center ${itemClassName}`}
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Marquee;
