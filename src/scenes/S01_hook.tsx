import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { AmbientLayer } from "../engine/AmbientLayer";
import { makeCamera, lerpV3 } from "../engine/camera";
import { makeBox, makePlane, makeCylinder, makeSphere, makeCone } from "../engine/primitives";
import { v3, Polygon, Camera } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { InfoCard } from "../ui/InfoCard";
import { breathe, sway, wobble, flicker, drift } from "../lib/motion";
import { buildFillSky, buildFillCity, buildFillCrowd, buildFillGround } from "../lib/ambient-fill";

const SCENE_START = 0;
const SCENE_END = 240;

// ====== KAMERA PATH (3 stage) ======
const camStage0 = makeCamera({
  position: { x: 0, y: 0.85, z: 0.55 },
  target:   { x: 0, y: 0.85, z: 0 },
  fov: 38,
});
const camStage1 = makeCamera({
  position: { x: 0.6, y: 1.6, z: 3.2 },
  target:   { x: 0,   y: 0.85, z: 0 },
  fov: 45,
});
const camStage2 = makeCamera({
  position: { x: 3.5, y: 3.8, z: 9.5 },
  target:   { x: 0,   y: 0.6, z: -5 },
  fov: 48,
});

const lerpCam = (a: Camera, b: Camera, t: number): Camera => ({
  ...a,
  position: lerpV3(a.position, b.position, t),
  target:   lerpV3(a.target,   b.target,   t),
});

// ====== KAMPUNG BUILDER ======
const buildKampungHouses = (): Polygon[] => {
  const polys: Polygon[] = [];
  const houses: { x: number; z: number; w: number; h: number; color: string }[] = [
    { x: -6, z: -10, w: 1.4, h: 1.1, color: "#E8C8A0" },
    { x: -4, z: -10, w: 1.2, h: 1.0, color: "#D9C8A8" },
    { x: -2, z: -10, w: 1.5, h: 1.2, color: "#E8C8A0" },
    { x:  2, z: -10, w: 1.3, h: 1.1, color: "#D9C8A8" },
    { x:  4, z: -10, w: 1.4, h: 1.2, color: "#E8C8A0" },
    { x:  6, z: -10, w: 1.2, h: 1.0, color: "#D9C8A8" },
    { x: -5, z: -13, w: 1.5, h: 1.3, color: "#D9C8A8" },
    { x: -2, z: -13, w: 1.6, h: 1.4, color: "#E8C8A0" },
    { x:  1, z: -13, w: 1.4, h: 1.2, color: "#D9C8A8" },
    { x:  4, z: -13, w: 1.5, h: 1.3, color: "#E8C8A0" },
    { x: -7, z: -6,  w: 1.0, h: 0.9, color: "#D9C8A8" },
    { x:  7, z: -6,  w: 1.0, h: 0.9, color: "#D9C8A8" },
  ];
  for (const h of houses) {
    polys.push(...makeBox(v3(h.x, h.h / 2, h.z), v3(h.w, h.h, h.w), h.color, 2));
    polys.push(...makeCone(v3(h.x, h.h, h.z), h.w * 0.85, h.h * 0.55, 4, COLORS.ink, 3));
    // Jendela nyala (kuning-orange)
    polys.push(
      ...makeBox(
        v3(h.x, h.h * 0.6, h.z + h.w / 2 + 0.01),
        v3(0.28, 0.28, 0.02),
        "rgba(228,87,46,0.85)",
        4
      )
    );
  }
  return polys;
};

const buildTrees = (): Polygon[] => {
  const polys: Polygon[] = [];
  const trees = [
    { x: -8, z: -8 }, { x: -3, z: -8 }, { x: 3, z: -8 }, { x: 8, z: -8 },
    { x: -6, z: -12 }, { x: 6, z: -12 },
    { x: -9, z: -11 }, { x: 9, z: -11 },
  ];
  for (const t of trees) {
    polys.push(...makeCylinder(v3(t.x, 0, t.z), 0.08, 0.7, 5, "#7A5A3A", 3));
    polys.push(...makeCone(v3(t.x, 0.7, t.z), 0.55, 1.2, 5, "#6A8A5A", 4));
    polys.push(...makeCone(v3(t.x, 1.2, t.z), 0.4, 0.9, 5, "#7AA06A", 4));
  }
  return polys;
};

const buildLampPosts = (): Polygon[] => {
  const polys: Polygon[] = [];
  const posts = [{ x: -5, z: -7 }, { x: 5, z: -7 }, { x: -1, z: -9 }, { x: 1, z: -9 }];
  for (const p of posts) {
    polys.push(...makeCylinder(v3(p.x, 0, p.z), 0.04, 1.4, 5, "#3A3042", 3));
    polys.push(...makeSphere(v3(p.x, 1.45, p.z), 0.1, 3, 5, COLORS.orange, 5));
    polys.push(...makeSphere(v3(p.x, 1.45, p.z), 0.22, 3, 5, "rgba(228,87,46,0.28)", 5));
  }
  return polys;
};

export const S01_Hook: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const wNyalain  = word("nyalain");
  const wRumah    = word("rumahmu");
  const wDetik    = word("detik");

  // 3-stage camera: 0-50 (macro), 50-140 (mid), 140-240 (far)
  const stage1P = interpolate(g, [30, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const stage2P = interpolate(g, [140, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const cam1 = lerpCam(camStage0, camStage1, stage1P);
  const camFinal = lerpCam(cam1, camStage2, stage2P);

  // Continuous drift — tidak pernah diam
  const cameraDriftX = drift(g, 0.06, 0.02);
  const cameraDriftY = drift(g, 0.04, 0.03, 1.5);
  const cam: Camera = {
    ...camFinal,
    position: {
      x: camFinal.position.x + cameraDriftX,
      y: camFinal.position.y + cameraDriftY,
      z: camFinal.position.z,
    },
  };

  // ====== GEOMETRY ======
  const polys: Polygon[] = [];

  // === V4 AMBIENT FILL (density boost) ===
  polys.push(...buildFillSky(g, { count: 10, seed: 101 }));
  polys.push(...buildFillCity(g, { count: 14, seed: 102 }));
  polys.push(...buildFillCrowd(g, { count: 12, seed: 103 }));
  polys.push(...buildFillGround(g, { count: 14, seed: 104 }));


  // Lantai / tanah
  polys.push(...makePlane(v3(0, -0.02, -6), v3(40, 0, 30), "#F2E6CC", 0));

  // Meja
  polys.push(...makePlane(v3(0, 0, 0), v3(3.2, 0, 2.4), "#EDDEC3", 1));

  // Base lampu + kabel
  polys.push(...makeCylinder(v3(0, 0.1, 0), 0.16, 0.22, 12, "#2A2230", 2));
  polys.push(...makeBox(v3(0, 0.06, 0), v3(0.03, 0.18, 0.03), "#1A1420", 2));

  // BUKU-BUKU di meja (support objek)
  const books = [
    { x: -1.0, z: 0.4, w: 0.5, d: 0.35, h: 0.08, c: "#B84A3A" },
    { x: -1.1, z: 0.5, w: 0.45, d: 0.32, h: 0.06, c: "#3A6A8F" },
    { x:  0.9, z: -0.5, w: 0.4, d: 0.3, h: 0.05, c: "#7F5A2A" },
  ];
  for (const b of books) {
    polys.push(...makeBox(v3(b.x, 0.03 + b.h / 2, b.z), v3(b.w, b.h, b.d), b.c, 3));
  }

  // PENSIL
  polys.push(...makeBox(v3(0.6, 0.02, 0.6), v3(0.55, 0.025, 0.025), "#E0A020", 3));
  polys.push(...makeBox(v3(0.88, 0.02, 0.6), v3(0.06, 0.025, 0.025), "#DCDCDC", 3));
  polys.push(...makeCone(v3(0.31, 0.0075, 0.6), 0.028, 0.05, 4, "#F0B448", 3));

  // CANGKIR
  polys.push(...makeCylinder(v3(-0.9, 0.03, -0.5), 0.14, 0.2, 10, "#FFFFFF", 3));
  polys.push(...makeCylinder(v3(-0.9, 0.22, -0.5), 0.14, 0.01, 10, "#6B4A28", 4));

  // BOHLAM + filamen + glow
  const glow = interpolate(g, [10, 40], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fl = flicker(g, 0.12, 0.4); // berkedip halus
  const br = breathe(g, 0.04, 0.06);
  const bulbY = 0.85;
  const bulbR = 0.42 * br;
  const rC = Math.round(184 + (228 - 184) * glow);
  const gC = Math.round(184 + (87 - 184) * glow);
  const bC = Math.round(176 + (46 - 176) * glow);
  const bulbColor = `rgb(${rC},${gC},${bC})`;
  polys.push(...makeSphere(v3(0, bulbY, 0), bulbR, 8, 14, bulbColor, 4));

  // Filamen di dalam (garis oranye)
  polys.push(...makeBox(v3(0, bulbY, 0), v3(0.22, 0.03, 0.03), COLORS.orange, 5));
  polys.push(...makeBox(v3(0, bulbY + 0.02, 0), v3(0.03, 0.15, 0.03), COLORS.orange, 5));

  // Halo
  if (glow > 0.05) {
    const haloR = bulbR * fl;
    polys.push(
      ...makeSphere(v3(0, bulbY, 0), haloR * 1.4, 6, 10, `rgba(228,87,46,${(0.28 * glow).toFixed(3)})`, 6)
    );
    polys.push(
      ...makeSphere(v3(0, bulbY, 0), haloR * 1.9, 5, 8, `rgba(228,87,46,${(0.14 * glow).toFixed(3)})`, 6)
    );
    polys.push(
      ...makeSphere(v3(0, bulbY, 0), haloR * 2.6, 4, 6, `rgba(228,87,46,${(0.06 * glow).toFixed(3)})`, 6)
    );
  }

  // TRAIL oranye keluar dari bohlam (mengalir sepanjang scene)
  const trailLen = 0.5 + 4.5 * interpolate(g, [wNyalain.start, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  polys.push(
    ...makeBox(v3(0, bulbY, -bulbR - trailLen / 2), v3(0.10, 0.10, trailLen), COLORS.orange, 7)
  );
  // Ripple di ujung trail
  const rippleY = bulbY + sway(g, 0.04, 0.06);
  polys.push(
    ...makeSphere(v3(0, rippleY, -bulbR - trailLen), 0.16, 3, 6, COLORS.orange, 8)
  );
  polys.push(
    ...makeSphere(v3(0, rippleY, -bulbR - trailLen), 0.32, 3, 6, "rgba(228,87,46,0.28)", 8)
  );

  // TRAIL lebat di belakang (banyak pulse kecil mengikuti)
  for (let i = 0; i < 6; i++) {
    const offset = (g * 0.02 + i * 0.15) % 1;
    const pz = -bulbR - trailLen * offset;
    const px = sway(g + i * 20, 0.05, 0.05) + wobble(g + i * 10, 0.02, 0.08);
    polys.push(
      ...makeSphere(v3(px, rippleY + Math.sin(g * 0.08 + i) * 0.03, pz), 0.05, 2, 4, `rgba(228,87,46,${0.6 - offset * 0.5})`, 9)
    );
  }

  // KAMPUNG di belakang
  polys.push(...buildKampungHouses());
  polys.push(...buildTrees());
  polys.push(...buildLampPosts());

  // ====== CARDS ======
  const card1From = 25;   // setelah bohlam nyala
  const card1To   = 90;
  const card2From = 175;  // saat pull back ke kampung
  const card2To   = SCENE_END - 5;

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <AmbientLayer camera={cam} count={30} spread={16} seed={1} opacity={0.28} />

      <InfoCard
        from={card1From}
        to={card1To}
        eyebrow="RUMAH · FASE-NETRAL"
        value="220"
        unit="V"
        label="Tegangan rumah tangga"
        source="Standar distribusi PLN"
        position="top"
      />

      <InfoCard
        from={card2From}
        to={card2To}
        eyebrow="JARAK DARI PEMBANGKIT"
        value="ribuan"
        unit="KM"
        label="Listrik yang kamu pakai berasal dari jarak sejauh ini"
        body="Melewati gunung, sungai, dan garis pantai — dalam waktu kurang dari satu detik."
        position="mid"
      />
    </AbsoluteFill>
  );
};
