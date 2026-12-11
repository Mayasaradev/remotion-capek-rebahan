import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";

/* BurstLines — sinar tebal, opacity bisa diatur */
export const BurstLines: React.FC<{
  size?: number;
  color?: string;
  count?: number;
  rotateSpeed?: number;
  opacity?: number;
}> = ({ size = 1000, color = theme.colors.ink, count = 16, rotateSpeed = 0.15, opacity = 0.12 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", width: size, height: size,
      top: "50%", left: "50%", marginTop: -size/2, marginLeft: -size/2,
      transform: `rotate(${f * rotateSpeed}deg)`, pointerEvents: "none" }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{
          position: "absolute", left: "50%", top: "50%",
          width: 4, height: size * 0.5, marginLeft: -2,
          background: color, opacity,
          transformOrigin: "50% 0", transform: `rotate(${i * (360 / count)}deg)`,
        }} />
      ))}
    </div>
  );
};

/* GridDots — titik berdenyut di grid */
export const GridDots: React.FC<{ color?: string; size?: number }> =
({ color = theme.colors.pink, size = 6 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          left: [80, 200, 900, 1000, 400, 700][i],
          top: [400, 900, 300, 1400, 1600, 700][i],
          width: size, height: size,
          background: i % 2 === 0 ? color : theme.colors.blue,
          borderRadius: "50%",
          transform: `scale(${1 + Math.sin((f + i * 20) / 20) * 0.5})`,
        }} />
      ))}
    </AbsoluteFill>
  );
};

/* Starburst — kotak kecil meledak keluar */
export const Starburst: React.FC<{
  delay: number; color?: string; count?: number; size?: number;
}> = ({ delay, color = theme.colors.yellow, count = 14, size = 260 }) => {
  const f = useCurrentFrame();
  const local = f - delay;
  if (local < 0 || local > 40) return null;
  const p = local / 40;
  return (
    <div style={{ position: "absolute", top: "50%", left: "50%", pointerEvents: "none" }}>
      {Array.from({ length: count }).map((_, i) => {
        const ang = (i / count) * Math.PI * 2;
        const d = size * p;
        return (
          <div key={i} style={{
            position: "absolute",
            left: Math.cos(ang) * d, top: Math.sin(ang) * d,
            width: 16, height: 16, background: color,
            border: "3px solid #0A0A0A",
            transform: "translate(-50%, -50%)",
          }} />
        );
      })}
    </div>
  );
};

/* Shockwave — border kotak mengembang */
export const Shockwave: React.FC<{ delay: number; color?: string; size?: number }> =
({ delay, color = theme.colors.ink, size = 800 }) => {
  const f = useCurrentFrame();
  const local = f - delay;
  if (local < 0 || local > 24) return null;
  const p = local / 24;
  return (
    <div style={{ position: "absolute", top: "50%", left: "50%",
      width: size * p, height: size * p,
      border: `6px solid ${color}`, opacity: 1 - p,
      transform: "translate(-50%, -50%)", pointerEvents: "none" }} />
  );
};

/* Sticker — label rotate */
export const Sticker: React.FC<{
  bg?: string; rotate?: number; text?: string; children?: React.ReactNode;
}> = ({ bg = theme.colors.lime, rotate = -8, text, children }) => (
  <div style={{
    display: "inline-block",
    background: bg,
    border: theme.border,
    boxShadow: theme.shadow,
    padding: "10px 18px",
    fontFamily: theme.fonts.mono,
    fontSize: 16,
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    transform: `rotate(${rotate}deg)`,
  }}>{children ?? text}</div>
);

/* TickerTape — running text */
export const TickerTape: React.FC<{ text: string; speed?: number; bg?: string }> =
({ text, speed = 2.5, bg = theme.colors.ink }) => {
  const f = useCurrentFrame();
  const offset = -(f * speed) % 2400;
  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, overflow: "hidden",
      height: 50, background: bg, color: theme.colors.bg,
      fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.25em",
      display: "flex", alignItems: "center", pointerEvents: "none",
      borderTop: theme.border }}>
      <div style={{ whiteSpace: "nowrap", transform: `translateX(${offset}px)`, paddingLeft: 20 }}>
        {text} · {text} · {text} · {text} · {text} · {text} ·
      </div>
    </div>
  );
};

/* CornerReg — register marks di pojok */
export const CornerReg: React.FC<{ pos: "tl" | "tr" | "bl" | "br" }> = ({ pos }) => {
  const map = {
    tl: { top: 60, left: 60, borderTop: "3px solid #0A0A0A", borderLeft: "3px solid #0A0A0A" },
    tr: { top: 60, right: 60, borderTop: "3px solid #0A0A0A", borderRight: "3px solid #0A0A0A" },
    bl: { bottom: 60, left: 60, borderBottom: "3px solid #0A0A0A", borderLeft: "3px solid #0A0A0A" },
    br: { bottom: 60, right: 60, borderBottom: "3px solid #0A0A0A", borderRight: "3px solid #0A0A0A" },
  }[pos];
  return <div style={{ position: "absolute", width: 24, height: 24, ...map }} />;
};
