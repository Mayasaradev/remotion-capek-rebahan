import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";

type Props = {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  from?: number;
};

export const Entrance: React.FC<Props> = ({ children, delay = 0, distance = 40, from = 0.94 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const y = interpolate(p, [0, 1], [distance, 0]);
  const s = interpolate(p, [0, 1], [from, 1]);
  return <div style={{ opacity: p, transform: `translateY(${y}px) scale(${s})` }}>{children}</div>;
};
