"use client";

import React, { useCallback, useEffect, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { navigateToSection } from "../lib/smooth-scroll";
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion";
import { AnimatedLogo } from "./ui/AnimatedLogo";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  links?: NavLink[];
}

export const DEFAULT_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#about-journey" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function AkatsukiCloud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 55" className={className} aria-hidden="true">
      <path d="M14 38C4 37 2 25 10 19c3-3 7-4 12-3 3-12 21-14 27-3 9-8 23-3 24 8 13-2 20 14 11 22-7 7-22 8-34 6-12 4-25 4-36 0Z" fill="#760d19" stroke="#f4c5c9" strokeWidth="3" />
      <path d="M27 31c-4 3-9 4-14 4m31-17c5 2 8 5 10 9m13 10c6 1 11 0 15-3" fill="none" stroke="#ef747d" strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

function NavbarFlames({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
      {(["left", "right"] as const).map((side) => (
        <motion.div
          key={side}
          className={`absolute bottom-1.5 h-6 w-14 sm:h-7 sm:w-16 ${side === "left" ? "left-2" : "right-2"}`}
          style={{ transformOrigin: "50% 100%" }}
          initial={false}
          animate={reduceMotion ? { scaleY: 1, skewX: 0 } : {
            scaleY: [1, 0.94, 1.04, 1],
            skewX: side === "left" ? [0, -2, 2, 0] : [0, 2, -2, 0],
          }}
          transition={{ duration: reduceMotion ? 0 : 4.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        >
          <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(135,39,55,0.42),transparent_72%)]" />
          <span className={`absolute inset-0 ${side === "right" ? "-scale-x-100" : ""}`}>
            <motion.span
              className="absolute inset-0 bg-center bg-no-repeat bg-[length:100%_100%]"
              style={{ backgroundImage: "url('/images/navbar-flames-0.webp')" }}
              initial={false}
              animate={{ opacity: reduceMotion ? 1 : [1, 0, 1] }}
              transition={{ duration: 4.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
            />
            {!reduceMotion && (
              <motion.span
                className="absolute inset-0 bg-center bg-no-repeat bg-[length:100%_100%]"
                style={{ backgroundImage: "url('/images/navbar-flames-1.webp')" }}
                initial={false}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function NavbarAtmosphere({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
      {(["left", "right"] as const).map((side) => (
        <React.Fragment key={side}>
          <motion.span
            className={`absolute inset-y-0 w-14 ${side === "left" ? "left-0 bg-[radial-gradient(ellipse_at_left,rgba(255,35,49,0.32),transparent_72%)]" : "right-0 bg-[radial-gradient(ellipse_at_right,rgba(255,35,49,0.32),transparent_72%)]"}`}
            animate={reduceMotion ? { opacity: 0.45 } : { opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4.5, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
          />
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              className="absolute h-[2px] w-[2px] rounded-full bg-red-400 shadow-[0_0_6px_2px_rgba(255,30,45,0.7)]"
              style={{ [side]: 7 + index * 5, top: `${42 + index * 12}%` }}
              animate={reduceMotion ? { opacity: 0 } : {
                x: [0, side === "left" ? 4 : -4],
                y: [3, -7],
                opacity: [0, 0.85, 0],
              }}
              transition={{ duration: 2.8 + index * 0.6, delay: index * 0.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeOut" }}
            />
          ))}
        </React.Fragment>
      ))}
      {!reduceMotion && (
        <motion.span
          className="absolute -inset-y-3 left-0 w-1/4"
          animate={{ x: ["-120%", "450%"], opacity: [0, 0.8, 0.8, 0] }}
          transition={{ duration: 9, repeat: Infinity, repeatDelay: 4, ease: "easeInOut", opacity: { times: [0, 0.2, 0.8, 1] } }}
        >
          <span className="absolute inset-0 -skew-x-12 bg-linear-to-r from-transparent via-red-300/10 to-transparent" />
        </motion.span>
      )}
    </div>
  );
}

export function Navbar({ links = DEFAULT_NAV_LINKS }: NavbarProps = {}) {
  const reduceMotion = usePrefersReducedMotion();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = links.map((link) => link.href.replace(/^#/, ""));

    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1] ?? "home");
        return;
      }

      let current = "home";
      let deepestTop = -Infinity;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        const top = el?.getBoundingClientRect().top;
        if (top !== undefined && top <= 180 && top > deepestTop) {
          deepestTop = top;
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [links]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpoint);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpoint);
    };
  }, []);

  const handleScrollTo = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      const targetId = href.replace(/^#/, "");
      setMobileMenuOpen(false);
      setActiveSection(targetId);

      if (targetId === "home") {
        navigateToSection(0);
        return;
      }

      navigateToSection(`#${targetId}`);
    },
    []
  );

  const renderDesktopLink = (link: NavLink) => {
    const id = link.href.replace(/^#/, "");
    const isActive = activeSection === id;

    return (
      <motion.a
        key={link.label}
        href={link.href}
        onClick={(event) => handleScrollTo(event, link.href)}
        whileHover={reduceMotion ? undefined : { y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className={`group relative inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2.5 text-[17px] font-semibold tracking-[-0.005em] outline-none transition-[color,background-color,border-color,box-shadow,text-shadow] duration-300 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface md:px-2 lg:px-5 lg:text-base ${
          isActive
            ? "border-crimson/35 bg-crimson/10 text-bone shadow-[0_0_22px_-8px_rgba(225,29,46,0.75)]"
            : "border-transparent text-bone/80 hover:bg-crimson/[0.08] hover:text-bone hover:shadow-[0_0_20px_-6px_rgba(225,29,46,0.55)] hover:[text-shadow:0_0_14px_rgba(255,85,99,0.6)]"
        }`}
        aria-current={isActive ? "location" : undefined}
      >
        {link.label}
        {isActive ? (
          <motion.span
            aria-hidden="true"
            layoutId={reduceMotion ? undefined : "active-underline"}
            transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.75 }}
            className="pointer-events-none absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-crimson shadow-[0_0_8px_rgba(225,29,46,0.9)]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-crimson opacity-0 transition-[width,opacity] duration-300 group-hover:w-4 group-hover:opacity-70 motion-reduce:transition-none"
          />
        )}
      </motion.a>
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="relative mx-auto max-w-7xl">
        {/* Mobile menu backdrop */}
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className={`fixed inset-0 z-0 bg-black/70 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
            mobileMenuOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        />

        <LayoutGroup id="main-navigation">
        <nav
          aria-label="Main navigation"
          className={`relative isolate z-10 grid grid-cols-[1fr_auto] items-center gap-3 rounded-full border px-4 py-3 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none sm:px-6 md:grid-cols-[1fr_auto_1fr] md:px-8 ${
            scrolled
              ? "border-bone/10 bg-surface/95 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.85),0_0_34px_-18px_rgba(225,29,46,0.55)]"
              : "border-bone/[0.08] bg-surface/80 shadow-[0_10px_36px_-20px_rgba(0,0,0,0.7)]"
          }`}
        >
          <NavbarAtmosphere reduceMotion={reduceMotion} />
          <NavbarFlames reduceMotion={reduceMotion} />
          <AkatsukiCloud className="pointer-events-none absolute bottom-1 left-[17%] z-0 hidden h-6 w-11 opacity-80 lg:block" />
          <AkatsukiCloud className="pointer-events-none absolute bottom-1 right-[17%] z-0 hidden h-6 w-11 scale-x-[-1] opacity-80 lg:block" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-0 z-0 h-px bg-gradient-to-r from-transparent via-crimson/65 to-transparent shadow-[0_0_7px_rgba(229,9,37,0.65)]" />
          {/* Wordmark */}
          <div className="relative z-10 flex min-w-0 items-center gap-1">
            <a
              href="#home"
              onClick={(event) => handleScrollTo(event, "#home")}
              className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 outline-none focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              aria-label="N. Bora — back to top"
            >
              <AnimatedLogo idPrefix="nav-logo" className="h-10 w-10 sm:h-11 sm:w-11" />
              <span className="hidden text-base font-bold tracking-[0.18em] text-bone transition-colors group-hover:text-ember sm:inline">
                BORA
              </span>
            </a>

          </div>

          <div className="relative z-10 hidden items-center gap-1 md:flex">
            {links.map(renderDesktopLink)}
          </div>

          {/* Contact action and mobile trigger */}
          <div className="relative z-10 flex min-w-0 items-center justify-end gap-2">
            <a
              href="#contact"
              onClick={(event) => handleScrollTo(event, "#contact")}
              className="group relative hidden min-h-11 shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-red-400/50 bg-linear-to-b from-crimson to-[#a40f1d] px-5 py-2.5 text-[17px] font-semibold text-bone shadow-[0_0_24px_-8px_rgba(225,29,46,0.8),inset_0_1px_0_rgba(255,255,255,0.16)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:from-ember hover:to-crimson hover:shadow-[0_0_32px_-6px_rgba(225,29,46,0.95)] focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface lg:inline-flex"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative">Let&apos;s talk</span>
              <span
                aria-hidden="true"
                className="relative text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className={`flex h-11 w-11 items-center justify-center rounded-full border outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface md:hidden ${
                mobileMenuOpen
                  ? "border-crimson/60 bg-crimson text-bone shadow-[0_0_18px_rgba(225,29,46,0.5)]"
                  : "border-bone/10 bg-void text-bone hover:border-crimson/50 hover:bg-crimson hover:text-bone"
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              <span aria-hidden="true" className="relative block h-5 w-5">
                <span className={`absolute left-0 top-[4px] h-[2px] w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${mobileMenuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[9px] h-[2px] w-5 rounded-full bg-current transition-[transform,opacity] duration-300 motion-reduce:transition-none ${mobileMenuOpen ? "scale-x-0 opacity-0" : "opacity-100"}`} />
                <span className={`absolute left-0 top-[14px] h-[2px] w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${mobileMenuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
        </LayoutGroup>

        {/* Mobile menu */}
        <div
          id="mobile-nav"
          aria-hidden={!mobileMenuOpen}
          className={`absolute inset-x-0 top-full z-10 mt-3 origin-top overflow-hidden rounded-3xl border border-bone/10 bg-surface/95 p-3 shadow-[0_24px_60px_-22px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
            mobileMenuOpen
              ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "invisible pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1">
            {links.map((link, index) => {
              const id = link.href.replace(/^#/, "");
              const isActive = activeSection === id;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleScrollTo(event, link.href)}
                  style={{
                    transitionDelay: mobileMenuOpen && !reduceMotion
                      ? `${60 + index * 35}ms`
                      : "0ms",
                  }}
                  className={`group flex min-h-12 items-center justify-between rounded-2xl border px-5 py-3.5 text-base font-semibold outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                    mobileMenuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1.5 opacity-0"
                  } ${
                    isActive
                      ? "border-crimson/35 bg-crimson/[0.14] text-bone shadow-[0_0_22px_-10px_rgba(225,29,46,0.7)]"
                      : "border-transparent text-bone/80 hover:bg-crimson/[0.08] hover:text-bone"
                  }`}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`text-sm transition-transform duration-300 group-hover:translate-x-0.5 ${
                      isActive ? "opacity-80" : "opacity-50"
                    }`}
                  >
                    →
                  </span>
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={(event) => handleScrollTo(event, "#contact")}
              style={{
                transitionDelay: mobileMenuOpen && !reduceMotion
                  ? `${60 + links.length * 35}ms`
                  : "0ms",
              }}
              className={`group mt-2 flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-red-400/50 bg-linear-to-b from-crimson to-[#a40f1d] px-5 py-3.5 text-center text-base font-semibold text-bone shadow-[0_0_22px_-8px_rgba(225,29,46,0.75)] outline-none transition-all duration-300 hover:from-ember hover:to-crimson focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                mobileMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-1.5 opacity-0"
              }`}
            >
              <span>Let&apos;s talk</span>
              <span
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
