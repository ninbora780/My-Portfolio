"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";
import { HeroTemple } from "../home/HeroTemple";

/** A quiet, continuous landscape behind the sections below the hero. */
export function PortfolioBackdrop() {
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const rawX = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "-3.2%"]);
  const rawY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "-2.4%"]);
  const x = useSpring(rawX, { stiffness: 65, damping: 25, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 65, damping: 25, mass: 0.45 });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <motion.div className="absolute -inset-[4%]" style={{ x, y }}>
        <Image
          src="/images/hero-landscape.webp"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-[65%_bottom] lg:object-center"
        />
        <HeroTemple idPrefix="portfolio" className="absolute bottom-[12%] right-[2%] h-[32%] w-auto opacity-80" />
      </motion.div>
      <div className="absolute inset-x-[-5%] bottom-[4%] h-[34%] animate-cloud-drift-slow opacity-60 motion-reduce:animate-none">
        <Image src="/images/hero-mist.webp" alt="" fill unoptimized sizes="100vw" className="object-fill" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,2,4,0.76)_0%,rgba(3,2,4,0.65)_48%,rgba(3,2,4,0.53)_100%),linear-gradient(180deg,rgba(3,2,4,0.1),transparent_35%,rgba(3,2,4,0.2))]" />
    </div>
  );
}
