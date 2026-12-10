import React from "react";
import { Camera, Polygon, project, add3, scale3 } from "./projector";
import { shade, faceNormal, mixColor, DEFAULT_LIGHT } from "./shading";

export const Render3D: React.FC<{
  polys: Polygon[];
  camera: Camera;
}> = ({ polys, camera }) => {
  const items = polys.map((p) => {
    const centroid = scale3(
      p.points.reduce((acc, pt) => add3(acc, pt), { x: 0, y: 0, z: 0 }),
      1 / p.points.length
    );
    const normal =
      p.points.length >= 3
        ? faceNormal(p.points[0], p.points[1], p.points[2])
        : { x: 0, y: 0, z: 1 };
    const shadeLevel = shade(normal, DEFAULT_LIGHT, camera.position, centroid);
    const projected = p.points.map((pt) => project(pt, camera));
    const avgDepth =
      projected.reduce((s, q) => s + q.depth, 0) / projected.length;
    const isRgba = p.color.startsWith("rgba");
    return {
      projected,
      avgDepth,
      layer: p.layer ?? 1,
      fill: isRgba ? p.color : mixColor(p.color, shadeLevel),
      stroke: isRgba ? "none" : mixColor(p.color, shadeLevel),
    };
  });

  items.sort((a, b) => {
    if (a.layer !== b.layer) return a.layer - b.layer;
    return b.avgDepth - a.avgDepth;
  });

  return (
    <svg
      width={camera.width}
      height={camera.height}
      viewBox={`0 0 ${camera.width} ${camera.height}`}
      style={{ position: "absolute", top: 0, left: 0 }}
      shapeRendering="geometricPrecision"
    >
      {items.map((it, i) => (
        <polygon
          key={i}
          points={it.projected
            .map((q) => `${q.x.toFixed(2)},${q.y.toFixed(2)}`)
            .join(" ")}
          fill={it.fill}
          stroke={it.stroke}
          strokeWidth={it.stroke === "none" ? 0 : 0.5}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};
