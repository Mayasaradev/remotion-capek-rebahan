import React from "react";
import { theme } from "../theme";
export const LineChart: React.FC<{ progress: number; width?: number; height?: number;
  points?: number[]; color?: string; breachIndex?: number; }> =
({ progress, width = 900, height = 340, points = [30,28,35,42,38,52,60,70,85,92,100],
  color = theme.colors.danger, breachIndex = 7 }) => {
  const max = Math.max(...points);
  const xs = points.map((_, i) => (i / (points.length-1)) * width);
  const ys = points.map((p) => height - (p/max) * height);
  const visCount = Math.floor(progress * points.length);
  const visible = xs.slice(0, Math.max(2, visCount));
  const visY = ys.slice(0, Math.max(2, visCount));
  const d = visible.map((x, i) => `${i===0?"M":"L"}${x},${visY[i]}`).join(" ");
  const bx = xs[breachIndex] ?? xs[Math.floor(xs.length*0.7)];
  const by = ys[breachIndex] ?? ys[Math.floor(ys.length*0.7)];
  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="lcg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.4} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1={0} x2={width} y1={height*g} y2={height*g}
          stroke={theme.colors.textDim} strokeOpacity={0.15} strokeDasharray="4 8" />
      ))}
      {visible.length > 1 && <path d={`${d} L${visible[visible.length-1]},${height} L${visible[0]},${height} Z`} fill="url(#lcg)" />}
      <path d={d} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 8px ${color}88)` }} />
      {progress > 0.6 && (
        <circle cx={bx} cy={by} r={10} fill={color} style={{ filter: `drop-shadow(0 0 14px ${color})` }} />
      )}
    </svg>
  );
};
