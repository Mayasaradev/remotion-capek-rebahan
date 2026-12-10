import { Vec3, sub3, cross3, norm3, dot3 } from "./projector";

export type Light = { direction: Vec3; intensity: number };

export const DEFAULT_LIGHT: Light = {
  direction: norm3({ x: -0.4, y: -0.7, z: -0.6 }),
  intensity: 0.7,
};

export const faceNormal = (a: Vec3, b: Vec3, c: Vec3): Vec3 =>
  norm3(cross3(sub3(b, a), sub3(c, a)));

export const shade = (
  normal: Vec3,
  light: Light,
  camPos: Vec3,
  centroid: Vec3
): number => {
  const toCam = norm3(sub3(camPos, centroid));
  const flip = dot3(normal, toCam) < 0 ? -1 : 1;
  const n = { x: normal.x * flip, y: normal.y * flip, z: normal.z * flip };
  const lambert = Math.max(0, dot3(n, light.direction));
  const ambient = 0.45;
  return Math.min(1, ambient + lambert * light.intensity);
};

export const mixColor = (base: string, shadeLevel: number): string => {
  const r = parseInt(base.slice(1, 3), 16);
  const g = parseInt(base.slice(3, 5), 16);
  const b = parseInt(base.slice(5, 7), 16);
  const k = 0.35 + shadeLevel * 0.65;
  return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
};
