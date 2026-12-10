import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere, makeCone } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const SCENE_START = 2049;
const SCENE_END = 2262;

export const S08_Orb: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wMeledak = word("meledak");

  // Orb bergerak dari kiri ke pintu selama scene, berhenti di pintu saat "meledak"
  const approachEnd = wMeledak.start;
  const approachP = interpolate(g, [SCENE_START, approachEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  // Orb dari x=-4 ke x=1.4 (tepi pintu)
  const orbX = -4 + 5.4 * approachP;

  // Bounce-back setelah "meledak"
  const bounceP = interpolate(
    g,
    [wMeledak.start, wMeledak.start + 25],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const finalOrbX = orbX - 0.8 * bounceP;

  // Flash di "meledak"
  const flashP = interpolate(
    g,
    [wMeledak.start, wMeledak.start + 6, wMeledak.start + 22],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cam = makeCamera({
    position: { x: 0, y: 1.8, z: 7 },
    target:   { x: 0, y: 0.8, z: 0 },
    fov: 48,
  });

  const polys: Polygon[] = [];

  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(24, 0, 12), "#DDD6C8", 0));

  // Rumah mini di kanan: body + atap
  polys.push(...makeBox(v3(3.2, 0.6, 0), v3(1.6, 1.2, 1.6), "#B8B2A2", 2));
  polys.push(...makeCone(v3(3.2, 1.2, 0), 1.3, 0.7, 4, COLORS.ink, 3));

  // Pintu di kiri rumah
  polys.push(...makeBox(v3(2.4, 0.55, 0), v3(0.05, 0.9, 0.55), "#2A2A33", 4));
  polys.push(...makeBox(v3(2.42, 0.55, 0), v3(0.02, 0.85, 0.5), "#3E3E48", 5));

  // Orb raksasa "500.000 V"
  const orbRadius = 0.9;
  polys.push(
    ...makeSphere(v3(finalOrbX, 0.9, 0), orbRadius, 8, 14, COLORS.orange, 7)
  );
  // Glow layers
  polys.push(
    ...makeSphere(v3(finalOrbX, 0.9, 0), orbRadius * 1.3, 6, 10, "rgba(228,87,46,0.28)", 8)
  );
  polys.push(
    ...makeSphere(v3(finalOrbX, 0.9, 0), orbRadius * 1.7, 5, 8, "rgba(228,87,46,0.12)", 8)
  );

  // Flash saat nabrak
  if (flashP > 0.01) {
    polys.push(
      ...makeSphere(
        v3(finalOrbX + 0.4, 0.9, 0),
        orbRadius * (1 + 2.5 * flashP),
        5,
        10,
        `rgba(228,87,46,${(0.55 * flashP).toFixed(3)})`,
        9
      )
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      {/* Label 500.000 V di atas orb — HTML overlay */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "28%",
          transform: "translateX(-50%)",
          color: COLORS.orange,
          fontSize: 68,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          textShadow: "0 2px 12px rgba(0,0,0,0.12)",
          pointerEvents: "none",
        }}
      >
        500.000 V
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "34%",
          transform: "translateX(-50%)",
          color: COLORS.ink,
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          pointerEvents: "none",
        }}
      >
        BAHAYA UNTUK RUMAH
      </div>
    </AbsoluteFill>
  );
};
