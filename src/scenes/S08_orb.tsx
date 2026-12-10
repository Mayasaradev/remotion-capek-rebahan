import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere, makeCone } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { InfoCard } from "../ui/InfoCard";
import { breathe, sway } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 2049;
const SCENE_END = 2262;

// Force field ring di sekitar rumah
const buildForceField = (cx: number, cy: number, cz: number, radius: number, alpha: number): Polygon[] => {
  const out: Polygon[] = [];
  const segments = 20;
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const x = cx + Math.cos(a) * radius;
    const z = cz + Math.sin(a) * radius;
    out.push(...makeSphere(v3(x, cy, z), 0.04, 2, 4, `rgba(42,127,127,${alpha.toFixed(3)})`, 4));
    // Connect to next
    const a2 = ((i + 1) / segments) * Math.PI * 2;
    const x2 = cx + Math.cos(a2) * radius;
    const z2 = cz + Math.sin(a2) * radius;
    const mid = { x: (x + x2) / 2, z: (z + z2) / 2 };
    out.push(...makeSphere(v3(mid.x, cy, mid.z), 0.04, 2, 4, `rgba(42,127,127,${alpha.toFixed(3)})`, 4));
  }
  return out;
};

export const S08_Orb: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wMeledak = word("meledak");
  const wTrafo = word("trafo");

  // Orb approach
  const approachP = interpolate(g, [SCENE_START, wMeledak.start], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic),
  });
  const bounceP = interpolate(g, [wMeledak.start, wMeledak.start + 25], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });

  // Orb: dari -5 ke rumah (x=2.3) lalu bounce back
  const orbX = -5 + 7.3 * approachP - 1.2 * bounceP;

  // Flash on impact
  const flashP = interpolate(g, [wMeledak.start, wMeledak.start + 8, wMeledak.start + 30], [0, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const cam = makeCamera({
    position: { x: -0.5, y: 1.8, z: 7 },
    target:   { x: 0.5, y: 0.8, z: 0 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 701 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 702 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 703 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 704 }));


  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(24, 0, 12), "#EDDEC3", 0));

  // Detail rumah (right)
  const houseX = 2.5;
  // Body
  polys.push(...makeBox(v3(houseX, 0.9, 0), v3(2.2, 1.8, 2.0), "#E8C8A0", 2));
  // Roof
  polys.push(...makeCone(v3(houseX, 1.8, 0), 1.7, 1.0, 4, COLORS.ink, 3));
  // Windows (3)
  polys.push(...makeBox(v3(houseX - 0.6, 1.2, 1.01), v3(0.35, 0.35, 0.02), "rgba(228,87,46,0.85)", 4));
  polys.push(...makeBox(v3(houseX, 1.2, 1.01), v3(0.35, 0.35, 0.02), "rgba(228,87,46,0.85)", 4));
  polys.push(...makeBox(v3(houseX + 0.6, 1.2, 1.01), v3(0.35, 0.35, 0.02), "rgba(228,87,46,0.75)", 4));
  // Door
  polys.push(...makeBox(v3(houseX, 0.55, 1.01), v3(0.4, 1.1, 0.02), "#2A2230", 4));
  // Chimney
  polys.push(...makeBox(v3(houseX + 0.6, 2.2, -0.4), v3(0.3, 0.7, 0.3), "#A08A6A", 4));
  // Smoke
  for (let i = 0; i < 3; i++) {
    const sy = 2.7 + i * 0.25;
    const sx = houseX + 0.6 + sway(g + i * 20, 0.08, 0.04);
    polys.push(...makeSphere(v3(sx, sy, -0.4), 0.15 + i * 0.05, 3, 5, `rgba(180,180,180,${0.4 - i * 0.08})`, 1));
  }

  // Front yard fence
  for (let i = 0; i < 8; i++) {
    const fx = houseX - 1.4 + i * 0.4;
    polys.push(...makeBox(v3(fx, 0.2, 1.3), v3(0.06, 0.4, 0.06), "#A08A6A", 3));
  }
  // Tree in yard
  polys.push(...makeBox(v3(houseX + 1.6, 0.4, 1.2), v3(0.08, 0.8, 0.08), "#7A5A3A", 3));
  polys.push(...makeCone(v3(houseX + 1.6 + sway(g, 0.04, 0.04), 1.0, 1.2), 0.6, 1.0, 5, "#6A8A5A", 4));

  // Force field (protective ring around house)
  const fieldP = interpolate(g, [SCENE_START + 15, SCENE_START + 50], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  // Get stronger as orb approaches
  const fieldStrength = fieldP * (0.4 + 0.6 * approachP);
  const fieldPulse = breathe(g, 0.15, 0.08);
  polys.push(...buildForceField(houseX, 0.9, 0, 1.9 * fieldPulse, 0.35 * fieldStrength));
  polys.push(...buildForceField(houseX, 0.9, 0, 2.3 * fieldPulse, 0.18 * fieldStrength));

  // Orb (500kV monster)
  const orbRadius = 0.85 * breathe(g, 0.06, 0.15);
  polys.push(...makeSphere(v3(orbX, 0.9, 0), orbRadius, 8, 14, COLORS.orange, 7));
  polys.push(...makeSphere(v3(orbX, 0.9, 0), orbRadius * 1.35, 6, 10, "rgba(228,87,46,0.28)", 8));
  polys.push(...makeSphere(v3(orbX, 0.9, 0), orbRadius * 1.8, 5, 8, "rgba(228,87,46,0.14)", 8));

  // Orb trail (sparks behind)
  for (let i = 1; i <= 6; i++) {
    const tx = orbX - i * 0.2 * (1 - bounceP);
    polys.push(...makeSphere(v3(tx, 0.9 + Math.sin(g * 0.2 + i) * 0.1, 0), 0.06, 2, 4, `rgba(228,87,46,${0.6 - i * 0.1})`, 6));
  }

  // Electric arcs around orb
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + g * 0.05;
    const ex = orbX + Math.cos(angle) * orbRadius * 1.4;
    const ey = 0.9 + Math.sin(angle) * orbRadius * 0.6;
    polys.push(...makeBox(v3(ex, ey, 0.3), v3(0.15, 0.04, 0.04), "rgba(255,220,120,0.9)", 8));
  }

  // Flash on impact
  if (flashP > 0.02) {
    polys.push(...makeSphere(v3(orbX + 0.5, 0.9, 0), orbRadius * (1 + 3 * flashP), 5, 10, `rgba(228,87,46,${(0.55 * flashP).toFixed(3)})`, 9));
    // Ripple
    polys.push(...makeSphere(v3(orbX + 0.5, 0.9, 0), orbRadius * (1 + 5 * flashP), 4, 8, `rgba(42,127,127,${(0.4 * flashP * (1 - flashP)).toFixed(3)})`, 9));
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={22} spread={14} seed={8} opacity={0.22} />
      <InfoCard
        from={SCENE_START + 20}
        to={wMeledak.start + 5}
        eyebrow="BAHAYA"
        value="500.000"
        unit="V"
        label="Tegangan transmisi — tidak boleh masuk rumah langsung"
        body="Kalau listrik 500 kV masuk tanpa diturunkan, semua peralatan rumah akan meledak."
        source="Standar tegangan transmisi vs rumah tangga"
        position="top"
      />
      <InfoCard
        from={wTrafo.start}
        to={SCENE_END - 5}
        eyebrow="SOLUSI"
        label="Trafo = penerjemah bahasa listrik"
        body="Di gardu induk, trafo raksasa menurunkan tegangan sebelum listrik masuk ke rumah."
        position="mid"
      />
    </AbsoluteFill>
  );
};
