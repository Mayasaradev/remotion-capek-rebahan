import React from "react";
import { theme } from "../theme";
export const BarChart: React.FC<{ progress: number; width?: number; height?: number;
  items: { label: string; from: number; to: number; color: string }[] }> =
({ progress, width = 800, height = 380, items }) => {
  const max = Math.max(...items.flatMap(i => [i.from, i.to]));
  const barW = 100, gap = 120;
  const totalW = items.length * barW + (items.length-1) * gap;
  const startX = (width - totalW) / 2;
  return (
    <svg width={width} height={height}>
      {items.map((it, i) => {
        const x = startX + i * (barW + gap);
        const fromH = (it.from / max) * (height - 60);
        const toH = (it.to / max) * (height - 60);
        const h = fromH + (toH - fromH) * progress;
        return (
          <g key={i}>
            <rect x={x} y={height - fromH} width={barW} height={fromH}
              fill={it.color} opacity={0.15} rx={6} />
            <rect x={x} y={height - h} width={barW} height={h}
              fill={it.color} rx={6}
              style={{ filter: `drop-shadow(0 0 10px ${it.color}66)` }} />
            <text x={x + barW/2} y={height + 32} textAnchor="middle"
              fill={theme.colors.textDim} fontSize={18} fontFamily={theme.fonts.body}>{it.label}</text>
            <text x={x + barW/2} y={height - h - 14} textAnchor="middle"
              fill={it.color} fontSize={28} fontWeight={700}
              fontFamily={theme.fonts.display}>{(it.from + (it.to-it.from)*progress).toFixed(1)}%</text>
          </g>
        );
      })}
    </svg>
  );
};
