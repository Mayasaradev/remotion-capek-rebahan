import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeSphere, makeBox, makePlane } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { NumberCard } from "../ui/NumberCard";
import { buildAllIslands, buildIslandPolys } from "./indonesia-map";

const SCENE_START = 3156;
const SCENE_END = 3564;

// Node positions (island, scale/offset applied at build time)
const NODES: Array<{ x: number; z: number; island: string }> = [
  { x: -2.5, z: 2.0, island: "sumatra" },   // Medan/Sumbar
  { x: 0.5,  z: 1.6, island: "jawa" },      // Jawa
  { x: 3.3,  z: 0.6, island: "kalimantan" },
  { x: 5.6,  z: 1.0, island: "sulawesi" },
  { x: 8.1,  z: -0.4, island: "papua" },
];

const MAP_SCALE = 1.2;
const MAP_OFFSET_X = -2;
const MAP_OFFSET_Z = 0;

export const S11_Peta: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wPulau = word("pulau");
  const wSumatra = word("Sumatra");

  // Reveal bertahap: semua pulau muncul dulu, lalu node menyala
  const mapReveal = interpolate(g, [SCENE_START, SCENE_START + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Node Jawa menyala setelah "Pulau"
  const jawaLit = interpolate(g, [wPulau.start, wPulau.start + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Node lain menyala setelah "Sumatra"
  const othersLit = interpolate(g, [wSumatra.start, wSumatra.start + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera pull-back
  const pushP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const cam = makeCamera({
    position: { x: 0, y: 7 - pushP * 1.5, z: 9 + pushP * 2 },
    target:   { x: 0, y: 0, z: 1 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // Deep background plate (ocean — teal)
  polys.push(...makePlane(v3(0, -0.1, 1), v3(30, 0, 14), COLORS.teal, 0));

  // Islands (paper color to sit on top of ocean)
  polys.push(
    ...buildAllIslands(
      MAP_SCALE,
      MAP_OFFSET_X,
      MAP_OFFSET_Z,
      0.02,
      `rgba(20,32,46,${(0.85 * mapReveal).toFixed(3)})`,
      2
    )
  );

  // Connections between nodes (orange lines)
  const connections: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 4],
  ];
  for (const [a, b] of connections) {
    const na = NODES[a], nb = NODES[b];
    const ax = na.x * MAP_SCALE + MAP_OFFSET_X;
    const az = na.z * MAP_SCALE + MAP_OFFSET_Z;
    const bx = nb.x * MAP_SCALE + MAP_OFFSET_X;
    const bz = nb.z * MAP_SCALE + MAP_OFFSET_Z;
    const cx = (ax + bx) / 2;
    const cz = (az + bz) / 2;
    const dx = bx - ax, dz = bz - az;
    const len = Math.sqrt(dx * dx + dz * dz);
    const angle = Math.atan2(dz, dx);
    // Approximate rotated thin box by using tiny spheres along the line
    const segs = Math.max(3, Math.round(len * 4));
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const px = ax + dx * t;
      const pz = az + dz * t;
      polys.push(
        ...makeSphere(v3(px, 0.06, pz), 0.04, 2, 4, `rgba(228,87,46,${(0.55 * othersLit).toFixed(3)})`, 4)
      );
    }
    void angle; void cx; void cz;
  }

  // Nodes
  NODES.forEach((n, i) => {
    const nx = n.x * MAP_SCALE + MAP_OFFSET_X;
    const nz = n.z * MAP_SCALE + MAP_OFFSET_Z;
    const lit = i === 1 ? jawaLit : othersLit;
    if (lit <= 0.02) return;
    const base = i === 1 ? COLORS.orange : "#E08A3E";
    polys.push(
      ...makeSphere(v3(nx, 0.15, nz), 0.14 + 0.04 * lit, 3, 6, base, 5)
    );
    polys.push(
      ...makeSphere(v3(nx, 0.15, nz), 0.28 + 0.06 * lit, 3, 6, "rgba(228,87,46,0.32)", 5)
    );
  });

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      {/* Label "JAWA" di sekitar node Jawa */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          transform: "translateX(-50%)",
          color: COLORS.ink,
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "0.28em",
          opacity: jawaLit,
          pointerEvents: "none",
        }}
      >
        JAWA
      </div>
      <NumberCard
        from={wPulau.start}
        to={SCENE_END - 20}
        value="500+"
        unit=""
        label="GARDU INDUK DI JAWA"
        source="PLN Statistik"
      />
    </AbsoluteFill>
  );
};
