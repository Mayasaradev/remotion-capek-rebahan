import React from "react";
import { COLORS, FONT } from "../style/tokens";

export const Header: React.FC<{ text: string; sub?: string }> = ({
  text,
  sub,
}) => (
  <div
    style={{
      position: "absolute",
      top: 70,
      left: 60,
      right: 60,
      fontFamily: FONT.family,
    }}
  >
    <div
      style={{
        fontSize: 22,
        fontWeight: FONT.weights.medium,
        color: COLORS.muted,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
      }}
    >
      {sub ?? "EPISODE 01"}
    </div>
    <div
      style={{
        fontSize: 42,
        fontWeight: FONT.weights.bold,
        color: COLORS.ink,
        marginTop: 4,
        letterSpacing: "-0.01em",
      }}
    >
      {text}
    </div>
  </div>
);
