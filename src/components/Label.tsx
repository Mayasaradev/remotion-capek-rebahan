import React from "react";
import { theme } from "../theme";
import { mono } from "../fonts";

type Props = {
  children: React.ReactNode;
  size?: "s" | "m" | "l";
  variant?: "default" | "lime" | "ink";
  tick?: boolean;
  style?: React.CSSProperties;
};

export const Label: React.FC<Props> = ({ children, size = "m", variant = "default", tick = false, style }) => {
  const fontSize = size === "s" ? theme.type.monoS : size === "l" ? theme.type.monoL : theme.type.monoM;
  const filled = variant !== "default";
  const bg = variant === "lime" ? theme.colors.lime : theme.colors.ink;
  const fg = variant === "ink" ? theme.colors.paper : theme.colors.ink;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: theme.space.s2,
        fontFamily: mono.fontFamily,
        fontWeight: 700,
        fontSize,
        letterSpacing: theme.tracking.wider,
        textTransform: "uppercase",
        color: fg,
        background: filled ? bg : "transparent",
        padding: filled ? "4px 10px" : 0,
        border: filled ? `${theme.brutalism.borderThin}px solid ${theme.colors.ink}` : "none",
        ...style,
      }}
    >
      {tick && (
        <span
          aria-hidden
          style={{
            display: "inline-block",
            width: fontSize * 0.55,
            height: fontSize * 0.55,
            background: variant === "lime" ? theme.colors.ink : theme.colors.lime,
            border: `${theme.brutalism.borderThin}px solid ${theme.colors.ink}`,
          }}
        />
      )}
      {children}
    </span>
  );
};
