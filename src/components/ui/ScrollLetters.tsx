"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";

export interface LetterSegment {
  text: string;
  className?: string;
}

/** Letter-by-letter heading reveal, triggered only when the heading is scrolled into view. */
export function ScrollLetters({
  segments,
  className = "",
}: {
  segments: LetterSegment[];
  className?: string;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const content: ReactNode[] = [];
  let key = 0;

  for (const segment of segments) {
    const words = segment.text.split(/(\s+)/);
    for (const word of words) {
      if (/^\s+$/.test(word)) {
        content.push(word);
        continue;
      }
      if (!word) continue;

      content.push(
        <span key={`word-${key++}`} className={`inline-block whitespace-nowrap ${segment.className ?? ""}`}>
          {[...word].map((character) =>
            reduceMotion ? (
              <span key={`letter-${key++}`}>{character}</span>
            ) : (
              <motion.span
                key={`letter-${key++}`}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 18, rotateX: -45, filter: "blur(5px)" },
                  visible: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" },
                }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              >
                {character}
              </motion.span>
            )
          )}
        </span>
      );
    }
  }

  if (reduceMotion) return <span className={className}>{content}</span>;

  return (
    <motion.span
      className={`inline ${className}`}
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.55, margin: "0px 0px -4% 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.026, delayChildren: 0.04 } },
      }}
    >
      {content}
    </motion.span>
  );
}
