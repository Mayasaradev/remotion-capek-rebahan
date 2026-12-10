import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const SCENE_START = 1461;
const SCENE_END = 1665;

const PIPE_HALF_LEN = 6;

const makePipe = (
  cx: number,
  halfHeight: number,
  wallColor: string,
  fluidColor: string,
  layer: number
): Polygon[] => {
  const polys: Polygon[] = [];
  const wallT = 0.15;
  const depth = 1.0;

  // Top wall
  polys.push(
    ...makeBox(
      v3(cx, halfHeight + wallT / 2, 0),
      v3(PIPE_HALF_LEN * 2, wallT, depth),
      wallColor,
      layer
    )
  );
  // Bottom wall
  polys.push(
    ...makeBox(
      v3(cx, -halfHeight - wallT / 2, 0),
      v3(PIPE_HALF_LEN * 2, wallT, depth),
      wallColor,
      layer
    )
  );
  // Back wall
  polys.push(
    ...makeBox(
      v3(cx, 0, -depth / 2),
      v3(PIPE_HALF_LEN * 2, halfHeight * 2 + wallT * 2, 0.05),
      "#0F1722",
      layer - 1
    )
  );
  // Fluid interior
  polys.push(
    ...makeBox(
      v3(cx, 0, 0),
      v3(PIPE_HALF_LEN * 2 - 0.1, halfHeight * 2, depth - 0.1),
      fluidColor,
      layer + 1
    )
  );
  return polys;
};

export const S06_Loss: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wSemakin = word("semakin");

  // Left pipe (narrow) highlight saat "semakin"
  const emphasis = interpolate(
    g,
    [wSemakin.start, wSemakin.start + 10, wSemakin.end + 15],
    [0, 1, 0.6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  const cam = makeCamera({
    position: { x: 0, y: 2.2, z: 10 },
    target:   { x: 0, y: 0,   z: 0 },
    fov: 45,
  });

  const polys: Polygon[] = [];

  // Ground/backdrop
  polys.push(...makePlane(v3(0, -3, 0), v3(30, 0, 12), "#DDD6C8", 0));

  // Left pipe (narrow) — high loss
  polys.push(...makePipe(-3.5, 0.5, "#8B2A1E", "rgba(228,87,46,0.55)", 3));

  // Right pipe (wide) — low loss
  polys.push(...makePipe( 3.5, 1.0, COLORS.ink, "rgba(228,87,46,0.55)", 3));

  // Energy leak particles on left pipe (escaping heat)
  for (let i = 0; i < 14; i++) {
    const seed = (i * 37) % 100;
    const cycle = 75; // frames per particle cycle
    const t = ((g + seed) % cycle) / cycle;
    const along = (i / 14) * 10 - 5; // x along pipe
    const startY = i % 2 === 0 ? 0.6 : -0.6;
    const dirY = i % 2 === 0 ? 1 : -1;
    const px = -3.5 + along + Math.sin(t * Math.PI * 3) * 0.15;
    const py = startY + dirY * t * 1.5;
    const alpha = (1 - t) * 0.85;
    if (t < 0.92) {
      polys.push(
        ...makeBox(
          v3(px, py, 0.2),
          v3(0.1, 0.1, 0.1),
          `rgba(228,87,46,${alpha.toFixed(3)})`,
          6
        )
      );
    }
  }

  // Pulses inside both pipes
  const pulseP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftPulseX  = -3.5 - PIPE_HALF_LEN + 0.5 + (PIPE_HALF_LEN * 2 - 1) * pulseP;
  const rightPulseX =  3.5 - PIPE_HALF_LEN + 0.5 + (PIPE_HALF_LEN * 2 - 1) * pulseP;

  // Left pulse (gets smaller — energy loss)
  const leftSize = 0.2 * (1 - pulseP * 0.55);
  polys.push(
    ...makeSphere(v3(leftPulseX, 0, 0.4), leftSize, 3, 6, COLORS.orange, 5)
  );
  polys.push(
    ...makeSphere(v3(leftPulseX, 0, 0.4), leftSize * 1.8, 3, 6, "rgba(228,87,46,0.25)", 5)
  );

  // Right pulse (stays same)
  polys.push(
    ...makeSphere(v3(rightPulseX, 0, 0.4), 0.22, 3, 6, COLORS.orange, 5)
  );
  polys.push(
    ...makeSphere(v3(rightPulseX, 0, 0.4), 0.4, 3, 6, "rgba(228,87,46,0.28)", 5)
  );

  // Extra glow on left pipe at "semakin"
  if (emphasis > 0.05) {
    polys.push(
      ...makeBox(
        v3(-3.5, 0, 0.55),
        v3(PIPE_HALF_LEN * 2, 1.4, 0.02),
        `rgba(228,87,46,${(0.15 * emphasis).toFixed(3)})`,
        7
      )
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
    </AbsoluteFill>
  );
};
