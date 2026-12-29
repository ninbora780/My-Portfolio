"use client";

import React from "react";
import { motion } from "motion/react";

interface WelcomeSectionProps {
  onExplore: () => void;
}

export function WelcomeSection({ onExplore }: WelcomeSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#04040e] px-6 text-white"
    >
      {/* Background Energy Aura (Purple, Violet, & Subtle Amber Fire Glow) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-purple-600/25 via-fuchsia-600/20 to-orange-500/15 blur-[140px] animate-pulse" />
      <div className="pointer-events-none absolute -top-40 right-[-100px] h-[450px] w-[450px] rounded-full bg-purple-700/15 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 left-[-100px] h-[450px] w-[450px] rounded-full bg-fuchsia-700/15 blur-[130px]" />

      {/* Floating Ambient Sparkle Grid / Stars */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(168,85,247,0.12)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Central Welcome Experience */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-5 py-2 text-xs sm:text-sm tracking-widest text-purple-300 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.2)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500" />
          </span>
          FULL-STACK DEVELOPER PORTFOLIO
        </motion.div>

        {/* Big Greeting */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Welcome to My{" "}
          <span className="bg-linear-to-r from-purple-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
            Digital World
          </span>
        </motion.h1>

        {/* Identity & Short Intro */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 flex flex-col items-center justify-center gap-2"
        >
          <p className="text-xl sm:text-2xl font-light text-gray-200">
            Hi, I&apos;m <span className="font-bold text-white tracking-wide">Bora</span>
          </p>
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-gray-400">
            Crafting beautiful, interactive, and high-performance digital
            experiences with modern code & futuristic design.
          </p>
        </motion.div>

        {/* Interactive "Explore My Portfolio" Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onExplore}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full p-0.5 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#04040e]"
          >
            {/* Spinning Gradient Border */}
            <span className="absolute inset-0 rounded-full bg-linear-to-r from-purple-600 via-fuchsia-500 to-amber-400 transition-all duration-500 group-hover:scale-105" />

            {/* Button Inner */}
            <span className="relative flex items-center gap-3 rounded-full bg-[#0b0918] px-8 py-4 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 group-hover:bg-[#120d2a] group-hover:shadow-[0_0_35px_rgba(168,85,247,0.6)]">
              <span>Explore My Portfolio</span>
              <svg
                className="h-5 w-5 transform transition-transform duration-300 group-hover:translate-x-1 text-purple-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </button>
        </motion.div>
      </div>

      {/* Subtle bottom hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.0, duration: 1 }}
        className="pointer-events-none absolute bottom-8 text-xs tracking-widest text-gray-500 uppercase"
      >
        Click to enter Bora&apos;s digital realm
      </motion.p>
    </motion.div>
  );
}

export default WelcomeSection;
