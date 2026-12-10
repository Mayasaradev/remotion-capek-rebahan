import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere, makeCone, makeCylinder } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { InfoCard } from "../ui/InfoCard";
import { sway, drift, breathe } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 1113;
const SCENE_END = 1461;

const makeTower = (cx: number, height: number, detail: boolean): Polygon[] => {
  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 401 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 402 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 403 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 404 }));

  const sections = detail ? 3 : 1;
  const baseHalf = detail ? 0.65 : 0.4;
  const topHalf  = detail ? 0.18 : 0.3;
  const corners: [number, number][] = [[-1,-1],[1,-1],[1,1],[-1,1]];

  for (let s = 0; s < sections; s++) {
    const y0 = (height * s) / sections;
    const y1 = (height * (s + 1)) / sections;
    const half0 = baseHalf + (topHalf - baseHalf) * (s / sections);
    const half1 = baseHalf + (topHalf - baseHalf) * ((s + 1) / sections);
    const yMid = (y0 + y1) / 2;
    const halfMid = (half0 + half1) / 2;
    const thickness = detail ? 0.1 : 0.08;
    for (const [dx, dz] of corners) {
      polys.push(...makeBox(v3(cx + dx * halfMid, yMid, dz * halfMid), v3(thickness, y1 - y0, thickness), COLORS.ink, 4));
    }
  }

  if (detail) {
    polys.push(...makeBox(v3(cx, height * 0.82, 0), v3(2.6, 0.12, 0.12), COLORS.ink, 4));
    polys.push(...makeBox(v3(cx, height * 0.94, 0), v3(3.4, 0.12, 0.12), COLORS.ink, 4));
  }
  return polys;
};

export const S05_Sutet: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wTransmisi = word("transmisi");
  const wTinggi = word("tinggi");

  // Camera push-in slow + drift
  const pushP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
  });
  const cam = makeCamera({
    position: {
      x: 3 + drift(g, 0.4, 0.02),
      y: 3.5 - pushP * 0.5,
      z: 11 - pushP * 1.5,
    },
    target: { x: 0, y: 2.5, z: 0 },
    fov: 45,
  });

  const polys: Polygon[] = [];

  // Ground (rice field color)
  polys.push(...makePlane(v3(0, -0.02, 0), v3(40, 0, 30), "#B8C89A", 0));

  // Rice field patches (paddy grid)
  for (let i = 0; i < 6; i++) {
    const x = -12 + i * 4;
    polys.push(...makePlane(v3(x, -0.01, -8), v3(3.5, 0, 3), "#9AAE7A", 1));
  }

  // Water reflection strip
  polys.push(...makePlane(v3(-6, 0.01, 4), v3(3, 0, 2), "rgba(42,127,127,0.35)", 1));

  // Sun (orange disk, pulsing)
  polys.push(...makeSphere(v3(-8, 5.5, -12), 0.7 * breathe(g, 0.03, 0.05), 8, 12, "#E8A030", 1));
  polys.push(...makeSphere(v3(-8, 5.5, -12), 1.0, 6, 10, "rgba(232,160,48,0.35)", 1));
  polys.push(...makeSphere(v3(-8, 5.5, -12), 1.5, 5, 8, "rgba(232,160,48,0.15)", 1));

  // Distant mountains
  for (let i = 0; i < 4; i++) {
    polys.push(...makeCone(v3(-10 + i * 6, 0, -14), 3.5, 3 + i * 0.5, 6, "#7A6A55", 1));
  }

  // Main tower (center) + side towers
  polys.push(...makeTower(0, 6, true));
  polys.push(...makeTower(-7, 5.1, false));
  polys.push(...makeTower(7, 5.1, false));

  // Wires (3 lines spanning towers)
  const armY1 = 6 * 0.82;
  const armY2 = 6 * 0.94;
  for (const [wy, offset] of [[armY1, 0.15], [armY1, -0.15], [armY2, 0]] as const) {
    polys.push(...makeBox(v3(0, wy + offset, 0), v3(28, 0.05, 0.05), "rgba(20,32,46,0.85)", 5));
  }

  // Hero pulse on top wire
  const pulseP = interpolate(g, [SCENE_START + 30, SCENE_END - 40], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const px = -7 + 14 * pulseP;
  polys.push(...makeSphere(v3(px, armY2, 0), 0.16 * breathe(g, 0.15, 0.1), 4, 8, COLORS.orange, 6));
  polys.push(...makeSphere(v3(px, armY2, 0), 0.32, 3, 6, "rgba(228,87,46,0.32)", 6));

  // Kampung houses far away
  for (let i = 0; i < 6; i++) {
    const x = -10 + i * 3.5;
    const z = -4;
    const h = 0.6 + (i % 2) * 0.2;
    polys.push(...makeBox(v3(x, h / 2, z), v3(1.2, h, 1.2), "#E8C8A0", 3));
    polys.push(...makeCone(v3(x, h, z), 0.95, 0.4, 4, COLORS.ink, 4));
    polys.push(...makeBox(v3(x, h * 0.55, z + 0.61), v3(0.22, 0.22, 0.02), "rgba(228,87,46,0.75)", 5));
  }

  // Trucks on road (ambient motion)
  for (let i = 0; i < 3; i++) {
    const tx = -6 + i * 4 + (g * 0.03 + i * 20) % 12 - 6;
    polys.push(...makeBox(v3(tx, 0.3, 2), v3(1.0, 0.6, 0.5), i % 2 ? "#B84A3A" : "#3A6A8F", 4));
  }

  // Birds (ambient flying)
  for (let i = 0; i < 4; i++) {
    const bx = -4 + i * 2 + drift(g, 0.8, 0.03, i);
    const by = 4 + Math.sin(g * 0.05 + i) * 0.3;
    polys.push(...makeBox(v3(bx - 0.08, by, -2), v3(0.16, 0.04, 0.02), "#3A3042", 2));
    polys.push(...makeBox(v3(bx + 0.08, by, -2), v3(0.16, 0.04, 0.02), "#3A3042", 2));
  }

  // Trees (sawit/kelapa)
  for (let i = 0; i < 8; i++) {
    const tx = -12 + i * 3.2;
    const tz = 4 + (i % 3) * 0.5;
    polys.push(...makeCylinder(v3(tx, 0, tz), 0.08, 0.8, 4, "#7A5A3A", 3));
    polys.push(...makeCone(v3(tx + sway(g + i * 8, 0.04, 0.05), 0.8, tz), 0.45, 1.0, 5, "#6A8A5A", 4));
  }

  // Wind turbines (extra detail)
  for (let i = 0; i < 2; i++) {
    const tx = -14 + i * 28;
    polys.push(...makeCylinder(v3(tx, 0, -10), 0.08, 2.5, 5, "#DDDDDD", 3));
    polys.push(...makeBox(v3(tx, 2.5, -10), v3(1.2, 0.05, 0.05), "#DDDDDD", 4));
    polys.push(...makeBox(v3(tx, 2.5, -10), v3(0.05, 1.2, 0.05), "#DDDDDD", 4));
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={30} spread={20} seed={5} opacity={0.22} />
      <InfoCard
        from={wTransmisi.start}
        to={wTinggi.start + 50}
        eyebrow="TEGANGAN TRANSMISI"
        value="150.000–500.000"
        unit="V"
        label="Jalur utama listrik antar provinsi"
        body="Semakin tinggi tegangan, semakin sedikit energi yang 'bocor' jadi panas di sepanjang perjalanan."
        source="PLN RUPTL — tegangan 150kV, 275kV, 500kV"
        position="top"
      />

      <InfoCard
        from={SCENE_START + 30}
        to={word("transmisi").start - 5}
        eyebrow="JALUR UTAMA"
        label="Menara SUTET = jalur transmisi antar provinsi"
        body="Kabel yang menggantung tinggi ini membawa listrik tegangan ekstra-tinggi antar kota."
        position="mid"
      />
    </AbsoluteFill>
  );
};
