import React from "react";
import { theme } from "../theme";

export const TrophyIcon: React.FC<{ progress: number; size?: number }> = ({ progress, size = 200 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity: progress }}>
    <path d="M28 15 H72 V38 A22 22 0 0 1 28 38 Z" fill={theme.colors.yellow}
      stroke={theme.colors.ink} strokeWidth={5} />
    <path d="M18 22 Q28 22 28 38 Q18 38 18 22" fill={theme.colors.ink} />
    <path d="M82 22 Q72 22 72 38 Q82 38 82 22" fill={theme.colors.ink} />
    <rect x={44} y={52} width={12} height={22} fill={theme.colors.ink} />
    <rect x={28} y={72} width={44} height={10} fill={theme.colors.yellow}
      stroke={theme.colors.ink} strokeWidth={4} />
    <rect x={20} y={82} width={60} height={8} fill={theme.colors.ink} />
  </svg>
);

export const FootballIcon: React.FC<{ progress: number; size?: number }> = ({ progress, size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity: progress }}>
    <circle cx={50} cy={50} r={44} fill={theme.colors.white} stroke={theme.colors.ink} strokeWidth={5} />
    <polygon points="50,32 64,42 60,58 40,58 36,42" fill={theme.colors.ink} />
    <polygon points="50,10 58,20 50,26 42,20" fill={theme.colors.ink} />
    <polygon points="82,32 84,44 76,48 74,38" fill={theme.colors.ink} />
    <polygon points="82,68 72,72 66,64 74,58" fill={theme.colors.ink} />
    <polygon points="18,68 26,58 34,64 28,72" fill={theme.colors.ink} />
    <polygon points="18,32 26,38 24,48 16,44" fill={theme.colors.ink} />
  </svg>
);

export const BrainIcon: React.FC<{ progress: number; scanY?: number; size?: number }> =
({ progress, scanY = 0, size = 280 }) => (
  <div style={{ background: theme.colors.white, border: theme.border, boxShadow: theme.shadow,
    padding: 16, display: "inline-block" }}>
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", opacity: progress }}>
      <ellipse cx={50} cy={50} rx={38} ry={32} fill={theme.colors.lime}
        stroke={theme.colors.ink} strokeWidth={4} />
      <path d="M50 20 V80 M28 38 Q50 32 72 38 M28 50 Q50 44 72 50 M28 62 Q50 56 72 62"
        stroke={theme.colors.ink} strokeWidth={3} fill="none" />
      <line x1={10} y1={scanY} x2={90} y2={scanY}
        stroke={theme.colors.pink} strokeWidth={5} />
    </svg>
  </div>
);

export const LockIcon: React.FC<{ progress: number; size?: number; color?: string }> =
({ progress, size = 140, color = theme.colors.lime }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M28 48 V32 A22 22 0 0 1 72 32 V48"
      stroke={theme.colors.ink} strokeWidth={9} fill="none"
      strokeDasharray={100} strokeDashoffset={100 * (1 - progress)} />
    <rect x={22} y={48} width={56} height={42} fill={color}
      stroke={theme.colors.ink} strokeWidth={5} opacity={progress} />
    <rect x={44} y={62} width={12} height={18} fill={theme.colors.ink} opacity={progress} />
  </svg>
);

export const GasPumpIcon: React.FC<{ progress: number; size?: number }> = ({ progress, size = 140 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity: progress }}>
    <rect x={18} y={22} width={44} height={66} fill={theme.colors.lime}
      stroke={theme.colors.ink} strokeWidth={5} />
    <rect x={26} y={34} width={28} height={16} fill={theme.colors.ink} />
    <path d="M62 34 Q78 34 78 55 V80" stroke={theme.colors.ink}
      strokeWidth={7} fill="none" strokeLinecap="square" />
    <rect x={72} y={76} width={12} height={12} fill={theme.colors.ink} />
  </svg>
);

export const EyeIcon: React.FC<{ progress: number; size?: number }> = ({ progress, size = 240 }) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 100 62" style={{ opacity: progress }}>
    <ellipse cx={50} cy={31} rx={44} ry={26} fill={theme.colors.white}
      stroke={theme.colors.ink} strokeWidth={5} />
    <circle cx={50} cy={31} r={16} fill={theme.colors.ink} />
    <circle cx={50} cy={31} r={6} fill={theme.colors.lime} />
  </svg>
);
