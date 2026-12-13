import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { mono } from "../fonts";

type Props = { text: string; delay?: number; rotate?: number };

export const Stamp: React.FC<Props> = ({ text, delay = 0, rotate = -8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [1.8, 1]);
  const o = interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        display: "inline-block",
        fontFamily: mono.fontFamily,
        fontWeight: 700,
        fontSize: theme.type.displayS,
        letterSpacing: theme.tracking.widest,
        textTransform: "uppercase",
        color: theme.colors.accent,
        border: `${theme.brutalism.borderThick}px solid ${theme.colors.accent}`,
        padding: "16px 32px",
        transform: `rotate(${rotate}deg) scale(${s})`,
        opacity: o,
      }}
    >
      {text}
    </div>
  );
};
