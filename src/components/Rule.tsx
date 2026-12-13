import React from "react";
import { theme } from "../theme";

type Props = {
  thickness?: number;
  length?: number | string;
  color?: string;
  style?: React.CSSProperties;
};

export const Rule: React.FC<Props> = ({ thickness = theme.brutalism.border, length = "100%", color = theme.colors.ink, style }) => (
  <div style={{ width: length, height: thickness, background: color, ...style }} />
);
