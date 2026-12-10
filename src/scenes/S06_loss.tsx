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
import { breathe, jitter } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 1461;
const SCENE_END = 1665;

const CABLE_LEN = 10;

export const S06_Loss: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wSemakin = word("semakin");
  const wBocor = word("bocor");
  const wPanas = word("panas");

  // Camera pans from thin cable to thick cable
  const panP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
  });
  const cam = makeCamera({
    position: { x: -3 + 6 * panP, y: 2.2, z: 8 },
    target:   { x: -3 + 6 * panP, y: 0.3, z: 0 },
    fov: 45,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 501 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 502 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 503 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 504 }));


  // Ground
  polys.push(...makePlane(v3(0, -0.5, 0), v3(28, 0, 12), "#EDDEC3", 0));

  // Platforms under each cable
  polys.push(...makeBox(v3(-4, 0.1, 0), v3(2.5, 0.2, 2), "#E8C8A0", 1));
  polys.push(...makeBox(v3(4, 0.1, 0), v3(2.5, 0.2, 2), "#E8C8A0", 1));

  // Left: THIN cable (with fire/loss particles)
  polys.push(...makeBox(v3(-4, 0.6, 0), v3(CABLE_LEN, 0.15, 0.15), "#8B2A1E", 3));
  // Fire particles escaping (jitter)
  for (let i = 0; i < 15; i++) {
    const seed = i * 37;
    const cycle = 60;
    const t = ((g + seed) % cycle) / cycle;
    const xAlong = -4 - CABLE_LEN / 2 + (i / 15) * CABLE_LEN;
    const dirY = i % 2 === 0 ? 1 : -1;
    const px = xAlong + jitter(g + seed, 0.15, i);
    const py = 0.6 + dirY * t * 1.2;
    const alpha = (1 - t) * 0.9;
    if (t < 0.9) {
      // Flame triangle
      const s = 0.08 * (1 - t * 0.5);
      polys.push(...makeCone(v3(px, py, 0.2), s, s * 2, 4, `rgba(228,87,46,${alpha.toFixed(3)})`, 6));
      polys.push(...makeCone(v3(px, py + s * 0.5, 0.2), s * 0.5, s, 4, `rgba(255,220,120,${(alpha * 0.8).toFixed(3)})`, 6));
    }
  }
  // Ember particles
  for (let i = 0; i < 8; i++) {
    const t = ((g * 0.02 + i * 0.3) % 1);
    const px = -4 - CABLE_LEN / 2 + t * CABLE_LEN;
    const py = 0.6 + Math.sin(t * Math.PI) * 0.6 + (1 - t) * 0.3;
    polys.push(...makeBox(v3(px, py, 0.3), v3(0.04, 0.04, 0.04), `rgba(255,180,80,${(1 - t).toFixed(3)})`, 7));
  }

  // Left heat gauge (visual)
  polys.push(...makeBox(v3(-4, 1.5, 0.5), v3(0.4, 0.4, 0.1), "#2A2230", 4));
  polys.push(...makeSphere(v3(-4, 1.5, 0.55), 0.12 * breathe(g, 0.15, 0.1), 3, 6, COLORS.orange, 5));

  // Right: THICK cable (clean, no loss)
  polys.push(...makeBox(v3(4, 0.6, 0), v3(CABLE_LEN, 0.55, 0.55), COLORS.ink, 3));
  // Right flow orbs (smooth, no escape)
  for (let i = 0; i < 8; i++) {
    const px = 4 - CABLE_LEN / 2 + ((g * 0.03 + i * 0.4) % 1) * CABLE_LEN;
    polys.push(...makeSphere(v3(px, 0.6, 0.28), 0.06, 2, 4, "rgba(228,87,46,0.85)", 5));
  }

  // Hero pulses
  const pulseP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const heroX = -9 + 18 * pulseP;
  // Left pulse shrinks (loss)
  if (heroX < 0) {
    const size = 0.18 * (1 - (heroX + 9) / 9 * 0.5);
    polys.push(...makeSphere(v3(heroX, 0.6, 0.3), size, 3, 6, COLORS.orange, 6));
  }
  // Right pulse stays full
  if (heroX > 0) {
    polys.push(...makeSphere(v3(heroX, 0.6, 0.3), 0.18, 3, 6, COLORS.orange, 6));
    polys.push(...makeSphere(v3(heroX, 0.6, 0.3), 0.34, 3, 6, "rgba(228,87,46,0.3)", 6));
  }

  // Boxes/Houses at end of each cable (destination)
  polys.push(...makeBox(v3(-9.5, 0.8, 0), v3(0.8, 0.5, 0.8), "#E8C8A0", 4));
  polys.push(...makeCone(v3(-9.5, 1.05, 0), 0.7, 0.4, 4, COLORS.ink, 5));
  polys.push(...makeBox(v3(9.5, 0.8, 0), v3(0.8, 0.5, 0.8), "#E8C8A0", 4));
  polys.push(...makeCone(v3(9.5, 1.05, 0), 0.7, 0.4, 4, COLORS.ink, 5));

  // Static background: pylons + sky
  for (let i = 0; i < 3; i++) {
    polys.push(...makeBox(v3(-10 + i * 10, 0.9, -4), v3(0.08, 1.8, 0.08), "#3A3042", 2));
  }

  // Emphasis on "bocor"/"panas"
  const emphasis = interpolate(g, [wSemakin.start, wBocor.start, wPanas.end + 20], [0, 0.8, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  if (emphasis > 0.02) {
    polys.push(
      ...makeBox(v3(-4, 0.85, 0), v3(CABLE_LEN + 0.4, 0.7, 0.7), `rgba(228,87,46,${(0.12 * emphasis).toFixed(3)})`, 7)
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={20} spread={14} seed={6} opacity={0.22} />
      <InfoCard
        from={wSemakin.start}
        to={word("bocor").start - 5}
        eyebrow="KENAPA TEGANGAN TINGGI?"
        label="Kabel tipis → energi bocor jadi panas"
        body="Kabel tebal → energi utuh sampai tujuan. Transmisi pakai tegangan tinggi agar arus kecil, sehingga energi tidak terbuang jadi panas di sepanjang perjalanan."
        position="top"
      />

      <InfoCard
        from={word("bocor").start}
        to={SCENE_END - 5}
        eyebrow="ENERGI BOCOR JADI PANAS"
        label="Kabel tipis → energi hilang di sepanjang jalan"
        body="Karena itu transmisi pakai tegangan tinggi: arus kecil, energi tidak terbuang jadi panas."
        position="mid"
      />
    </AbsoluteFill>
  );
};
