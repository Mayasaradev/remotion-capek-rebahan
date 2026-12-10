import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera, lerpV3 } from "../engine/camera";
import { makeBox, makePlane, makeCylinder, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const BULB_Y = 0.8;
const BULB_R = 0.45;
const TRAIL_LEN_MAX = 14;

export const S01_Hook: React.FC = () => {
  const g = useCurrentFrame();
  if (g < 0 || g >= 240) return null;

  const wCoba     = word("Coba");
  const wListrik  = word("listrik");
  const wNyalain  = word("nyalain");

  // 1) Glow: 0 → 1 dari "Coba" sampai beberapa frame setelah "listrik"
  const glow = interpolate(g, [wCoba.start, wListrik.end + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // 2) Pull-back & trail: dari "nyalain" sampai akhir scene (frame 240)
  const pullStart = wNyalain.start;
  const pullEnd   = 240;
  const pullP = interpolate(g, [pullStart, pullEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const trailLen = TRAIL_LEN_MAX * Math.pow(pullP, 0.75);
  const showTrail = trailLen > 0.15;

  // 3) Kamera: near → far
  const camNear = makeCamera({
    position: { x: 0.35, y: 1.55, z: 2.5 },
    target:   { x: 0,    y: BULB_Y, z: 0 },
    fov: 50,
  });
  const camFar = makeCamera({
    position: { x: 3.2, y: 3.8, z: 8.5 },
    target:   { x: 0,   y: 0.6, z: -7 },
    fov: 45,
  });
  const cam = {
    ...camNear,
    position: lerpV3(camNear.position, camFar.position, pullP),
    target:   lerpV3(camNear.target,   camFar.target,   pullP),
  };

  // ================= GEOMETRY =================
  const polys: Polygon[] = [];

  // Lantai / backdrop
  polys.push(...makePlane(v3(0, -0.02, 0), v3(40, 0, 40), "#E8E3D6", 0));

  // Meja
  polys.push(...makePlane(v3(0, 0, 0), v3(3, 0, 2.5), "#DDD6C8", 1));

  // Base lampu
  polys.push(
    ...makeCylinder(v3(0, 0.1, 0), 0.18, 0.25, 14, "#2A2A33", 2)
  );

  // Kabel dari base ke bawah meja
  polys.push(
    ...makeBox(v3(0, 0.06, 0), v3(0.03, 0.2, 0.03), "#1A1A22", 2)
  );

  // Warna bohlam interpola: matte (184,184,176) → orange (228,87,46)
  const rC = Math.round(184 + (228 - 184) * glow);
  const gC = Math.round(184 + (87 - 184) * glow);
  const bC = Math.round(176 + (46 - 176) * glow);
  const bulbColor = `rgb(${rC},${gC},${bC})`;
  const bulbRadius = BULB_R * (1 + glow * 0.08);

  // Bohlam
  polys.push(...makeSphere(v3(0, BULB_Y, 0), bulbRadius, 8, 12, bulbColor, 4));

  // Halo glow
  if (glow > 0.03) {
    const halos = [
      { s: bulbRadius + 0.15, a: 0.30, layer: 5 },
      { s: bulbRadius + 0.45, a: 0.18, layer: 6 },
      { s: bulbRadius + 0.85, a: 0.08, layer: 7 },
    ];
    for (const h of halos) {
      const alpha = h.a * glow;
      polys.push(
        ...makeSphere(
          v3(0, BULB_Y, 0),
          h.s,
          4,
          8,
          `rgba(228,87,46,${alpha.toFixed(3)})`,
          h.layer
        )
      );
    }
  }

  // Trail oranye dari tepi bohlam
  if (showTrail) {
    const startZ = -bulbRadius;
    const endZ   = -(bulbRadius + trailLen);
    const midZ   = (startZ + endZ) / 2;
    polys.push(
      ...makeBox(
        v3(0, BULB_Y, midZ),
        v3(0.12, 0.12, trailLen),
        COLORS.orange,
        8
      )
    );
    // Pulse di ujung trail
    polys.push(
      ...makeSphere(v3(0, BULB_Y, endZ), 0.16, 4, 8, COLORS.orange, 9)
    );
    polys.push(
      ...makeSphere(
        v3(0, BULB_Y, endZ),
        0.32,
        3,
        6,
        "rgba(228,87,46,0.28)",
        10
      )
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
    </AbsoluteFill>
  );
};
