import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";

const SCENE_START = 3588;
const SCENE_END = 4194;

// Node positions on the big screen (local coords, mapped to screen plane)
const SCREEN_NODES: Array<{ x: number; y: number; id: number }> = [
  { x: -1.2, y: 0.6, id: 0 },
  { x: -0.4, y: 1.0, id: 1 },
  { x:  0.4, y: 0.5, id: 2 },
  { x:  1.2, y: 0.9, id: 3 },
  { x: -0.9, y: -0.6, id: 4 },
  { x:  0.0, y: -0.9, id: 5 },
  { x:  1.0, y: -0.4, id: 6 },
];

const SCREEN_CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3],
  [0, 4], [4, 5], [5, 6], [6, 3],
  [1, 5], [2, 6],
];

const FAIL_NODE = 2;       // node yang mati
const REROUTE_FROM = 1;    // jalur alternatif
const REROUTE_TO = 6;

export const S12_ControlCenter: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wControl = word("Control");
  const wMati = word("mati");         // "gardu mati"
  const wMengalihkan = word("mengalihkan");
  const wMilidetik = word("milidetik");

  // Screen active
  const screenOn = interpolate(g, [wControl.start, wControl.start + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Node 2 mati (merah)
  const failP = interpolate(g, [wMati.start, wMati.start + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Reroute animation
  const rerouteP = interpolate(g, [wMengalihkan.start, wMilidetik.end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const cam = makeCamera({
    position: { x: 0, y: 2.0, z: 7 },
    target:   { x: 0, y: 1.0, z: -1 },
    fov: 48,
  });

  const polys: Polygon[] = [];

  // === ROOM ===
  // Floor
  polys.push(...makePlane(v3(0, -0.02, 0), v3(20, 0, 12), "#DDD6C8", 0));

  // Back wall (slightly darker paper)
  polys.push(...makeBox(v3(0, 2.5, -3), v3(16, 5, 0.1), "#E8E3D6", 1));

  // === BIG SCREEN ===
  const screenW = 6.2;
  const screenH = 3.0;
  const screenY = 2.4;
  const screenZ = -2.8;

  // Screen frame
  polys.push(
    ...makeBox(v3(0, screenY, screenZ), v3(screenW + 0.2, screenH + 0.2, 0.15), COLORS.ink, 3)
  );
  // Screen surface
  polys.push(
    ...makeBox(
      v3(0, screenY, screenZ + 0.09),
      v3(screenW, screenH, 0.02),
      `rgba(20,32,46,${(0.9 * screenOn).toFixed(3)})`,
      4
    )
  );

  // === SCREEN CONTENT: node network ===
  if (screenOn > 0.05) {
    // Connection lines (as tiny spheres)
    for (const [a, b] of SCREEN_CONNECTIONS) {
      const na = SCREEN_NODES[a], nb = SCREEN_NODES[b];
      const ax = na.x, ay = na.y + screenY, az = screenZ + 0.11;
      const bx = nb.x, by = nb.y + screenY, bz = screenZ + 0.11;
      const dx = bx - ax, dy = by - ay;
      const len = Math.sqrt(dx * dx + dy * dy);
      const segs = Math.max(3, Math.round(len * 8));
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const px = ax + dx * t;
        const py = ay + dy * t;
        // Reroute highlight on alternate path
        const isReroutePath = (a === REROUTE_FROM && b === REROUTE_TO) || (a === REROUTE_TO && b === REROUTE_FROM);
        const rerouteAlpha = isReroutePath ? 0.9 * rerouteP : 0.4;
        const color = `rgba(228,87,46,${(screenOn * rerouteAlpha).toFixed(3)})`;
        polys.push(
          ...makeSphere(v3(px, py, az), 0.025, 2, 3, color, 5)
        );
        void bz;
      }
    }

    // Node dots
    SCREEN_NODES.forEach((n) => {
      const nx = n.x;
      const ny = n.y + screenY;
      const nz = screenZ + 0.12;
      let color: string;
      if (n.id === FAIL_NODE && failP > 0.3) {
        // Merah (fail)
        color = `rgba(228,87,46,${(screenOn * failP).toFixed(3)})`;
      } else {
        color = `rgba(42,127,127,${(screenOn * 0.85).toFixed(3)})`; // teal sehat
      }
      polys.push(
        ...makeSphere(v3(nx, ny, nz), 0.09, 3, 5, color, 6)
      );
      if (n.id === FAIL_NODE && failP > 0.3) {
        // Red glow pulse
        polys.push(
          ...makeSphere(v3(nx, ny, nz), 0.18 + 0.04 * Math.sin(g * 0.3), 3, 5,
            `rgba(228,87,46,${(screenOn * failP * 0.35).toFixed(3)})`, 6)
        );
      }
    });

    // Reroute pulse travelling from REROUTE_FROM to REROUTE_TO (via 5)
    if (rerouteP > 0.02 && rerouteP < 0.98) {
      const from = SCREEN_NODES[REROUTE_FROM];
      const via = SCREEN_NODES[5];
      const to = SCREEN_NODES[REROUTE_TO];
      let px, py;
      if (rerouteP < 0.5) {
        const t = rerouteP / 0.5;
        px = from.x + (via.x - from.x) * t;
        py = from.y + (via.y - from.y) * t + screenY;
      } else {
        const t = (rerouteP - 0.5) / 0.5;
        px = via.x + (to.x - via.x) * t;
        py = via.y + (to.y - via.y) * t + screenY;
      }
      polys.push(
        ...makeSphere(v3(px, py, screenZ + 0.14), 0.08, 3, 5, COLORS.orange, 7)
      );
      polys.push(
        ...makeSphere(v3(px, py, screenZ + 0.14), 0.16, 3, 5, "rgba(228,87,46,0.35)", 7)
      );
    }
  }

  // === OPERATOR SILHOUETTES (foreground, 2 chairs) ===
  for (const ox of [-1.8, 1.8]) {
    // Chair
    polys.push(
      ...makeBox(v3(ox, 0.35, 0.5), v3(0.9, 0.7, 0.9), "#3E3E48", 6)
    );
    // Operator body (silhouette)
    polys.push(
      ...makeBox(v3(ox, 1.15, 0.5), v3(0.6, 1.0, 0.5), "#2A2A33", 6)
    );
    // Head
    polys.push(
      ...makeSphere(v3(ox, 1.85, 0.5), 0.18, 4, 6, "#2A2A33", 6)
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
    </AbsoluteFill>
  );
};
