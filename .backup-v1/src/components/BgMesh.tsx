import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
export const BgMesh: React.FC = () => {
  const f = useCurrentFrame();
  const d1 = Math.sin(f/55)*50, d2 = Math.cos(f/70)*40;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <div style={{ position:"absolute", width:1400, height:1400, borderRadius:"50%",
        top:-550, left:-300+d1, filter:"blur(60px)",
        background:`radial-gradient(circle, ${theme.colors.primary}33, transparent 62%)` }} />
      <div style={{ position:"absolute", width:1000, height:1000, borderRadius:"50%",
        bottom:-450, right:-250-d2, filter:"blur(80px)",
        background:`radial-gradient(circle, ${theme.colors.accent}22, transparent 65%)` }} />
    </AbsoluteFill>
  );
};
