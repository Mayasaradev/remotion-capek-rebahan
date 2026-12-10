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
import { breathe, pulse } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 3588;
const SCENE_END = 4194;

// Node positions on main screen (relative to screen center)
const MAIN_NODES = [
  { x: -1.8, y: 0.8 }, { x: -0.6, y: 1.2 }, { x: 0.6, y: 1.0 }, { x: 1.8, y: 0.7 },
  { x: -1.5, y: -0.2 }, { x: -0.3, y: -0.5 }, { x: 0.9, y: -0.3 }, { x: 2.0, y: 0.0 },
  { x: -1.2, y: -1.1 }, { x: 0.0, y: -1.2 }, { x: 1.2, y: -1.0 },
];

const MAIN_CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
  [3, 6], [3, 7], [4, 5], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10],
  [7, 10], [8, 9], [9, 10], [0, 8], [3, 10],
];

const FAIL_NODE = 5; // node yang mati

export const S12_ControlCenter: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wControl = word("Control");
  const wOperator = word("operator");
  const wMati = word("mati");
  const wMengalihkan = word("mengalihkan");
  const wMilidetik = word("milidetik");

  const screenOn = interpolate(g, [wControl.start, wControl.start + 25], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });

  const failP = interpolate(g, [wMati.start, wMati.start + 15], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const rerouteP = interpolate(g, [wMengalihkan.start, wMilidetik.end], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Camera very slow push-in
  const pushP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const cam = makeCamera({
    position: { x: 0, y: 2.2, z: 7.5 - pushP * 0.8 },
    target:   { x: 0, y: 1.5, z: -1 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 1001 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 1002 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 1003 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 1004 }));


  // Room
  polys.push(...makePlane(v3(0, -0.02, 0), v3(20, 0, 12), "#EDDEC3", 0));
  // Back wall
  polys.push(...makeBox(v3(0, 2.5, -3), v3(18, 5, 0.1), "#F2E6CC", 1));

  // === MAIN BIG SCREEN (center, largest) ===
  const mainW = 7.2;
  const mainH = 3.6;
  const mainY = 2.6;
  const mainZ = -2.85;

  // Main frame
  polys.push(...makeBox(v3(0, mainY, mainZ), v3(mainW + 0.25, mainH + 0.25, 0.15), COLORS.ink, 3));
  // Main surface
  polys.push(...makeBox(v3(0, mainY, mainZ + 0.09), v3(mainW, mainH, 0.02), `rgba(20,32,46,${(0.92 * screenOn).toFixed(3)})`, 4));

  // === 2 SIDE SCREENS (smaller) ===
  const sideW = 2.4;
  const sideH = 1.6;
  const sideY = 3.4;

  for (const sx of [-6.5, 6.5]) {
    polys.push(...makeBox(v3(sx, sideY, -2.9), v3(sideW + 0.15, sideH + 0.15, 0.1), COLORS.ink, 3));
    polys.push(...makeBox(v3(sx, sideY, -2.83), v3(sideW, sideH, 0.02), `rgba(20,32,46,${(0.88 * screenOn).toFixed(3)})`, 4));

    // Side screen bars (like monitoring graph)
    for (let i = 0; i < 6; i++) {
      const barX = sx - sideW / 2 + 0.3 + i * 0.35;
      const barH = (0.3 + Math.sin(g * 0.08 + i) * 0.15 + 0.15) * screenOn;
      polys.push(
        ...makeBox(
          v3(barX, sideY - sideH / 2 + 0.2 + barH / 2, -2.82),
          v3(0.22, barH, 0.01),
          `rgba(42,127,127,${(0.8 * screenOn).toFixed(3)})`,
          5
        )
      );
    }
  }

  // === MAIN SCREEN CONTENT: map node network ===
  if (screenOn > 0.05) {
    // Connection lines
    MAIN_CONNECTIONS.forEach(([a, b]) => {
      const na = MAIN_NODES[a], nb = MAIN_NODES[b];
      const ax = na.x, ay = na.y + mainY, az = mainZ + 0.12;
      const bx = nb.x, by = nb.y + mainY, bz = mainZ + 0.12;
      const dx = bx - ax, dy = by - ay;
      const len = Math.sqrt(dx * dx + dy * dy);
      const segs = Math.max(3, Math.round(len * 10));

      // Check if this connection is used for reroute
      const isReroute = (a === 3 && b === 7) || (b === 3 && a === 7);

      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const px = ax + dx * t;
        const py = ay + dy * t;
        let color = `rgba(42,127,127,${(0.55 * screenOn).toFixed(3)})`;
        if (isReroute && rerouteP > 0.1) {
          color = `rgba(228,87,46,${(0.85 * rerouteP * screenOn).toFixed(3)})`;
        }
        polys.push(...makeSphere(v3(px, py, az), 0.02, 2, 3, color, 5));
        void bz;
      }
    });

    // Nodes
    MAIN_NODES.forEach((n, i) => {
      const nx = n.x;
      const ny = n.y + mainY;
      const nz = mainZ + 0.13;

      let color: string;
      if (i === FAIL_NODE && failP > 0.3) {
        // Merah fail (pulsing)
        const failPulse = pulse(g, 0.5, 0.15);
        color = `rgba(228,87,46,${(0.9 * screenOn).toFixed(3)})`;
        polys.push(
          ...makeSphere(v3(nx, ny, nz), 0.13 + 0.06 * failPulse, 3, 5,
            `rgba(228,87,46,${(0.4 * screenOn * failP * failPulse).toFixed(3)})`, 6)
        );
      } else {
        color = `rgba(42,127,127,${(0.85 * screenOn).toFixed(3)})`;
      }

      polys.push(...makeSphere(v3(nx, ny, nz), 0.1, 3, 6, color, 6));

      // Small pulse ring on every node
      const nodePulse = pulse(g + i * 15, 0.3, 0.08);
      polys.push(
        ...makeSphere(v3(nx, ny, nz), 0.16 + 0.05 * nodePulse, 3, 5,
          `rgba(42,127,127,${(0.15 * screenOn * (1 - nodePulse)).toFixed(3)})`, 6)
      );
    });

    // Reroute traveling pulse (from node 3 via node 7)
    if (rerouteP > 0.02 && rerouteP < 0.98) {
      const from = MAIN_NODES[3];
      const to = MAIN_NODES[7];
      const px = from.x + (to.x - from.x) * rerouteP;
      const py = from.y + (to.y - from.y) * rerouteP + mainY;
      polys.push(...makeSphere(v3(px, py, mainZ + 0.15), 0.1, 3, 5, COLORS.orange, 7));
      polys.push(...makeSphere(v3(px, py, mainZ + 0.15), 0.22, 3, 5, "rgba(228,87,46,0.35)", 7));
    }
  }

  // === OPERATOR ROW (3 operators, foreground) ===
  for (const ox of [-2.5, 0, 2.5]) {
    // Chair base
    polys.push(...makeCylinder(v3(ox, 0.05, 0.4), 0.35, 0.15, 8, "#2A2230", 6));
    // Chair back
    polys.push(...makeBox(v3(ox, 0.65, 0.75), v3(0.7, 0.9, 0.15), "#443A4A", 6));
    // Operator body (silhouette)
    polys.push(...makeBox(v3(ox, 0.85, 0.4), v3(0.5, 0.9, 0.4), "#2A2230", 7));
    // Head
    polys.push(...makeSphere(v3(ox, 1.5, 0.4), 0.2, 4, 6, "#2A2230", 7));
    // Headphones
    polys.push(...makeBox(v3(ox - 0.18, 1.55, 0.4), v3(0.1, 0.15, 0.3), "#1A1420", 7));
    polys.push(...makeBox(v3(ox + 0.18, 1.55, 0.4), v3(0.1, 0.15, 0.3), "#1A1420", 7));

    // Desk in front
    polys.push(...makeBox(v3(ox, 0.35, -0.3), v3(1.0, 0.1, 0.5), "#B0A080", 5));
    // Small monitor on desk
    polys.push(...makeBox(v3(ox, 0.55, -0.5), v3(0.5, 0.3, 0.05), "#1A1420", 6));
    polys.push(...makeBox(v3(ox, 0.55, -0.47), v3(0.44, 0.25, 0.01), `rgba(42,127,127,${(0.7 * screenOn).toFixed(3)})`, 6));
  }

  // Wall clocks / status boards
  for (let i = 0; i < 4; i++) {
    const bx = -5 + i * 3.3;
    polys.push(...makeBox(v3(bx, 4.3, -2.92), v3(0.9, 0.5, 0.02), `rgba(20,32,46,${(0.6 * screenOn).toFixed(3)})`, 4));
    polys.push(...makeBox(v3(bx, 4.3, -2.9), v3(0.7, 0.3, 0.01), `rgba(42,127,127,${(0.5 * screenOn).toFixed(3)})`, 5));
  }

  // Ceiling light panels
  for (let i = 0; i < 3; i++) {
    polys.push(...makeBox(v3(-4 + i * 4, 4.8, -1), v3(1.5, 0.05, 0.8), `rgba(255,240,200,${(0.5 * screenOn).toFixed(3)})`, 2));
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={22} spread={14} seed={12} opacity={0.18} />

      <InfoCard
        from={wControl.start}
        to={wOperator.start}
        eyebrow="CONTROL CENTER"
        label="Ruangan mirip NASA"
        body="Operator memantau detak listrik setiap detik — dari layar utama, status board, sampai layar kecil di meja."
        position="top"
      />

      <InfoCard
        from={wOperator.start}
        to={wMati.start}
        eyebrow="REAL-TIME MONITORING"
        label="Setiap node = kota atau gardu induk"
        body="Hijau = normal, merah = gangguan. Perubahan status terdeteksi dalam hitungan detik."
        position="top"
      />

      {failP > 0.3 && (
        <InfoCard
          from={wMati.start}
          to={wMengalihkan.start + 5}
          eyebrow="GANGGUAN TERDETEKSI"
          label="Satu gardu mati — node jadi merah"
          body="Sistem langsung mendeteksi. Tidak perlu operator untuk mencari."
          position="mid"
          accent="#B84A3A"
        />
      )}

      <InfoCard
        from={wMengalihkan.start}
        to={SCENE_END - 5}
        eyebrow="AUTO REROUTE"
        value="< 1"
        unit="DETIK"
        label="Beban dialihkan otomatis ke jalur lain"
        body="Itulah kenapa kamu jarang mati lampu, padahal kabelnya sepanjang pulau."
        position="mid"
      />
    </AbsoluteFill>
  );
};
