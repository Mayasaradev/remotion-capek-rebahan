import React from "react";
import { useCurrentFrame } from "remotion";
import { theme } from "../theme";
export const Confetti: React.FC<{ count?: number; color?: string }> =
({ count = 60, color = theme.colors.gold }) => {
  const f = useCurrentFrame();
  const rng = (i: number, salt = 0) => {
    const v = Math.sin(i * 91.7 + salt) * 10000;
    return v - Math.floor(v);
  };
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => {
        const x = rng(i, 1) * 100;
        const delay = rng(i, 2) * 30;
        const speed = 3 + rng(i, 3) * 4;
        const y = Math.max(0, (f - delay) * speed);
        const rot = (f - delay) * (2 + rng(i, 4) * 6);
        const hue = [color, theme.colors.accent, theme.colors.primary, "#F472B6"][i % 4];
        return (
          <div key={i} style={{
            position: "absolute", left: `${x}%`, top: y,
            width: 10, height: 16, background: hue,
            transform: `rotate(${rot}deg)`, opacity: 0.9,
            borderRadius: 2,
          }} />
        );
      })}
    </div>
  );
};
