"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { Marquee } from "../ui/Marquee";
import { Magnetic } from "../ui/Magnetic";
import { ProfileTransform } from "./ProfileTransform";
import { SolarBackdrop } from "./SolarBackdrop";
import { TypewriterRoles } from "./TypewriterRoles";
import { TypewriterHeadline } from "./TypewriterHeadline";
import { HeroTemple } from "./HeroTemple";
import { HeroSocialLinks } from "./HeroSocialLinks";

export interface HeroSectionProps {
  photoUrl?: string;
  hoverPhotoUrl?: string;
}

const INTRO_LINE = "Hi, I’m Bora — Full-Stack Developer";
const MARQUEE_ITEMS = Array.from({ length: 4 }, (_, index) => `${INTRO_LINE}-${index}`);

const ATMOSPHERE_EMBERS = [
  { left: "8%", top: "34%", size: 5, duration: 11, delay: 0, drift: 34, leaf: true },
  { left: "22%", top: "72%", size: 3, duration: 14, delay: 2.4, drift: -22, leaf: false },
  { left: "39%", top: "58%", size: 4, duration: 12, delay: 5.1, drift: 28, leaf: true },
  { left: "54%", top: "26%", size: 3, duration: 15, delay: 1.3, drift: -30, leaf: false },
  { left: "68%", top: "64%", size: 6, duration: 10, delay: 3.8, drift: 22, leaf: true },
  { left: "83%", top: "42%", size: 3, duration: 13, delay: 6.2, drift: -18, leaf: false },
  { left: "92%", top: "74%", size: 4, duration: 12, delay: 0.8, drift: 16, leaf: true },
  { left: "14%", top: "88%", size: 3, duration: 16, delay: 4.5, drift: 20, leaf: false },
];


export function HeroSection({
  photoUrl = "/images/profile.jpg",
  hoverPhotoUrl = "/images/itachi-hover.jpg",
}: HeroSectionProps = {}) {
  // Resolved after mount so server and client markup stay identical.
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const heroRef = useRef<HTMLElement>(null);

  // Scroll parallax: copy and portrait drift at different rates.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -48]
  );
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 72]
  );
  const moonY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 48]);
  const moonScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1, 1.08]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate overflow-hidden bg-void pt-28 text-bone sm:pt-32"
    >
      {/* Layered landscape and backlit cloud banks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-landscape.webp"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[65%_bottom] opacity-80 lg:object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,2,4,0.68)_0%,rgba(3,2,4,0.52)_38%,rgba(3,2,4,0.24)_72%,rgba(3,2,4,0.12)_100%),linear-gradient(180deg,rgba(3,2,4,0.2),rgba(3,2,4,0.06)_42%,rgba(3,2,4,0.22)_100%)]" />
      </div>

      {/* Crimson disc behind the portrait */}
      <motion.div
        aria-hidden="true"
        style={{ y: moonY, scale: moonScale }}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-[calc(50%_+_52px)] top-[43%] h-[340px] w-[340px] -translate-x-1/2 sm:left-[90%] sm:h-[420px] sm:w-[420px] md:h-[480px] md:w-[480px] lg:left-auto lg:right-[4%] lg:top-[8%] lg:h-[510px] lg:w-[510px] lg:translate-x-0"
      >
        <SolarBackdrop />
      </motion.div>

      {/* Temple and drifting mist sit in front of the distant ridges */}
      <HeroTemple className="pointer-events-none absolute bottom-[10%] right-[-8%] h-[24%] max-h-[220px] w-auto opacity-85 sm:right-[-3%] sm:h-[30%] sm:max-h-[300px] lg:bottom-[15%] lg:right-[-7%] lg:h-[43%] lg:max-h-[420px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-5%] bottom-[6%] h-[38%] animate-cloud-drift-slow opacity-70 will-change-transform motion-reduce:animate-none"
      >
        <Image
          src="/images/hero-mist.webp"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-fill"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[20%] top-[8%] h-[38%] w-[58%] animate-cloud-drift opacity-25 will-change-transform motion-reduce:animate-none"
      >
        <Image src="/images/hero-mist.webp" alt="" fill unoptimized sizes="58vw" className="-scale-x-100 object-fill" />
      </div>

      {/* Floating crimson embers & leaves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {ATMOSPHERE_EMBERS.map((ember, index) => (
          <span
            key={index}
            className={`absolute bg-red-500/60 shadow-[0_0_8px_1px_rgba(239,68,68,0.36)] [animation:ember-drift_linear_infinite] will-change-transform motion-reduce:hidden ${
              ember.leaf ? "rounded-[70%_0_70%_0]" : "rounded-full"
            }`}
            style={{
              left: ember.left,
              top: ember.top,
              width: ember.size,
              height: ember.leaf ? ember.size * 1.8 : ember.size,
              animationDuration: `${ember.duration}s`,
              animationDelay: `-${ember.delay}s`,
              ["--ember-x" as string]: `${ember.drift}px`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-16">
          {/* Left: editorial headline */}
          <motion.div style={{ y: copyY }} className="lg:col-span-7">
            <h1
              aria-label="Creative developer"
              className="mt-6 text-[clamp(3.3rem,9.4vw,9rem)] font-bold uppercase leading-[0.82] tracking-[-0.055em]"
            >
              <TypewriterHeadline />
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              <div className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-crimson/70 shadow-[0_0_12px_rgba(225,29,46,0.7)]" />
                <div>
                  <p className="text-lg font-semibold tracking-tight text-bone">
                    N. Bora
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-bone/75 sm:text-sm">
                    <TypewriterRoles />
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xl font-medium leading-snug tracking-[-0.02em] text-bone/90 sm:text-2xl">
                Hi, I&apos;m <span className="font-serif italic text-ember">Bora</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href="#work"
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-red-400/60 bg-[#120406] px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_28px_-6px_rgba(225,29,46,0.65),inset_0_0_20px_rgba(225,29,46,0.22)] outline-none transition-all duration-300 hover:border-red-400 hover:bg-red-600 hover:shadow-[0_0_38px_-4px_rgba(225,29,46,0.85)] focus-visible:ring-2 focus-visible:ring-red-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                    <span className="relative">View work</span>
                    <span
                      aria-hidden="true"
                      className="relative transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full border border-bone/20 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-bone/85 outline-none transition-all duration-300 hover:border-red-400/60 hover:bg-red-500/10 hover:text-white focus-visible:ring-2 focus-visible:ring-red-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void"
                  >
                    Get in touch
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-y-0.5"
                    >
                      ↓
                    </span>
                  </a>
                </Magnetic>
              </div>

              <HeroSocialLinks />
            </motion.div>
          </motion.div>

          {/* Right: interactive portrait */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5"
          >
            <motion.div
              style={{ y: portraitY }}
              className="relative mx-auto mt-10 w-full max-w-md lg:mt-4"
            >
              <ProfileTransform
                baseSrc={photoUrl}
                transformedSrc={hoverPhotoUrl}
                idPrefix="hero-profile"
                cinematic
                perchedRaven
                className="[transform:translateZ(0)]"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div
          aria-hidden="true"
          className="relative z-10 mb-10 hidden justify-center sm:flex"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="flex h-10 w-7 items-start justify-center rounded-full border border-bone/25 pt-2">
              <span className="h-2 w-1 animate-scroll-wheel rounded-full bg-red-400 shadow-[0_0_8px_2px_rgba(239,68,68,0.6)] motion-reduce:animate-none" />
            </div>
            <span className="h-10 w-px bg-linear-to-b from-red-500/60 to-transparent" />
          </div>
        </div>
      </div>

      {/* Service marquee */}
      <div className="relative z-10 border-y border-crimson/15 bg-[#080305]/85 py-4">
        <Marquee>
          {MARQUEE_ITEMS.map((item) => (
            <span
              key={item}
              className="flex items-center gap-8 pr-8 text-[clamp(1.15rem,2.4vw,1.85rem)] font-medium tracking-tight text-bone/80"
            >
              <span className="whitespace-nowrap">Hi, I&apos;m <span className="font-serif italic text-ember">Bora</span> — Full-Stack Developer</span>
              <span className="text-ember" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

export default HeroSection;
