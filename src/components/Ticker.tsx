import React from "react";
import { useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { mono } from "../fonts";

type Props = {
  text: string;
  speed?: number;
  fill?: string;
  color?: string;
  height?: number;
  thickness?: number;
};

export const Ticker: React.FC<Props> = ({
  text,
  speed = 4,
  fill = theme.colors.ink,
  color = theme.colors.lime,
  height = 64,
  thickness = theme.brutalism.border,
}) => {
  const frame = useCurrentFrame();
  const content = `${text}  ·  ${text}  ·  ${text}  ·  ${text}`;
  const x = -(frame * speed) % 2000;
  return (
    <div
      style={{
        width: "100%",
        height,
        background: fill,
        borderTop: `${thickness}px solid ${theme.colors.ink}`,
        borderBottom: `${thickness}px solid ${theme.colors.ink}`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          whiteSpace: "nowrap",
          fontFamily: mono.fontFamily,
          fontWeight: 700,
          fontSize: height * 0.5,
          letterSpacing: theme.tracking.wider,
          textTransform: "uppercase",
          color,
          transform: `translateX(${x}px)`,
        }}
      >
        {content}
      </div>
    </div>
  );
};
