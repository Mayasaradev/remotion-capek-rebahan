import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeCylinder, makeSphere, makeCone } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { InfoCard } from "../ui/InfoCard";
import { sway, drift, wobble } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 474;
const SCENE_END = 792;

const ROAD_Z = -16;
const ROAD_LEN = 28;

const buildHouseRow = (): Polygon[] => {
  const out: Polygon[] = [];
  for (let i = 0; i < 10; i++) {
    const x = -9 + i * 2;
    const z = ROAD_Z + ROAD_LEN + 2 + (i % 2) * 2;
    const h = 1.2 + (i % 3) * 0.3;
    out.push(...makeBox(v3(x, h / 2, z), v3(1.4, h, 1.4), i % 2 ? "#E8C8A0" : "#D9C8A8", 2));
    out.push(...makeCone(v3(x, h, z), 1.1, 0.6, 4, COLORS.ink, 3));
    // window
    out.push(...makeBox(v3(x, h * 0.55, z + 0.71), v3(0.3, 0.3, 0.02), "rgba(228,87,46,0.75)", 4));
  }
  return out;
};

const buildTreesRoadside = (g: number): Polygon[] => {
  const out: Polygon[] = [];
  for (let i = 0; i < 8; i++) {
    const x = -9 + i * 2.4;
    for (const zSide of [ROAD_Z + ROAD_LEN + 6, ROAD_Z - 3]) {
      out.push(...makeCylinder(v3(x, 0, zSide), 0.06, 0.5, 4, "#7A5A3A", 3));
      const swayAmt = sway(g + i * 10, 0.05, 0.05, zSide);
      out.push(...makeCone(v3(x + swayAmt, 0.5, zSide), 0.4, 0.9, 4, "#6A8A5A", 4));
    }
  }
  return out;
};

export const S03_Highway: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wRahasia = word("rahasianya");
  const wGrid = word("grid");
  const wTol = word("tol");

  // Camera: continuous dolly forward + slight sway
  const pushP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const cam = makeCamera({
    position: {
      x: drift(g, 0.2, 0.02),
      y: 5.5 - pushP * 1.5 + sway(g, 0.15, 0.03),
      z: 10 - pushP * 2,
    },
    target: { x: 0, y: 0.3, z: ROAD_Z + ROAD_LEN / 2 - pushP * 3 },
    fov: 50,
  });

  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 201 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 202 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 203 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 204 }));


  // Ground + road
  polys.push(...makePlane(v3(0, -0.02, 0), v3(40, 0, 40), "#EDDEC3", 0));
  polys.push(...makePlane(v3(0, 0, ROAD_Z + ROAD_LEN / 2), v3(6, 0, ROAD_LEN), "#2A2230", 1));

  // Hero center line (pulsing orange flow)
  polys.push(...makeBox(v3(0, 0.02, ROAD_Z + ROAD_LEN / 2), v3(0.15, 0.03, ROAD_LEN), COLORS.orange, 2));

  // White dashes
  for (let z = ROAD_Z; z < ROAD_Z + ROAD_LEN; z += 2.5) {
    for (const dx of [-1.4, 1.4]) {
      polys.push(...makeBox(v3(dx, 0.02, z), v3(0.1, 0.03, 1.0), "#FFFFFF", 3));
    }
  }

  // Guardrails
  for (const side of [-3.0, 3.0]) {
    polys.push(...makeBox(v3(side, 0.35, ROAD_Z + ROAD_LEN / 2), v3(0.15, 0.7, ROAD_LEN), "#B0A080", 3));
  }

  // Lighting poles with glow
  for (let i = 0; i < 5; i++) {
    const z = ROAD_Z + i * 5.5 + 2;
    for (const side of [-3.8, 3.8]) {
      polys.push(...makeCylinder(v3(side, 0, z), 0.06, 1.6, 5, "#3A3042", 3));
      polys.push(...makeSphere(v3(side, 1.65, z), 0.12, 3, 5, COLORS.orange, 5));
      polys.push(...makeSphere(v3(side, 1.65, z), 0.24, 3, 5, "rgba(228,87,46,0.25)", 5));
    }
  }

  // Sign boards (with text via card — but keep physical sign)
  polys.push(...makeBox(v3(-3.5, 1.5, ROAD_Z + 8), v3(0.1, 1.2, 0.1), "#3A3042", 3));
  polys.push(...makeBox(v3(-3.5, 2.2, ROAD_Z + 8), v3(1.4, 0.9, 0.05), COLORS.orange, 4));

  // Houses + trees alongside
  polys.push(...buildHouseRow());
  polys.push(...buildTreesRoadside(g));

  // Cars (moving fast toward viewer on road)
  for (let i = 0; i < 4; i++) {
    const speed = 0.04;
    const zCycle = ((g * speed + i * 6) % ROAD_LEN);
    const z = ROAD_Z + zCycle;
    const lane = i % 2 === 0 ? -0.7 : 0.7;
    polys.push(...makeBox(v3(lane, 0.15, z), v3(0.4, 0.22, 0.7), i % 2 ? "#B84A3A" : "#3A6A8F", 4));
    polys.push(...makeBox(v3(lane, 0.32, z), v3(0.3, 0.15, 0.35), "#2A2230", 5));
    // headlight glow
    polys.push(...makeSphere(v3(lane, 0.18, z + 0.35), 0.1, 2, 4, "rgba(255,240,180,0.7)", 5));
  }

  // Pulses traveling along center line (energy)
  for (let i = 0; i < 6; i++) {
    const offset = i * 40;
    const pz = ROAD_Z + ((g * 0.15 + offset) % ROAD_LEN);
    polys.push(...makeSphere(v3(0, 0.15, pz), 0.1, 3, 5, COLORS.orange, 6));
    polys.push(...makeSphere(v3(0, 0.15, pz), 0.22, 3, 5, "rgba(228,87,46,0.28)", 6));
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={26} spread={18} seed={3} opacity={0.22} />
      <InfoCard
        from={wGrid.start}
        to={wTol.end + 45}
        eyebrow="JARINGAN LISTRIK NASIONAL"
        label="Grid = jaringan jalan tol listrik"
        body="Jalur utama disebut transmisi. Setiap kabel yang menggantung di jalan tol adalah jalur energi."
        position="top"
      />
      <InfoCard
        from={wRahasia.start}
        to={SCENE_END - 5}
        eyebrow="KE KOTA LAIN"
        label="Setiap menara = gateway antar kota"
        body="Listrik melompat dari satu kota ke kota lain, melintasi sungai, lembah, dan laut."
        position="mid"
      />
    </AbsoluteFill>
  );
};
