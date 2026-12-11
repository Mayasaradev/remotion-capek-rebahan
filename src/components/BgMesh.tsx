import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";

export const BgMesh: React.FC = () => {
  const f = useCurrentFrame();
  const wobble = Math.sin(f / 90) * 0.008;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      {/* Swiss grid lines */}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", transform: `scale(${1 + wobble})` }}
      >
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={1920}
            stroke={theme.colors.ink} strokeOpacity={0.07} strokeWidth={1.5} />
        ))}
        {Array.from({ length: 25 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 80} x2={1080} y2={i * 80}
            stroke={theme.colors.ink} strokeOpacity={0.07} strokeWidth={1.5} />
        ))}
      </svg>
      {/* Corner brutalist blocks */}
      <div style={{ position: "absolute", top: 0, left: 0, width: 84, height: 84,
        background: theme.colors.lime, borderRight: theme.border, borderBottom: theme.border }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: 56, height: 56,
        background: theme.colors.pink, borderLeft: theme.border, borderBottom: theme.border }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, width: 56, height: 56,
        background: theme.colors.blue, borderRight: theme.border, borderTop: theme.border }} />
      <div style={{ position: "absolute", bottom: 0, right: 0, width: 84, height: 84,
        background: theme.colors.yellow, borderLeft: theme.border, borderTop: theme.border }} />
    </AbsoluteFill>
  );
};
