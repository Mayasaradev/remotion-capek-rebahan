import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeCone, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { InfoCard } from "../ui/InfoCard";
import { breathe, sway, drift, wobble } from "../lib/motion";
import { buildAllIslands } from "./indonesia-map";

const SCENE_START = 240;
const SCENE_END = 470;
const MAP_SCALE = 1.4;
const MAP_OFFSET_X = -1;
const MAP_OFFSET_Z = 0;

// Cities on the map (island-local coords, converted with scale/offset)
const CITIES = [
  { name: "Banda Aceh", x: -4.0, z: -2.6, start: true },
  { name: "Medan",      x: -3.2, z: -1.4, start: true },
  { name: "Padang",     x: -3.0, z: 0.4 },
  { name: "Palembang",  x: -2.4, z: 2.0 },
  { name: "Jakarta",    x: -0.7, z: 1.6 },
  { name: "Semarang",   x: 0.4,  z: 1.4 },
  { name: "Surabaya",   x: 1.5,  z: 1.5 },
];

const toWorld = (x: number, z: number) => ({
  x: x * MAP_SCALE + MAP_OFFSET_X,
  z: z * MAP_SCALE + MAP_OFFSET_Z,
});

const buildPalmTree = (x: number, z: number, g: number, seed: number): Polygon[] => {
  const out: Polygon[] = [];
  const swayAmt = sway(g + seed * 20, 0.08, 0.06, seed);
  out.push(...makeBox(v3(x, 0.15, z), v3(0.05, 0.3, 0.05), "#7A5A3A", 3));
  // 3 fronds swinging
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + swayAmt;
    out.push(
      ...makeBox(
        v3(x + Math.cos(a) * 0.15, 0.35, z + Math.sin(a) * 0.15),
        v3(0.22, 0.04, 0.04),
        "#6A8A5A",
        3
      )
    );
  }
  return out;
};

export const S02_SatuDetik: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wKurang = word("kurang");
  const wDetik  = word("detik");

  // Pulse journey: Aceh → Surabaya
  const pulseP = interpolate(g, [SCENE_START + 20, wDetik.start], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Camera drift + slow zoom
  const zoomP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camBase = makeCamera({
    position: { x: drift(g, 0.15, 0.02), y: 6.5 - zoomP * 0.8, z: 8.5 - zoomP * 1.2 },
    target:   { x: 0 + drift(g, 0.1, 0.015, 2), y: 0, z: 0 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // Ocean
  polys.push(...makePlane(v3(0, -0.05, 0), v3(40, 0, 20), COLORS.teal, 0));

  // Islands
  polys.push(...buildAllIslands(MAP_SCALE, MAP_OFFSET_X, MAP_OFFSET_Z, 0.02, `rgba(20,32,46,0.85)`, 2));

  // Mountains on Sumatra
  const mtnWorld = [
    { x: -3.5, z: -1.8 }, { x: -3.0, z: 0.0 }, { x: -2.6, z: 1.5 },
    { x: -2.2, z: 2.4 },
  ];
  for (const m of mtnWorld) {
    const w = toWorld(m.x, m.z);
    const h = 0.5 + (Math.sin(w.x * 7 + w.z * 11) + 1) * 0.25;
    polys.push(...makeCone(v3(w.x, 0.05, w.z), 0.22, h, 6, "#9A8A70", 3));
  }

  // Palm trees scattered
  const palms = [
    { x: -2.8, z: -1.0 }, { x: -2.5, z: 0.8 }, { x: -1.6, z: 1.4 },
    { x: 0.3, z: 1.7 }, { x: 1.2, z: 1.8 }, { x: -3.8, z: -0.5 },
  ];
  palms.forEach((p, i) => {
    const w = toWorld(p.x, p.z);
    polys.push(...buildPalmTree(w.x, w.z, g, i));
  });

  // City nodes
  CITIES.forEach((c) => {
    const w = toWorld(c.x, c.z);
    const cityLit = interpolate(g, [SCENE_START + 15, SCENE_START + 40], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    polys.push(...makeSphere(v3(w.x, 0.12, w.z), 0.08, 3, 5, `rgba(228,87,46,${(0.85 * cityLit).toFixed(3)})`, 4));
    const pulse = 0.5 + 0.5 * Math.sin(g * 0.08 + c.x);
    polys.push(
      ...makeSphere(v3(w.x, 0.12, w.z), 0.14 + 0.06 * pulse, 3, 5,
        `rgba(228,87,46,${(0.28 * cityLit * (1 - pulse)).toFixed(3)})`, 4)
    );
  });

  // Connection path (dotted, from Aceh → Surabaya)
  for (let i = 0; i < CITIES.length - 1; i++) {
    const a = toWorld(CITIES[i].x, CITIES[i].z);
    const b = toWorld(CITIES[i + 1].x, CITIES[i + 1].z);
    const segs = 8;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      polys.push(
        ...makeBox(
          v3(a.x + (b.x - a.x) * t, 0.06, a.z + (b.z - a.z) * t),
          v3(0.05, 0.02, 0.05),
          "rgba(228,87,46,0.65)",
          4
        )
      );
    }
  }

  // Hero pulse traveling Aceh → Surabaya
  const startC = toWorld(CITIES[0].x, CITIES[0].z);
  const endC   = toWorld(CITIES[CITIES.length - 1].x, CITIES[CITIES.length - 1].z);
  const pulseX = startC.x + (endC.x - startC.x) * pulseP;
  const pulseZ = startC.z + (endC.z - startC.z) * pulseP;
  const pulseY = 0.25 + sway(g, 0.04, 0.1);

  polys.push(...makeSphere(v3(pulseX, pulseY, pulseZ), 0.18 * breathe(g, 0.15, 0.1), 4, 8, COLORS.orange, 6));
  polys.push(...makeSphere(v3(pulseX, pulseY, pulseZ), 0.34, 3, 6, "rgba(228,87,46,0.32)", 6));

  // Trail beads behind pulse
  for (let i = 1; i <= 8; i++) {
    const tp = Math.max(0, pulseP - i * 0.02);
    const tx = startC.x + (endC.x - startC.x) * tp;
    const tz = startC.z + (endC.z - startC.z) * tp;
    polys.push(
      ...makeSphere(v3(tx, 0.18, tz), 0.06 * (1 - i / 10), 2, 4, `rgba(228,87,46,${0.6 - i * 0.06})`, 5)
    );
  }

  // Flash when arrives
  const flashP = interpolate(g, [wDetik.start, wDetik.start + 10, wDetik.start + 30], [0, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  if (flashP > 0.02) {
    polys.push(...makeSphere(v3(endC.x, 0.25, endC.z), 0.4 + 1.5 * flashP, 4, 8, `rgba(228,87,46,${(0.5 * flashP).toFixed(3)})`, 7));
  }

  // Clouds (ambient, slow drift)
  for (let i = 0; i < 4; i++) {
    const cx = -4 + i * 2.2 + drift(g, 0.3, 0.008, i);
    const cz = -3 + i * 0.5;
    polys.push(...makeSphere(v3(cx, 1.2, cz), 0.25, 3, 5, "rgba(255,255,255,0.55)", 1));
    polys.push(...makeSphere(v3(cx + 0.2, 1.35, cz + 0.1), 0.2, 3, 5, "rgba(255,255,255,0.45)", 1));
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={camBase} />
      <AmbientLayer camera={camBase} count={28} spread={16} seed={2} opacity={0.25} />
      <InfoCard
        from={word("kurang").start}
        to={SCENE_END - 5}
        eyebrow="WAKTU TEMPUH"
        value="< 1"
        unit="DETIK"
        label="Dari PLTA di hutan sampai ke rumahmu"
        source="Fisika jaringan transmisi (gelombang elektromagnetik ≈ kecepatan cahaya)"
        position="top"
      />

      <InfoCard
        from={SCENE_START + 30}
        to={word("kurang").start - 5}
        eyebrow="PERJALANAN · RIBUAN KM"
        label="Dari PLTA di hutan → rumahmu"
        body="Melewati gunung, sungai, dan garis pantai — sebelum sampai dalam waktu kurang dari satu detik."
        position="mid"
      />
    </AbsoluteFill>
  );
};
