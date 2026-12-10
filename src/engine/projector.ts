export type Vec3 = { x: number; y: number; z: number };
export type Vec2 = { x: number; y: number };

export type Camera = {
  position: Vec3;
  target: Vec3;
  up: Vec3;
  fov: number;
  width: number;
  height: number;
};

export const v3 = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
export const sub3 = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
export const add3 = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
export const scale3 = (a: Vec3, k: number): Vec3 => ({ x: a.x * k, y: a.y * k, z: a.z * k });
export const cross3 = (a: Vec3, b: Vec3): Vec3 => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
});
export const dot3 = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const len3 = (a: Vec3): number => Math.hypot(a.x, a.y, a.z);
export const norm3 = (a: Vec3): Vec3 => {
  const l = len3(a) || 1;
  return { x: a.x / l, y: a.y / l, z: a.z / l };
};

export const project = (p: Vec3, cam: Camera): Vec2 & { depth: number } => {
  const forward = norm3(sub3(cam.target, cam.position));
  const right = norm3(cross3(forward, cam.up));
  const up = cross3(right, forward);
  const rel = sub3(p, cam.position);
  const x = dot3(rel, right);
  const y = dot3(rel, up);
  const z = dot3(rel, forward);
  const fovRad = (cam.fov * Math.PI) / 180;
  const f = 1 / Math.tan(fovRad / 2);
  const scale = (f * cam.height) / 2;
  const depth = Math.max(z, 0.0001);
  const sx = (x / depth) * scale + cam.width / 2;
  const sy = (-y / depth) * scale + cam.height / 2;
  return { x: sx, y: sy, depth };
};

// === Polygon type (geometric primitive, sejajar dengan Vec3/Camera) ===
export type Polygon = {
  points: Vec3[];
  color: string;
  layer?: number;
};
