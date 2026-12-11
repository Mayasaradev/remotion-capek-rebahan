import React from "react";
import { theme } from "../theme";
export const TrophyIcon: React.FC<{ progress: number; size?: number }> = ({ progress, size = 200 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M30 15 H70 V35 A20 20 0 0 1 30 35 Z" fill={theme.colors.gold} opacity={progress}
      style={{ filter: `drop-shadow(0 0 20px ${theme.colors.gold}88)` }} />
    <path d="M20 20 Q30 20 30 35 Q20 35 20 20" fill={theme.colors.gold} opacity={progress*0.7} />
    <path d="M80 20 Q70 20 70 35 Q80 35 80 20" fill={theme.colors.gold} opacity={progress*0.7} />
    <rect x={44} y={52} width={12} height={20} fill={theme.colors.gold} opacity={progress} />
    <rect x={32} y={72} width={36} height={8} rx={3} fill={theme.colors.gold} opacity={progress} />
  </svg>
);
export const FootballIcon: React.FC<{ progress: number; size?: number }> = ({ progress, size = 140 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={40} fill={theme.colors.text} opacity={progress*0.9} />
    <circle cx={50} cy={50} r={40} fill="none" stroke="#000" strokeWidth={2} opacity={progress} />
    <circle cx={50} cy={50} r={12} fill="#000" opacity={progress} />
    {[0, 72, 144, 216, 288].map((a, i) => (
      <polygon key={i} points="50,50" fill="#000" opacity={progress}
        transform={`rotate(${a} 50 50) translate(0 -30)`}
        style={{ opacity: progress * 0.8 }} />
    ))}
  </svg>
);
export const GasPumpIcon: React.FC<{ progress: number; size?: number }> = ({ progress, size = 140 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x={20} y={25} width={40} height={60} rx={6} fill={theme.colors.success} opacity={progress} />
    <rect x={28} y={35} width={24} height={14} fill={theme.colors.bg} opacity={progress} />
    <path d="M60 35 Q75 35 75 55 V75" stroke={theme.colors.success} strokeWidth={6} fill="none" opacity={progress} strokeLinecap="round" />
  </svg>
);
export const LockIcon: React.FC<{ progress: number; color?: string; size?: number }> =
({ progress, color = theme.colors.success, size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M25 45 V30 A25 25 0 0 1 75 30 V45" stroke={color} strokeWidth={8} fill="none"
      strokeDasharray={Math.PI*25} strokeDashoffset={Math.PI*25*(1-progress)} />
    <rect x={20} y={45} width={60} height={45} rx={8} fill={color} opacity={progress}
      style={{ filter: `drop-shadow(0 0 14px ${color}88)` }} />
    <circle cx={50} cy={65} r={5} fill={theme.colors.bg} opacity={progress} />
  </svg>
);
export const BrainIcon: React.FC<{ progress: number; scanY?: number; size?: number }> =
({ progress, scanY = 0, size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <ellipse cx={50} cy={50} rx={35} ry={30} fill="none" stroke={theme.colors.accent} strokeWidth={2} opacity={progress} />
    <path d="M50 20 V80 M30 35 Q50 30 70 35 M30 50 Q50 45 70 50 M30 65 Q50 60 70 65"
      stroke={theme.colors.accent} strokeWidth={2} fill="none" opacity={progress*0.6} />
    <line x1={10} y1={scanY} x2={90} y2={scanY} stroke={theme.colors.primary} strokeWidth={2}
      opacity={progress*0.8} style={{ filter: `drop-shadow(0 0 6px ${theme.colors.glow})` }} />
  </svg>
);
export const Corner: React.FC<{ position: "tl"|"tr"|"bl"|"br"; color?: string; size?: number }> =
({ position, color = theme.colors.primary, size = 60 }) => {
  const map = { tl: "0deg", tr: "90deg", br: "180deg", bl: "270deg" } as const;
  const corner = { tl: { top:40, left:40 }, tr: { top:40, right:40 },
    bl: { bottom:40, left:40 }, br: { bottom:40, right:40 } }[position];
  return <div style={{ position: "absolute", ...corner, width: size, height: size,
    transform: `rotate(${map[position]})`, pointerEvents: "none", opacity: 0.5 }}>
    <svg viewBox="0 0 60 60" width={size} height={size}>
      <path d="M0 30 L0 0 L30 0" stroke={color} strokeWidth={2} fill="none" />
      <circle cx={0} cy={0} r={4} fill={color} />
    </svg>
  </div>;
};
