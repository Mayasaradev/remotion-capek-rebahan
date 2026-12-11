import React from "react";
import { useCurrentFrame } from "remotion";
import { theme } from "../theme";

export const Confetti: React.FC<{ count?: number }> = ({ count = 60 }) => {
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
        const speed = 4 + rng(i, 3) * 5;
        const y = Math.max(0, (f - delay) * speed);
        const rot = (f - delay) * (3 + rng(i, 4) * 8);
        const palette = [theme.colors.lime, theme.colors.pink, theme.colors.blue, theme.colors.yellow];
        const color = palette[i % 4];
        return (
          <div key={i} style={{
            position: "absolute", left: `${x}%`, top: y,
            width: 12, height: 12, background: color,
            border: "2px solid #0A0A0A",
            transform: `rotate(${rot}deg)`,
          }} />
        );
      })}
    </div>
  );
};
