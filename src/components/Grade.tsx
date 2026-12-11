import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents:"none" }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.primary, mixBlendMode:"soft-light", opacity:0.07 }} />
    <AbsoluteFill style={{ background:"linear-gradient(180deg, rgba(255,255,255,0.25), transparent 22%, transparent 78%, rgba(0,0,0,0.05))" }} />
  </AbsoluteFill>
);
