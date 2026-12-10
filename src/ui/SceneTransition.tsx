import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../style/tokens";

// Frame boundaries dari timing.json (scene transitions)
const TRANSITIONS = [
  240, 470, 792, 1113, 1461, 1665, 2025, 2262, 2619, 3138, 3564, 4194,
];

// Setiap transisi punya "aura" 5 frame sebelum & sesudah
const AURA = 5;

export const SceneTransition: React.FC = () => {
  const g = useCurrentFrame();

  for (const t of TRANSITIONS) {
    if (g >= t - AURA && g <= t + AURA) {
      // Segitiga: 0 di t-AURA, 1 di t, 0 di t+AURA
      const dist = Math.abs(g - t);
      const p = 1 - dist / (AURA + 1);
      return (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: COLORS.paper,
            opacity: p * 0.85,
            pointerEvents: "none",
            zIndex: 100,
          }}
        />
      );
    }
  }
  return null;
};
