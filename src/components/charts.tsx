import React from "react";
import { theme } from "../theme";

/* LineChart brutalist: garis hitam tebal, titik lime border hitam */
export const LineChart: React.FC<{
  progress: number;
  width?: number;
  height?: number;
  points?: number[];
  breachIndex?: number;
}> = ({ progress, width = 900, height = 300, points = [30, 28, 35, 42, 38, 52, 60, 70, 85, 92, 100], breachIndex = 8 }) => {
  const max = Math.max(...points);
  const pad = 20;
  const w = width - pad * 2;
  const h = height - pad * 2;
  const xs = points.map((_, i) => pad + (i / (points.length - 1)) * w);
  const ys = points.map(p => pad + h - (p / max) * h);
  const visCount = Math.max(2, Math.floor(progress * points.length));
  const vxs = xs.slice(0, visCount);
  const vys = ys.slice(0, visCount);
  const d = vxs.map((x, i) => `${i === 0 ? "M" : "L"}${x},${vys[i]}`).join(" ");
  return (
    <div style={{ background: theme.colors.white, border: theme.border, boxShadow: theme.shadow,
      padding: 16 }}>
      <svg width={width} height={height} style={{ display: "block" }}>
        {[0.25, 0.5, 0.75].map(g => (
          <line key={g} x1={pad} x2={width - pad} y1={pad + h * g} y2={pad + h * g}
            stroke={theme.colors.ink} strokeOpacity={0.15} strokeWidth={2} strokeDasharray="6 6" />
        ))}
        <path d={d} stroke={theme.colors.ink} strokeWidth={6} fill="none"
          strokeLinecap="square" strokeLinejoin="miter" />
        {vxs.map((x, i) => (
          <rect key={i} x={x - 7} y={vys[i] - 7} width={14} height={14}
            fill={theme.colors.lime} stroke={theme.colors.ink} strokeWidth={3} />
        ))}
        {progress > 0.6 && (
          <rect x={xs[breachIndex] - 20} y={ys[breachIndex] - 20}
            width={40} height={40} fill={theme.colors.pink}
            stroke={theme.colors.ink} strokeWidth={4} />
        )}
      </svg>
    </div>
  );
};

/* BarChart brutalist */
export const BarChart: React.FC<{
  progress: number;
  width?: number;
  height?: number;
  items: { label: string; from: number; to: number; color: string }[];
}> = ({ progress, width = 900, height = 380, items }) => {
  const max = Math.max(...items.flatMap(i => [i.from, i.to]));
  const barW = 140;
  const gap = 60;
  const totalW = items.length * barW + (items.length - 1) * gap;
  const startX = (width - totalW) / 2;
  const baseY = height - 60;
  return (
    <div style={{ background: theme.colors.white, border: theme.border, boxShadow: theme.shadow,
      padding: 20 }}>
      <svg width={width} height={height} style={{ display: "block" }}>
        <line x1={20} x2={width - 20} y1={baseY} y2={baseY}
          stroke={theme.colors.ink} strokeWidth={4} />
        {items.map((it, i) => {
          const x = startX + i * (barW + gap);
          const fromH = (it.from / max) * (baseY - 100);
          const toH = (it.to / max) * (baseY - 100);
          const h = fromH + (toH - fromH) * progress;
          const y = baseY - h;
          return (
            <g key={i}>
              <rect x={x + 6} y={y + 6} width={barW} height={h}
                fill={theme.colors.ink} opacity={0.9} />
              <rect x={x} y={y} width={barW} height={h}
                fill={it.color} stroke={theme.colors.ink} strokeWidth={4} />
              <text x={x + barW / 2} y={y - 16} textAnchor="middle"
                fontFamily={theme.fonts.display} fontSize={32} fill={theme.colors.ink}>
                {(it.from + (it.to - it.from) * progress).toFixed(1)}%
              </text>
              <text x={x + barW / 2} y={baseY + 30} textAnchor="middle"
                fontFamily={theme.fonts.mono} fontSize={14} fontWeight={700}
                fill={theme.colors.ink} letterSpacing="0.1em">
                {it.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* Map Indonesia brutalist */
export const MapIndonesia: React.FC<{
  progress: number;
  highlightPapua?: boolean;
  width?: number;
}> = ({ progress, highlightPapua = true, width = 700 }) => (
  <div style={{ background: theme.colors.white, border: theme.border, boxShadow: theme.shadow,
    padding: 20, display: "inline-block" }}>
    <svg width={width} height={width * 0.55} viewBox="0 0 200 110" style={{ display: "block" }}>
      <path d="M18 35 L30 30 L36 50 L26 65 L18 62 Z" fill={theme.colors.gray}
        stroke={theme.colors.ink} strokeWidth={3} />
      <path d="M45 68 L78 66 L80 74 L46 76 Z" fill={theme.colors.gray}
        stroke={theme.colors.ink} strokeWidth={3} />
      <path d="M82 34 L112 32 L118 60 L94 64 Z" fill={theme.colors.gray}
        stroke={theme.colors.ink} strokeWidth={3} />
      <path d="M124 36 L134 32 L138 48 L130 54 L132 64 L124 60 Z" fill={theme.colors.gray}
        stroke={theme.colors.ink} strokeWidth={3} />
      <path d="M155 44 L192 40 L195 65 L172 70 L157 62 Z"
        fill={highlightPapua ? theme.colors.lime : theme.colors.gray}
        stroke={theme.colors.ink} strokeWidth={4} />
      {highlightPapua && (
        <rect x={172} y={50} width={10} height={10} fill={theme.colors.pink}
          stroke={theme.colors.ink} strokeWidth={2}>
          <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
        </rect>
      )}
    </svg>
  </div>
);

/* NeuralWeb brutalist: grid of squares + lines */
export const NeuralWeb: React.FC<{ progress: number; size?: number; nodes?: number }> =
({ progress, size = 300, nodes = 16 }) => {
  const rng = (i: number) => { const v = Math.sin(i * 91.7) * 10000; return v - Math.floor(v); };
  const pos = Array.from({ length: nodes }, (_, i) => ({
    x: 20 + rng(i) * (size - 40),
    y: 20 + rng(i + 100) * (size - 40),
  }));
  const visible = Math.floor(progress * nodes);
  return (
    <div style={{ background: theme.colors.white, border: theme.border, boxShadow: theme.shadow,
      padding: 12, display: "inline-block" }}>
      <svg width={size} height={size} style={{ display: "block" }}>
        {pos.slice(0, visible).map((p, i) =>
          pos.slice(i + 1, Math.min(visible, i + 3)).map((q, j) => (
            <line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y}
              stroke={theme.colors.ink} strokeWidth={3} strokeOpacity={0.5} />
          ))
        )}
        {pos.slice(0, visible).map((p, i) => (
          <rect key={i} x={p.x - 8} y={p.y - 8} width={16} height={16}
            fill={theme.colors.lime} stroke={theme.colors.ink} strokeWidth={3} />
        ))}
      </svg>
    </div>
  );
};
