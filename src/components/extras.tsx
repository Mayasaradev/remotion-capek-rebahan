import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";

/* 1. SunRays — sinar radial berputar pelan di belakang hero */
export const SunRays: React.FC<{ size?: number; color?: string; opacity?: number }> =
({ size = 1000, color = theme.colors.primary, opacity = 0.18 }) => {
  const f = useCurrentFrame();
  const rot = f * 0.25;
  return (
    <div style={{ position:"absolute", width:size, height:size,
      top:"50%", left:"50%", marginTop:-size/2, marginLeft:-size/2,
      transform:`rotate(${rot}deg)`, pointerEvents:"none" }}>
      {Array.from({ length: 28 }).map((_, i) => (
        <div key={i} style={{
          position:"absolute", left:"50%", top:"50%",
          width: 3, height: size * 0.5, marginLeft: -1.5,
          background:`linear-gradient(to top, transparent, ${color}${Math.round(opacity*255).toString(16).padStart(2,'0')}, transparent)`,
          transformOrigin:"50% 0", transform:`rotate(${i * (360/28)}deg)`,
        }} />
      ))}
    </div>
  );
};

/* 2. FloatingDots — particle ambient */
export const FloatingDots: React.FC<{ count?: number; color?: string }> =
({ count = 22, color = theme.colors.primary }) => {
  const f = useCurrentFrame();
  const rng = (i: number, s: number) => {
    const v = Math.sin(i * 91.7 + s) * 10000; return v - Math.floor(v);
  };
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = rng(i, 1) * 1080;
        const baseY = rng(i, 2) * 1920;
        const speed = 0.4 + rng(i, 3) * 1.2;
        const size = 6 + rng(i, 4) * 12;
        const drift = Math.sin((f + i * 20) / 60) * 24;
        const y = (baseY + f * speed) % 1920;
        return <div key={i} style={{
          position:"absolute", left: x + drift, top: y,
          width: size, height: size, borderRadius: "50%",
          background: i % 3 === 0 ? theme.colors.accent : (i % 3 === 1 ? color : theme.colors.accent2),
          opacity: 0.15 + rng(i, 5) * 0.22,
          pointerEvents:"none",
        }} />;
      })}
    </>
  );
};

/* 3. ShineSweep — gradient sweep melintasi elemen */
export const ShineSweep: React.FC<{ delay?: number; duration?: number; children: React.ReactNode }> =
({ delay = 0, duration = 40, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - delay, [0, duration], [-20, 120], {
    extrapolateLeft:"clamp", extrapolateRight:"clamp" });
  return <div style={{ position:"relative", display:"inline-block" }}>
    {children}
    <div style={{ position:"absolute", inset:0, pointerEvents:"none",
      background:`linear-gradient(105deg, transparent ${p-25}%, rgba(255,255,255,0.85) ${p}%, transparent ${p+25}%)`,
      mixBlendMode:"overlay" }} />
  </div>;
};

/* 4. PulseRing — cincin mengembang siklik */
export const PulseRing: React.FC<{ color?: string; maxSize?: number; delay?: number; count?: number }> =
({ color = theme.colors.primary, maxSize = 900, delay = 0, count = 3 }) => {
  const f = useCurrentFrame();
  const cycle = 65;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const local = Math.max(0, f - delay - i * 18) % cycle;
        const p = local / cycle;
        return <div key={i} style={{
          position:"absolute", top:"50%", left:"50%",
          width: maxSize * p, height: maxSize * p, borderRadius: "50%",
          border: `3px solid ${color}`, opacity: (1 - p) * 0.5,
          transform:"translate(-50%, -50%)", pointerEvents:"none" }} />;
      })}
    </>
  );
};

/* 5. Shockwave — ring meledak satu kali */
export const Shockwave: React.FC<{ delay: number; color?: string; size?: number }> =
({ delay, color = theme.colors.primary, size = 800 }) => {
  const f = useCurrentFrame();
  const local = f - delay;
  if (local < 0 || local > 30) return null;
  const p = local / 30;
  return <div style={{ position:"absolute", top:"50%", left:"50%",
    width: size * p, height: size * p, borderRadius: "50%",
    border: `5px solid ${color}`, opacity: 1 - p,
    transform:"translate(-50%, -50%)", pointerEvents:"none" }} />;
};

/* 6. StarBurst — bintang meledak */
export const StarBurst: React.FC<{ delay: number; color?: string; count?: number }> =
({ delay, color = theme.colors.accent2, count = 14 }) => {
  const f = useCurrentFrame();
  const local = f - delay;
  if (local < 0 || local > 45) return null;
  const p = local / 45;
  return (
    <div style={{ position:"absolute", top:"50%", left:"50%", pointerEvents:"none" }}>
      {Array.from({ length: count }).map((_, i) => {
        const ang = (i / count) * Math.PI * 2;
        const d = 240 * p;
        const s = 10 * (1 - p);
        return <div key={i} style={{
          position:"absolute", left: Math.cos(ang)*d, top: Math.sin(ang)*d,
          width: s, height: s, borderRadius: "50%", background: color,
          transform:"translate(-50%, -50%)",
          boxShadow: `0 0 12px ${color}` }} />;
      })}
    </div>
  );
};

/* 7. PaperTexture — titik halus ala kertas */
export const PaperTexture: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents:"none", opacity:0.05,
    backgroundImage:`radial-gradient(circle, ${theme.colors.ink} 1px, transparent 1px)`,
    backgroundSize:"24px 24px" }} />
);

/* 8. TickerTape — running text strip */
export const TickerTape: React.FC<{ text: string; speed?: number; color?: string }> =
({ text, speed = 3, color = theme.colors.primary }) => {
  const f = useCurrentFrame();
  const offset = -(f * speed) % 2400;
  return (
    <div style={{ position:"absolute", bottom:0, left:0, right:0, overflow:"hidden", height:60,
      background: color, color: "#FFFFFF", fontFamily: theme.fonts.display, fontSize: 22,
      letterSpacing:"0.25em", display:"flex", alignItems:"center", pointerEvents:"none",
      paddingTop: 4 }}>
      <div style={{ whiteSpace:"nowrap", transform:`translateX(${offset}px)` }}>
        {text} · {text} · {text} · {text} · {text} · {text} · {text} ·
      </div>
    </div>
  );
};

/* 9. Fireworks — multi burst */
export const Fireworks: React.FC<{ count?: number }> = ({ count = 5 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const start = i * 30;
        const local = f - start;
        if (local < 0 || local > 60) return null;
        const p = local / 60;
        const rng = (n: number) => { const v = Math.sin(i * 71 + n) * 10000; return v - Math.floor(v); };
        const cx = 90 + rng(1) * 900;
        const cy = 300 + rng(2) * 1200;
        const hue = [theme.colors.primary, theme.colors.accent2, theme.colors.accent, theme.colors.pink][i % 4];
        return <div key={i} style={{ position:"absolute", left: cx, top: cy, pointerEvents:"none" }}>
          {Array.from({ length: 12 }).map((_, j) => {
            const ang = (j / 12) * Math.PI * 2;
            const d = 180 * p;
            return <div key={j} style={{
              position:"absolute", left: Math.cos(ang)*d, top: Math.sin(ang)*d,
              width: 7, height: 7, borderRadius: "50%", background: hue, opacity: 1 - p,
              boxShadow: `0 0 8px ${hue}` }} />;
          })}
        </div>;
      })}
    </>
  );
};

/* 10. EyeIcon — mata waspada untuk privasi */
export const EyeIcon: React.FC<{ progress: number; size?: number; color?: string }> =
({ progress, size = 200, color = theme.colors.danger }) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 100 62" style={{ opacity: progress }}>
    <ellipse cx={50} cy={31} rx={46} ry={27} fill="none" stroke={color} strokeWidth={2.5} />
    <circle cx={50} cy={31} r={15} fill={color} opacity={progress} />
    <circle cx={50} cy={31} r={6} fill={theme.colors.bg} opacity={progress} />
    {[10, 26, 42, 58, 74, 90].map((x, i) => (
      <line key={i} x1={x} y1={31} x2={x-4+i*2} y2={31} stroke={color} strokeWidth={0} />
    ))}
  </svg>
);

/* 11. ArrowDown — panah turun menunjuk angka */
export const ArrowDown: React.FC<{ progress: number; size?: number; color?: string }> =
({ progress, size = 90, color = theme.colors.danger }) => (
  <svg width={size} height={size*1.5} viewBox="0 0 60 90" style={{ opacity: progress,
    transform: `translateY(${(1-progress) * -20}px)` }}>
    <path d="M30 10 V60 M10 45 L30 68 L50 45" stroke={color} strokeWidth={6}
      fill="none" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray={120} strokeDashoffset={120 * (1 - progress)} />
  </svg>
);

/* 12. Coin — koin berputar (rupiah) */
export const Coin: React.FC<{ delay?: number; size?: number }> = ({ delay = 0, size = 120 }) => {
  const f = useCurrentFrame();
  const local = Math.max(0, f - delay);
  const rot = local * 4;
  const sc = Math.cos(rot * Math.PI / 180);
  return <div style={{ width: size, height: size, borderRadius: "50%",
    background: `radial-gradient(circle at 30% 30%, ${theme.colors.accent2}, ${theme.colors.gold})`,
    display:"flex", alignItems:"center", justifyContent:"center",
    fontFamily: theme.fonts.display, fontSize: size * 0.5, color: theme.colors.ink,
    transform: `scaleX(${sc}) rotate(${rot * 0.2}deg)`,
    boxShadow: `0 10px 30px ${theme.colors.gold}88` }}>Rp</div>;
};

/* 13. SlideLine — garis penghubung yang digambar */
export const SlideLine: React.FC<{ delay: number; width?: number; vertical?: boolean; color?: string }> =
({ delay, width = 300, vertical = false, color = theme.colors.primary }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - delay, [0, 30], [0, 1], { extrapolateLeft:"clamp", extrapolateRight:"clamp" });
  return <div style={{ width: vertical ? 3 : width * p, height: vertical ? width * p : 3,
    background: color, borderRadius: 2, opacity: p }} />;
};
