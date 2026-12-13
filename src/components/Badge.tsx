import React from "react";
import { theme } from "../theme";
import { mono } from "../fonts";

type Props = { children: React.ReactNode; fill?: string };

export const Badge: React.FC<Props> = ({ children, fill = theme.colors.lime }) => (
  <span
    style={{
      display: "inline-block",
      fontFamily: mono.fontFamily,
      fontWeight: 700,
      fontSize: theme.type.monoS,
      letterSpacing: theme.tracking.wide,
      textTransform: "uppercase",
      color: theme.colors.ink,
      background: fill,
      padding: "6px 12px",
      border: `${theme.brutalism.borderThin}px solid ${theme.colors.ink}`,
      boxShadow: `${theme.brutalism.shadowSmall}px ${theme.brutalism.shadowSmall}px 0 ${theme.colors.ink}`,
    }}
  >
    {children}
  </span>
);
