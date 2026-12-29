"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [scene, setScene] = useState<1 | 2 | 3 | 4>(1);
  const [progress, setProgress] = useState(0);
  const [isSkipping, setIsSkipping] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number>(0);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (isSkipping || completedRef.current) return;
    setIsSkipping(true);
    setScene(4);
    setTimeout(() => {
      finishIntro();
    }, 500);
  }, [isSkipping, finishIntro]);

  // Keyboard shortcut listener (ESC to skip)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSkip]);

  // Master Timeline Sequencer
  useEffect(() => {
    if (isSkipping) return;

    // Transition to Scene 2: Welcome Typography
    const timerScene2 = setTimeout(() => {
      setScene(2);
    }, 700);

    // Progress counter animation from 0% to 100%
    const progressStart = 700;
    const progressDuration = 1300;
    const startTime = performance.now() + progressStart;

    let progressInterval: ReturnType<typeof setInterval>;
    const timerProgress = setTimeout(() => {
      progressInterval = setInterval(() => {
        const now = performance.now();
        const elapsed = now - startTime;
        const currentProgress = Math.min(100, Math.floor((elapsed / progressDuration) * 100));
        setProgress(Math.max(0, currentProgress));
        if (currentProgress >= 100) {
          clearInterval(progressInterval);
        }
      }, 25);
    }, progressStart);

    // Transition to Scene 3: Identity Reveal "BORA."
    const timerScene3 = setTimeout(() => {
      setScene(3);
    }, 2100);

    // Transition to Scene 4: Transition to Portfolio
    const timerScene4 = setTimeout(() => {
      setScene(4);
    }, 3350);

    // Complete and unmount intro (Total: exactly 4.0 seconds)
    const timerComplete = setTimeout(() => {
      finishIntro();
    }, 4000);

    return () => {
      clearTimeout(timerScene2);
      clearTimeout(timerProgress);
      if (progressInterval) clearInterval(progressInterval);
      clearTimeout(timerScene3);
      clearTimeout(timerScene4);
      clearTimeout(timerComplete);
    };
  }, [isSkipping, finishIntro]);

  // Canvas Cinematic Ambient Fog, Dust Particles & Anamorphic Light Beam
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle pool: cyan motes, purple dust, subtle ambient sparks
    const particleCount = Math.min(65, Math.floor(width / 25));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4 - 0.2, // slight upward float
      alpha: Math.random() * 0.7 + 0.2,
      maxAlpha: Math.random() * 0.7 + 0.3,
      pulseSpeed: Math.random() * 0.02 + 0.008,
      color: Math.random() > 0.45 ? "cyan" : "purple", // 55% cyan, 45% neon purple
    }));

    // ========================================================
    // FAST RUNNERS AROUND: High-Speed Orbital Comets & Border Runner
    // ========================================================
    interface TrailPoint {
      x: number;
      y: number;
    }

    interface FastRunner {
      angle: number;
      speed: number;
      radiusX: number;
      radiusY: number;
      tilt: number;
      color: string;
      glowColor: string;
      trail: TrailPoint[];
      maxTrail: number;
      harmonicFreq?: number;
    }

    const runners: FastRunner[] = [
      // Runner 1: Blazing Electric Cyan Comet orbiting fast clockwise
      {
        angle: 0,
        speed: 0.048,
        radiusX: Math.min(width * 0.38, 480),
        radiusY: Math.min(height * 0.32, 280),
        tilt: -0.22,
        color: "rgba(34, 211, 238, 1)",
        glowColor: "rgba(6, 182, 212, 0.95)",
        trail: [],
        maxTrail: 40,
      },
      // Runner 2: Blazing Neon Fuchsia/Violet Comet orbiting counter-clockwise
      {
        angle: Math.PI,
        speed: -0.042,
        radiusX: Math.min(width * 0.42, 520),
        radiusY: Math.min(height * 0.28, 250),
        tilt: 0.35,
        color: "rgba(232, 121, 249, 1)",
        glowColor: "rgba(192, 38, 211, 0.95)",
        trail: [],
        maxTrail: 42,
      },
      // Runner 3: Ultra-Fast Hyper White-Amber particle darting in a dynamic Lissajous loop
      {
        angle: Math.PI / 2,
        speed: 0.065,
        radiusX: Math.min(width * 0.34, 420),
        radiusY: Math.min(height * 0.26, 230),
        tilt: -0.08,
        color: "rgba(255, 255, 255, 1)",
        glowColor: "rgba(56, 189, 248, 0.9)",
        trail: [],
        maxTrail: 32,
        harmonicFreq: 2,
      },
    ];

    // High-speed spark debris emitted by runners
    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      color: string;
      size: number;
    }
    const sparks: Spark[] = [];

    // Perimeter Border Runner (Races around the viewport edge)
    let borderDist = 0;
    const borderTrail: TrailPoint[] = [];
    const maxBorderTrail = 35;

    const startTime = performance.now();

    const render = () => {
      const now = performance.now();
      const elapsed = (now - startTime) / 400;

      ctx.clearRect(0, 0, width, height);

      // 1. Cinematic Volumetric Nebulae (Deep purple and electric cyan)
      const purpleGradient = ctx.createRadialGradient(
        width * 0.35 + Math.sin(elapsed * 0.5) * 50,
        height * 0.45 + Math.cos(elapsed * 0.4) * 35,
        20,
        width * 0.35,
        height * 0.45,
        Math.max(width, height) * 0.6
      );
      purpleGradient.addColorStop(0, "rgba(147, 51, 234, 0.16)");
      purpleGradient.addColorStop(0.5, "rgba(107, 33, 168, 0.07)");
      purpleGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = purpleGradient;
      ctx.fillRect(0, 0, width, height);

      const cyanGradient = ctx.createRadialGradient(
        width * 0.65 - Math.sin(elapsed * 0.6) * 45,
        height * 0.55 - Math.cos(elapsed * 0.5) * 30,
        15,
        width * 0.65,
        height * 0.55,
        Math.max(width, height) * 0.55
      );
      cyanGradient.addColorStop(0, "rgba(6, 182, 212, 0.15)");
      cyanGradient.addColorStop(0.5, "rgba(14, 116, 144, 0.06)");
      cyanGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cyanGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Anamorphic Horizontal Light Beam (Original animation)
      // Runs from left to right, and once finished, disappears completely
      const beamSpeed = 3.2; // Adjust speed here (lower = faster, higher = slower)
      const beamProgress = elapsed / beamSpeed;

      // Only render while running; once it finishes reaching the right (beamProgress > 1), it disappears completely
      if (beamProgress <= 1.0) {
        const fadeOut = beamProgress > 0.85 ? Math.max(0, (1 - beamProgress) / 0.15) : 1;
        const beamY = height * 0.5 + Math.sin(elapsed * 0.8) * 15;
        const beamX = width * (0.05 + beamProgress * 1.0); // Runs from left all the way across to right

        const flareGrad = ctx.createLinearGradient(0, beamY, width, beamY);
        flareGrad.addColorStop(0, "rgba(6, 182, 212, 0)");
        flareGrad.addColorStop(Math.max(0, (beamX - 350) / width), "rgba(6, 182, 212, 0)");
        flareGrad.addColorStop(Math.max(0, (beamX - 80) / width), `rgba(6, 182, 212, ${0.25 * fadeOut})`);
        flareGrad.addColorStop(Math.min(1, Math.max(0, beamX / width)), `rgba(255, 255, 255, ${0.75 * fadeOut})`);
        flareGrad.addColorStop(Math.min(1, (beamX + 80) / width), `rgba(168, 85, 247, ${0.35 * fadeOut})`);
        flareGrad.addColorStop(Math.min(1, (beamX + 350) / width), "rgba(168, 85, 247, 0)");
        flareGrad.addColorStop(1, "rgba(168, 85, 247, 0)");

        ctx.fillStyle = flareGrad;
        ctx.fillRect(0, beamY - 1.5, width, 3);

        // Core bloom at the beam center
        const coreFlare = ctx.createRadialGradient(beamX, beamY, 0, beamX, beamY, 120);
        coreFlare.addColorStop(0, `rgba(255, 255, 255, ${0.6 * fadeOut})`);
        coreFlare.addColorStop(0.2, `rgba(6, 182, 212, ${0.35 * fadeOut})`);
        coreFlare.addColorStop(0.5, `rgba(168, 85, 247, ${0.18 * fadeOut})`);
        coreFlare.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = coreFlare;
        ctx.beginPath();
        ctx.arc(beamX, beamY, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Render Floating Dust & Glowing Cyan/Purple Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Subtle alpha breathing
        p.alpha = Math.sin(elapsed * 2 + i) * 0.3 + p.maxAlpha * 0.7;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (p.color === "cyan") {
          ctx.fillStyle = `rgba(34, 211, 238, ${Math.max(0, p.alpha)})`;
          ctx.shadowColor = "rgba(6, 182, 212, 0.8)";
        } else {
          ctx.fillStyle = `rgba(192, 132, 252, ${Math.max(0, p.alpha)})`;
          ctx.shadowColor = "rgba(168, 85, 247, 0.8)";
        }
        ctx.shadowBlur = p.size * 5;
        ctx.fill();
      }

      // 4. Render Fast Orbital Comet Runners (Energy streaks racing in orbits around the center)
      const centerX = width / 2;
      const centerY = height / 2;

      for (let rIdx = 0; rIdx < runners.length; rIdx++) {
        const runner = runners[rIdx];
        runner.angle += runner.speed;

        // Position on 2D/3D tilted ellipse (with optional harmonic loop)
        const unrotatedX = Math.cos(runner.angle) * runner.radiusX;
        const unrotatedY = runner.harmonicFreq
          ? Math.sin(runner.angle * runner.harmonicFreq) * runner.radiusY
          : Math.sin(runner.angle) * runner.radiusY;

        const cosT = Math.cos(runner.tilt);
        const sinT = Math.sin(runner.tilt);
        const curX = centerX + (unrotatedX * cosT - unrotatedY * sinT);
        const curY = centerY + (unrotatedX * sinT + unrotatedY * cosT);

        // Store trail
        runner.trail.unshift({ x: curX, y: curY });
        if (runner.trail.length > runner.maxTrail) {
          runner.trail.pop();
        }

        // Emit high-speed sparks
        if (Math.random() < 0.65) {
          sparks.push({
            x: curX,
            y: curY,
            vx: (Math.random() - 0.5) * 3 - Math.sin(runner.angle) * runner.speed * 20,
            vy: (Math.random() - 0.5) * 3 + Math.cos(runner.angle) * runner.speed * 20,
            life: 1,
            maxLife: Math.random() * 20 + 15,
            color: runner.glowColor,
            size: Math.random() * 2 + 1,
          });
        }

        // Draw glowing light trail
        if (runner.trail.length > 2) {
          for (let t = 0; t < runner.trail.length - 1; t++) {
            const p1 = runner.trail[t];
            const p2 = runner.trail[t + 1];
            const progressRatio = 1 - t / runner.trail.length;

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = runner.color.replace("1)", `${progressRatio * 0.85})`);
            ctx.lineWidth = progressRatio * 4.5 + 0.5;
            ctx.lineCap = "round";
            ctx.shadowColor = runner.glowColor;
            ctx.shadowBlur = progressRatio * 16;
            ctx.stroke();
          }
        }

        // Draw bright glowing head of the runner
        ctx.beginPath();
        ctx.arc(curX, curY, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = runner.glowColor;
        ctx.shadowBlur = 24;
        ctx.fill();

        // Secondary glow halo
        ctx.beginPath();
        ctx.arc(curX, curY, 8, 0, Math.PI * 2);
        ctx.fillStyle = runner.color.replace("1)", "0.35)");
        ctx.fill();
      }

      // 5. Render Perimeter Border Runner (Laser racing fast around the viewport edges)
      const perimeter = 2 * (width + height);
      borderDist = (borderDist + 18) % perimeter; // Fast speed: 18px per frame

      const getPerimeterPoint = (dist: number): TrailPoint => {
        const d = (dist + perimeter) % perimeter;
        if (d < width) return { x: d, y: 4 }; // Top edge
        if (d < width + height) return { x: width - 4, y: d - width }; // Right edge
        if (d < 2 * width + height) return { x: width - (d - (width + height)), y: height - 4 }; // Bottom edge
        return { x: 4, y: height - (d - (2 * width + height)) }; // Left edge
      };

      const curBorderPoint = getPerimeterPoint(borderDist);
      borderTrail.unshift(curBorderPoint);
      if (borderTrail.length > maxBorderTrail) {
        borderTrail.pop();
      }

      // Draw border runner trail
      if (borderTrail.length > 2) {
        for (let b = 0; b < borderTrail.length - 1; b++) {
          const bp1 = borderTrail[b];
          const bp2 = borderTrail[b + 1];
          // Don't draw across screen if wrapping around corners
          const distBetween = Math.hypot(bp1.x - bp2.x, bp1.y - bp2.y);
          if (distBetween < 50) {
            const bRatio = 1 - b / borderTrail.length;
            ctx.beginPath();
            ctx.moveTo(bp1.x, bp1.y);
            ctx.lineTo(bp2.x, bp2.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${bRatio * 0.9})`;
            ctx.lineWidth = bRatio * 3 + 1;
            ctx.shadowColor = "rgba(6, 182, 212, 0.9)";
            ctx.shadowBlur = bRatio * 18;
            ctx.stroke();
          }
        }
      }

      // Draw border runner head
      ctx.beginPath();
      ctx.arc(curBorderPoint.x, curBorderPoint.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(34, 211, 238, 1)";
      ctx.shadowBlur = 20;
      ctx.fill();

      // 6. Update and Render High-Speed Sparks
      for (let sIdx = sparks.length - 1; sIdx >= 0; sIdx--) {
        const sp = sparks[sIdx];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.96; // drag
        sp.vy *= 0.96;
        sp.life -= 1 / sp.maxLife;

        if (sp.life <= 0) {
          sparks.splice(sIdx, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = sp.color.replace("0.95)", `${sp.life * 0.85})`).replace("0.9)", `${sp.life * 0.85})`);
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 6;
        ctx.fill();
      }
      ctx.shadowBlur = 0; // reset

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.08,
        filter: "brightness(1.8) blur(18px)",
      }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#030209] text-white select-none"
    >
      {/* Dynamic Background Atmosphere Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Cinematic Film Vignette & Subtle Scanlines */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(2,2,7,0.92)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 opacity-[0.025] bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.85)_51%)] bg-[length:100%_4px]" />

      {/* Top and Bottom 2.39:1 Anamorphic Cinema Letterbox Bars */}
      <motion.div
        initial={{ height: "12vh" }}
        animate={scene === 4 ? { height: 0 } : { height: "7.5vh" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="pointer-events-none absolute top-0 left-0 right-0 z-30 bg-[#020206] border-b border-purple-500/10 shadow-2xl"
      />
      <motion.div
        initial={{ height: "12vh" }}
        animate={scene === 4 ? { height: 0 } : { height: "7.5vh" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 bg-[#020206] border-t border-cyan-500/10 shadow-2xl"
      />

      {/* High-Speed Orbital Energy Rings with Fast Running Beams */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-15 overflow-hidden">
        {/* Ring 1: Fast Clockwise Cyan Runner */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3.2, ease: "linear" }}
          className="relative h-[340px] w-[340px] sm:h-[520px] sm:w-[520px] rounded-full border border-cyan-400/20 opacity-70"
        >
          {/* Running Comet Head */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee,0_0_40px_#22d3ee]" />
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-16 -translate-x-full rounded-full bg-linear-to-l from-cyan-400 to-transparent blur-[1px]" />
        </motion.div>

        {/* Ring 2: Fast Counter-Clockwise Neon Violet/Fuchsia Runner */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 2.6, ease: "linear" }}
          className="absolute h-[420px] w-[420px] sm:h-[640px] sm:w-[640px] rounded-full border border-purple-500/15 opacity-60 [transform:rotateX(60deg)]"
        >
          {/* Running Comet Head */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-fuchsia-400 shadow-[0_0_20px_#e879f9,0_0_40px_#a855f7]" />
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-20 -translate-x-full rounded-full bg-linear-to-l from-fuchsia-500 to-transparent blur-[1px]" />
        </motion.div>
      </div>

      {/* Center Camera Rig with Subtle Push-in Zoom Effect */}
      <motion.div
        animate={{
          scale: scene === 3 ? 1.05 : scene === 4 ? 1.12 : 1.01,
        }}
        transition={{ duration: 4.5, ease: "easeOut" }}
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-6 text-center"
      >
        <AnimatePresence mode="wait">
          {/* ======================================================== */}
          {/* SCENE 2: Welcome Typography & Progress Line               */}
          {/* ======================================================== */}
          {scene === 2 && (
            <motion.div
              key="scene-welcome"
              initial={{ opacity: 0, filter: "blur(14px)", y: 20 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(12px)", scale: 0.95, y: -25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center"
            >
              {/* Subtle Atmospheric Top Label */}
              {/* <motion.div
                initial={{ opacity: 0, letterSpacing: "0.2em" }}
                animate={{ opacity: 1, letterSpacing: "0.35em" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mb-4 inline-flex items-center gap-2 text-[14px] sm:text-xs font-mono uppercase text-cyan-400/90 tracking-[0.35em]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
                INITIALIZING TRANSMISSION
              </motion.div> */}

              {/* Large Animated Welcome Typography (Word by Word) */}
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight uppercase">
                {["WELCOME", "TO", "MY", "PORTFOLIO"].map((portfolio, idx) => (
                  <motion.span
                    key={portfolio}
                    initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15 + idx * 0.15,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block mx-2 sm:mx-3 ${
                      portfolio === "PORTFOLIO"
                        ? "bg-linear-to-r from-cyan-300 via-purple-300 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(34,211,238,0.5)]"
                        : "text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]"
                    }`}
                  >
                    {portfolio}
                  </motion.span>
                ))}
              </h2>

              {/* Cinematic Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.85 }}
                className="mt-6 text-xs sm:text-sm md:text-base font-mono font-medium tracking-[0.35em] sm:tracking-[0.45em] text-purple-300/90 uppercase drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]"
              >
                CREATIVE MIND. DIGITAL BUILDER.
              </motion.p>

              {/* Cinematic Progress Bar & Telemetry */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0.8 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-10 sm:mt-12 flex w-full max-w-md flex-col items-center gap-2"
              >
                <div className="relative h-0.75 w-full overflow-hidden rounded-full bg-purple-950/40 border border-purple-500/20 backdrop-blur-md">
                  {/* Glowing Laser Progress Line */}
                  <motion.div
                    className="h-full bg-linear-to-r from-purple-500 via-cyan-400 to-white shadow-[0_0_15px_#22d3ee]"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: "linear" }}
                  />
                </div>

                <div className="flex w-full items-center justify-between font-mono text-[14px] text-gray-400">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <span className="h-1 w-1 rounded-full bg-cyan-400 animate-ping" />
                    INITIALIZING SYSTEM...
                  </span>
                  <span className="font-bold text-purple-300">
                    {progress.toString().padStart(3, "0")}%
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* SCENE 3: Identity Reveal (Dramatic Movie Title Sequence)   */}
          {/* ======================================================== */}
          {(scene === 3 || scene === 4) && (
            <motion.div
              key="scene-identity"
              initial={{ opacity: 0, scale: 0.88, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.15, filter: "blur(18px)" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center justify-center"
            >
              {/* Backlight Corona Effect */}
              <div className="pointer-events-none absolute -inset-20 rounded-full bg-linear-to-r from-purple-600/30 via-cyan-500/25 to-fuchsia-600/20 blur-3xl opacity-80" />

              {/* Cinematic Name: "BORA." */}
              <motion.div
                initial={{ letterSpacing: "-0.04em", y: 20 }}
                animate={{ letterSpacing: "0.02em", y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative"
              >
                <h1 className="text-7xl sm:text-9xl md:text-[11rem] font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-100 to-purple-400 drop-shadow-[0_0_60px_rgba(34,211,238,0.45)]">
                  N.BORA
                </h1>

                {/* Horizontal Anamorphic Light Slice across the Name */}
                <motion.div
                  initial={{ left: "-100%", opacity: 0 }}
                  animate={{ left: "100%", opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.4, delay: 0.25, ease: "easeInOut" }}
                  className="pointer-events-none absolute top-1/2 h-0.5 w-full -translate-y-1/2 bg-linear-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_20px_#22d3ee]"
                />
              </motion.div>

              {/* Reveal: "FULL-STACK DEVELOPER" with Futuristic Framing */}
              <motion.div
                initial={{ opacity: 0, y: 25, letterSpacing: "0.2em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.45em" }}
                transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 sm:mt-6 flex items-center gap-3 sm:gap-6 font-mono text-xs sm:text-sm md:text-base font-semibold tracking-[0.45em] text-cyan-300 drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]"
              >
                <span className="h-px w-6 sm:w-16 bg-linear-to-r from-transparent to-cyan-400" />
                <span className="uppercase">JUNIOR FULL-STACK WEB DEVELOPER</span>
                <span className="h-px w-6 sm:w-16 bg-linear-to-l from-transparent to-cyan-400" />
              </motion.div>

              {/* Futuristic Coordinates / Telemetry footer line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-6 flex items-center gap-4 text-[13px] font-mono text-purple-300/70 tracking-widest uppercase"
              >
                <span>LOCATION: PHNOM PENH</span>
                <span className="text-cyan-500">•</span>
                <span>STATUS: ONLINE</span>
                <span className="text-cyan-500">•</span>
                <span>VERSION: V1.0</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default CinematicIntro;
