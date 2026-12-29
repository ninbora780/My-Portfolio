"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { HeroTemple } from "../home/HeroTemple";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";

function ToriiGate() {
  return (
    <svg viewBox="0 0 140 140" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M10 30Q70 13 130 30l-7 10Q70 27 17 40zm10 17h100v9H20zm9 5h8v71h-8zm56 0h8v71h-8zM21 118h98v8H21z" fill="#10070a" stroke="#74101f" strokeWidth="3" />
      <path d="M35 61h70v57H35zm11 0v57m24-57v57m24-57v57M35 90h70" stroke="#a11627" strokeWidth="2" opacity=".75" />
    </svg>
  );
}

function Raven({ className, delay = "0s" }: { className: string; delay?: string }) {
  return (
    <svg viewBox="0 0 80 48" className={`pointer-events-none absolute text-black/95 drop-shadow-[0_2px_5px_rgba(0,0,0,0.7)] ${className}`} style={{ animationDelay: delay }} aria-hidden="true">
      <path fill="currentColor" d="M39 26C29 12 18 7 4 9c9 5 14 10 19 17C14 19 8 18 0 20c12 3 19 7 27 12l11-3 7 7 4-8 12-1 19-13-23 5 8-10-18 12-8 6Z" />
    </svg>
  );
}

function AkatsukiCloud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 55" className={className} aria-hidden="true">
      <path d="M14 38C4 37 2 25 10 19c3-3 7-4 12-3 3-12 21-14 27-3 9-8 23-3 24 8 13-2 20 14 11 22-7 7-22 8-34 6-12 4-25 4-36 0Z" fill="#760d19" stroke="#f4c5c9" strokeWidth="3" />
      <path d="M27 31c-4 3-9 4-14 4m31-17c5 2 8 5 10 9m13 10c6 1 11 0 15-3" fill="none" stroke="#ef747d" strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

const EDGE_FADE = "linear-gradient(to bottom, transparent, #000 35%, #000 72%, transparent)";

/** Shared scenery for the sections below the Journey. */
export function PortfolioScenery({ sceneId = "portfolio", animateScroll = sceneId !== "skills" }: { sceneId?: string; animateScroll?: boolean }) {
  const reduceMotion = usePrefersReducedMotion();
  const sceneryRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sceneryRef,
    offset: ["start end", "end start"],
  });
  const landscapeRaw = useTransform(scrollYProgress, [0, 1], reduceMotion || !animateScroll ? [0, 0] : [26, -26]);
  const templeRaw = useTransform(scrollYProgress, [0, 1], reduceMotion || !animateScroll ? [0, 0] : [52, -52]);
  const gateRaw = useTransform(scrollYProgress, [0, 1], reduceMotion || !animateScroll ? [0, 0] : [-22, 22]);
  const landscapeY = useSpring(landscapeRaw, { stiffness: 70, damping: 26, mass: 0.42 });
  const templeY = useSpring(templeRaw, { stiffness: 58, damping: 25, mass: 0.5 });
  const gateY = useSpring(gateRaw, { stiffness: 80, damping: 28, mass: 0.4 });
  const sweepX = useTransform(scrollYProgress, [0, 1], reduceMotion || !animateScroll ? ["0%", "0%"] : ["-120%", "220%"]);
  const sweepOpacity = useTransform(scrollYProgress, [0, 0.18, 0.52, 0.86, 1], animateScroll && !reduceMotion ? [0, 0.18, 0.27, 0.12, 0] : [0, 0, 0, 0, 0]);

  return (
    <div ref={sceneryRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <motion.div style={{ y: landscapeY }} className="absolute -inset-[4%] bg-[radial-gradient(ellipse_at_50%_40%,rgba(90,6,18,0.08),transparent_55%)]" />

      <motion.div style={{ y: templeY }} className="absolute -bottom-6 -left-10 aspect-[240/390] h-[clamp(220px,34vw,390px)] opacity-75">
        <HeroTemple className="h-full w-full" idPrefix={`${sceneId}-left`} />
      </motion.div>
      <motion.div style={{ y: templeY }} className="absolute -bottom-6 -right-8 aspect-[240/390] h-[clamp(230px,35vw,410px)] -scale-x-100 opacity-85">
        <HeroTemple className="h-full w-full" idPrefix={`${sceneId}-right`} />
      </motion.div>
      <motion.div style={{ y: gateY }} className="absolute left-[6%] top-[27%] h-[clamp(88px,15vw,155px)] w-[clamp(88px,15vw,155px)] opacity-85 sm:left-[14%] sm:top-[26%]">
        <ToriiGate />
      </motion.div>

      <div className="absolute inset-0 animate-cloud-drift-slow bg-[radial-gradient(ellipse_at_48%_40%,rgba(90,6,18,0.2),transparent_43%)] opacity-70 motion-reduce:animate-none" />
      <div className="absolute inset-x-0 bottom-0 h-[22%] animate-cloud-drift-slow opacity-65 motion-reduce:animate-none" style={{ maskImage: EDGE_FADE }}>
        <Image src="/images/hero-mist.webp" alt="" fill unoptimized sizes="100vw" className="object-fill" />
      </div>

      {!reduceMotion && (
        <>
          <Raven className="left-[7%] top-[16%] h-11 w-[74px] animate-float" delay="-2s" />
          <Raven className="right-[10%] top-[20%] h-9 w-[62px] -scale-x-100 animate-float" delay="-4s" />
          <Raven className="right-[22%] top-[34%] h-7 w-12 animate-float" delay="-1s" />
        </>
      )}
      <AkatsukiCloud className="absolute left-0 top-[30%] h-11 w-[76px] opacity-90 sm:h-14 sm:w-24" />
      <AkatsukiCloud className="absolute right-0 top-[32%] h-10 w-[68px] scale-x-[-1] opacity-80 sm:h-14 sm:w-24" />
      <span className="absolute left-0 top-[48%] h-px w-[22%] bg-gradient-to-r from-transparent via-crimson/60 to-transparent shadow-[0_0_8px_rgba(229,9,37,0.8)]" />
      <span className="absolute right-0 top-[45%] h-px w-[18%] bg-gradient-to-l from-transparent via-crimson/60 to-transparent shadow-[0_0_8px_rgba(229,9,37,0.8)]" />
      <motion.span style={{ x: sweepX, opacity: sweepOpacity }} className="absolute inset-y-0 left-0 w-[34%] bg-[linear-gradient(90deg,transparent,rgba(229,9,37,0.12),rgba(255,125,137,0.08),transparent)] mix-blend-screen" />
    </div>
  );
}
