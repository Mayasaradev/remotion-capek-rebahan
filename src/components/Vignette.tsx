import React from "react";
import { AbsoluteFill } from "remotion";
export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents:"none",
    background:"radial-gradient(ellipse at center, transparent 62%, rgba(60,30,10,0.10) 100%)" }} />
);
