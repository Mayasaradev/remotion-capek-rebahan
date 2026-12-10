import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { NumberCard } from "../ui/NumberCard";

const SCENE_START = 1113;
const SCENE_END = 1461;

type TowerOpts = {
  cx: number;
  baseY: number;
  height: number;
  color: string;
  layer: number;
  detail: boolean;
};

const makeTower = (o: TowerOpts): Polygon[] => {
  const polys: Polygon[] = [];
  const sections = o.detail ? 3 : 1;
  const baseHalf = o.detail ? 0.65 : 0.4;
  const topHalf  = o.detail ? 0.18 : 0.3;

  for (let s = 0; s < sections; s++) {
    const y0 = o.baseY + (o.height * s) / sections;
    const y1 = o.baseY + (o.height * (s + 1)) / sections;
    const half0 = baseHalf + (topHalf - baseHalf) * (s / sections);
    const half1 = baseHalf + (topHalf - baseHalf) * ((s + 1) / sections);
    const yMid = (y0 + y1) / 2;
    const halfMid = (half0 + half1) / 2;
    const thickness = o.detail ? 0.1 : 0.08;
    const corners: [number, number][] = [[-1,-1],[1,-1],[1,1],[-1,1]];
    for (const [dx, dz] of corners) {
      polys.push(
        ...makeBox(
          v3(o.cx + dx * halfMid, yMid, dz * halfMid),
          v3(thickness, y1 - y0, thickness),
          o.color,
          o.layer
        )
      );
    }
  }

  if (o.detail) {
    // Cross arms
    const armY = o.baseY + o.height * 0.82;
    polys.push(
      ...makeBox(
        v3(o.cx, armY, 0),
        v3(2.6, 0.12, 0.12),
        o.color,
        o.layer
      )
    );
    const armY2 = o.baseY + o.height * 0.94;
    polys.push(
      ...makeBox(
        v3(o.cx, armY2, 0),
        v3(3.4, 0.12, 0.12),
        o.color,
        o.layer
      )
    );
  }

  return polys;
};

export const S05_Sutet: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wTransmisi = word("transmisi");

  // Tower muncul di scene start
  const revealP = interpolate(g, [SCENE_START, SCENE_START + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Camera push-in pelan
  const pushP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const cam = makeCamera({
    position: { x: 3, y: 3, z: 10 - 1.2 * pushP },
    target:   { x: 0, y: 2.5, z: 0 },
    fov: 45,
  });

  const polys: Polygon[] = [];

  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(32, 0, 24), "#DDD6C8", 0));

  // Small hills behind
  polys.push(...makeBox(v3(-8, 0.8, -6), v3(6, 1.6, 4), "#B8B2A2", 1));
  polys.push(...makeBox(v3( 8, 1.0, -6), v3(7, 2.0, 4), "#ADA796", 1));

  // Main tower (center)
  const towerH = 6 * revealP;
  polys.push(
    ...makeTower({
      cx: 0,
      baseY: 0,
      height: towerH,
      color: COLORS.ink,
      layer: 4,
      detail: true,
    })
  );

  // Side towers
  polys.push(
    ...makeTower({
      cx: -7,
      baseY: 0,
      height: towerH * 0.85,
      color: "#3A3A44",
      layer: 3,
      detail: false,
    })
  );
  polys.push(
    ...makeTower({
      cx: 7,
      baseY: 0,
      height: towerH * 0.85,
      color: "#3A3A44",
      layer: 3,
      detail: false,
    })
  );

  // Wires (3 horizontal lines at arm heights, spanning towers)
  if (revealP > 0.6) {
    const armY1 = towerH * 0.82;
    const armY2 = towerH * 0.94;
    const wireAlpha = (revealP - 0.6) / 0.4;
    for (const [wy, wyOffset] of [[armY1, 0.15], [armY1, -0.15], [armY2, 0]] as const) {
      polys.push(
        ...makeBox(
          v3(0, wy + wyOffset, 0),
          v3(28, 0.05, 0.05),
          `rgba(20,32,46,${(0.85 * wireAlpha).toFixed(3)})`,
          5
        )
      );
    }
  }

  // Pulse on top wire
  if (revealP > 0.7) {
    const pulseStartX = -7;
    const pulseEndX = 7;
    const pulseP = interpolate(
      g,
      [SCENE_START + 40, SCENE_END - 40],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const px = pulseStartX + (pulseEndX - pulseStartX) * pulseP;
    const py = towerH * 0.94;
    polys.push(
      ...makeSphere(v3(px, py, 0), 0.14, 3, 6, COLORS.orange, 6)
    );
    polys.push(
      ...makeSphere(v3(px, py, 0), 0.28, 3, 6, "rgba(228,87,46,0.3)", 7)
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <NumberCard
        from={wTransmisi.start}
        to={SCENE_END - 20}
        value="150.000–500.000"
        unit="V"
        label="TEGANGAN TRANSMISI"
        source="PLN RUPTL"
      />
    </AbsoluteFill>
  );
};
