import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";

export const HardCut: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.stiff });
  const s = interpolate(p, [0, 1], [1.06, 1]);
  return <div style={{ transform: `scale(${s})` }}>{children}</div>;
};
