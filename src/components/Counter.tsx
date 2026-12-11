import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
export const Counter: React.FC<{
  from?: number; to: number; delay?: number; duration?: number;
  decimals?: number; prefix?: string; suffix?: string;
  style?: React.CSSProperties;
}> = ({ from = 0, to, delay = 0, duration = 40, decimals = 0, prefix = "", suffix = "", style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps,
    config: { damping: 200, stiffness: 60 }, durationInFrames: duration });
  const v = interpolate(p, [0, 1], [from, to]);
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
    {prefix}{v.toFixed(decimals)}{suffix}
  </span>;
};
