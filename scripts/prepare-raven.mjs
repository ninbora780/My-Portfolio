import { mkdir } from "node:fs/promises";
import sharp from "sharp";

// Prepare transparent, independently movable parts from the supplied artwork.
const { data, info } = await sharp("assets/raven-source.png")
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

function insidePolygon(x, y, points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

// The lower-left bird touches the main silhouette in the source image.
const otherBird = [
  [0, 326], [195, 326], [210, 334], [231, 341], [255, 348],
  [278, 346], [298, 339], [314, 333], [328, 344], [345, 362],
  [359, 376], [363, 389], [357, 404], [349, 423], [337, 445],
  [330, 465], [320, 600], [0, 600],
];

function brightness(index) {
  const offset = index * channels;
  return Math.max(data[offset], data[offset + 1], data[offset + 2]);
}

// Select the largest connected dark shape after removing the touching bird.
const candidates = new Uint8Array(width * height);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const index = y * width + x;
    candidates[index] = brightness(index) <= 155 && !insidePolygon(x, y, otherBird) ? 1 : 0;
  }
}
const queue = new Int32Array(width * height);
let largest = new Int32Array(0);
for (let start = 0; start < candidates.length; start++) {
  if (!candidates[start]) continue;
  let head = 0;
  let tail = 1;
  queue[0] = start;
  candidates[start] = 0;
  while (head < tail) {
    const index = queue[head++];
    const x = index % width;
    const y = Math.floor(index / width);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const neighbor = ny * width + nx;
        if (candidates[neighbor]) {
          candidates[neighbor] = 0;
          queue[tail++] = neighbor;
        }
      }
    }
  }
  if (tail > largest.length) largest = queue.slice(0, tail);
}

const selected = new Uint8Array(width * height);
for (const index of largest) selected[index] = 1;

const leftWing = [
  [0, 0], [282, 0], [285, 206], [296, 222], [300, 240],
  [311, 260], [313, 287], [307, 312], [295, 337], [0, 400],
];
const rightWing = [
  [391, 222], [430, 180], [480, 120], [900, 0], [900, 380],
  [421, 363], [407, 333], [397, 292], [388, 263],
];
const crop = { left: 18, top: 50, width: 784, height: 460 };
const parts = ["body", "left-wing", "right-wing"].map(() =>
  Buffer.alloc(crop.width * crop.height * 4),
);

for (let cy = 0; cy < crop.height; cy++) {
  for (let cx = 0; cx < crop.width; cx++) {
    const x = cx + crop.left;
    const y = cy + crop.top;
    const index = y * width + x;
    if (insidePolygon(x, y, otherBird)) continue;
    let isEdge = false;
    if (!selected[index] && brightness(index) < 220) {
      for (let dy = -1; dy <= 1 && !isEdge; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (selected[(y + dy) * width + x + dx]) isEdge = true;
        }
      }
    }
    if (!selected[index] && !isEdge) continue;
    const alpha = Math.round(255 * Math.min(1, Math.max(0, (220 - brightness(index)) / 65)));
    if (!alpha) continue;
    const part = insidePolygon(x, y, leftWing) ? 1 : insidePolygon(x, y, rightWing) ? 2 : 0;
    const offset = (cy * crop.width + cx) * 4;
    // Keep a small overlap at each shoulder so the wings stay attached as they turn.
    const shoulderOverlap =
      (part === 1 && x > 265 && y > 200 && y < 330 && !insidePolygon(x + 18, y, leftWing)) ||
      (part === 2 && x < 435 && y > 205 && y < 340 && !insidePolygon(x - 18, y, rightWing));
    for (const target of shoulderOverlap ? [part, 0] : [part]) {
      // Keep the supplied outline and use a simple black silhouette.
      parts[target][offset + 3] = alpha;
    }
  }
}

await mkdir("public/images", { recursive: true });
for (const [index, name] of ["body", "left-wing", "right-wing"].entries()) {
  await sharp(parts[index], { raw: { width: crop.width, height: crop.height, channels: 4 } })
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(`public/images/raven-${name}.webp`);
}
