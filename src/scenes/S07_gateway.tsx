import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const SCENE_START = 1665;
const SCENE_END = 2025;

const makeSimpleTower = (
  cx: number,
  baseY: number,
  height: number,
  color: string,
  layer: number
): Polygon[] => {
  const polys: Polygon[] = [];
  const sections = 2;
  const baseHalf = 0.5;
  const topHalf  = 0.2;
  const corners: [number, number][] = [[-1,-1],[1,-1],[1,1],[-1,1]];

  for (let s = 0; s < sections; s++) {
    const y0 = baseY + (height * s) / sections;
    const y1 = baseY + (height * (s + 1)) / sections;
    const half0 = baseHalf + (topHalf - baseHalf) * (s / sections);
    const half1 = baseHalf + (topHalf - baseHalf) * ((s + 1) / sections);
    const yMid = (y0 + y1) / 2;
    const halfMid = (half0 + half1) / 2;
    for (const [dx, dz] of corners) {
      polys.push(
        ...makeBox(
          v3(cx + dx * halfMid, yMid, dz * halfMid),
          v3(0.1, y1 - y0, 0.1),
          color,
          layer
        )
      );
    }
  }
  // Cross arm
  polys.push(
    ...makeBox(
      v3(cx, baseY + height * 0.85, 0),
      v3(1.6, 0.1, 0.1),
      color,
      layer
    )
  );
  return polys;
};

export const S07_Gateway: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wGateway   = word("gateway");
  const wMelintasi = word("melintasi");

  // Wire aktif sejak "gateway"
  const wireActive = g >= wGateway.start;
  const wireGlow = interpolate(
    g,
    [wGateway.start, wGateway.start + 15],
    [0.35, 1.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  // Pulse jump saat "melintasi"
  const pulseP = interpolate(
    g,
    [wMelintasi.start, wMelintasi.end + 40],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
  );
  const pulseX = -5 + 10 * pulseP;
  const pulseVisible = g >= wMelintasi.start - 5;

  // Camera slight pan
  const panP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cam = makeCamera({
    position: { x: -1 + 2 * panP, y: 3.5, z: 11 },
    target:   { x: 0, y: 2.5, z: 0 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // Void / deep background
  polys.push(...makePlane(v3(0, -3, 0), v3(30, 0, 20), "#0F1722", 0));

  // River below (teal)
  polys.push(...makePlane(v3(0, -2.7, 0), v3(30, 0, 2.5), COLORS.teal, 1));

  // Left cliff
  polys.push(...makeBox(v3(-5, 0.3, 0), v3(4.5, 4.5, 6), "#8B8B7E", 2));
  polys.push(...makeBox(v3(-5, 2.5, 0), v3(4.5, 0.5, 6), "#6E6E64", 3)); // top highlight

  // Right cliff
  polys.push(...makeBox(v3( 5, 0.3, 0), v3(4.5, 4.5, 6), "#8B8B7E", 2));
  polys.push(...makeBox(v3( 5, 2.5, 0), v3(4.5, 0.5, 6), "#6E6E64", 3));

  // Towers on cliffs
  polys.push(...makeSimpleTower(-5, 2.75, 3.2, COLORS.ink, 4));
  polys.push(...makeSimpleTower( 5, 2.75, 3.2, COLORS.ink, 4));

  // Wire spanning gap
  const wireY = 2.75 + 3.2 * 0.85;
  const wireColor = wireActive
    ? `rgba(228,87,46,${wireGlow.toFixed(3)})`
    : "rgba(20,32,46,0.65)";
  polys.push(
    ...makeBox(v3(0, wireY, 0), v3(10, 0.06, 0.06), wireColor, 5)
  );

  // Wire glow halo saat aktif
  if (wireActive && wireGlow > 0.5) {
    polys.push(
      ...makeBox(
        v3(0, wireY, 0),
        v3(10, 0.2, 0.2),
        `rgba(228,87,46,${((wireGlow - 0.5) * 0.5).toFixed(3)})`,
        6
      )
    );
  }

  // Pulse traveling across wire
  if (pulseVisible) {
    polys.push(
      ...makeSphere(v3(pulseX, wireY, 0.1), 0.18, 3, 6, COLORS.orange, 7)
    );
    polys.push(
      ...makeSphere(v3(pulseX, wireY, 0.1), 0.34, 3, 6, "rgba(228,87,46,0.3)", 7)
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
    </AbsoluteFill>
  );
};
