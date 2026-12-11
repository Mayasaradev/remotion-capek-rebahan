import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
export const Entrance: React.FC<{ delay?: number; y?: number; scale?: number;
  duration?: number; children: React.ReactNode; config?: typeof theme.spring.smooth; }> =
({ delay = 0, y = 40, scale = 0.94, duration, config = theme.spring.smooth, children }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config, durationInFrames: duration });
  return <div style={{ opacity: p,
    transform:`translateY(${interpolate(p,[0,1],[y,0])}px) scale(${interpolate(p,[0,1],[scale,1])})`,
    willChange:"transform, opacity" }}>{children}</div>;
};
