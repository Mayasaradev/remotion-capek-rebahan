import React from "react";
import { useCurrentFrame } from "remotion";
import { Camera, project, Vec3 } from "./projector";
import { COLORS } from "../style/tokens";

type Particle = {
  seed: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
  speedX: number;
  speedY: number;
  shape: "dot" | "triangle" | "line";
  color: string;
};

const buildParticles = (count: number, spread: number, seed: number): Particle[] => {
  const rng = (i: number) => {
    const x = Math.sin(i * 12.9898 + seed) * 43758.5453;
    return x - Math.floor(x);
  };
  const out: Particle[] = [];
  const colors = [COLORS.muted, COLORS.ink, COLORS.orange, COLORS.teal];
  const shapes: Particle["shape"][] = ["dot", "dot", "dot", "triangle", "line"];
  for (let i = 0; i < count; i++) {
    out.push({
      seed: i + seed * 100,
      baseX: (rng(i * 7 + 1) - 0.5) * spread,
      baseY: rng(i * 11 + 3) * spread * 0.6,
      baseZ: (rng(i * 13 + 5) - 0.5) * spread,
      size: 3 + rng(i * 17 + 7) * 7,
      speedX: (rng(i * 23 + 11) - 0.5) * 0.05,
      speedY: 0.02 + rng(i * 29 + 13) * 0.06,
      shape: shapes[Math.floor(rng(i * 31 + 17) * shapes.length)],
      color: colors[Math.floor(rng(i * 37 + 19) * colors.length)],
    });
  }
  return out;
};

export const AmbientLayer: React.FC<{
  count?: number;
  spread?: number;
  seed?: number;
  opacity?: number;
  camera: Camera;
}> = ({ count = 24, spread = 14, seed = 1, opacity = 0.35, camera }) => {
  const g = useCurrentFrame();
  const particles = React.useMemo(
    () => buildParticles(count, spread, seed),
    [count, spread, seed]
  );

  return (
    <svg
      width={camera.width}
      height={camera.height}
      viewBox={`0 0 ${camera.width} ${camera.height}`}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
    >
      {particles.map((p, i) => {
        const t = g;
        const x = p.baseX + Math.sin(t * p.speedX + p.seed) * 1.5;
        const y = (p.baseY + t * p.speedY) % (spread * 0.6);
        const z = p.baseZ + Math.cos(t * p.speedX * 0.7 + p.seed) * 1.0;
        const world: Vec3 = { x, y, z };
        const proj = project(world, camera);
        if (proj.depth < 0.2) return null;

        const sizeScale = 1 / proj.depth;
        const s = p.size * sizeScale * 0.3;
        const alpha = opacity * Math.min(1, sizeScale * 0.5);

        if (p.shape === "dot") {
          return (
            <circle
              key={i}
              cx={proj.x}
              cy={proj.y}
              r={Math.max(0.5, s)}
              fill={p.color}
              opacity={alpha}
            />
          );
        }
        if (p.shape === "triangle") {
          const s3 = Math.max(2, s * 2);
          return (
            <polygon
              key={i}
              points={`${proj.x},${proj.y - s3} ${proj.x + s3},${proj.y + s3 * 0.6} ${proj.x - s3},${proj.y + s3 * 0.6}`}
              fill={p.color}
              opacity={alpha}
            />
          );
        }
        const len = Math.max(4, s * 4);
        return (
          <line
            key={i}
            x1={proj.x - len / 2}
            y1={proj.y}
            x2={proj.x + len / 2}
            y2={proj.y}
            stroke={p.color}
            strokeWidth={Math.max(0.5, s * 0.3)}
            opacity={alpha}
          />
        );
      })}
    </svg>
  );
};
