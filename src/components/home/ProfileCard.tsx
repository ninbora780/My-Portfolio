"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate } from "motion/react";
import { useProfileCardInteraction } from "../../hooks/useProfileCardInteraction";

interface ProfileCardProps {
  /**
   * Path to your actual portrait image.
   * Defaults to your cropped portrait image in `/images/profile_portrait.jpg`
   */
  photoUrl?: string;
}

export function ProfileCard({
  photoUrl = "/images/profile_portrait.jpg",
}: ProfileCardProps) {
  const [currentSrc, setCurrentSrc] = useState(photoUrl);
  const [imageError, setImageError] = useState(false);

  const {
    cardRef,
    isHovered,
    isCoarse,
    rotateX,
    rotateY,
    photoParallaxX,
    photoParallaxY,
    glowX,
    glowY,
    handlePointerEnter,
    handlePointerMove,
    handlePointerLeave,
  } = useProfileCardInteraction();

  // Dynamic cursor-following radial glow across the glass card surface
  const surfaceGlow = useMotionTemplate`radial-gradient(350px circle at ${glowX}px ${glowY}px, rgba(168, 85, 247, 0.25), transparent 80%)`;

  const handleImageError = () => {
    // If the cropped portrait fails, try the full profile.jpg before falling back to placeholder
    if (currentSrc !== "/images/profile.jpg") {
      setCurrentSrc("/images/profile.jpg");
    } else {
      setImageError(true);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-sm sm:max-w-md perspective-[1000px]">
      {/* Outer Atmospheric Aura (Purple, Violet & Subtle Amber Fire Aura Glow) */}
      <div className="pointer-events-none absolute -inset-3 rounded-4xl bg-linear-to-tr from-purple-600/35 via-fuchsia-600/25 to-amber-500/20 blur-2xl opacity-75 transition-opacity duration-500" />
      <div className="pointer-events-none absolute -inset-1 rounded-[28px] bg-linear-to-r from-purple-500/20 via-transparent to-amber-500/20 blur-md opacity-60" />

      {/* Interactive 3D Card with Playful Drag & Tilt */}
      <motion.div
        ref={cardRef}
        drag={!isCoarse}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.16}
        dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
        style={{
          rotateX: isCoarse ? 0 : rotateX,
          rotateY: isCoarse ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={
          !isHovered && !isCoarse
            ? {
                y: [0, -8, 0],
                transition: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
            : undefined
        }
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative cursor-grab active:cursor-grabbing select-none overflow-hidden rounded-3xl border border-purple-500/35 bg-[#0b0918]/85 p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_35px_rgba(168,85,247,0.22)] backdrop-blur-2xl transition-shadow duration-300 hover:shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_50px_rgba(168,85,247,0.4)]"
      >
        {/* Dynamic Interactive Cursor Radial Light Reflection */}
        {isHovered && !isCoarse && (
          <motion.div
            style={{ background: surfaceGlow }}
            className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          />
        )}

        {/* Card Header (Employee/Developer Badge Bar) */}
        <div className="relative z-20 mb-3 flex items-center justify-between border-b border-purple-500/20 pb-3 text-xs tracking-wider text-gray-400">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-purple-300">STATUS: AVAILABLE</span>
          </div>
          <span className="font-mono font-semibold text-gray-400">BORA-8282</span>
        </div>

        {/* Portrait Image Window (Vertical Crop Focused on Face & Shoulders) */}
        <div className="relative z-10 h-90 sm:h-105 w-full overflow-hidden rounded-2xl bg-linear-to-br from-[#120d2b] to-[#1e113b] border border-purple-400/25 shadow-inner">
          <motion.div
            style={{
              x: isCoarse ? 0 : photoParallaxX,
              y: isCoarse ? 0 : photoParallaxY,
              scale: 1.02,
            }}
            className="relative h-full w-full"
          >
            {!imageError ? (
              <Image
                src={currentSrc}
                alt="Bora - Full-Stack Developer"
                fill
                sizes="(max-width: 640px) 100vw, 420px"
                className="object-cover object-center transition-transform duration-500"
                onError={handleImageError}
                priority
              />
            ) : (
              /* Fallback Placeholder */
              <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-purple-900/40 via-[#100a26] to-fuchsia-900/30 p-6 text-center">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-purple-400/40 bg-purple-500/10 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                  <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-br from-purple-300 via-fuchsia-300 to-white">
                    B.
                  </span>
                </div>
                <p className="mt-3 text-xs font-mono text-purple-300">
                  Profile image loaded from /images/profile.jpg
                </p>
              </div>
            )}

            {/* Subtle Gradient Scrim & Cinematic Purple Lighting Reflection */}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b0918] via-transparent to-purple-900/15 opacity-85" />
          </motion.div>

          {/* Floating Role Pill on Picture */}
          <div className="absolute bottom-3 left-3 z-20 rounded-full border border-purple-400/40 bg-[#0b0918]/85 px-3 py-1 text-[14px] font-mono text-purple-200 backdrop-blur-md shadow-md">
            JUNIOR DEVELOPER
          </div>
        </div>

        {/* Card Body & Details */}
        <div className="relative z-20 mt-4 px-1">
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl font-bold tracking-tight text-white">
              N.BORA
            </h3>
            <span className="font-mono text-xs text-purple-400">@bora.dev</span>
          </div>
          <p className="mt-1 text-sm text-gray-400">
           Junior Developer passionate about building innovative, responsive, and high-performance web applications from concept to deployment.
          </p>

          {/* Tech Badges */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["React", "Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Java", "Spring Boot"].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-purple-400/20 bg-purple-500/10 px-2.5 py-1 text-[14px] font-mono text-purple-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Interactive Hint */}
          <div className="mt-4 flex items-center justify-between border-t border-purple-500/20 pt-3 text-[14px] font-mono text-gray-400">
            <span className="flex items-center gap-1.5 text-purple-300">
              <svg className="h-3.5 w-3.5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
              </svg>
              Toch me!
            </span>
            <span className="text-gray-400"></span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ProfileCard;
