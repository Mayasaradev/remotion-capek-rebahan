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
import { breathe, sway, drift } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 1665;
const SCENE_END = 2025;

const buildArch = (): Polygon[] => {
  // Arch dibuat dari seri kotak kecil menyusun kurva parabolik
  const out: Polygon[] = [];
  const segments = 24;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    // Parabola: x from -5 to 5, y = 4 - (x^2 / 6)
    const x = -5 + 10 * t;
    const y = 4.5 - (x * x) / 6;
    out.push(...makeBox(v3(x, y, 0), v3(0.5, 0.35, 0.5), COLORS.ink, 3));
  }
  return out;
};

export const S07_Gateway: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wGateway   = word("gateway");
  const wMelintasi = word("melintasi");
  const wLaut     = word("laut");

  // Camera slow pan
  const panP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const cam = makeCamera({
    position: { x: -1.5 + 3 * panP + drift(g, 0.4, 0.02), y: 3.5, z: 10 },
    target:   { x: -1 + 2 * panP, y: 2.2, z: 0 },
    fov: 48,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 601 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 602 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 603 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 604 }));


  // Water below (teal with ripples)
  polys.push(...makePlane(v3(0, -2.5, 0), v3(30, 0, 12), COLORS.teal, 0));
  for (let i = 0; i < 8; i++) {
    const wx = -8 + i * 2.5;
    polys.push(...makeBox(v3(wx + sway(g + i * 10, 0.4, 0.03), -2.45, 0), v3(0.5, 0.02, 1.8), "rgba(255,255,255,0.35)", 1));
  }

  // Ground platforms (left + right cliffs)
  polys.push(...makeBox(v3(-6, -1.2, 0), v3(4, 3, 6), "#B0A080", 2));
  polys.push(...makeBox(v3(-6, 0.4, 0), v3(4, 0.3, 6), "#6E6E64", 3));
  polys.push(...makeBox(v3(6, -1.2, 0), v3(4, 3, 6), "#B0A080", 2));
  polys.push(...makeBox(v3(6, 0.4, 0), v3(4, 0.3, 6), "#6E6E64", 3));

  // Arch (main hero)
  polys.push(...buildArch());

  // Tower pads at arch ends
  polys.push(...makeBox(v3(-4.8, 0.7, 0), v3(0.6, 1.4, 0.6), COLORS.ink, 4));
  polys.push(...makeBox(v3(4.8, 0.7, 0), v3(0.6, 1.4, 0.6), COLORS.ink, 4));

  // Energy line at top of arch (wire)
  const wireActive = g >= wGateway.start;
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const x = -5 + 10 * t;
    const y = 4.5 - (x * x) / 6 - 0.3;
    if (i > 0 && i < 24) {
      polys.push(
        ...makeBox(
          v3(x, y, 0.15),
          v3(0.42, 0.06, 0.06),
          wireActive ? "rgba(228,87,46,0.85)" : "rgba(20,32,46,0.55)",
          5
        )
      );
    }
  }

  // Pulse traveling through arch
  const pulseP = interpolate(g, [wGateway.start, wMelintasi.end + 30], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const px = -5 + 10 * pulseP;
  const py = 4.5 - (px * px) / 6 - 0.3;
  if (pulseP > 0.02 && pulseP < 0.98) {
    polys.push(...makeSphere(v3(px, py, 0.2), 0.18 * breathe(g, 0.2, 0.1), 4, 8, COLORS.orange, 6));
    polys.push(...makeSphere(v3(px, py, 0.2), 0.36, 3, 6, "rgba(228,87,46,0.32)", 6));
    // Trail
    for (let i = 1; i <= 5; i++) {
      const tp = Math.max(0, pulseP - i * 0.03);
      const tx = -5 + 10 * tp;
      const ty = 4.5 - (tx * tx) / 6 - 0.3;
      polys.push(...makeSphere(v3(tx, ty, 0.2), 0.05, 2, 4, `rgba(228,87,46,${0.6 - i * 0.1})`, 5));
    }
  }

  // Ships on water
  for (let i = 0; i < 3; i++) {
    const sx = -6 + i * 5 + drift(g, 0.3, 0.02, i);
    polys.push(...makeBox(v3(sx, -2.3, 1), v3(0.5, 0.25, 0.8), "#3A3042", 3));
    polys.push(...makeCone(v3(sx + 0.6, -2.15, 1), 0.1, 0.3, 3, "#E0A030", 3));
  }

  // Trees on cliffs
  for (let i = 0; i < 6; i++) {
    const tx = -7.5 + (i % 3) * 0.7 + (i >= 3 ? 14.3 : 0);
    const tz = -1 + (i % 3) * 1.2;
    polys.push(...makeCylinder(v3(tx, 0.55, tz), 0.06, 0.5, 4, "#7A5A3A", 3));
    polys.push(...makeCone(v3(tx + sway(g + i * 8, 0.04, 0.05), 1.0, tz), 0.35, 0.8, 5, "#6A8A5A", 4));
  }

  // Birds
  for (let i = 0; i < 4; i++) {
    const bx = -3 + i * 2 + drift(g, 0.6, 0.03, i);
    const by = 5 + Math.sin(g * 0.06 + i) * 0.4;
    polys.push(...makeBox(v3(bx - 0.1, by, -1), v3(0.2, 0.03, 0.02), "#3A3042", 2));
    polys.push(...makeBox(v3(bx + 0.1, by, -1), v3(0.2, 0.03, 0.02), "#3A3042", 2));
  }

  // Clouds
  for (let i = 0; i < 3; i++) {
    polys.push(...makeSphere(v3(-6 + i * 4, 5.5, -5), 0.6, 3, 6, "rgba(255,255,255,0.45)", 1));
    polys.push(...makeSphere(v3(-5.4 + i * 4, 5.8, -5.1), 0.45, 3, 5, "rgba(255,255,255,0.35)", 1));
  }

  const showLaut = g >= wLaut.start;

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={26} spread={16} seed={7} opacity={0.22} />
      <InfoCard
        from={wGateway.start}
        to={wMelintasi.start + 40}
        eyebrow="GATEWAY"
        label="Menara = pintu antar kota"
        body="Listrik 'melompat' dari satu menara ke menara lain — melewati lembah, sungai, bahkan laut."
        position="top"
      />
      {showLaut && (
        <InfoCard
          from={wLaut.start}
          to={SCENE_END - 5}
          eyebrow="LINTAS LAUT"
          label="Kabel bawah laut menghubungkan pulau"
          body="Sumatra – Jawa – Bali terhubung kabel laut yang menyalurkan listrik antar pulau."
          position="mid"
        />
      )}
    </AbsoluteFill>
  );
};
