// ============================================================================
// Types & Structures for Bora Portfolio Animation Pipeline (Particles & Plasma)
// ============================================================================

export interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  glowColor: string;
  life: number;
  maxLife: number;
  twinkleSpeed: number;
  phase: number;
  points: number;
}

export interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  phase: number;
}

export interface AmbientDust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  pulsePhase: number;
}

export interface ElectricSpark {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface MouseState {
  targetX: number;
  targetY: number;
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  active: boolean;
  lastMoved: number;
  speed: number;
}

export const STAR_PALETTE = [
  { color: "253, 224, 71", glow: "#facc15" },   // Golden yellow
  { color: "251, 146, 60", glow: "#fb923c" },   // Orange fire
  { color: "192, 132, 252", glow: "#a855f7" },  // Violet purple
  { color: "244, 114, 182", glow: "#ec4899" },  // Magenta pink
  { color: "56, 189, 248", glow: "#0ea5e9" },   // Electric blue
  { color: "255, 255, 255", glow: "#ffffff" },  // White spark
  { color: "103, 232, 249", glow: "#22d3ee" },  // Cyan highlight
];

export const EMBER_COLORS = [
  "251, 146, 60",  // Fire orange
  "245, 158, 11",  // Warm amber
  "236, 72, 153",  // Energy pink
  "168, 85, 247",  // Plasma purple
];
