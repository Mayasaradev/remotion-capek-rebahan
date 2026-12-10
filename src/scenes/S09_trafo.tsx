import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere, makeCylinder } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { InfoCard } from "../ui/InfoCard";
import { breathe, sway, jitter } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 2277;
const SCENE_END = 2619;

// 3 menara menurun: 500kV (tinggi), 150kV (sedang), 20kV (rendah)
const TOWERS = [
  { x: -5, height: 4.5, label: "500 kV", color: "#B84A3A" },
  { x: 0,  height: 3.0, label: "150 kV", color: COLORS.orange },
  { x: 5,  height: 1.8, label: "20 kV",  color: COLORS.ink },
];

const buildTower = (x: number, height: number, color: string): Polygon[] => {
  const out: Polygon[] = [];
  // Base
  out.push(...makeBox(v3(x, 0.15, 0), v3(1.2, 0.3, 1.2), "#A08A6A", 3));
  // Body (tapered box)
  const bodyH = height - 0.3;
  const topW = 0.7;
  // Simple approximation: 3 stacked boxes tapering
  for (let i = 0; i < 3; i++) {
    const segH = bodyH / 3;
    const w = 1.0 - (i * (1.0 - topW)) / 3;
    out.push(...makeBox(v3(x, 0.3 + segH * (i + 0.5), 0), v3(w, segH * 0.95, w), color, 4));
  }
  // Top cap
  out.push(...makeBox(v3(x, height, 0), v3(0.6, 0.15, 0.6), COLORS.ink, 5));
  // Insulators on top
  for (let i = 0; i < 3; i++) {
    out.push(...makeCylinder(v3(x - 0.3 + i * 0.3, height + 0.1, 0), 0.06, 0.3, 4, "#DDDDDD", 5));
  }
  // Gauge/side detail
  out.push(...makeBox(v3(x + 0.55, height * 0.4, 0.4), v3(0.15, 0.25, 0.15), COLORS.orange, 5));
  return out;
};

export const S09_Trafo: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wTrafo = word("trafo");
  const wVolt  = word("volt");
  const w150   = word("150");
  const w20    = word("20");

  // Camera pan kanan
  const panP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
  });
  const cam = makeCamera({
    position: { x: -3 + 6 * panP, y: 3.2, z: 10 },
    target:   { x: -3 + 6 * panP, y: 1.6, z: 0 },
    fov: 48,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 801 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 802 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 803 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 804 }));


  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(28, 0, 14), "#EDDEC3", 0));

  // Base platform
  polys.push(...makeBox(v3(0, -0.15, 0), v3(20, 0.3, 4), "#E8C8A0", 1));

  // 3 towers
  TOWERS.forEach((t) => {
    polys.push(...buildTower(t.x, t.height, t.color));
  });

  // Kabel penghubung antar tower (menurun)
  for (let i = 0; i < TOWERS.length - 1; i++) {
    const a = TOWERS[i];
    const b = TOWERS[i + 1];
    const segs = 10;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const x = a.x + (b.x - a.x) * t;
      const y = a.height + (b.height - a.height) * t;
      polys.push(
        ...makeBox(v3(x, y + 0.2, 0), v3(0.08, 0.04, 0.04),
          "rgba(228,87,46,0.75)", 5)
      );
    }
  }

  // Hero pulse travels dari tower 1 → 2 → 3
  const pulsePhase = interpolate(g, [wTrafo.start, SCENE_END - 30], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const towerSeg = Math.floor(pulsePhase * 2);
  const towerT = pulsePhase * 2 - towerSeg;
  if (towerSeg < 2) {
    const a = TOWERS[towerSeg];
    const b = TOWERS[towerSeg + 1];
    const px = a.x + (b.x - a.x) * towerT;
    const py = a.height + (b.height - a.height) * towerT + 0.2;
    polys.push(...makeSphere(v3(px, py, 0.15), 0.2 * breathe(g, 0.2, 0.12), 4, 8, COLORS.orange, 6));
    polys.push(...makeSphere(v3(px, py, 0.15), 0.4, 3, 6, "rgba(228,87,46,0.32)", 6));
  }

  // Spark effects around tower tops (electric arcs)
  for (let i = 0; i < 3; i++) {
    const t = TOWERS[i];
    for (let s = 0; s < 4; s++) {
      const angle = (s / 4) * Math.PI * 2 + g * 0.08;
      const spx = t.x + Math.cos(angle) * 0.5 + jitter(g + i * 10 + s, 0.05, s);
      const spy = t.height + 0.3 + Math.sin(angle * 0.5) * 0.15 + jitter(g + s, 0.03, i);
      polys.push(...makeBox(v3(spx, spy, 0), v3(0.06, 0.03, 0.03), "rgba(255,220,120,0.85)", 7));
    }
  }

  // Ambient buildings behind (small)
  for (let i = 0; i < 6; i++) {
    const bx = -10 + i * 3.5;
    const h = 0.6 + (i % 3) * 0.3;
    polys.push(...makeBox(v3(bx, h / 2, -3), v3(1.0, h, 1.0), "#B0A080", 2));
    polys.push(...makeBox(v3(bx, h * 0.6, -3 + 0.51), v3(0.2, 0.2, 0.02), "rgba(228,87,46,0.6)", 3));
  }

  // Trees around
  for (let i = 0; i < 4; i++) {
    const tx = -8 + i * 5;
    const tz = 2 + (i % 2) * 0.5;
    polys.push(...makeCylinder(v3(tx, 0, tz), 0.08, 0.6, 4, "#7A5A3A", 3));
    polys.push(...makeBox(v3(tx + sway(g + i * 10, 0.04, 0.05), 0.7, tz), v3(0.6, 0.4, 0.6), "#6A8A5A", 4));
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={24} spread={14} seed={9} opacity={0.22} />

      {/* Card per step-down, muncul sesuai timing kata */}
      <InfoCard
        from={wTrafo.start}
        to={w150.start - 5}
        eyebrow="STEP 1 — GARDU INDUK"
        value="500 → 150"
        unit="kV"
        label="Trafo raksasa di gardu induk"
        source="Standar trafo GI PLN"
        position="top"
      />
      <InfoCard
        from={w150.start}
        to={w20.start - 5}
        eyebrow="STEP 2 — DISTRIBUSI"
        value="150 → 20"
        unit="kV"
        label="Tegangan turun ke jaringan distribusi"
        source="Standar distribusi primer PLN"
        position="top"
      />
      <InfoCard
        from={w20.start}
        to={SCENE_END - 5}
        eyebrow="STEP 3 — TRAFO TIANG"
        value="20 → 220"
        unit="V"
        label="Trafo kecil di tiang depan rumahmu"
        body="Tegangan turun ke 220 volt — siap untuk peralatan rumah tangga."
        source="Standar fase-netral PLN"
        position="top"
      />
    </AbsoluteFill>
  );
};
