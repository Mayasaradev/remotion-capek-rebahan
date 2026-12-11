import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
export const BgMesh: React.FC = () => {
  const f = useCurrentFrame();
  const d1 = Math.sin(f/55)*50, d2 = Math.cos(f/70)*40, d3 = Math.sin(f/85)*60;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <div style={{ position:"absolute", width:1200, height:1200, borderRadius:"50%",
        top:-450, left:-300+d1, filter:"blur(90px)",
        background:`radial-gradient(circle, ${theme.colors.primary}33, transparent 65%)` }} />
      <div style={{ position:"absolute", width:900, height:900, borderRadius:"50%",
        bottom:-350, right:-250-d2, filter:"blur(100px)",
        background:`radial-gradient(circle, ${theme.colors.accent}2E, transparent 65%)` }} />
      <div style={{ position:"absolute", width:700, height:700, borderRadius:"50%",
        top:"45%", left:"50%", marginLeft:-350, filter:"blur(110px)",
        background:`radial-gradient(circle, ${theme.colors.accent2}33, transparent 70%)`,
        transform:`translateY(${d3}px)` }} />
    </AbsoluteFill>
  );
};
