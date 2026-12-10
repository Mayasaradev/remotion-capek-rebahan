import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeCone, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const SCENE_START = 240;
const SCENE_END = 470;

export const S02_SatuDetik: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wKurang = word("kurang");
  const wDetik  = word("detik");

  // Pulse melambat selama setup, lalu sprint di "kurang dari", tiba di "detik"
  const slowP = interpolate(g, [SCENE_START, wKurang.start], [0, 0.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fastP = interpolate(g, [wKurang.start, wDetik.start], [0.65, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const pulseP = g < wKurang.start ? slowP : fastP;
  const pulseX = -8 + 16 * pulseP;

  // Flash saat tiba
  const flashP = interpolate(
    g,
    [wDetik.start, wDetik.start + 8, wDetik.start + 25],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cam = makeCamera({
    position: { x: 0, y: 3.2, z: 9 },
    target:   { x: 0, y: 0.5, z: 0 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(32, 0, 20), "#DDD6C8", 0));

  // Distant mountains (low-poly cones)
  const mountains = [
    { x: -7, z: -9, h: 3.2, r: 2.2, color: "#8B8B7E" },
    { x: -2, z: -10, h: 4.0, r: 2.5, color: "#7A7A6E" },
    { x:  3, z: -9,  h: 3.5, r: 2.3, color: "#8B8B7E" },
    { x:  8, z: -10, h: 2.8, r: 2.0, color: "#9A9A8C" },
  ];
  for (const m of mountains) {
    polys.push(...makeCone(v3(m.x, 0, m.z), m.r, m.h, 6, m.color, 1));
  }

  // Mid-ground hills
  polys.push(...makeBox(v3(-4, 0.5, -3), v3(4.5, 1.0, 3.0), "#B8B2A2", 2));
  polys.push(...makeBox(v3( 3, 0.7, -2), v3(5.0, 1.4, 3.0), "#ADA796", 2));

  // River crossing scene
  polys.push(...makePlane(v3(0, 0.01, 2), v3(32, 0, 1.5), COLORS.teal, 3));

  // Trail behind pulse
  const trailStart = -8;
  if (pulseX - trailStart > 0.2) {
    const trailLen = pulseX - trailStart;
    polys.push(
      ...makeBox(
        v3(trailStart + trailLen / 2, 1.0, 0),
        v3(trailLen, 0.14, 0.14),
        COLORS.orange,
        4
      )
    );
  }

  // Pulse
  polys.push(
    ...makeSphere(v3(pulseX, 1.0, 0), 0.18, 3, 6, COLORS.orange, 5)
  );
  polys.push(
    ...makeSphere(v3(pulseX, 1.0, 0), 0.35, 3, 6, "rgba(228,87,46,0.28)", 6)
  );

  // Flash saat tiba
  if (flashP > 0.01) {
    polys.push(
      ...makeSphere(
        v3(pulseX, 1.0, 0),
        0.18 + 1.8 * flashP,
        4,
        8,
        `rgba(228,87,46,${(0.55 * flashP).toFixed(3)})`,
        7
      )
    );
  }

  // Stars (ambient)
  const stars = [
    { x: -6, y: 4, z: -12 }, { x: -3, y: 5, z: -12 },
    { x:  0, y: 4.5, z: -13 }, { x: 3, y: 5.5, z: -12 },
    { x:  6, y: 4.2, z: -12 }, { x: 8, y: 5.0, z: -13 },
  ];
  for (const s of stars) {
    polys.push(
      ...makeBox(v3(s.x, s.y, s.z), v3(0.08, 0.08, 0.08), "#FFFFFF", 0)
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
    </AbsoluteFill>
  );
};
