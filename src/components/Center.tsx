import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";

export const Center: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: theme.grid.margin, ...style }}>
    {children}
  </AbsoluteFill>
);
