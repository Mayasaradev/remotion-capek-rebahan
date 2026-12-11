import React from "react";
import { theme } from "../theme";
export const NeuralWeb: React.FC<{ progress: number; size?: number; nodes?: number }> =
({ progress, size = 360, nodes = 20 }) => {
  const rng = (i: number) => Math.sin(i * 12.9898) * 43758.5453;
  const pos = Array.from({ length: nodes }, (_, i) => {
    const r1 = rng(i) - Math.floor(rng(i));
    const r2 = rng(i+100) - Math.floor(rng(i+100));
    return { x: 20 + r1 * (size-40), y: 20 + r2 * (size-40) };
  });
  const visible = Math.floor(progress * nodes);
  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      {pos.slice(0, visible).map((p, i) => (
        pos.slice(i+1, Math.min(visible, i+4)).map((q, j) => (
          <line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y}
            stroke={theme.colors.accent} strokeOpacity={0.25} strokeWidth={1} />
        ))
      ))}
      {pos.slice(0, visible).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3}
          fill={theme.colors.accent} opacity={0.9}
          style={{ filter: `drop-shadow(0 0 6px ${theme.colors.glowCyan})` }} />
      ))}
    </svg>
  );
};
