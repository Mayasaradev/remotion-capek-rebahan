import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
export const WordReveal: React.FC<{ text: string; delay?: number; per?: number;
  highlight?: string; style?: React.CSSProperties; highlightColor?: string; }> =
({ text, delay = 0, per = 3, highlight, style, highlightColor }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return <div style={{ display:"flex", flexWrap:"wrap", gap:"0.22em", ...style }}>
    {text.split(" ").map((word, i) => {
      const p = spring({ frame: f - delay - i*per, fps, config: theme.spring.snappy });
      const isHi = highlight && word.toLowerCase() === highlight.toLowerCase();
      return <span key={i} style={{ display:"inline-block", opacity:p,
        transform:`translateY(${interpolate(p,[0,1],[30,0])}px)`,
        color: isHi ? (highlightColor ?? theme.colors.primary) : undefined }}>{word}</span>;
    })}
  </div>;
};
