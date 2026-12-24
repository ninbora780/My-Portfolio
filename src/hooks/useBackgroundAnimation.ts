"use client";

import { useEffect, useRef } from "react";
import { MouseState } from "../types/animation";
import { createParticleSystem } from "../lib/animations/particleSystem";
import {
  drawCosmicNebulae,
  drawPlasmaRibbons,
} from "../lib/animations/flowingWaves";

// Window-level singleton session ID for canvas animation
declare global {
  interface Window {
    __BORA_BG_ACTIVE_SESSION_ID__?: number;
  }
}

export function useBackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const sessionId = performance.now() + Math.random();
    if (typeof window !== "undefined") {
      window.__BORA_BG_ACTIVE_SESSION_ID__ = sessionId;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReducedMotion = reducedMotionQuery.matches;

    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    let isCoarsePointer = coarsePointerQuery.matches;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTime = performance.now();
    let globalTime = 0;

    const particles = createParticleSystem(isCoarsePointer);

    const mouse: MouseState = {
      targetX: -1000,
      targetY: -1000,
      x: -1000,
      y: -1000,
      prevX: -1000,
      prevY: -1000,
      active: false,
      lastMoved: 0,
      speed: 0,
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.initDust(width, height);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
      mouse.lastMoved = performance.now();
    };

    const onPointerLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    const animate = (now: number) => {
      if (
        typeof window !== "undefined" &&
        window.__BORA_BG_ACTIVE_SESSION_ID__ !== sessionId
      ) {
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      globalTime = now * 0.001;

      // Mouse Smooth Lerp Lag
      if (mouse.active) {
        const lerpFactor = Math.min(dt * 7.5, 0.22);
        const prevSmoothX = mouse.x;
        const prevSmoothY = mouse.y;

        mouse.x += (mouse.targetX - mouse.x) * lerpFactor;
        mouse.y += (mouse.targetY - mouse.y) * lerpFactor;

        const moveDist = Math.hypot(mouse.x - prevSmoothX, mouse.y - prevSmoothY);
        mouse.speed = moveDist / Math.max(dt, 0.001);

        if (now - mouse.lastMoved < 220) {
          if (mouse.speed > 30) {
            particles.emitStar(mouse.x, mouse.y, mouse.speed > 350);
          }
          if (Math.random() < 0.25) {
            particles.emitEmber(mouse.x, mouse.y);
          }
        }
      }

      // 1. Draw Atmospheric Deep Nebulae
      drawCosmicNebulae(ctx, width, height);

      // 2. Render Flowing Plasma Ribbons
      drawPlasmaRibbons(ctx, width, height, globalTime);

      // 3. Render Stars, Embers, Sparks & Cosmic Dust
      particles.updateAndDraw(ctx, width, height, now, dt);

      if (
        typeof window !== "undefined" &&
        window.__BORA_BG_ACTIVE_SESSION_ID__ === sessionId
      ) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    if (isReducedMotion) {
      resize();
      drawCosmicNebulae(ctx, width, height);
      return;
    }

    resize();
    lastTime = performance.now();
    animationFrameId = requestAnimationFrame(animate);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const handlePointerChange = (e: MediaQueryListEvent) => {
      isCoarsePointer = e.matches;
    };
    coarsePointerQuery.addEventListener("change", handlePointerChange);

    return () => {
      if (
        typeof window !== "undefined" &&
        window.__BORA_BG_ACTIVE_SESSION_ID__ === sessionId
      ) {
        window.__BORA_BG_ACTIVE_SESSION_ID__ = undefined;
      }
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      coarsePointerQuery.removeEventListener("change", handlePointerChange);
    };
  }, []);

  return canvasRef;
}

export default useBackgroundAnimation;
