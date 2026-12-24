import {
  Star,
  Ember,
  AmbientDust,
  ElectricSpark,
  STAR_PALETTE,
  EMBER_COLORS,
} from "../../types/animation";

// ============================================================================
// Particle System Manager (Stars, Embers, Sparks, Dust) - Optimized & Lightweight
// ============================================================================

export interface ParticleSystem {
  stars: Star[];
  embers: Ember[];
  sparks: ElectricSpark[];
  ambientDusts: AmbientDust[];
  emitStar: (x: number, y: number, burst?: boolean) => void;
  emitEmber: (x: number, y: number) => void;
  emitSpark: (x1: number, y1: number, x2: number, y2: number) => void;
  initDust: (width: number, height: number) => void;
  updateAndDraw: (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    now: number,
    dt: number
  ) => void;
}

export function createParticleSystem(isCoarsePointer: boolean): ParticleSystem {
  const stars: Star[] = [];
  const embers: Ember[] = [];
  const sparks: ElectricSpark[] = [];
  let ambientDusts: AmbientDust[] = [];

  const emitStar = (x: number, y: number, burst: boolean = false) => {
    if (isCoarsePointer) return;
    const count = burst ? Math.floor(2 + Math.random() * 2) : 1;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 22 + Math.random() * 65 : 10 + Math.random() * 30;
      const item = STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)];
      stars.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: burst ? 2.2 + Math.random() * 2.8 : 1.4 + Math.random() * 2.2,
        color: item.color,
        glowColor: item.glow,
        life: 0,
        maxLife: 0.6 + Math.random() * 0.7,
        twinkleSpeed: 9 + Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        points: Math.random() < 0.7 ? 4 : 6,
      });
    }
    if (stars.length > 80) stars.shift();
  };

  const emitEmber = (x: number, y: number) => {
    embers.push({
      x: x + (Math.random() - 0.5) * 16,
      y: y + (Math.random() - 0.5) * 16,
      vx: (Math.random() - 0.5) * 18,
      vy: -15 - Math.random() * 28,
      size: 1.2 + Math.random() * 1.8,
      color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
      alpha: 0.7 + Math.random() * 0.3,
      life: 0,
      maxLife: 0.7 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
    });
    if (embers.length > 35) embers.shift();
  };

  const emitSpark = (x1: number, y1: number, x2: number, y2: number) => {
    if (sparks.length < 5) {
      sparks.push({
        x1,
        y1,
        x2,
        y2,
        color: Math.random() < 0.6 ? "#38bdf8" : "#c084fc",
        life: 0,
        maxLife: 0.18,
      });
    }
  };

  const initDust = (w: number, h: number) => {
    const dustCount = Math.min(Math.floor((w * h) / 28000), 50);
    ambientDusts = Array.from({ length: dustCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 10,
      vy: -4 - Math.random() * 8,
      size: 0.8 + Math.random() * 1.6,
      color:
        Math.random() < 0.45
          ? "168, 85, 247" // Purple
          : Math.random() < 0.75
          ? "249, 115, 22" // Orange fire
          : "56, 189, 248", // Cyan
      alpha: 0.2 + Math.random() * 0.4,
      pulsePhase: Math.random() * Math.PI * 2,
    }));
  };

  const updateAndDraw = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    now: number,
    dt: number
  ) => {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // 1. Interactive Stars Following Mouse
    for (let i = stars.length - 1; i >= 0; i--) {
      const star = stars[i];
      star.life += dt;
      if (star.life >= star.maxLife) {
        stars.splice(i, 1);
        continue;
      }

      star.x += star.vx * dt;
      star.y += star.vy * dt;
      star.vx *= 0.94;
      star.vy *= 0.94;

      const lifeRatio = star.life / star.maxLife;
      const twinkle =
        0.7 + Math.sin(now * 0.001 * star.twinkleSpeed + star.phase) * 0.3;
      const alpha = (1 - lifeRatio) * 0.9 * twinkle;
      const r = star.size * twinkle;

      ctx.strokeStyle = `rgba(${star.color}, ${alpha})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();

      // Primary Cross Flares
      ctx.moveTo(star.x - r * 3.5, star.y);
      ctx.lineTo(star.x + r * 3.5, star.y);
      ctx.moveTo(star.x, star.y - r * 3.5);
      ctx.lineTo(star.x, star.y + r * 3.5);

      // Diagonal Mini-Spikes (if 6-point)
      if (star.points === 6) {
        ctx.moveTo(star.x - r * 2.0, star.y - r * 2.0);
        ctx.lineTo(star.x + r * 2.0, star.y + r * 2.0);
        ctx.moveTo(star.x + r * 2.0, star.y - r * 2.0);
        ctx.lineTo(star.x - r * 2.0, star.y + r * 2.0);
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(star.x, star.y, r * 0.7, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fill();
    }

    // 2. Floating Fire Embers
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i];
      e.life += dt;
      if (e.life >= e.maxLife) {
        embers.splice(i, 1);
        continue;
      }

      e.x += e.vx * dt + Math.sin(now * 0.003 + e.phase) * 0.6;
      e.y += e.vy * dt;
      const progress = e.life / e.maxLife;
      const alpha = (1 - progress) * e.alpha;

      ctx.beginPath();
      ctx.arc(e.x, e.y, e.size * (1 - progress * 0.3), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${e.color}, ${alpha})`;
      ctx.fill();
    }

    // 3. Electric Lightning Sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        sparks.splice(i, 1);
        continue;
      }

      const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = sp.color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sp.x1, sp.y1);

      const midX = (sp.x1 + sp.x2) * 0.5 + (Math.random() - 0.5) * 22;
      const midY = (sp.y1 + sp.y2) * 0.5 + (Math.random() - 0.5) * 22;
      ctx.lineTo(midX, midY);
      ctx.lineTo(sp.x2, sp.y2);
      ctx.stroke();
    }

    // 4. Ambient Cosmic Dust
    ambientDusts.forEach((d) => {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y < -10) {
        d.y = height + 10;
        d.x = Math.random() * width;
      }
      if (d.x < -10) d.x = width + 10;
      else if (d.x > width + 10) d.x = -10;

      const pulse = 0.6 + Math.sin(now * 0.0015 + d.pulsePhase) * 0.4;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${d.color}, ${d.alpha * pulse})`;
      ctx.fill();
    });

    ctx.restore();
  };

  return {
    stars,
    embers,
    sparks,
    ambientDusts,
    emitStar,
    emitEmber,
    emitSpark,
    initDust,
    updateAndDraw,
  };
}
