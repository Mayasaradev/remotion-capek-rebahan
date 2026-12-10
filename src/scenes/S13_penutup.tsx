import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeSphere, makeBox, makePlane, makeCone } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { EndCard } from "../ui/EndCard";
import { buildAllIslands } from "./indonesia-map";

const SCENE_START = 4212;
const SCENE_END = 4971;

const NODES: Array<{ x: number; z: number }> = [
  { x: -2.5, z: 2.0 },
  { x: 0.5,  z: 1.6 },
  { x: 3.3,  z: 0.6 },
  { x: 5.6,  z: 1.0 },
  { x: 8.1,  z: -0.4 },
];

const MAP_SCALE = 1.2;
const MAP_OFFSET_X = -2;
const MAP_OFFSET_Z = 0;

// Convert map coords → world coords
const toWorld = (x: number, z: number) => ({
  x: x * MAP_SCALE + MAP_OFFSET_X,
  z: z * MAP_SCALE + MAP_OFFSET_Z,
});

export const S13_Penutup: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wSaklar = word("saklar");
  const wPulauMana = word("tinggal"); // "Kamu tinggal di pulau mana?"

  // Phase 1 (0 → saklar): saklar close-up
  // Phase 2 (saklar → tinggal): pull back, map reveal
  // Phase 3 (tinggal → end): map dengan pulsing nodes + EndCard

  const phase1End = wSaklar.start;
  const phase2End = wPulauMana.start;

  // Camera pullback progress
  const pullP = interpolate(g, [phase1End, phase2End], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Saklar opacity (fade out selama pullback)
  const saklarAlpha = interpolate(g, [SCENE_START, phase1End, phase1End + 20], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Map reveal
  const mapAlpha = interpolate(g, [phase1End, phase1End + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // After "tinggal", nodes pulse
  const ctaP = interpolate(g, [wPulauMana.start, wPulauMana.start + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera interpolation
  // Near saklar: position close to wall
  // Far: above map
  const camNear = makeCamera({
    position: { x: 0, y: 0.6, z: 1.2 },
    target:   { x: 0, y: 0.5, z: 0 },
    fov: 40,
  });
  const camFar = makeCamera({
    position: { x: 0, y: 6.5, z: 9 },
    target:   { x: 0, y: 0, z: 1 },
    fov: 50,
  });
  const cam = {
    ...camNear,
    position: {
      x: camNear.position.x + (camFar.position.x - camNear.position.x) * pullP,
      y: camNear.position.y + (camFar.position.y - camNear.position.y) * pullP,
      z: camNear.position.z + (camFar.position.z - camNear.position.z) * pullP,
    },
    target: {
      x: camNear.target.x + (camFar.target.x - camNear.target.x) * pullP,
      y: camNear.target.y + (camFar.target.y - camNear.target.y) * pullP,
      z: camNear.target.z + (camFar.target.z - camNear.target.z) * pullP,
    },
  };

  const polys: Polygon[] = [];

  // Deep background
  polys.push(...makePlane(v3(0, -0.15, 0), v3(40, 0, 20), COLORS.teal, 0));

  // Map islands
  if (mapAlpha > 0.01) {
    polys.push(
      ...buildAllIslands(
        MAP_SCALE,
        MAP_OFFSET_X,
        MAP_OFFSET_Z,
        0,
        `rgba(20,32,46,${(0.85 * mapAlpha).toFixed(3)})`,
        2
      )
    );
  }

  // Nodes + pulse
  if (mapAlpha > 0.3) {
    NODES.forEach((n, i) => {
      const w = toWorld(n.x, n.z);
      const baseAlpha = mapAlpha * 0.9;
      // Pulse animation staggered per node
      const pulse = Math.sin((g + i * 15) * 0.12) * 0.5 + 0.5;
      polys.push(
        ...makeSphere(v3(w.x, 0.1, w.z), 0.12, 3, 5, `rgba(228,87,46,${baseAlpha.toFixed(3)})`, 4)
      );
      polys.push(
        ...makeSphere(
          v3(w.x, 0.1, w.z),
          0.28 + 0.15 * pulse,
          3,
          5,
          `rgba(228,87,46,${(baseAlpha * 0.35 * (1 - pulse)).toFixed(3)})`,
          4
        )
      );
    });

    // Connections (dots along lines)
    const conn: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4]];
    for (const [a, b] of conn) {
      const aw = toWorld(NODES[a].x, NODES[a].z);
      const bw = toWorld(NODES[b].x, NODES[b].z);
      const segs = 12;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        polys.push(
          ...makeSphere(
            v3(aw.x + (bw.x - aw.x) * t, 0.06, aw.z + (bw.z - aw.z) * t),
            0.04, 2, 4,
            `rgba(228,87,46,${(mapAlpha * 0.5).toFixed(3)})`,
            3
          )
        );
      }
    }
  }

  // Saklar close-up (only phase 1)
  if (saklarAlpha > 0.01) {
    // Wall
    polys.push(
      ...makeBox(v3(0, 0.5, -0.3), v3(3, 2, 0.1),
        `rgba(20,32,46,${(0.08 * saklarAlpha).toFixed(3)})`, 1)
    );
    // Switch plate (light box)
    polys.push(
      ...makeBox(v3(0, 0.5, 0), v3(0.6, 0.9, 0.05),
        `rgba(20,32,46,${saklarAlpha.toFixed(3)})`, 3)
    );
    // Switch toggle
    polys.push(
      ...makeBox(v3(0, 0.55, 0.03), v3(0.22, 0.4, 0.02),
        `rgba(228,87,46,${saklarAlpha.toFixed(3)})`, 4)
    );
    // Glow behind switch (turning on)
    const glowOn = interpolate(g, [SCENE_START + 5, phase1End - 5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    polys.push(
      ...makeSphere(v3(0, 0.55, 0.08), 0.5 + 0.3 * glowOn, 3, 6,
        `rgba(228,87,46,${(0.35 * glowOn * saklarAlpha).toFixed(3)})`, 5)
    );
  }

  // Ambient stars / dots in sky
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    polys.push(
      ...makeBox(
        v3(Math.cos(angle) * 12, 6, Math.sin(angle) * 8),
        v3(0.06, 0.06, 0.06),
        `rgba(255,255,255,${(0.5 * mapAlpha).toFixed(3)})`,
        0
      )
    );
  }

  void ctaP;

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <EndCard from={wPulauMana.start} to={SCENE_END} />
    </AbsoluteFill>
  );
};
