import { v3, Polygon } from "../engine/projector";

/**
 * Approximate low-poly Indonesia silhouette (top-down, x=right, z=down).
 * Bukan peta geografis akurat — cukup untuk silhouette yang dikenali.
 */
export const INDONESIA_ISLANDS: Record<string, [number, number][]> = {
  sumatra: [
    [-4.2, -3.0], [-3.6, -2.2], [-3.0, -1.2], [-2.4, 0.0],
    [-1.9, 1.0], [-1.5, 2.0], [-1.3, 2.6], [-1.6, 2.8],
    [-2.0, 2.4], [-2.5, 1.4], [-3.1, 0.2], [-3.7, -1.0],
    [-4.3, -2.2], [-4.5, -2.8],
  ],
  jawa: [
    [-1.1, 1.2], [-0.3, 1.1], [0.4, 1.1], [1.1, 1.2],
    [1.8, 1.4], [2.1, 1.7], [1.9, 1.9], [1.0, 1.7],
    [0.2, 1.6], [-0.6, 1.5], [-1.2, 1.5],
  ],
  kalimantan: [
    [1.9, -1.2], [3.0, -1.4], [4.2, -1.0], [4.9, 0.0],
    [4.9, 1.2], [4.3, 2.1], [3.4, 2.4], [2.5, 2.1],
    [2.0, 1.2], [1.8, 0.1],
  ],
  sulawesi: [
    [4.9, -0.6], [5.5, -1.0], [5.9, -0.4], [6.0, 0.4],
    [6.4, 0.8], [6.6, 1.6], [6.2, 2.0], [5.8, 1.4],
    [5.4, 1.9], [5.1, 1.4], [5.0, 0.6], [4.7, 0.2],
  ],
  papua: [
    [7.0, -1.6], [8.2, -1.8], [9.1, -1.4], [9.4, -0.4],
    [9.2, 0.6], [8.5, 1.0], [7.7, 0.8], [7.2, 0.2],
    [6.9, -0.6],
  ],
};

export const buildIslandPolys = (
  name: keyof typeof INDONESIA_ISLANDS,
  scale: number,
  offsetX: number,
  offsetZ: number,
  y: number,
  color: string,
  layer = 1
): Polygon[] => {
  const pts = INDONESIA_ISLANDS[name].map(([x, z]) =>
    v3(x * scale + offsetX, y, z * scale + offsetZ)
  );
  return [{ points: pts, color, layer }];
};

export const buildAllIslands = (
  scale: number,
  offsetX: number,
  offsetZ: number,
  y: number,
  color: string,
  layer = 1
): Polygon[] => {
  const out: Polygon[] = [];
  for (const name of Object.keys(INDONESIA_ISLANDS) as Array<keyof typeof INDONESIA_ISLANDS>) {
    out.push(...buildIslandPolys(name, scale, offsetX, offsetZ, y, color, layer));
  }
  return out;
};
