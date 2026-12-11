import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

/* Kotak dasar brutalist: border hitam, shadow keras, opsional rotate */
export const BrutalBox: React.FC<{
  bg?: string;
  rotate?: number;
  shadow?: number;
  padding?: string | number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ bg = theme.colors.white, rotate = 0, shadow = 8, padding = "20px 28px", children, style }) => (
  <div style={{
    background: bg,
    border: theme.border,
    boxShadow: shadow > 0 ? `${shadow}px ${shadow}px 0 ${theme.colors.ink}` : "none",
    transform: rotate !== 0 ? `rotate(${rotate}deg)` : undefined,
    padding,
    ...style,
  }}>{children}</div>
);

/* Mono label */
export const BrutalTag: React.FC<{
  bg?: string; size?: number; rotate?: number; children: React.ReactNode;
}> = ({ bg = theme.colors.lime, size = 16, rotate = 0, children }) => (
  <span style={{
    display: "inline-block",
    background: bg,
    border: "3px solid #0A0A0A",
    boxShadow: "4px 4px 0 #0A0A0A",
    padding: "6px 14px",
    fontFamily: theme.fonts.mono,
    fontSize: size,
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    transform: rotate !== 0 ? `rotate(${rotate}deg)` : undefined,
    whiteSpace: "nowrap",
  }}>{children}</span>
);

/* Stamp rotate besar */
export const BrutalStamp: React.FC<{
  text: string; color?: string; rotate?: number; size?: number;
}> = ({ text, color = theme.colors.pink, rotate = -6, size = 110 }) => (
  <div style={{
    display: "inline-block",
    background: color,
    border: "6px solid #0A0A0A",
    boxShadow: "10px 10px 0 #0A0A0A",
    padding: "10px 36px",
    fontFamily: theme.fonts.display,
    fontSize: size,
    color: theme.colors.ink,
    transform: `rotate(${rotate}deg)`,
    textTransform: "uppercase",
    letterSpacing: "0.02em",
    lineHeight: 1,
  }}>{text}</div>
);

/* Panah tebal */
export const BrutalArrow: React.FC<{
  size?: number; direction?: "down" | "up" | "left" | "right"; color?: string; rotate?: number;
}> = ({ size = 80, direction = "down", color = theme.colors.ink, rotate = 0 }) => {
  const rot = { down: 0, right: -90, up: 180, left: 90 }[direction] + rotate;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M50 18 L50 68 M28 52 L50 74 L72 52"
        stroke={color} strokeWidth={10} fill="none"
        strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
};

/* Divider tebal */
export const BrutalDivider: React.FC<{ width?: number; color?: string }> =
({ width = 200, color = theme.colors.ink }) => (
  <div style={{ width, height: 6, background: color }} />
);

/* Chevron stripes pattern */
export const ChevronStripe: React.FC<{ count?: number; color?: string; size?: number }> =
({ count = 5, color = theme.colors.ink, size = 24 }) => (
  <div style={{ display: "flex", gap: size / 2 }}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 30 30">
        <path d="M2 8 L15 20 L28 8" stroke={color} strokeWidth={5} fill="none"
          strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
    ))}
  </div>
);

/* SnapIn entrance — brutalist */
export const SnapIn: React.FC<{
  delay?: number;
  from?: "bottom" | "top" | "left" | "right";
  distance?: number;
  rotate?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, from = "bottom", distance = 80, rotate = 0, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: theme.spring.snap });
  const x = from === "left" ? (1 - p) * -distance : from === "right" ? (1 - p) * distance : 0;
  const y = from === "top" ? (1 - p) * -distance : from === "bottom" ? (1 - p) * distance : 0;
  return (
    <div style={{
      opacity: interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
      transform: `translate(${x}px, ${y}px) rotate(${(1 - p) * rotate}deg)`,
      ...style,
    }}>{children}</div>
  );
};

/* Wobble idle — micro rotate */
export const useWobble = (delay = 0, amp = 0.6, speed = 40) => {
  const f = useCurrentFrame();
  return Math.sin((f + delay) / speed) * amp;
};
