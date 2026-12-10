import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const SCENE_START = 474;
const SCENE_END = 792;

export const S03_Highway: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wRahasia = word("rahasianya");

  // Camera push-in di "rahasianya", lalu pull-back di akhir
  const pushIn = interpolate(g, [wRahasia.start, wRahasia.start + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const pullBack = interpolate(g, [wRahasia.end + 20, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const zoom = pushIn * (1 - pullBack);

  const roadZ = -14;
  const roadLen = 24;
  const roadCenterZ = roadZ + roadLen / 2;

  const cam = makeCamera({
    position: {
      x: 0,
      y: 6 + (2.5 - 6) * zoom,
      z: 12 + (4 - 12) * zoom,
    },
    target: {
      x: 0,
      y: 0 + (0.3 - 0) * zoom,
      z: -2 + (-8 - -2) * zoom,
    },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(30, 0, 40), "#DDD6C8", 0));

  // Road asphalt
  polys.push(
    ...makePlane(v3(0, 0, roadCenterZ), v3(8, 0, roadLen), "#2A2A33", 1)
  );

  // Center hero line (orange)
  polys.push(
    ...makeBox(
      v3(0, 0.02, roadCenterZ),
      v3(0.15, 0.03, roadLen),
      COLORS.orange,
      2
    )
  );

  // White dashes on both sides
  for (let z = roadZ + 1; z < roadZ + roadLen; z += 3) {
    for (const dx of [-1.8, 1.8]) {
      polys.push(
        ...makeBox(v3(dx, 0.02, z), v3(0.12, 0.03, 1.2), "#FFFFFF", 3)
      );
    }
  }

  // Guardrails
  for (const side of [-1, 1]) {
    polys.push(
      ...makeBox(
        v3(side * 3.8, 0.4, roadCenterZ),
        v3(0.15, 0.8, roadLen),
        "#8B8B7E",
        3
      )
    );
  }

  // Sign posts + signs
  for (const z of [roadZ + 6, roadZ + 12, roadZ + 18]) {
    polys.push(
      ...makeBox(v3(-3.5, 0.2, z), v3(0.1, 0.4, 0.1), COLORS.ink, 4)
    );
    polys.push(
      ...makeBox(v3(-3.5, 0.9, z), v3(0.9, 0.6, 0.05), COLORS.orange, 4)
    );
  }

  // Flowing energy pulses (staggered)
  for (let i = 0; i < 4; i++) {
    const offset = i * 55;
    const pz = interpolate(
      (g + offset) % (SCENE_END - SCENE_START + 100),
      [0, SCENE_END - SCENE_START],
      [roadZ, roadZ + roadLen],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    if (pz > roadZ && pz < roadZ + roadLen) {
      polys.push(
        ...makeSphere(v3(0, 0.25, pz), 0.15, 3, 6, COLORS.orange, 5)
      );
    }
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
    </AbsoluteFill>
  );
};
