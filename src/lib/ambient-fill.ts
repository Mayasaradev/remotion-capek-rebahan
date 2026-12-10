import { Polygon, v3 } from "../engine/projector";
import { makeBox, makeSphere, makeCone, makePlane } from "../engine/primitives";
import { sway, drift } from "./motion";

const seededRandom = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

/** Sky: clouds + birds + distant particles (8-16 flat polys) */
export const buildFillSky = (
  g: number,
  opts: { count?: number; seed?: number } = {}
): Polygon[] => {
  const { count = 10, seed = 1 } = opts;
  const rng = seededRandom(seed);
  const out: Polygon[] = [];
  const warmColors = ["#F2E6CC", "rgba(255,255,255,0.6)", "#E8C8A0"];

  for (let i = 0; i < count; i++) {
    const x = -14 + rng() * 28;
    const y = 8 + rng() * 5;
    const z = -20 + rng() * 8;
    const dx = drift(g + i * 10, 0.6, 0.012, i);
    const kind = Math.floor(rng() * 3);
    const color = warmColors[Math.floor(rng() * warmColors.length)];

    if (kind === 0) {
      // Flat cloud (1 poly)
      const w = 0.5 + rng() * 0.6;
      out.push(...makePlane(v3(x + dx, y, z), v3(w, 0, w * 0.4), color, 0));
    } else if (kind === 1) {
      // Bird V (2 polys)
      const bs = 0.12;
      const sy = sway(g + i * 15, 0.05, 0.06, i);
      out.push(...makeBox(v3(x + dx - bs, y + sy, z), v3(0.2, 0.03, 0.02), "#3A3042", 0));
      out.push(...makeBox(v3(x + dx + bs, y + sy, z), v3(0.2, 0.03, 0.02), "#3A3042", 0));
    } else {
      // Tiny star/particle
      const s = 0.04 + rng() * 0.04;
      out.push(...makeBox(v3(x + dx, y, z), v3(s, s, s), "#FFFFFF", 0));
    }
  }
  return out;
};

/** City silhouette: 12-20 tiny buildings at far background */
export const buildFillCity = (
  g: number,
  opts: { count?: number; seed?: number } = {}
): Polygon[] => {
  const { count = 14, seed = 2 } = opts;
  const rng = seededRandom(seed);
  const out: Polygon[] = [];
  const colors = ["#B0A080", "#9A8A70", "#7A6A55", "#D9C8A8"];

  for (let i = 0; i < count; i++) {
    const x = -16 + rng() * 32;
    const z = -18 + rng() * 8;
    const h = 0.5 + rng() * 2.2;
    const w = 0.25 + rng() * 0.6;
    const color = colors[Math.floor(rng() * colors.length)];

    out.push(...makeBox(v3(x, h / 2, z), v3(w, h, w), color, 0));
    // 50% have windows
    if (rng() > 0.5) {
      out.push(
        ...makeBox(
          v3(x, h * 0.65, z + w / 2 + 0.01),
          v3(0.06, 0.1, 0.01),
          "rgba(228,87,46,0.5)",
          1
        )
      );
    }
  }
  return out;
};

/** Crowd: 12-16 tiny human figures at mid-background */
export const buildFillCrowd = (
  g: number,
  opts: { count?: number; seed?: number } = {}
): Polygon[] => {
  const { count = 12, seed = 3 } = opts;
  const rng = seededRandom(seed);
  const out: Polygon[] = [];
  const colors = ["#3A3042", "#7A5A3A", "#9A8A70", "#2A2230"];

  for (let i = 0; i < count; i++) {
    const x = -12 + rng() * 24;
    const z = -10 + rng() * 4;
    const h = 0.15 + rng() * 0.25;
    const color = colors[Math.floor(rng() * colors.length)];
    const dx = sway(g + i * 12, 0.02, 0.06, i);

    // Body
    out.push(...makeBox(v3(x + dx, h / 2, z), v3(0.07, h, 0.07), color, 2));
    // Head (tiny box, bukan sphere biar 6 poly aja)
    out.push(...makeBox(v3(x + dx, h + 0.04, z), v3(0.05, 0.05, 0.05), color, 2));
  }
  return out;
};

/** Ground: 12-18 tiny decals/pebbles/grass */
export const buildFillGround = (
  g: number,
  opts: { count?: number; seed?: number } = {}
): Polygon[] => {
  const { count = 14, seed = 4 } = opts;
  const rng = seededRandom(seed);
  const out: Polygon[] = [];
  const colors = ["#B0A080", "#9A8A70", "#D9C8A8", "#7A6A55"];

  for (let i = 0; i < count; i++) {
    const x = -12 + rng() * 24;
    const z = -8 + rng() * 8;
    const kind = Math.floor(rng() * 3);
    const color = colors[Math.floor(rng() * colors.length)];

    if (kind === 0) {
      // Tiny decal
      const s = 0.06 + rng() * 0.1;
      out.push(...makePlane(v3(x, 0.01, z), v3(s, 0, s), color, 2));
    } else if (kind === 1) {
      // Grass tuft
      out.push(...makeCone(v3(x, 0, z), 0.04, 0.12, 3, "#6A8A5A", 2));
    } else {
      // Small sphere pebble
      out.push(...makeSphere(v3(x, 0.04, z), 0.06, 2, 3, color, 2));
    }
  }
  return out;
};
