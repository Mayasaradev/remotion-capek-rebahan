import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const SCENE_START = 792;
const SCENE_END = 1113;
const PIPE_HALF_X = 8;
const PIPE_WALL_Y = 1.1;
const PIPE_WALL_T = 0.2;
const PIPE_DEPTH = 1.4;
const FLUID_HALF_Y = 1.0;

export const S04_Pipa: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wMengalir = word("mengalir");

  const pulseP = interpolate(g, [SCENE_START, SCENE_END - 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseX = -PIPE_HALF_X + 0.5 + (PIPE_HALF_X * 2 - 1) * pulseP;

  // Emphasis saat kata "mengalir"
  const emphasis = interpolate(
    g,
    [wMengalir.start - 5, wMengalir.start + 10, wMengalir.end + 5],
    [1, 1.5, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cam = makeCamera({
    position: { x: 1, y: 1.5, z: 8 },
    target:   { x: 0, y: 0,   z: -1 },
    fov: 45,
  });

  const polys: Polygon[] = [];

  // Ground/backdrop
  polys.push(...makePlane(v3(0, -2, 0), v3(28, 0, 12), "#DDD6C8", 0));

  // Pipe top wall
  polys.push(
    ...makeBox(
      v3(0, PIPE_WALL_Y, 0),
      v3(PIPE_HALF_X * 2, PIPE_WALL_T, PIPE_DEPTH),
      COLORS.ink,
      3
    )
  );

  // Pipe bottom wall
  polys.push(
    ...makeBox(
      v3(0, -PIPE_WALL_Y, 0),
      v3(PIPE_HALF_X * 2, PIPE_WALL_T, PIPE_DEPTH),
      COLORS.ink,
      3
    )
  );

  // Pipe back wall (far side, for depth)
  polys.push(
    ...makeBox(
      v3(0, 0, -PIPE_DEPTH / 2),
      v3(PIPE_HALF_X * 2, PIPE_WALL_Y * 2 + PIPE_WALL_T, 0.1),
      "#0F1722",
      2
    )
  );

  // Fluid interior
  polys.push(
    ...makeBox(
      v3(0, 0, 0),
      v3(PIPE_HALF_X * 2 - 0.1, FLUID_HALF_Y * 2, PIPE_DEPTH - 0.1),
      "rgba(228,87,46,0.55)",
      4
    )
  );

  // Continuous flow orbs (staggered, moving right)
  for (let i = 0; i < 7; i++) {
    const baseX = -7.5 + i * 2.2;
    const x = (((baseX + g * 0.03) % 16) + 16) % 16 - 8;
    if (x > -PIPE_HALF_X + 0.3 && x < PIPE_HALF_X - 0.3) {
      polys.push(
        ...makeBox(v3(x, 0, 0.35), v3(0.12, 0.12, 0.12), COLORS.orange, 5)
      );
    }
  }

  // Hero pulse
  polys.push(
    ...makeSphere(
      v3(pulseX, 0, 0.5),
      0.18 * emphasis,
      3,
      6,
      COLORS.orange,
      6
    )
  );
  polys.push(
    ...makeSphere(
      v3(pulseX, 0, 0.5),
      0.34 * emphasis,
      3,
      6,
      `rgba(228,87,46,${(0.32 / emphasis).toFixed(3)})`,
      7
    )
  );

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
    </AbsoluteFill>
  );
};
