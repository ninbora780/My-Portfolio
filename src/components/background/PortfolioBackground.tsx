"use client";

import React from "react";
import { useBackgroundAnimation } from "../../hooks/useBackgroundAnimation";

export function PortfolioBackground() {
  const canvasRef = useBackgroundAnimation();

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90"
      aria-hidden="true"
    />
  );
}

export default PortfolioBackground;
