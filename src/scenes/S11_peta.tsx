import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera } from "../engine/camera";
import { makeSphere, makeBox, makePlane, makeCone } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { InfoCard } from "../ui/InfoCard";
import { drift, breathe, pulse } from "../lib/motion";
import { buildAllIslands } from "./indonesia-map";

const SCENE_START = 3156;
const SCENE_END = 3564;

const MAP_SCALE = 1.35;
const MAP_OFFSET_X = -1;
const MAP_OFFSET_Z = 0;

const toWorld = (x: number, z: number) => ({
  x: x * MAP_SCALE + MAP_OFFSET_X,
  z: z * MAP_SCALE + MAP_OFFSET_Z,
});

// Kota-kota besar di tiap pulau (island coords)
const CITIES = [
  { name: "Banda Aceh", x: -4.2, z: -3.0, island: "Sumatra", delay: 0 },
  { name: "Medan",      x: -3.2, z: -1.5, island: "Sumatra", delay: 3 },
  { name: "Padang",     x: -3.0, z: 0.4,  island: "Sumatra", delay: 6 },
  { name: "Palembang",  x: -2.4, z: 2.2,  island: "Sumatra", delay: 9 },
  { name: "Jakarta",    x: -0.7, z: 1.6,  island: "Jawa",    delay: 2 },
  { name: "Semarang",   x: 0.4,  z: 1.4,  island: "Jawa",    delay: 5 },
  { name: "Surabaya",   x: 1.6,  z: 1.5,  island: "Jawa",    delay: 8 },
  { name: "Pontianak",  x: 2.4,  z: 0.4,  island: "Kalimantan", delay: 4 },
  { name: "Balikpapan", x: 4.0,  z: 1.4,  island: "Kalimantan", delay: 7 },
  { name: "Makassar",   x: 5.4,  z: 1.2,  island: "Sulawesi", delay: 3 },
  { name: "Jayapura",   x: 8.2,  z: -0.8, island: "Papua",     delay: 6 },
];

// Connections antar kota besar (bukan semua, hanya backbone)
const CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4],  // Sumatra → Jawa
  [4, 5], [5, 6],                   // Jawa transit
  [4, 7], [7, 8],                   // Jawa → Kalimantan
  [6, 9],                            // Jawa → Sulawesi
  [9, 10],                           // Sulawesi → Papua
];

const ISLAND_LABELS: Array<{ name: string; x: number; z: number; scale: number }> = [
  { name: "SUMATRA",   x: -3.0, z: -3.5, scale: 1 },
  { name: "JAWA",      x: 0.5,  z: 2.8,  scale: 1 },
  { name: "KALIMANTAN", x: 3.3, z: -2.0, scale: 1 },
  { name: "SULAWESI",  x: 5.6,  z: -1.5, scale: 1 },
  { name: "PAPUA",     x: 8.0,  z: -2.5, scale: 1 },
];

export const S11_Peta: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wPulau = word("Pulau");
  const wJawa = word("Jawa");
  const w500 = word("500");
  const wGardu = word("gardu");
  const wSumatra = word("Sumatra");

  // Map reveal
  const mapReveal = interpolate(g, [SCENE_START, SCENE_START + 30], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });

  // Camera slow pull-back + drift
  const pushP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
  });
  const cam = makeCamera({
    position: {
      x: drift(g, 0.2, 0.015),
      y: 7.5 - pushP * 1.8,
      z: 10 + pushP * 2,
    },
    target: { x: 0 + drift(g, 0.15, 0.01, 3), y: 0, z: 1 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // Ocean with subtle waves (ambient texture)
  polys.push(...makePlane(v3(0, -0.08, 1), v3(40, 0, 20), COLORS.teal, 0));
  for (let i = 0; i < 12; i++) {
    const wx = -10 + (i % 6) * 3.5;
    const wz = -2 + Math.floor(i / 6) * 4;
    polys.push(...makeBox(v3(wx + drift(g, 0.3, 0.02, i), -0.06, wz), v3(0.6, 0.02, 0.1), "rgba(255,255,255,0.28)", 1));
  }

  // Islands
  polys.push(...buildAllIslands(
    MAP_SCALE, MAP_OFFSET_X, MAP_OFFSET_Z, 0.02,
    `rgba(20,32,46,${(0.85 * mapReveal).toFixed(3)})`, 2
  ));

  // Mountain ranges on islands (cones on land)
  const mountains = [
    { island: "Sumatra", x: -3.4, z: -1.5, h: 0.5 },
    { island: "Sumatra", x: -2.8, z: 0.8,  h: 0.45 },
    { island: "Sumatra", x: -2.5, z: 2.0,  h: 0.4 },
    { island: "Jawa", x: -0.2, z: 1.3, h: 0.35 },
    { island: "Jawa", x: 0.8, z: 1.4, h: 0.4 },
    { island: "Jawa", x: 1.4, z: 1.5, h: 0.35 },
    { island: "Kalimantan", x: 3.0, z: 0.5, h: 0.4 },
    { island: "Sulawesi", x: 5.6, z: 1.0, h: 0.4 },
    { island: "Papua", x: 8.2, z: -0.5, h: 0.6 },
  ];
  for (const m of mountains) {
    const w = toWorld(m.x, m.z);
    polys.push(...makeCone(v3(w.x, 0.05, w.z), 0.2, m.h, 5, "#9A8A70", 3));
  }

  // Grid connections (animated dots along paths)
  CONNECTIONS.forEach(([a, b]) => {
    const ca = CITIES[a], cb = CITIES[b];
    const wa = toWorld(ca.x, ca.z);
    const wb = toWorld(cb.x, cb.z);
    const segs = 12;
    const delayA = Math.max(ca.delay, cb.delay) * 8;
    const lineAlpha = interpolate(g, [SCENE_START + delayA, SCENE_START + delayA + 20], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      polys.push(
        ...makeBox(
          v3(wa.x + (wb.x - wa.x) * t, 0.06, wa.z + (wb.z - wa.z) * t),
          v3(0.05, 0.02, 0.05),
          `rgba(228,87,46,${(0.55 * lineAlpha).toFixed(3)})`,
          4
        )
      );
    }
  });

  // Cities — staggered appearance
  CITIES.forEach((c, i) => {
    const w = toWorld(c.x, c.z);
    const lit = interpolate(
      g,
      [SCENE_START + c.delay * 8, SCENE_START + c.delay * 8 + 15],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    if (lit <= 0.01) return;

    // Pulse
    const pulseValue = pulse(g + i * 20, 0.3, 0.06);
    polys.push(...makeSphere(v3(w.x, 0.12, w.z), 0.1, 3, 5, `rgba(228,87,46,${(0.9 * lit).toFixed(3)})`, 5));
    polys.push(
      ...makeSphere(v3(w.x, 0.12, w.z), 0.2 + 0.08 * pulseValue, 3, 5,
        `rgba(228,87,46,${(0.32 * lit * (1 - pulseValue)).toFixed(3)})`, 5)
    );

    // If it's a highlight city (Jakarta, Surabaya, Makassar), add a bigger ring
    if (i === 4 || i === 6 || i === 9) {
      const ringP = interpolate(g, [SCENE_START + c.delay * 8 + 10, SCENE_START + c.delay * 8 + 30], [0, 1], {
        extrapolateLeft: "clamp", extrapolateRight: "clamp",
      });
      for (let r = 0; r < 8; r++) {
        const a = (r / 8) * Math.PI * 2;
        polys.push(
          ...makeSphere(
            v3(w.x + Math.cos(a) * 0.35 * ringP, 0.15, w.z + Math.sin(a) * 0.35 * ringP),
            0.03, 2, 4, `rgba(228,87,46,${(0.7 * ringP).toFixed(3)})`, 5
          )
        );
      }
    }
  });

  // Sumatra highlight when "Sumatra" spoken
  const sumatraLit = interpolate(g, [wSumatra.start, wSumatra.start + 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  if (sumatraLit > 0.02) {
    // Outline glow around Sumatra
    const sIsland = toWorld(-3.0, -0.5);
    polys.push(...makeSphere(v3(sIsland.x, 0.05, sIsland.z), 2.0 * sumatraLit, 3, 6, `rgba(228,87,46,${(0.15 * sumatraLit).toFixed(3)})`, 3));
  }

  // Ambient: boat/ship moving
  for (let i = 0; i < 2; i++) {
    const shipX = -8 + ((g * 0.05 + i * 20) % 16);
    const shipZ = 4 + i * 2;
    polys.push(...makeBox(v3(shipX, -0.05, shipZ), v3(0.4, 0.15, 0.6), "#3A3042", 3));
    polys.push(...makeCone(v3(shipX + 0.4, 0.05, shipZ), 0.08, 0.2, 3, "#E0A030", 3));
  }

  // Clouds drifting
  for (let i = 0; i < 4; i++) {
    const cx = -8 + i * 5 + drift(g, 0.5, 0.008, i);
    polys.push(...makeSphere(v3(cx, 5.5, -6), 0.6, 3, 6, "rgba(255,255,255,0.5)", 1));
    polys.push(...makeSphere(v3(cx + 0.4, 5.8, -6.1), 0.45, 3, 5, "rgba(255,255,255,0.4)", 1));
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={30} spread={20} seed={11} opacity={0.22} />

      {/* Island labels — HTML overlays */}
      {ISLAND_LABELS.map((label, i) => {
        const labelAlpha = interpolate(
          g,
          [SCENE_START + 20 + i * 4, SCENE_START + 35 + i * 4],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${50 + (label.x / 10) * 35}%`,
              top: `${50 + (label.z / 10) * 35}%`,
              transform: "translate(-50%, -50%)",
              color: COLORS.ink,
              fontFamily: "Fira Sans",
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "0.3em",
              opacity: labelAlpha * 0.7,
              pointerEvents: "none",
            }}
          >
            {label.name}
          </div>
        );
      })}

      <InfoCard
        from={wPulau.start}
        to={w500.start}
        eyebrow="SKALA NASIONAL"
        label="Pulau Jawa saja — lebih dari 500 gardu induk"
        body="Setiap gardu induk adalah simpul jaringan yang menyuplai ribuan rumah."
        position="top"
      />
      <InfoCard
        from={w500.start}
        to={wSumatra.start}
        eyebrow="GARDU INDUK · JAWA"
        value="500+"
        label="Simpul distribusi di seluruh Jawa"
        body="Tersambung oleh puluhan ribu kilometer kabel transmisi."
        source="PLN Statistik"
        position="mid"
      />
      <InfoCard
        from={wSumatra.start}
        to={SCENE_END - 5}
        eyebrow="SUMATRA · KALIMANTAN · SULAWESI"
        label="Setiap pulau punya jaringan raksasa sendiri"
        body="Sumatra, Kalimantan, Sulawesi — semua terhubung dalam grid nasional."
        position="top"
      />
    </AbsoluteFill>
  );
};
