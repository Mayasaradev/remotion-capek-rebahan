import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { Render3D } from "../engine/Render3D";
import { makeCamera } from "../engine/camera";
import { makeBox, makePlane, makeSphere, makeCone } from "../engine/primitives";
import { v3, Polygon } from "../engine/projector";
import { COLORS } from "../style/tokens";
import { word } from "../lib/word";
import { NumberCard } from "../ui/NumberCard";

const SCENE_START = 2634;
const SCENE_END = 3138;

export const S10_220v: React.FC = () => {
  const g = useCurrentFrame();
  if (g < SCENE_START || g >= SCENE_END) return null;

  const w220 = word("220");

  // Appliances nyala setelah kata "220"
  const litP = interpolate(g, [w220.start, w220.start + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Camera pull-back pelan
  const pushP = interpolate(g, [SCENE_START, SCENE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const cam = makeCamera({
    position: { x: 1.5 + pushP * 1.5, y: 2.4 + pushP * 1.0, z: 8 + pushP * 1.5 },
    target:   { x: 0.5, y: 1.2, z: 0 },
    fov: 48,
  });

  const polys: Polygon[] = [];

  // Ground
  polys.push(...makePlane(v3(0, -0.02, 0), v3(24, 0, 12), "#DDD6C8", 0));

  // === TIANG PLN (kiri) ===
  const poleX = -2.2;
  polys.push(
    ...makeBox(v3(poleX, 2, 0), v3(0.18, 4, 0.18), "#8B8B7E", 2)
  );
  // Cross arm
  polys.push(
    ...makeBox(v3(poleX, 3.6, 0), v3(1.8, 0.1, 0.1), "#8B8B7E", 2)
  );
  // Trafo kecil di tiang
  polys.push(
    ...makeBox(v3(poleX + 0.4, 3.0, 0), v3(0.5, 0.7, 0.4), COLORS.ink, 4)
  );
  // Label PLN di trafo
  polys.push(
    ...makeBox(v3(poleX + 0.4, 3.15, 0.21), v3(0.35, 0.15, 0.01), COLORS.orange, 5)
  );
  // Kabel dari tiang ke rumah
  polys.push(
    ...makeBox(v3(0.3, 3.55, 0), v3(4.6, 0.05, 0.05), "rgba(20,32,46,0.7)", 3)
  );

  // === RUMAH (kanan) ===
  const houseX = 2.0;
  polys.push(
    ...makeBox(v3(houseX, 1.0, 0), v3(3.0, 2.0, 2.4), "#B8B2A2", 2)
  );
  // Atap
  polys.push(
    ...makeCone(v3(houseX, 2.0, 0), 2.0, 1.0, 4, COLORS.ink, 3)
  );
  // Jendela
  polys.push(
    ...makeBox(v3(houseX - 0.7, 1.4, 1.21), v3(0.6, 0.6, 0.02), "#3E3E48", 4)
  );
  // Pintu
  polys.push(
    ...makeBox(v3(houseX + 0.4, 0.9, 1.21), v3(0.5, 1.4, 0.02), "#2A2A33", 4)
  );

  // === ALAT ELEKTRONIK DI DALAM/DEKAT RUMAH ===
  // TV
  const tvX = houseX - 0.7;
  polys.push(
    ...makeBox(v3(tvX, 1.4, 1.22), v3(0.55, 0.4, 0.02), "#0F1722", 5)
  );
  // Screen TV (menyala saat litP)
  if (litP > 0.01) {
    polys.push(
      ...makeBox(
        v3(tvX, 1.4, 1.23),
        v3(0.5, 0.35, 0.01),
        `rgba(228,87,46,${(0.85 * litP).toFixed(3)})`,
        6
      )
    );
  }

  // Kulkas (di sisi kanan rumah)
  const fridgeX = houseX + 1.9;
  polys.push(
    ...makeBox(v3(fridgeX, 1.2, 0), v3(0.9, 2.4, 1.0), "#DDD6C8", 4)
  );
  // Kulkas highlight saat menyala
  if (litP > 0.01) {
    polys.push(
      ...makeBox(
        v3(fridgeX, 1.2, 0.51),
        v3(0.8, 2.2, 0.01),
        `rgba(228,87,46,${(0.35 * litP).toFixed(3)})`,
        5
      )
    );
  }

  // HP / charger (di meja kecil sebelah rumah)
  polys.push(
    ...makeBox(v3(houseX - 1.6, 0.3, 1.0), v3(0.8, 0.6, 0.5), "#8B8B7E", 4)
  );
  if (litP > 0.01) {
    polys.push(
      ...makeBox(
        v3(houseX - 1.6, 0.75, 1.0),
        v3(0.25, 0.35, 0.05),
        `rgba(228,87,46,${(0.9 * litP).toFixed(3)})`,
        5
      )
    );
  }

  // Cahaya rumah menyala
  if (litP > 0.01) {
    polys.push(
      ...makeSphere(v3(houseX, 2.3, 1.3), 0.7, 3, 6, `rgba(228,87,46,${(0.18 * litP).toFixed(3)})`, 6)
    );
  }

  return (
    <AbsoluteFill>
      <Render3D polys={polys} camera={cam} />
      <NumberCard
        from={w220.start}
        to={SCENE_END - 20}
        value="220"
        unit="V"
        label="TEGANGAN RUMAH"
        source="Standar PLN"
      />
    </AbsoluteFill>
  );
};
