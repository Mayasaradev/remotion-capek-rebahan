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
import { breathe, sway, drift, flicker } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 2634;
const SCENE_END = 3138;

const buildHouse = (cx: number, w: number, h: number, d: number): Polygon[] => {
  const out: Polygon[] = [];
  out.push(...makeBox(v3(cx, h / 2, 0), v3(w, h, d), "#E8C8A0", 2));
  // Atap
  out.push(...makeCone(v3(cx, h, 0), w * 0.75, h * 0.55, 4, COLORS.ink, 3));
  // 4 jendela
  for (const [dx, dz] of [[-w*0.3, d/2+0.01], [w*0.3, d/2+0.01], [-w*0.3, -d/2-0.01], [w*0.3, -d/2-0.01]]) {
    out.push(...makeBox(v3(cx + dx, h * 0.55, dz), v3(0.35, 0.35, 0.02), "rgba(228,87,46,0.75)", 4));
  }
  // Pintu
  out.push(...makeBox(v3(cx, h * 0.3, d/2+0.01), v3(0.35, h * 0.55, 0.02), "#2A2230", 4));
  return out;
};

export const S10_220v: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wPLN = word("PLN");
  const w220 = word("220");
  const wSiap = word("Siap");
  const wTV = word("TV");

  const litP = interpolate(g, [w220.start, w220.start + 18], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });

  // Camera slow pull-back
  const pullP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
  });
  const cam = makeCamera({
    position: { x: 1.0 + pullP * 2, y: 3.0 + pullP * 1.0, z: 8 + pullP * 2 },
    target:   { x: 0.5, y: 1.2, z: 0 },
    fov: 48,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 901 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 902 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 903 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 904 }));


  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(30, 0, 16), "#EDDEC3", 0));

  // Jalan di depan
  polys.push(...makePlane(v3(0, 0.01, 2.5), v3(20, 0, 1.5), "#2A2230", 1));
  for (let i = 0; i < 6; i++) {
    polys.push(...makeBox(v3(-9 + i * 3.5, 0.02, 2.5), v3(1.2, 0.03, 0.1), "#FFFFFF", 2));
  }

  // Tiang PLN (kiri depan)
  const poleX = -3.2;
  polys.push(...makeCylinder(v3(poleX, 0, 1.2), 0.1, 4.5, 6, "#B0A080", 3));
  polys.push(...makeBox(v3(poleX, 4.0, 1.2), v3(2.0, 0.1, 0.1), "#B0A080", 3));
  polys.push(...makeBox(v3(poleX, 4.4, 1.2), v3(2.4, 0.1, 0.1), "#B0A080", 3));
  // Trafo kecil di tiang
  polys.push(...makeBox(v3(poleX + 0.5, 3.2, 1.2), v3(0.55, 0.75, 0.45), COLORS.ink, 4));
  polys.push(...makeBox(v3(poleX + 0.5, 3.35, 1.43), v3(0.35, 0.2, 0.02), COLORS.orange, 5));
  // Insulator
  for (let i = 0; i < 3; i++) {
    polys.push(...makeCylinder(v3(poleX - 0.8 + i * 0.8, 4.5, 1.2), 0.05, 0.25, 4, "#DDDDDD", 4));
  }

  // Kabel turun dari tiang ke rumah
  for (let i = 0; i < 12; i++) {
    const t = i / 12;
    const cx = poleX + (2.0 - poleX) * t;
    const cy = 4.0 - 2.0 * t;
    polys.push(...makeBox(v3(cx, cy, 1.2), v3(0.06, 0.05, 0.05), "rgba(20,32,46,0.7)", 3));
  }

  // Rumah utama (kanan)
  polys.push(...buildHouse(2.0, 3.2, 2.2, 2.4));

  // Rumah tetangga (belakang kiri & kanan)
  polys.push(...buildHouse(-6.0, 2.4, 1.8, 2.0));
  polys.push(...buildHouse(7.0, 2.2, 1.6, 1.8));

  // Alat elektronik: TV di dalam jendela rumah utama
  const tvX = 2.0 - 3.2 * 0.3;
  polys.push(...makeBox(v3(tvX, 1.2, 1.21), v3(0.5, 0.35, 0.02), "#15111A", 5));
  if (litP > 0.01) {
    // TV screen glow
    polys.push(...makeBox(v3(tvX, 1.2, 1.22), v3(0.44, 0.3, 0.01), `rgba(228,87,46,${(0.85 * litP).toFixed(3)})`, 6));
    // TV flicker overlay
    const tvFlick = flicker(g, 0.15, 0.3);
    polys.push(...makeBox(v3(tvX, 1.2, 1.23), v3(0.38, 0.22, 0.005), `rgba(255,220,120,${(0.4 * tvFlick * litP).toFixed(3)})`, 6));
  }

  // Kulkas (samping rumah)
  const fridgeX = 2.0 + 2.2;
  polys.push(...makeBox(v3(fridgeX, 1.2, 0), v3(0.9, 2.0, 1.0), "#EDDEC3", 4));
  polys.push(...makeBox(v3(fridgeX, 1.2, 0.51), v3(0.1, 0.6, 0.02), "#B0A080", 4));
  if (litP > 0.01) {
    polys.push(...makeBox(v3(fridgeX, 1.2, 0.52), v3(0.85, 1.9, 0.01), `rgba(228,87,46,${(0.28 * litP).toFixed(3)})`, 5));
    // Lamp in fridge door
    polys.push(...makeSphere(v3(fridgeX + 0.3, 1.7, 0.53), 0.06, 2, 4, `rgba(255,220,120,${(0.85 * litP).toFixed(3)})`, 6));
  }

  // Charger HP di meja kecil
  const hpX = 2.0 - 2.2;
  polys.push(...makeBox(v3(hpX, 0.3, 0.8), v3(0.8, 0.6, 0.5), "#B0A080", 4));
  if (litP > 0.01) {
    polys.push(...makeBox(v3(hpX, 0.65, 0.8), v3(0.3, 0.35, 0.04), `rgba(228,87,46,${(0.9 * litP).toFixed(3)})`, 5));
    // Cable to wall
    polys.push(...makeBox(v3(hpX + 0.5, 0.3, 0.8), v3(0.5, 0.03, 0.03), "rgba(20,32,46,0.8)", 5));
  }

  // Lampu jalan (3 posts)
  for (let i = 0; i < 3; i++) {
    const lx = -8 + i * 6;
    polys.push(...makeCylinder(v3(lx, 0, 2.8), 0.06, 2.2, 5, "#3A3042", 3));
    polys.push(...makeSphere(v3(lx, 2.25, 2.8), 0.12, 3, 5, COLORS.orange, 5));
    polys.push(...makeSphere(v3(lx, 2.25, 2.8), 0.28, 3, 5, "rgba(228,87,46,0.25)", 5));
  }

  // Pohon-pohon
  for (let i = 0; i < 5; i++) {
    const tx = -5 + i * 2.5;
    const tz = -2.5;
    polys.push(...makeCylinder(v3(tx, 0, tz), 0.1, 0.8, 5, "#7A5A3A", 3));
    const swayAmt = sway(g + i * 15, 0.04, 0.05, i);
    polys.push(...makeCone(v3(tx + swayAmt, 0.9, tz), 0.55, 1.2, 5, "#6A8A5A", 4));
    polys.push(...makeCone(v3(tx + swayAmt, 1.4, tz), 0.4, 0.9, 5, "#7AA06A", 4));
  }

  // Mobil parkir di jalan
  polys.push(...makeBox(v3(-1.5, 0.3, 2.5), v3(1.2, 0.5, 0.6), "#3A6A8F", 4));
  polys.push(...makeBox(v3(-1.5, 0.55, 2.5), v3(0.8, 0.2, 0.55), "#3E6E9F", 5));
  polys.push(...makeSphere(v3(-2.0, 0.2, 2.5), 0.12, 3, 5, "#1A1420", 5));
  polys.push(...makeSphere(v3(-1.0, 0.2, 2.5), 0.12, 3, 5, "#1A1420", 5));

  // Kabel listrik menyala (aliran oranye dari tiang ke rumah)
  if (litP > 0.1) {
    for (let i = 0; i < 15; i++) {
      const t = (i / 15 + g * 0.01) % 1;
      const cx = poleX + (2.0 - poleX) * t;
      const cy = 4.0 - 2.0 * t + Math.sin(g * 0.1 + i) * 0.02;
      polys.push(...makeSphere(v3(cx, cy, 1.2), 0.05, 2, 4, `rgba(228,87,46,${(0.7 * litP).toFixed(3)})`, 6));
    }
  }

  // Ambient: motor/mobil lewat
  for (let i = 0; i < 2; i++) {
    const vx = -10 + ((g * 0.1 + i * 20) % 20);
    polys.push(...makeBox(v3(vx, 0.25, 3.0), v3(0.6, 0.3, 0.4), i ? "#B84A3A" : "#3A3042", 4));
  }

  // Ambient layer
  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={26} spread={16} seed={10} opacity={0.22} />

      <InfoCard
        from={wPLN.start}
        to={w220.start - 3}
        eyebrow="TRAFO TIANG"
        label="Trafo kecil di tiang PLN depan rumahmu"
        body="Menurunkan tegangan dari 20.000 volt ke 220 volt."
        source="PLN — trafo distribusi"
        position="top"
      />
      <InfoCard
        from={w220.start}
        to={wSiap.start + 5}
        eyebrow="TEGANGAN RUMAH"
        value="220"
        unit="V"
        label="Siap untuk semua peralatan rumah tangga"
        source="Standar fase-netral PLN"
        position="mid"
      />
      <InfoCard
        from={wTV.start}
        to={SCENE_END - 5}
        eyebrow="YANG BISA KAMU PAKAI"
        label="TV · kulkas · charger HP"
        body="Semua alat rumah tangga berjalan pada 220 volt — fase-netral dari jaringan distribusi."
        position="top"
      />
    </AbsoluteFill>
  );
};
