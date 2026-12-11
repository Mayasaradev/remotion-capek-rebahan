import React from "react";
import { theme } from "../theme";
export const MapIndonesia: React.FC<{ progress: number; highlightPapua?: boolean; width?: number }> =
({ progress, highlightPapua = true, width = 800 }) => (
  <svg width={width} height={width*0.5} viewBox="0 0 200 100" style={{ opacity: progress }}>
    {/* Sumatra */}
    <path d="M18 25 L28 20 L32 40 L24 55 L18 55 Z" fill={theme.colors.primary} opacity={0.3} />
    {/* Java */}
    <path d="M45 62 L72 60 L74 66 L46 68 Z" fill={theme.colors.primary} opacity={0.4} />
    {/* Kalimantan */}
    <path d="M80 30 L105 28 L110 52 L90 55 Z" fill={theme.colors.primary} opacity={0.35} />
    {/* Sulawesi */}
    <path d="M118 32 L126 28 L128 42 L122 46 L124 55 L118 52 Z" fill={theme.colors.primary} opacity={0.3} />
    {/* Papua */}
    <path d="M155 40 L190 36 L192 58 L172 62 L158 55 Z"
      fill={highlightPapua ? theme.colors.accent : theme.colors.primary}
      opacity={progress} style={{ filter: highlightPapua ? `drop-shadow(0 0 10px ${theme.colors.glowCyan})` : undefined }} />
    {highlightPapua && (
      <circle cx={174} cy={49} r={4} fill={theme.colors.danger}>
        <animate attributeName="r" values="4;8;4" dur="1.2s" repeatCount="indefinite" />
      </circle>
    )}
  </svg>
);
