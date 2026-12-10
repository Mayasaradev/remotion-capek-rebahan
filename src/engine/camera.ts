import { Camera, Vec3 } from "./projector";

export const makeCamera = (opts: Partial<Camera> = {}): Camera => ({
  position: { x: 0, y: 2, z: 6 },
  target:   { x: 0, y: 0, z: 0 },
  up:       { x: 0, y: 1, z: 0 },
  fov:      45,
  width:    1080,
  height:   1920,
  ...opts,
});

export const lerp = (a: number, b: number, t: number): number =>
  a + (b - a) * Math.min(1, Math.max(0, t));

export const lerpV3 = (a: Vec3, b: Vec3, t: number): Vec3 => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  z: lerp(a.z, b.z, t),
});

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const dolly = (
  cam: Camera,
  targetPos: Vec3,
  progress: number
): Camera => ({
  ...cam,
  position: lerpV3(cam.position, targetPos, easeInOutCubic(progress)),
});
