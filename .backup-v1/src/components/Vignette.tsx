import React from "react";
import { AbsoluteFill } from "remotion";
export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents:"none",
    background:"radial-gradient(ellipse at center, transparent 56%, rgba(0,0,0,0.28) 100%)" }} />
);
