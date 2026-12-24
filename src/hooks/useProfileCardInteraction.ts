"use client";

import { useState, useRef, useCallback } from "react";
import { useMotionValue, useSpring, useTransform } from "motion/react";

export function useProfileCardInteraction() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);

  // Motion values for normalized cursor coordinates (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Motion values for cursor position inside card (for dynamic surface glow in px)
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  // Smooth spring configuration
  const springConfig = { stiffness: 260, damping: 20 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // 3D rotation transforms: tilt up to 14 degrees
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-14, 14]);

  // Subtle Parallax depth offsets for card layers
  const photoParallaxX = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);
  const photoParallaxY = useTransform(smoothMouseY, [-0.5, 0.5], [-8, 8]);

  const handlePointerEnter = useCallback(() => {
    if (typeof window !== "undefined") {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      setIsCoarse(isTouch);
      if (isTouch) return;
    }
    setIsHovered(true);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isCoarse || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      glowX.set(x);
      glowY.set(y);

      // Normalize coordinates to [-0.5, 0.5] from card center
      const normX = x / rect.width - 0.5;
      const normY = y / rect.height - 0.5;

      mouseX.set(normX);
      mouseY.set(normY);
    },
    [isCoarse, glowX, glowY, mouseX, mouseY]
  );

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    // Smoothly spring back to rest position
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return {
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
  };
}

export default useProfileCardInteraction;
