import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { NumberCard } from "../ui/NumberCard";

const SCENE_START = 2277;
const SCENE_END = 2619;

const STEPS = [
  { x: -4, y: 2.4, label: "500 kV", color: COLORS.orange },
  { x:  0, y: 1.4, label: "150 kV", color: COLORS.orange },
  { x:  4, y: 0.4, label: "20 kV",  color: COLORS.ink },
];

const makeTrafo = (cx: number, baseY: number, scale: number, color: string): Polygon[] => {
  const polys: Polygon[] = [];
  const w = 0.9 * scale;
  const h = 1.1 * scale;
  const d = 0.7 * scale;
  // Body
  polys.push(...makeBox(v3(cx, baseY + h / 2, 0), v3(w, h, d), color, 4));
  // Top cap
  polys.push(...makeBox(v3(cx, baseY + h + 0.05 * scale, 0), v3(w * 1.1, 0.1 * scale, d * 1.1), COLORS.ink, 5));
  // Side insulators
  for (const side of [-1, 1]) {
    polys.push(
      ...makeBox(v3(cx + side * w * 0.55, baseY + h * 0.65, 0), v3(0.1 * scale, h * 0.5, 0.1 * scale), COLORS.ink, 5)
    );
  }
  return polys;
};

export const S09_Trafo: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wTrafo = word("trafo");

  // Camera pan kiri → kanan mengikuti tangga
  const panP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const camX = -2 + 4 * panP;

  const cam = makeCamera({
    position: { x: camX, y: 3.2, z: 9 },
    target:   { x: camX * 0.4, y: 1.6, z: 0 },
    fov: 48,
  });

  const polys: Polygon[] = [];

  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(28, 0, 14), "#DDD6C8", 0));

  // Steps (staircase)
  for (let i = 0; i < STEPS.length; i++) {
    const s = STEPS[i];
    polys.push(
      ...makeBox(v3(s.x, s.y / 2, 0), v3(2.4, s.y, 3.2), "#B8B2A2", 2)
    );
    // Step top highlight
    polys.push(
      ...makeBox(v3(s.x, s.y + 0.02, 0), v3(2.5, 0.04, 3.3), "#DDD6C8", 3)
    );
  }

  // Trafo di tiap step
  for (let i = 0; i < STEPS.length; i++) {
    const s = STEPS[i];
    polys.push(...makeTrafo(s.x, s.y + 0.05, 0.55, s.color));
  }

  // Pulse bergerak dari step 0 → step 1 → step 2 setelah "trafo"
  if (g >= wTrafo.start) {
    const pulseP = interpolate(
      g,
      [wTrafo.start, SCENE_END - 30],
      [0, 2],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
    );
    const seg = Math.min(1, pulseP % 1);
    const idx = Math.floor(pulseP);
    if (idx < STEPS.length - 1) {
      const a = STEPS[idx];
      const b = STEPS[idx + 1];
      const px = a.x + (b.x - a.x) * seg;
      const py = a.y + (b.y - a.y) * seg + 0.4;
      polys.push(
        ...makeSphere(v3(px, py, 0.4), 0.18, 3, 6, COLORS.orange, 7)
      );
      polys.push(
        ...makeSphere(v3(px, py, 0.4), 0.34, 3, 6, "rgba(228,87,46,0.3)", 7)
      );
    }
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      {/* Label kV di tiap step */}
      {STEPS.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `calc(50% + ${(s.x - camX * 0.4) * 26}px - 60px)`,
            top: `calc(50% - ${s.y * 90 + 110}px)`,
            width: 120,
            textAlign: "center",
            color: s.color,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            pointerEvents: "none",
          }}
        >
          {s.label}
        </div>
      ))}
      <NumberCard
        from={wTrafo.start}
        to={SCENE_END - 20}
        value="500 → 150 → 20"
        unit="kV"
        label="STEP-DOWN TRAFO"
        source="Standar trafo GI PLN"
      />
    </AbsoluteFill>
  );
};
