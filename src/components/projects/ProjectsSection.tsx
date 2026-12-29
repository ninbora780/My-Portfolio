"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from "motion/react";
import { Reveal } from "../ui/Reveal";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";
import { SectionScenery } from "../site/SectionScenery";
import { ScrollWords } from "../ui/ScrollWords";
import { ScrollLetters } from "../ui/ScrollLetters";

interface Project {
  title: string;
  category: string;
  year: string;
  desc: string;
  tags: string[];
  gradient: string;
  image?: string;
  /** GitHub repository link for the project. */
  link?: string;
  /** Hosted live demo link for the project. */
  liveUrl?: string;
}

const PROJECTS: Project[] = [
  {
    title: "Martflow",
    category: "Web App / E-Commerce",
    year: "2026",
    desc: "A full-stack store management dashboard that unifies revenue analytics, product performance and order tracking in one clear workspace. Built with Next.js, TypeScript and Tailwind CSS, it turns complex store data into fast, responsive visuals with smooth interactions and an intuitive, modern interface.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Data Visualization"],
    gradient:
      "radial-gradient(circle at 28% 18%, rgba(225,29,46,0.62), transparent 58%), linear-gradient(155deg, #2a0710 0%, #0c0305 70%)",
    image: "/images/martflow-preview.webp",
  },
  {
    title: "Full-Stack Web Platform",
    category: "Product / Full-Stack",
    year: "2025",
    desc: "A full-stack application with authentication, a PostgreSQL data layer and a REST API. Built to practise clean architecture, sensible validation and a UI that makes complex data feel simple.",
    tags: ["React", "Spring Boot", "PostgreSQL", "REST API"],
    gradient:
      "radial-gradient(circle at 72% 20%, rgba(255,85,99,0.48), transparent 56%), linear-gradient(155deg, #3a0a14 0%, #0c0305 72%)",
  },
  {
    title: "Visora",
    category: "Web App / Design Tool",
    year: "2026",
    desc: "A creative design platform for crafting event backdrops with drag-and-drop editing, Khmer-inspired elements, custom fonts and live countdown timers. Built with a team using React, Vite and Tailwind CSS, it pairs a responsive canvas editor with a template library, real-time previews and a polished, display-ready experience.",
    tags: ["React", "Vite", "Tailwind CSS", "Motion"],
    gradient:
      "radial-gradient(circle at 30% 78%, rgba(225,29,46,0.5), transparent 55%), linear-gradient(155deg, #21060d 0%, #0c0305 72%)",
    image: "/images/visora-preview.webp",
    link: "https://github.com/Hokchheng07/Visora",
    liveUrl: "https://visora-mauve.vercel.app/",
  },
];

const TOTAL = PROJECTS.length;
const AUTOPLAY_MS = 7000;

const pad = (value: number) => String(value).padStart(2, "0");

const imageVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "9%" : "-9%",
    scale: 1.045,
    opacity: 0,
    clipPath: direction >= 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
    clipPath: "inset(0 0 0 0)",
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-7%" : "7%",
    scale: 0.975,
    opacity: 0,
    clipPath: direction >= 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
  }),
};

const detailVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    y: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? -12 : 12,
  }),
};

const PRIMARY_CTA =
  "group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-red-400/60 bg-linear-to-b from-crimson to-[#a40f1d] px-6 py-3.5 text-sm font-medium text-bone shadow-[0_0_30px_-8px_rgba(225,29,46,0.85),inset_0_1px_0_rgba(255,255,255,0.16)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:from-ember hover:to-crimson hover:shadow-[0_0_38px_-6px_rgba(225,29,46,0.95)] focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void active:translate-y-0 motion-reduce:transition-none";

const SECONDARY_CTA =
  "group inline-flex items-center gap-2.5 rounded-full border border-bone/15 bg-bone/[0.04] px-6 py-3.5 text-sm font-medium text-bone/90 outline-none transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/60 hover:bg-crimson/10 hover:text-bone hover:shadow-[0_0_28px_-8px_rgba(225,29,46,0.6)] focus-visible:ring-2 focus-visible:ring-crimson/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void active:translate-y-0 motion-reduce:transition-none";

const DISABLED_CTA =
  "inline-flex cursor-not-allowed items-center gap-2.5 rounded-full border border-bone/10 bg-bone/[0.025] px-6 py-3.5 text-sm font-medium text-bone/35 outline-none";

const NAV_BUTTON =
  "flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 bg-bone/[0.03] text-bone outline-none transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/60 hover:bg-crimson/15 hover:shadow-[0_0_24px_-8px_rgba(225,29,46,0.75)] focus-visible:ring-2 focus-visible:ring-crimson/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void active:translate-y-0 motion-reduce:transition-none";

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M4.5 2.6v10.8L13 8z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function ProjectsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.14, once: false });
  const reduceMotion = usePrefersReducedMotion();
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 150, damping: 24, mass: 0.22 });
  const tiltY = useSpring(rawTiltY, { stiffness: 150, damping: 24, mass: 0.22 });

  const handlePreviewPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    rawTiltX.set((0.5 - py) * 7);
    rawTiltY.set((px - 0.5) * 8);
  };

  const resetPreviewTilt = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const active = PROJECTS[index];
  const liveLink =
    active.liveUrl ??
    (active.link && !active.link.includes("github.com") ? active.link : undefined);
  const githubLink =
    active.link && active.link.includes("github.com") ? active.link : undefined;

  const go = useCallback((step: number) => {
    setDirection(step >= 0 ? 1 : -1);
    setIndex((current) => (current + step + TOTAL) % TOTAL);
  }, []);

  const selectProject = (target: number) => {
    if (target === index) return;
    setDirection(target > index ? 1 : -1);
    setIndex(target);
  };

  // Gently auto-advance, pausing on hover/focus and for reduced motion.
  useEffect(() => {
    if (reduceMotion || paused || !isInView) return;
    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [go, index, isInView, paused, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative isolate overflow-hidden bg-void/15 py-24 sm:py-32"
    >
      <SectionScenery section="work" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[480px] w-[480px] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.13),transparent_70%)]" />
      <div className="pointer-events-none absolute -left-32 bottom-[16%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.09),transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section 1: Featured Project */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-crimson/20 pb-7">
          <Reveal delay={0.05} x={-28}>
            <h2
              id="work-title"
              className="text-[clamp(3rem,7.4vw,6.6rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-bone"
            >
              Featured{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-crimson drop-shadow-[0_0_28px_rgba(225,29,46,0.35)]">
                Project
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} x={24}>
            <p className="max-w-xs pb-2 text-sm leading-relaxed text-ash sm:text-base">
              A closer look at the products I&apos;ve been designing and building.
            </p>
          </Reveal>
        </div>

        {/* One-at-a-time project showcase */}
        <div
          ref={showcaseRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Project showcase — use the previous and next buttons or arrow keys to browse"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setPaused(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              go(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              go(1);
            }
          }}
          className="mt-9 rounded-[2rem] outline-none sm:mt-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: large project visual */}
            <Reveal className="lg:col-span-7" y={36} x={-32} rotate={-0.6}>
              <div className="group relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.75rem] bg-[radial-gradient(ellipse_at_center,rgba(225,29,46,0.22),transparent_68%)] opacity-70 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                />

                <motion.div style={{ rotateX: tiltX, rotateY: tiltY, perspective: 1000 }} onPointerMove={handlePreviewPointerMove} onPointerLeave={resetPreviewTilt} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-crimson/40 bg-[#080305] shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_36px_90px_-30px_rgba(0,0,0,0.95),0_0_46px_-14px_rgba(225,29,46,0.65)] [transform-style:preserve-3d] sm:rounded-[2rem]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 z-20 rounded-[1.4rem] border border-white/[0.055] sm:rounded-[1.7rem]"
                  />

                  <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                      key={active.title}
                      custom={direction}
                      variants={imageVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.82, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="absolute inset-0 will-change-transform"
                    >
                      {active.image ? (
                        <Image
                          src={active.image}
                          alt={`${active.title} project preview`}
                          fill
                          loading="eager"
                          sizes="(min-width: 1024px) 58vw, 92vw"
                          className="object-cover object-left-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      ) : (
                        <div
                          className="absolute inset-0 flex items-center justify-center overflow-hidden"
                          style={{ background: active.gradient }}
                        >
                          <span className="font-serif text-[13rem] italic leading-none text-bone/[0.07] sm:text-[18rem]">
                            {pad(index + 1)}
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(225,29,46,0.16),transparent_58%)]"
                          />
                        </div>
                      )}

                      {/* Cinematic scrims */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,2,3,0.14),transparent_36%,rgba(4,2,3,0.84))]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson/80 to-transparent shadow-[0_0_12px_rgba(225,29,46,0.7)]"
                      />

                      {/* Visual header */}
                      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-3 font-mono text-[12px] uppercase tracking-[0.2em] sm:inset-x-6 sm:top-6">
                        <span className="rounded-full border border-bone/15 bg-black/50 px-3 py-1.5 text-bone/75 backdrop-blur-md">
                          Project {pad(index + 1)} / {pad(TOTAL)}
                        </span>
                        <span className="rounded-full border border-bone/15 bg-black/50 px-3 py-1.5 text-bone/75 backdrop-blur-md">
                          {active.year}
                        </span>
                      </div>

                      {/* Visual footer */}
                      <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
                        <span className="font-serif text-2xl italic leading-none text-bone drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-3xl">
                          {active.title}
                        </span>
                        <span className="rounded-full border border-crimson/35 bg-crimson/15 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.16em] text-bone backdrop-blur-md">
                          {active.category}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Project navigation */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-bone/10 pt-5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous project"
                    className={NAV_BUTTON}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next project"
                    className={NAV_BUTTON}
                  >
                    →
                  </button>
                  <p
                    aria-live="polite"
                    className="ml-2 font-mono text-[13px] uppercase tracking-[0.2em] text-ash"
                  >
                    <span className="tabular-nums text-bone">
                      {pad(index + 1)}
                    </span>{" "}
                    / {pad(TOTAL)}
                  </p>
                </div>

                <div
                  className="flex items-center gap-2.5"
                  role="group"
                  aria-label="Choose a project"
                >
                  {PROJECTS.map((project, dotIndex) => {
                    const isActive = dotIndex === index;
                    return (
                      <button
                        key={project.title}
                        type="button"
                        onClick={() => selectProject(dotIndex)}
                        aria-label={`Show project ${pad(dotIndex + 1)}: ${project.title}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`h-1.5 rounded-full outline-none transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-crimson/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void motion-reduce:transition-none ${
                          isActive
                            ? "w-8 bg-crimson shadow-[0_0_12px_rgba(225,29,46,0.8)]"
                            : "w-2 bg-bone/20 hover:bg-crimson/60"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Right: project details */}
            <div className="relative lg:col-span-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-16 select-none font-serif text-[9rem] italic leading-none text-bone/[0.035] sm:text-[11rem]"
              >
                {pad(index + 1)}
              </span>

              <Reveal delay={0.1} x={28} rotate={0.5}>
                <div className="relative">
                  <div className="flex items-center justify-between gap-4 border-b border-bone/10 pb-4">
                    <p className="font-mono text-[13px] uppercase tracking-[0.24em] text-crimson">
                      In focus
                    </p>
                    <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-ash">
                      <span className="tabular-nums text-bone">
                        {pad(index + 1)}
                      </span>{" "}
                      / {pad(TOTAL)}
                    </p>
                  </div>

                  <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                      key={active.title}
                      custom={direction}
                      variants={detailVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                      }
                    >
                      <p className="mt-6 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-[0.22em] text-ash">
                        <span aria-hidden="true" className="h-px w-6 bg-crimson" />
                        Project {pad(index + 1)}
                      </p>
                      <h3 aria-label={active.title} className="mt-3 text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[3.4rem]">
                        <ScrollLetters segments={[{ text: active.title }]} />
                      </h3>
                      <p className="mt-5 text-pretty text-[17px] leading-relaxed text-ash sm:text-base">
                        <ScrollWords segments={[{ text: active.desc }]} />
                      </p>

                      <div className="mt-7">
                        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ash">
                          Technologies
                        </p>
                        <motion.div initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.25 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } } }} className="mt-3 flex flex-wrap gap-2">
                          {active.tags.map((tag) => (
                            <motion.span
                              key={tag}
                              variants={{ hidden: { opacity: 0, y: 10, scale: 0.92 }, visible: { opacity: 1, y: 0, scale: 1 } }}
                              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                              className="rounded-full border border-bone/15 bg-surface/60 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-ash transition-colors duration-300 hover:border-crimson/35 hover:text-bone"
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </motion.div>
                      </div>

                      <div className="mt-7 grid grid-cols-2 gap-4 border-t border-bone/10 pt-5">
                        <div>
                          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-ash">
                            Year
                          </p>
                          <p className="mt-1.5 text-sm font-medium text-bone">
                            {active.year}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-ash">
                            Focus
                          </p>
                          <p className="mt-1.5 text-sm font-medium text-bone">
                            {active.category}
                          </p>
                        </div>
                      </div>

                      <motion.div initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.3 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } } }} className="mt-8 flex flex-wrap items-center gap-3">
                        {liveLink ? (
                          <motion.a
                            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                            href={liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={PRIMARY_CTA}
                          >
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                            />
                            <span className="relative">
                              <PlayIcon />
                            </span>
                            <span className="relative">Live Demo</span>
                            <span
                              aria-hidden="true"
                              className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            >
                              ↗
                            </span>
                          </motion.a>
                        ) : (
                          <motion.button variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} type="button" disabled aria-disabled="true" title="Live demo link has not been added yet" className={DISABLED_CTA}>
                            <PlayIcon />
                            <span>Live Demo</span>
                          </motion.button>
                        )}

                        {githubLink ? (
                          <motion.a
                            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                            href={githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={SECONDARY_CTA}
                          >
                            <GitHubIcon />
                            <span>GitHub</span>
                            <span
                              aria-hidden="true"
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            >
                              ↗
                            </span>
                          </motion.a>
                        ) : (
                          <motion.button variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} type="button" disabled aria-disabled="true" title="GitHub link has not been added yet" className={DISABLED_CTA}>
                            <GitHubIcon />
                            <span>GitHub</span>
                          </motion.button>
                        )}
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>
          </div>

          <p role="status" aria-live="polite" className="sr-only">
            Showing project {index + 1} of {TOTAL}: {active.title}
          </p>
        </div>

      </div>
    </section>
  );
}

export default ProjectsSection;
