import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

export const Entrance: React.FC<{
  delay?: number;
  from?: "bottom" | "top" | "left" | "right";
  distance?: number;
  rotate?: number;
  children: React.ReactNode;
}> = ({ delay = 0, from = "bottom", distance = 80, rotate = 0, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: theme.spring.snap });
  const x = from === "left" ? (1 - p) * -distance : from === "right" ? (1 - p) * distance : 0;
  const y = from === "top" ? (1 - p) * -distance : from === "bottom" ? (1 - p) * distance : 0;
  return (
    <div style={{
      opacity: interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
      transform: `translate(${x}px, ${y}px) rotate(${(1 - p) * rotate}deg)`,
    }}>{children}</div>
  );
};
