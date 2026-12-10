import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera } from "../engine/camera";
import { makeSphere, makeBox, makePlane, makeCone, makeCylinder } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { EndCard } from "../ui/EndCard";
import { InfoCard } from "../ui/InfoCard";
import { drift, breathe, pulse, sway } from "../lib/motion";
import { buildAllIslands } from "./indonesia-map";

const SCENE_START = 4212;
const SCENE_END = 4971;

const MAP_SCALE = 1.35;
const MAP_OFFSET_X = -1;
const MAP_OFFSET_Z = 0;

const NODES = [
  { x: -4.0, z: -2.6 },
  { x: -3.2, z: -1.4 },
  { x: -2.8, z: 0.4 },
  { x: -2.4, z: 2.0 },
  { x: -0.7, z: 1.6 },
  { x: 0.4,  z: 1.4 },
  { x: 1.6,  z: 1.5 },
  { x: 2.4,  z: 0.4 },
  { x: 4.0,  z: 1.4 },
  { x: 5.4,  z: 1.2 },
  { x: 8.2,  z: -0.8 },
];

const toWorld = (x: number, z: number) => ({
  x: x * MAP_SCALE + MAP_OFFSET_X,
  z: z * MAP_SCALE + MAP_OFFSET_Z,
});

const CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
  [4, 7], [7, 8], [6, 9], [9, 10],
];

export const S13_Penutup: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wSaklar = word("saklar");
  const wIngat = word("ingat");
  const wRibuan = word("ribuan");
  const wTombol = word("tombol");
  const wTinggal = word("tinggal");

  // === PHASE 1 (start → saklar): saklar close-up ===
  // === PHASE 2 (saklar → ingat): pull back ke jaringan ===
  // === PHASE 3 (ingat → tombol): jaringan berdenyut ===
  // === PHASE 4 (tombol → tinggal): peta penuh ===
  // === PHASE 5 (tinggal → end): EndCard ===

  const phase2P = interpolate(g, [wSaklar.start, wIngat.start], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
  });
  const phase4P = interpolate(g, [wTombol.start, wTinggal.start], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
  });

  const totalPullP = Math.max(phase2P * 0.6, phase2P * 0.6 + phase4P * 0.4);

  // Saklar alpha
  const saklarAlpha = interpolate(g, [SCENE_START, wSaklar.end + 20], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Map alpha
  const mapAlpha = interpolate(g, [wSaklar.end + 10, wIngat.start + 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Camera path
  const camNear = makeCamera({
    position: { x: 0, y: 0.75, z: 1.0 },
    target:   { x: 0, y: 0.65, z: 0 },
    fov: 40,
  });
  const camFar = makeCamera({
    position: { x: 0, y: 7.5, z: 10 },
    target:   { x: 0, y: 0, z: 1 },
    fov: 50,
  });
  const camBase = {
    ...camNear,
    position: {
      x: camNear.position.x + (camFar.position.x - camNear.position.x) * totalPullP + drift(g, 0.2, 0.015),
      y: camNear.position.y + (camFar.position.y - camNear.position.y) * totalPullP,
      z: camNear.position.z + (camFar.position.z - camNear.position.z) * totalPullP,
    },
    target: {
      x: camNear.target.x + (camFar.target.x - camNear.target.x) * totalPullP,
      y: camNear.target.y + (camFar.target.y - camNear.target.y) * totalPullP,
      z: camNear.target.z + (camFar.target.z - camNear.target.z) * totalPullP,
    },
  };

  const polys: Polygon[] = [];

  // Ocean base
  polys.push(...makePlane(v3(0, -0.1, 1), v3(40, 0, 20), COLORS.teal, 0));

  // === SAKLAR CLOSE-UP (phase 1) ===
  if (saklarAlpha > 0.01) {
    // Wall
    polys.push(
      ...makeBox(v3(0, 0.65, -0.35), v3(2.4, 1.6, 0.1),
        `rgba(20,32,46,${(0.06 * saklarAlpha).toFixed(3)})`, 1)
    );
    // Wall texture (subtle dots)
    for (let i = 0; i < 20; i++) {
      const wx = -1.0 + (i % 5) * 0.5;
      const wy = 0.2 + Math.floor(i / 5) * 0.35;
      polys.push(
        ...makeBox(v3(wx, wy, -0.29), v3(0.03, 0.03, 0.01),
          `rgba(20,32,46,${(0.12 * saklarAlpha).toFixed(3)})`, 1)
      );
    }
    // Switch plate (rounded box)
    polys.push(
      ...makeBox(v3(0, 0.65, 0), v3(0.7, 1.05, 0.06),
        `rgba(220,214,200,${saklarAlpha.toFixed(3)})`, 3)
    );
    // Plate border
    polys.push(
      ...makeBox(v3(0, 0.65, 0.04), v3(0.75, 1.1, 0.02),
        `rgba(20,32,46,${(0.15 * saklarAlpha).toFixed(3)})`, 2)
    );
    // Switch toggle
    polys.push(
      ...makeBox(v3(0, 0.75, 0.06), v3(0.28, 0.5, 0.03),
        `rgba(245,240,230,${saklarAlpha.toFixed(3)})`, 4)
    );
    polys.push(
      ...makeBox(v3(0, 0.75, 0.08), v3(0.26, 0.48, 0.02),
        `rgba(228,87,46,${(0.7 * saklarAlpha).toFixed(3)})`, 5)
    );
    // LED indicator
    polys.push(
      ...makeSphere(v3(0.22, 0.4, 0.05), 0.06,
        3, 6, `rgba(228,87,46,${saklarAlpha.toFixed(3)})`, 5)
    );
    // Glow behind
    const glowOn = interpolate(g, [SCENE_START + 8, wSaklar.start - 5], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    polys.push(
      ...makeSphere(v3(0, 0.75, 0.1), 0.7 + 0.4 * glowOn, 4, 8,
        `rgba(228,87,46,${(0.28 * glowOn * saklarAlpha).toFixed(3)})`, 6)
    );
    // Fingers approaching (simple box representing hand)
    const handIn = interpolate(g, [SCENE_START, wSaklar.start - 20], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    if (handIn > 0.02) {
      const handZ = 1.5 - handIn * 1.4;
      polys.push(
        ...makeBox(v3(0.15, 0.75, handZ), v3(0.3, 0.15, 0.5),
          `rgba(220,180,150,${(0.85 * saklarAlpha).toFixed(3)})`, 7)
      );
      polys.push(
        ...makeBox(v3(0.05, 0.75, handZ - 0.15), v3(0.12, 0.12, 0.15),
          `rgba(220,180,150,${(0.85 * saklarAlpha).toFixed(3)})`, 7)
      );
    }
  }

  // === MAP (phase 2+) ===
  if (mapAlpha > 0.02) {
    polys.push(...buildAllIslands(MAP_SCALE, MAP_OFFSET_X, MAP_OFFSET_Z, 0, `rgba(20,32,46,${(0.85 * mapAlpha).toFixed(3)})`, 2));

    // Nodes
    NODES.forEach((n, i) => {
      const w = toWorld(n.x, n.z);
      const pulseVal = pulse(g + i * 15, 0.3, 0.08);
      polys.push(
        ...makeSphere(v3(w.x, 0.12, w.z), 0.1, 3, 5,
          `rgba(228,87,46,${(0.9 * mapAlpha).toFixed(3)})`, 4)
      );
      polys.push(
        ...makeSphere(v3(w.x, 0.12, w.z), 0.2 + 0.08 * pulseVal, 3, 5,
          `rgba(228,87,46,${(0.32 * mapAlpha * (1 - pulseVal)).toFixed(3)})`, 4)
      );
    });

    // Connections
    CONNECTIONS.forEach(([a, b]) => {
      const wa = toWorld(NODES[a].x, NODES[a].z);
      const wb = toWorld(NODES[b].x, NODES[b].z);
      const segs = 10;
      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        polys.push(
          ...makeBox(
            v3(wa.x + (wb.x - wa.x) * t, 0.05, wa.z + (wb.z - wa.z) * t),
            v3(0.05, 0.02, 0.05),
            `rgba(228,87,46,${(0.55 * mapAlpha).toFixed(3)})`,
            3
          )
        );
      }
    });

    // Hero pulse traveling from Papua back to Aceh (the "return journey")
    const returnP = interpolate(g, [wIngat.start, wTombol.end], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    const heroIdx = Math.floor((1 - returnP) * (NODES.length - 1));
    const heroT = ((1 - returnP) * (NODES.length - 1)) % 1;
    const heroFrom = NODES[Math.min(heroIdx, NODES.length - 1)];
    const heroTo = NODES[Math.min(heroIdx + 1, NODES.length - 1)];
    const hx = toWorld(heroFrom.x, heroFrom.z).x + (toWorld(heroTo.x, heroTo.z).x - toWorld(heroFrom.x, heroFrom.z).x) * heroT;
    const hz = toWorld(heroFrom.z === undefined ? 0 : heroFrom.x, heroFrom.z).z;
    // fallback
    const heroWorldX = toWorld(heroFrom.x, heroFrom.z).x + (toWorld(heroTo.x, heroTo.z).x - toWorld(heroFrom.x, heroFrom.z).x) * heroT;
    const heroWorldZ = toWorld(heroFrom.x, heroFrom.z).z + (toWorld(heroTo.x, heroTo.z).z - toWorld(heroFrom.x, heroFrom.z).z) * heroT;
    if (mapAlpha > 0.5) {
      polys.push(...makeSphere(v3(heroWorldX, 0.25, heroWorldZ), 0.18 * breathe(g, 0.15, 0.1), 4, 8, COLORS.orange, 6));
      polys.push(...makeSphere(v3(heroWorldX, 0.25, heroWorldZ), 0.36, 3, 6, "rgba(228,87,46,0.3)", 6));
    }
    void hx; void hz;
  }

  // Distant mountains
  if (mapAlpha > 0.3) {
    const mtnWorld = [
      { x: -3.2, z: -2.0 }, { x: 0.5, z: 1.8 }, { x: 3.0, z: 0.8 },
    ];
    for (const m of mtnWorld) {
      const w = toWorld(m.x, m.z);
      polys.push(...makeCone(v3(w.x, 0.05, w.z), 0.25, 0.5, 5, "#9A8A70", 3));
    }
  }

  // Clouds (far)
  for (let i = 0; i < 4; i++) {
    const cx = -8 + i * 5 + drift(g, 0.5, 0.008, i);
    polys.push(...makeSphere(v3(cx, 6, -6), 0.7, 3, 6, `rgba(255,255,255,${(0.5 * mapAlpha).toFixed(3)})`, 1));
    polys.push(...makeSphere(v3(cx + 0.5, 6.3, -6.1), 0.5, 3, 5, `rgba(255,255,255,${(0.4 * mapAlpha).toFixed(3)})`, 1));
  }

  // Stars/particles in sky (top)
  for (let i = 0; i < 6; i++) {
    const sx = -10 + i * 4;
    polys.push(...makeBox(v3(sx, 6.5, -8), v3(0.06, 0.06, 0.06), `rgba(255,255,255,${(0.5 * mapAlpha).toFixed(3)})`, 1));
  }

  const showEndCard = g >= wTinggal.start;

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={camBase} />
      <AmbientLayer camera={camBase} count={32} spread={20} seed={13} opacity={0.22} />

      <InfoCard
        from={wSaklar.start}
        to={wIngat.start + 5}
        eyebrow="SETIAP HARI"
        label="Saklar yang kamu pencet tiap hari"
        position="top"
      />

      <InfoCard
        from={wIngat.start}
        to={wRibuan.start}
        eyebrow="YANG TERJADI DALAM SEpersekian DETIK"
        label="Ribuan orang, ratusan menara, ribuan kilometer"
        body="Semua bekerja dalam sepersekian detik — hanya untuk menyalakan lampu kamarmu."
        position="top"
      />

      <InfoCard
        from={wTombol.start}
        to={wTinggal.start - 5}
        eyebrow="BUKAN CUMA TOMBOL"
        label="Ini jaringan raksasa yang bikin sebuah negara tetap hidup"
        position="top"
      />

      {showEndCard && <EndCard from={wTinggal.start} to={SCENE_END} />}
    </AbsoluteFill>
  );
};
