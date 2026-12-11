import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

/* Mini stat card — 3 per row */
export const MiniStat: React.FC<{
  label: string; value: string; sub?: string;
  bg?: string; rotate?: number; w?: number;
}> = ({ label, value, sub, bg = theme.colors.white, rotate = 0, w = 260 }) => (
  <div style={{ background: bg, border: "3px solid #0A0A0A",
    boxShadow: "5px 5px 0 #0A0A0A", padding: "10px 14px",
    transform: `rotate(${rotate}deg)`, width: w }}>
    <div style={{ fontFamily: theme.fonts.mono, fontSize: 11, fontWeight: 700,
      letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>
      {label}
    </div>
    <div style={{ fontFamily: theme.fonts.display, fontSize: 34, lineHeight: 1 }}>
      {value}
    </div>
    {sub && <div style={{ fontFamily: theme.fonts.mono, fontSize: 10,
      fontWeight: 700, letterSpacing: "0.1em", marginTop: 4, opacity: 0.7 }}>
      {sub}
    </div>}
  </div>
);

/* Row of mini stats */
export const MiniRow: React.FC<{ children: React.ReactNode; gap?: number }> =
({ children, gap = 12 }) => (
  <div style={{ display: "flex", gap }}>{children}</div>
);

/* Speech bubble annotation dengan ekor */
export const SpeechBubble: React.FC<{
  text: string; bg?: string; rotate?: number; tailDir?: "down" | "up" | "none";
}> = ({ text, bg = theme.colors.yellow, rotate = 0, tailDir = "down" }) => (
  <div style={{ position: "relative", display: "inline-block",
    transform: `rotate(${rotate}deg)` }}>
    <div style={{ background: bg, border: "3px solid #0A0A0A",
      boxShadow: "4px 4px 0 #0A0A0A", padding: "8px 14px",
      fontFamily: theme.fonts.mono, fontSize: 14, fontWeight: 700,
      letterSpacing: "0.1em", textTransform: "uppercase" }}>
      {text}
    </div>
    {tailDir === "down" && (
      <div style={{ position: "absolute", bottom: -14, left: "50%",
        marginLeft: -8, width: 0, height: 0,
        borderLeft: "8px solid transparent", borderRight: "8px solid transparent",
        borderTop: "12px solid #0A0A0A" }} />
    )}
    {tailDir === "up" && (
      <div style={{ position: "absolute", top: -14, left: "50%",
        marginLeft: -8, width: 0, height: 0,
        borderLeft: "8px solid transparent", borderRight: "8px solid transparent",
        borderBottom: "12px solid #0A0A0A" }} />
    )}
  </div>
);

/* Pictogram row: N kotak kecil */
export const PictogramRow: React.FC<{
  count: number; filled?: number; color?: string; size?: number; gap?: number;
}> = ({ count, filled = 0, color = theme.colors.lime, size = 14, gap = 4 }) => (
  <div style={{ display: "flex", gap }}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} style={{
        width: size, height: size,
        background: i < filled ? color : "#FFF",
        border: "2px solid #0A0A0A",
      }} />
    ))}
  </div>
);

/* Dotted arrow */
export const DottedArrow: React.FC<{
  dir?: "up" | "down" | "left" | "right"; length?: number; color?: string;
}> = ({ dir = "down", length = 80, color = theme.colors.ink }) => {
  const rot = { down: 0, left: 90, up: 180, right: -90 }[dir];
  return (
    <svg width={40} height={length} viewBox="0 0 40 100"
      style={{ transform: `rotate(${rot}deg)` }}>
      <line x1="20" y1="0" x2="20" y2="80" stroke={color}
        strokeWidth="4" strokeDasharray="6 6" />
      <polygon points="8,80 32,80 20,96" fill={color} />
    </svg>
  );
};

/* Sparkline mini */
export const Sparkline: React.FC<{ progress: number; width?: number; height?: number; color?: string }> =
({ progress, width = 140, height = 44, color = theme.colors.pink }) => {
  const pts = [40, 38, 44, 50, 46, 58, 66, 60, 76, 88, 100];
  const max = 100;
  const xs = pts.map((_, i) => (i / (pts.length - 1)) * width);
  const ys = pts.map(v => height - (v / max) * height);
  const vis = Math.max(2, Math.floor(progress * pts.length));
  const d = xs.slice(0, vis).map((x, i) => `${i === 0 ? "M" : "L"}${x},${ys[i]}`).join(" ");
  return (
    <div style={{ background: "#FFF", border: "3px solid #0A0A0A",
      boxShadow: "4px 4px 0 #0A0A0A", padding: 6 }}>
      <svg width={width} height={height} style={{ display: "block" }}>
        <path d={d} stroke={color} strokeWidth={3} fill="none"
          strokeLinecap="square" strokeLinejoin="miter" />
        {vis > 0 && <rect x={xs[vis-1] - 4} y={ys[vis-1] - 4}
          width={8} height={8} fill={color} stroke="#0A0A0A" strokeWidth={2} />}
      </svg>
    </div>
  );
};

/* Beat fade — fade in/out near beat boundary (not used by scenes, but SceneFrame consumers can) */
export const useBeatFade = (start: number, dur: number) => {
  const f = useCurrentFrame();
  return interpolate(f, [start, start + 8, start + dur - 8, start + dur],
    [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};
