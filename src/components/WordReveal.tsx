import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

export const WordReveal: React.FC<{
  text: string;
  delay?: number;
  per?: number;
  highlight?: string;
  highlightBg?: string;
  style?: React.CSSProperties;
  rotate?: number;
}> = ({ text, delay = 0, per = 4, highlight, highlightBg = theme.colors.lime, style, rotate = -3 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.18em", ...style }}>
      {text.split(" ").map((word, i) => {
        const p = spring({ frame: f - delay - i * per, fps, config: theme.spring.snap });
        const isHi = highlight && word.toLowerCase().includes(highlight.toLowerCase());
        return (
          <span key={i} style={{
            display: "inline-block",
            opacity: interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${(1 - p) * 40}px) rotate(${(1 - p) * rotate}deg)`,
            background: isHi ? highlightBg : undefined,
            border: isHi ? "4px solid #0A0A0A" : undefined,
            boxShadow: isHi ? "6px 6px 0 #0A0A0A" : undefined,
            padding: isHi ? "0.02em 0.2em" : undefined,
            marginRight: isHi ? "10px" : undefined,
          }}>{word}</span>
        );
      })}
    </div>
  );
};
