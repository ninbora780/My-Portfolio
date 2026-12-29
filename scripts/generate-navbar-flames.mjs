import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const directory = path.dirname(fileURLToPath(import.meta.url));

const width = 512;
const height = 192;
const smooth = (a, b, value) => {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function hash(x, y) {
  let value = Math.imul(x, 374761393) + Math.imul(y, 668265263) + 1442695041;
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function noise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smooth(0, 1, x - ix);
  const fy = smooth(0, 1, y - iy);
  const top = hash(ix, iy) * (1 - fx) + hash(ix + 1, iy) * fx;
  const bottom = hash(ix, iy + 1) * (1 - fx) + hash(ix + 1, iy + 1) * fx;
  return top * (1 - fy) + bottom * fy;
}

async function generateFlames(frame) {
  const pixels = Buffer.alloc(width * height * 4);
  const phase = frame * 0.9;

  for (let y = 0; y < height; y++) {
    const vertical = y / (height - 1);
    const rise = 1 - vertical;
    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const curl = x + 15 * Math.sin(y / 23 + 5 * noise(x / 85, y / 68) + phase) * (0.5 + rise)
        + 15 * (noise(x / 34 + phase, y / 48) - 0.5);
      const flow = y + phase * 12;
      const field = 0.5 * noise(curl / 16, flow / 80)
        + 0.27 * noise(curl / 7 + 17, flow / 38)
        + 0.15 * noise(curl / 3.2, flow / 19 + 31)
        + 0.08 * noise(curl / 1.6 + 9, flow / 10);
      const threshold = 0.35 + 0.38 * Math.pow(rise, 0.85);
      const edge = smooth(0, 0.14, u) * (1 - smooth(0.86, 1, u));
      const fade = smooth(0, 0.12, vertical) * (1 - smooth(0.73, 1, vertical));
      const alpha = smooth(threshold - 0.04, threshold + 0.055, field) * edge * fade;
      const i = (y * width + x) * 4;
      pixels[i] = 5;
      pixels[i + 1] = 2;
      pixels[i + 2] = 5;
      pixels[i + 3] = Math.round(255 * alpha);
    }
  }

  const output = path.join(directory, "..", "public", "images", `navbar-flames-${frame}.webp`);
  await sharp(pixels, { raw: { width, height, channels: 4 } })
    .webp({ lossless: true, effort: 6 }).toFile(output);
}

Promise.all([generateFlames(0), generateFlames(1)]).catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
