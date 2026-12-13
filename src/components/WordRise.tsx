import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";

export type WordPart = string | { text: string; color?: string };

type Props = {
  parts: WordPart[];
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
};

export const WordRise: React.FC<Props> = ({ parts, delay = 0, stagger = 3, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25em", justifyContent: "center", ...style }}>
      {parts.map((part, i) => {
        const isObj = typeof part !== "string";
        const text = isObj ? (part as { text: string }).text : part;
        const color = isObj ? (part as { text: string; color?: string }).color : undefined;
        const p = spring({
          frame: frame - delay - i * stagger,
          fps,
          config: theme.spring.snappy,
        });
        const y = interpolate(p, [0, 1], [60, 0]);
        return (
          <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${y}px)`, color }}>
            {text}
          </span>
        );
      })}
    </div>
  );
};
