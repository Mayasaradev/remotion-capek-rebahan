import React from "react";
import { theme } from "../theme";

type Props = {
  children: React.ReactNode;
  fill?: string;
  border?: number;
  shadow?: number;
  pad?: number | string;
  style?: React.CSSProperties;
};

export const BrutalBox: React.FC<Props> = ({
  children,
  fill,
  border = theme.brutalism.border,
  shadow = theme.brutalism.shadow,
  pad = theme.space.s4,
  style,
}) => (
  <div
    style={{
      background: fill ?? theme.colors.paper,
      border: `${border}px solid ${theme.colors.ink}`,
      boxShadow: `${shadow}px ${shadow}px 0 ${theme.colors.ink}`,
      borderRadius: 0,
      padding: pad,
      ...style,
    }}
  >
    {children}
  </div>
);
