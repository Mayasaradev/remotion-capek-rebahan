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
import { breathe, sway, wobble, flicker } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 792;
const SCENE_END = 1113;

const makeRootBranch = (
  startX: number, startY: number, startZ: number,
  endX: number, endY: number, endZ: number,
  thickness: number, color: string, layer: number
): Polygon[] => {
  const dx = endX - startX, dy = endY - startY, dz = endZ - startZ;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const cx = (startX + endX) / 2;
  const cy = (startY + endY) / 2;
  const cz = (startZ + endZ) / 2;
  // Approximate with series of small spheres
  const segs = Math.max(4, Math.round(len * 6));
  const out: Polygon[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const px = startX + dx * t;
    const py = startY + dy * t;
    const pz = startZ + dz * t;
    const thick = thickness * (1 - t * 0.6);
    out.push(...makeSphere(v3(px, py, pz), thick, 3, 6, color, layer));
  }
  void cx; void cy; void cz;
  return out;
};

export const S04_Pipa: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wMengalir = word("mengalir");

  // Pulse flow along main root (left → right)
  const pulseP = interpolate(g, [SCENE_START, SCENE_END - 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ambient breathing of tree
  const treeBreath = breathe(g, 0.02, 0.03);

  const cam = makeCamera({
    position: { x: 0, y: 1.5, z: 6 },
    target:   { x: 0, y: 0.8, z: 0 },
    fov: 45,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 301 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 302 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 303 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 304 }));


  // Ground (grass tone)
  polys.push(...makePlane(v3(0, -0.15, 0), v3(20, 0, 12), "#C8D0A8", 0));
  // Soil cross-section
  polys.push(...makeBox(v3(0, -0.35, 0), v3(20, 0.4, 12), "#7A5A3A", 1));

  // Tree trunk (center back)
  polys.push(...makeCylinder(v3(-2, 0, -3), 0.22 * treeBreath, 1.6, 8, "#3A2A1A", 3));
  // Canopy
  for (let i = 0; i < 3; i++) {
    polys.push(
      ...makeCone(
        v3(-2 + Math.sin(i * 1.5) * 0.15, 1.4 + i * 0.25, -3),
        0.7 - i * 0.12,
        0.7,
        6,
        i % 2 ? "#6A8A5A" : "#7AA06A",
        4
      )
    );
  }

  // Main root tunnel (from tree to right) — the "pipe" of energy
  polys.push(...makeRootBranch(-2, -0.15, -3, 6, -0.15, -3, 0.18, "#6A5A4A", 2));

  // Branch roots going up to houses
  const houses = [
    { x: 0,  z: -3, h: 0.7 },
    { x: 2,  z: -3, h: 0.6 },
    { x: 4,  z: -3, h: 0.65 },
    { x: 6,  z: -3, h: 0.7 },
  ];
  for (const h of houses) {
    polys.push(...makeRootBranch(h.x, -0.15, -3, h.x, 0.0, -3, 0.10, "#6A5A4A", 2));
    // House
    polys.push(...makeBox(v3(h.x, h.h / 2, -3), v3(0.7, h.h, 0.7), "#E8C8A0", 4));
    polys.push(...makeCone(v3(h.x, h.h, -3), 0.55, 0.35, 4, COLORS.ink, 5));
    // Window
    polys.push(...makeBox(v3(h.x, h.h * 0.55, -3 + 0.36), v3(0.18, 0.18, 0.02), "rgba(228,87,46,0.85)", 6));
  }

  // Extra small roots (decoration)
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI;
    const len = 0.8 + Math.sin(i * 1.7) * 0.3;
    polys.push(
      ...makeRootBranch(
        -2 + Math.cos(angle) * len * 0.3,
        -0.15,
        -3 + Math.sin(angle) * len * 0.3,
        -2 + Math.cos(angle) * len,
        -0.15 + Math.sin(i * 2) * 0.05,
        -3 + Math.sin(angle) * len,
        0.06,
        "#A08A6A",
        2
      )
    );
  }

  // Hero pulse traveling along main root
  const heroX = -2 + (6 - -2) * pulseP;
  polys.push(...makeSphere(v3(heroX, -0.15, -3), 0.15 * breathe(g, 0.2, 0.1), 4, 8, COLORS.orange, 6));
  polys.push(...makeSphere(v3(heroX, -0.15, -3), 0.28, 3, 6, "rgba(228,87,46,0.32)", 6));

  // Small sparks along roots (continuous flow)
  for (let i = 0; i < 5; i++) {
    const off = (g * 0.04 + i * 0.2) % 1;
    const px = -2 + 8 * off;
    polys.push(...makeSphere(v3(px, -0.15, -3 + sway(g + i * 5, 0.05, 0.1)), 0.04, 2, 4, `rgba(228,87,46,${0.7 - off * 0.5})`, 6));
  }

  // Sky clouds
  for (let i = 0; i < 3; i++) {
    polys.push(...makeSphere(v3(-4 + i * 3, 2.2, -4), 0.3, 3, 5, "rgba(255,255,255,0.5)", 1));
    polys.push(...makeSphere(v3(-3.6 + i * 3, 2.35, -4.1), 0.22, 3, 5, "rgba(255,255,255,0.4)", 1));
  }

  // Grass tufts (static ambient)
  for (let i = 0; i < 10; i++) {
    const gx = -6 + i * 1.2;
    polys.push(...makeCone(v3(gx, -0.1, -2), 0.08, 0.15 + Math.sin(i * 3) * 0.05, 3, "#7A8E5A", 1));
  }

  // Emphasize "mengalir" — glow burst along root
  const emphasis = interpolate(g, [wMengalir.start, wMengalir.start + 15, wMengalir.end + 20], [0, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  if (emphasis > 0.02) {
    polys.push(
      ...makeBox(v3(2, -0.15, -3), v3(10, 0.28, 0.28), `rgba(228,87,46,${(0.18 * emphasis).toFixed(3)})`, 7)
    );
  }

  // Flicker light effects on windows
  const flick = flicker(g, 0.15, 0.3);

  void flick;

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={22} spread={12} seed={4} opacity={0.28} />
      <InfoCard
        from={wMengalir.start}
        to={SCENE_END - 5}
        eyebrow="ANALOGI"
        label="Listrik mengalir seperti air di akar pohon"
        body="Bukan 'dikirim' seperti paket — melainkan 'mengalir' lewat jaringan yang saling terhubung. Dari sumber, ke setiap rumah."
        position="top"
      />

      <InfoCard
        from={SCENE_START + 40}
        to={word("mengalir").start - 5}
        eyebrow="JARINGAN AKAR"
        label="Setiap rumah terhubung ke akar utama"
        body="Energi mengalir dari sumber besar, lalu bercabang ke setiap rumah — bukan dikirim, tapi mengalir."
        position="mid"
      />
    </AbsoluteFill>
  );
};
