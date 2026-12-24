// ============================================================================
// Flowing Waves & Atmospheric Cosmic Nebulae
// ============================================================================

export function drawCosmicNebulae(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  // Clear base canvas with oceanic cosmos navy/black
  ctx.fillStyle = "#04040e";
  ctx.fillRect(0, 0, width, height);

  // Atmospheric Deep Radial Nebulae
  // Purple / Violet Nebula (20%)
  const neb1 = ctx.createRadialGradient(
    width * 0.25,
    height * 0.35,
    0,
    width * 0.25,
    height * 0.35,
    width * 0.55
  );
  neb1.addColorStop(0, "rgba(88, 28, 135, 0.16)");
  neb1.addColorStop(0.5, "rgba(59, 7, 100, 0.08)");
  neb1.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = neb1;
  ctx.fillRect(0, 0, width, height);

  // Fire Orange / Amber Nebula (20%)
  const neb2 = ctx.createRadialGradient(
    width * 0.78,
    height * 0.62,
    0,
    width * 0.78,
    height * 0.62,
    width * 0.45
  );
  neb2.addColorStop(0, "rgba(194, 65, 12, 0.13)");
  neb2.addColorStop(0.5, "rgba(154, 52, 18, 0.05)");
  neb2.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = neb2;
  ctx.fillRect(0, 0, width, height);

  // Electric Blue Deep Ocean Chasm (12%)
  const neb3 = ctx.createRadialGradient(
    width * 0.5,
    height * 0.88,
    0,
    width * 0.5,
    height * 0.88,
    width * 0.4
  );
  neb3.addColorStop(0, "rgba(2, 132, 199, 0.12)");
  neb3.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = neb3;
  ctx.fillRect(0, 0, width, height);
}

export function drawPlasmaRibbons(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number
): void {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const ribbons = [
    {
      color: "249, 115, 22", // Bright Fire Orange
      alpha: 0.18,
      speed: 0.16,
      freq: 0.0022,
      amp: height * 0.09,
      baseY: height * 0.38,
      width: 3.5,
    },
    {
      color: "236, 72, 153", // Magenta Plasma
      alpha: 0.16,
      speed: -0.12,
      freq: 0.0028,
      amp: height * 0.07,
      baseY: height * 0.52,
      width: 2.8,
    },
    {
      color: "147, 51, 234", // Violet Plasma
      alpha: 0.22,
      speed: 0.19,
      freq: 0.0018,
      amp: height * 0.11,
      baseY: height * 0.65,
      width: 4.2,
    },
    {
      color: "250, 204, 21", // Golden Flame Accent
      alpha: 0.14,
      speed: 0.24,
      freq: 0.0034,
      amp: height * 0.05,
      baseY: height * 0.45,
      width: 2.0,
    },
  ];

  ribbons.forEach((r) => {
    ctx.beginPath();
    const step = 20;
    for (let x = 0; x <= width + step; x += step) {
      const y =
        r.baseY +
        Math.sin(x * r.freq + time * r.speed) * r.amp +
        Math.sin(x * (r.freq * 2.1) - time * (r.speed * 0.6)) * (r.amp * 0.35);

      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.strokeStyle = `rgba(${r.color}, ${r.alpha})`;
    ctx.lineWidth = r.width;
    ctx.stroke();
  });

  ctx.restore();
}
