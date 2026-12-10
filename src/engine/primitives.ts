import { Vec3, v3 } from "./projector";

export type Polygon = {
  points: Vec3[];
  color: string;
  layer?: number;
};

export const makeBox = (
  center: Vec3,
  size: Vec3,
  color: string,
  layer = 1
): Polygon[] => {
  const hx = size.x / 2, hy = size.y / 2, hz = size.z / 2;
  const { x: cx, y: cy, z: cz } = center;
  const c = (dx: number, dy: number, dz: number) =>
    v3(cx + dx * hx, cy + dy * hy, cz + dz * hz);
  const faces: [Vec3, Vec3, Vec3, Vec3][] = [
    [c(-1, -1, 1), c(1, -1, 1), c(1, 1, 1), c(-1, 1, 1)],
    [c(1, -1, -1), c(-1, -1, -1), c(-1, 1, -1), c(1, 1, -1)],
    [c(1, -1, 1), c(1, -1, -1), c(1, 1, -1), c(1, 1, 1)],
    [c(-1, -1, -1), c(-1, -1, 1), c(-1, 1, 1), c(-1, 1, -1)],
    [c(-1, 1, 1), c(1, 1, 1), c(1, 1, -1), c(-1, 1, -1)],
    [c(-1, -1, -1), c(1, -1, -1), c(1, -1, 1), c(-1, -1, 1)],
  ];
  return faces.map((pts) => ({ points: pts, color, layer }));
};

export const makePlane = (
  center: Vec3,
  size: Vec3,
  color: string,
  layer = 0
): Polygon[] => {
  const hx = size.x / 2, hz = size.z / 2;
  const { x: cx, y: cy, z: cz } = center;
  return [{
    points: [
      v3(cx - hx, cy, cz - hz), v3(cx + hx, cy, cz - hz),
      v3(cx + hx, cy, cz + hz), v3(cx - hx, cy, cz + hz),
    ],
    color, layer,
  }];
};

export const makeCylinder = (
  base: Vec3, radius: number, height: number,
  segments: number, color: string, layer = 1
): Polygon[] => {
  const polys: Polygon[] = [];
  const bottom: Vec3[] = [], top: Vec3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const dx = Math.cos(a) * radius, dz = Math.sin(a) * radius;
    bottom.push(v3(base.x + dx, base.y, base.z + dz));
    top.push(v3(base.x + dx, base.y + height, base.z + dz));
  }
  for (let i = 0; i < segments; i++) {
    const j = (i + 1) % segments;
    polys.push({ points: [bottom[i], bottom[j], top[j], top[i]], color, layer });
  }
  polys.push({ points: top, color, layer: layer + 1 });
  return polys;
};

export const makeCone = (
  base: Vec3, radius: number, height: number,
  segments: number, color: string, layer = 1
): Polygon[] => {
  const polys: Polygon[] = [];
  const apex = v3(base.x, base.y + height, base.z);
  const ring: Vec3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    ring.push(v3(base.x + Math.cos(a) * radius, base.y, base.z + Math.sin(a) * radius));
  }
  for (let i = 0; i < segments; i++) {
    const j = (i + 1) % segments;
    polys.push({ points: [ring[i], ring[j], apex], color, layer });
  }
  polys.push({ points: ring, color, layer });
  return polys;
};

export const makeSphere = (
  center: Vec3, radius: number, rings: number, segs: number,
  color: string, layer = 1
): Polygon[] => {
  const polys: Polygon[] = [];
  for (let r = 0; r < rings; r++) {
    const phi0 = (r / rings) * Math.PI;
    const phi1 = ((r + 1) / rings) * Math.PI;
    for (let s = 0; s < segs; s++) {
      const th0 = (s / segs) * Math.PI * 2;
      const th1 = ((s + 1) / segs) * Math.PI * 2;
      const p = (phi: number, th: number) => v3(
        center.x + radius * Math.sin(phi) * Math.cos(th),
        center.y + radius * Math.cos(phi),
        center.z + radius * Math.sin(phi) * Math.sin(th)
      );
      polys.push({
        points: [p(phi0, th0), p(phi1, th0), p(phi1, th1), p(phi0, th1)],
        color, layer,
      });
    }
  }
  return polys;
};
