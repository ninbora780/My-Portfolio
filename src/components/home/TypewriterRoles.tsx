"use client";

import { useTypewriter } from "../../lib/use-typewriter";

const ROLES = [
  "Fullstack developer",
  "Creative web designer",
] as const;

export function TypewriterRoles() {
  const text = useTypewriter(ROLES);

  return (
    <span className="inline-grid whitespace-nowrap">
      <span className="sr-only">Full-stack developer</span>
      <span aria-hidden="true" className="col-start-1 row-start-1 invisible">
        Creative web designer<span className="ml-1 inline-block w-[2px]" />
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {text}
        <span className="ml-1 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-caret-blink bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] motion-reduce:animate-none" />
      </span>
    </span>
  );
}
