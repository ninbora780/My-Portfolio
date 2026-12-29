import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const directory = path.dirname(fileURLToPath(import.meta.url));
const output = (name) => path.join(directory, "..", "public", "images", name);
const width = 1800;
const height = 1000;
const clamp = (value) => Math.max(0, Math.min(1, value));
const smooth = (a, b, value) => {
  const t = clamp((value - a) / (b - a));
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
  const a = hash(ix, iy) * (1 - fx) + hash(ix + 1, iy) * fx;
  const b = hash(ix, iy + 1) * (1 - fx) + hash(ix + 1, iy + 1) * fx;
  return a * (1 - fy) + b * fy;
}

const ranges = [
  { rough: 0.035, color: [48, 12, 21], rim: 58, contour: [[0, .64], [.055, .60], [.12, .67], [.18, .68], [.25, .61], [.28, .63], [.34, .58], [.38, .55], [.42, .59], [.48, .66], [.54, .65], [.62, .59], [.67, .58], [.74, .65], [.81, .61], [.87, .54], [.91, .58], [.96, .61], [1, .57]] },
  { rough: 0.038, color: [35, 8, 16], rim: 49, contour: [[0, .69], [.07, .73], [.14, .66], [.21, .68], [.28, .74], [.34, .65], [.40, .67], [.48, .72], [.56, .67], [.62, .62], [.69, .69], [.76, .71], [.84, .65], [.89, .66], [.94, .72], [1, .68]] },
  { rough: 0.040, color: [23, 5, 11], rim: 40, contour: [[0, .70], [.07, .75], [.13, .79], [.18, .75], [.24, .71], [.30, .77], [.37, .79], [.43, .73], [.48, .69], [.55, .74], [.61, .78], [.68, .75], [.75, .73], [.82, .78], [.89, .72], [.95, .70], [1, .73]] },
  { rough: 0.043, color: [13, 4, 8], rim: 28, contour: [[0, .79], [.05, .76], [.11, .79], [.18, .85], [.24, .86], [.31, .82], [.36, .84], [.43, .90], [.51, .84], [.57, .81], [.65, .86], [.71, .87], [.77, .82], [.85, .80], [.91, .84], [1, .78]] },
  { rough: 0.045, color: [7, 3, 5], rim: 18, contour: [[0, .88], [.06, .91], [.12, .95], [.20, .94], [.27, .91], [.33, .96], [.40, .99], [.48, .95], [.56, .93], [.63, .97], [.70, .94], [.79, .91], [.86, .96], [.93, .91], [1, .87]] },
];

function makeProfiles() {
  return ranges.map((range, index) => {
    const profile = new Float32Array(width);
    for (let x = 0; x < width; x++) {
      const u = x / width;
      let segment = 0;
      while (segment < range.contour.length - 2 && u > range.contour[segment + 1][0]) segment++;
      const [x0, y0] = range.contour[segment];
      const [x1, y1] = range.contour[segment + 1];
      const contour = y0 + (y1 - y0) * (u - x0) / (x1 - x0);
      const detail = 0.52 * noise(u * 21 + index * 31, 4)
        + 0.26 * noise(u * 58 + index * 13, 11)
        + 0.14 * noise(u * 147, index * 8 + 2)
        + 0.08 * noise(u * 390, index * 4 + 9);
      profile[x] = contour + (detail - 0.5) * range.rough * 1.6;
    }
    return profile;
  });
}

function addTrees(profiles) {
  const groups = [];
  for (const layer of [2, 3, 4]) {
    let paths = "";
    for (let x = 2; x < width - 2; x += 2 + Math.floor(hash(x, layer) * 5)) {
      const y = profiles[layer][x] * height;
      if (noise(x / 60, layer * 8) < 0.33) continue;
      if (profiles.slice(layer + 1).some((profile) => profile[x] * height < y + 2)) continue;
      const h = (3 + hash(x, layer + 71) * 11) * (0.7 + layer * 0.13);
      const w = h * (0.24 + hash(x, layer + 14) * 0.12);
      paths += `M${x.toFixed(1)} ${y.toFixed(1)}l${(-w).toFixed(1)} 0 ${ (w * 0.65).toFixed(1)} ${(-h * 0.3).toFixed(1)} ${(-w * 0.4).toFixed(1)} 0 ${ (w * 0.6).toFixed(1)} ${(-h * 0.32).toFixed(1)} ${(-w * 0.3).toFixed(1)} 0 L${x.toFixed(1)} ${(y - h).toFixed(1)} l${(w * 0.55).toFixed(1)} ${(h * 0.4).toFixed(1)} ${(-w * 0.23).toFixed(1)} 0 ${(w * 0.58).toFixed(1)} ${(h * 0.26).toFixed(1)} ${(-w * 0.32).toFixed(1)} 0 ${w.toFixed(1)} ${(h * 0.34).toFixed(1)}Z`;
    }
    groups.push(`<path d="${paths}" fill="${["#26101a", "#160810", "#0a0408"][layer - 2]}"/>`);
  }
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${groups.join("")}</svg>`);
}

async function generateLandscape() {
  const profiles = makeProfiles();
  const pixels = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++) {
    const v = y / height;
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const glow = Math.exp(-((u - 0.77) ** 2 / 0.105 + (v - 0.43) ** 2 / 0.16));
      const grain = (hash(x + 91, y + 11) - 0.5) * 4;
      let layer = -1;
      for (let i = ranges.length - 1; i >= 0; i--) {
        if (v >= profiles[i][x]) { layer = i; break; }
      }

      let red, green, blue;
      if (layer < 0) {
        const warp = noise(u * 5 + 2, v * 6 + 4) - 0.5;
        const cloud = 0.43 * noise(u * 4 + warp * 0.8, v * 12 + warp * 2)
          + 0.27 * noise(u * 11 + warp, v * 29 + warp * 3)
          + 0.17 * noise(u * 29 + warp * 2, v * 68 + warp * 4)
          + 0.09 * noise(u * 76, v * 150 + warp * 5)
          + 0.04 * noise(u * 190, v * 320);
        const band = smooth(0.13, 0.37, v) * (1 - smooth(0.76, 0.95, v));
        const density = smooth(0.43, 0.69, cloud) * band;
        const rim = (smooth(0.44, 0.5, cloud) - smooth(0.51, 0.61, cloud)) * band;
        red = 5 + 43 * glow + density * (9 + 13 * glow) + rim * (14 + 80 * glow) + grain;
        green = 3 + 5 * glow + density * 3 + rim * 8 * glow + grain * 0.45;
        blue = 6 + 10 * glow + density * 5 + rim * 13 * glow + grain * 0.6;
      } else {
        const range = ranges[layer];
        const depth = v - profiles[layer][x];
        const slope = profiles[layer][Math.min(width - 1, x + 3)] - profiles[layer][Math.max(0, x - 3)];
        const facing = clamp(0.65 + slope * 95);
        const fold = 1 - Math.abs(2 * noise((u + depth * 0.35) * 130 + layer * 18, v * 13) - 1);
        const crag = 0.52 * noise(u * 46 + layer * 9, v * 19)
          + 0.29 * noise((u - depth * 0.18) * 160, v * 56)
          + 0.19 * noise(u * 430, v * 165);
        const shade = 0.46 + 0.43 * crag + 0.30 * Math.pow(fold, 4);
        const crest = Math.exp(-depth * (82 - layer * 5)) * (0.35 + 0.65 * crag);
        const lit = crest * range.rim * (0.5 + 0.5 * glow) * (0.45 + facing * 0.55);
        red = range.color[0] * shade + lit + grain * 0.7;
        green = range.color[1] * shade + lit * 0.18 + grain * 0.3;
        blue = range.color[2] * shade + lit * 0.25 + grain * 0.4;
      }

      const i = (y * width + x) * 3;
      pixels[i] = Math.max(0, Math.min(255, red));
      pixels[i + 1] = Math.max(0, Math.min(255, green));
      pixels[i + 2] = Math.max(0, Math.min(255, blue));
    }
  }

  await sharp(pixels, { raw: { width, height, channels: 3 } })
    .composite([{ input: addTrees(profiles) }])
    .webp({ quality: 88, effort: 6 }).toFile(output("hero-landscape.webp"));
}

async function generateMist() {
  const w = 1400;
  const h = 320;
  const pixels = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const warp = noise(u * 7 + 23, v * 3) - 0.5;
      const cloud = 0.52 * noise(u * 8 + warp, v * 5 + warp * 2)
        + 0.27 * noise(u * 22, v * 13 + warp * 3)
        + 0.14 * noise(u * 57, v * 31 + warp * 4)
        + 0.07 * noise(u * 145, v * 75);
      const envelope = Math.sin(Math.PI * v) ** 1.4 * smooth(0, 0.08, u) * (1 - smooth(0.92, 1, u));
      const rim = smooth(0.43, 0.5, cloud) - smooth(0.52, 0.65, cloud);
      const alpha = (smooth(0.4, 0.72, cloud) * 0.68 + rim * 0.12) * envelope;
      const glow = Math.exp(-((u - 0.76) ** 2) / 0.13);
      const i = (y * w + x) * 4;
      pixels[i] = 43 + glow * 38 + rim * 12;
      pixels[i + 1] = 27 + glow * 7 + rim * 4;
      pixels[i + 2] = 35 + glow * 9 + rim * 5;
      pixels[i + 3] = Math.round(alpha * 255);
    }
  }
  await sharp(pixels, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 85, alphaQuality: 95, effort: 6 }).toFile(output("hero-mist.webp"));
}

await generateLandscape();
await generateMist();
