import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents:"none" }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.primary, mixBlendMode:"soft-light", opacity:0.15 }} />
    <AbsoluteFill style={{ background:"linear-gradient(180deg, rgba(0,0,0,0.15), transparent 28%, transparent 72%, rgba(0,0,0,0.25))" }} />
  </AbsoluteFill>
);
