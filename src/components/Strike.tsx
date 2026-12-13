import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { theme } from "../theme";

type Props = {
  children: React.ReactNode;
  delay?: number;
  color?: string;
  thickness?: number;
};

export const Strike: React.FC<Props> = ({ children, delay = 0, color, thickness = 14 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: theme.ease.out,
  });
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: -4,
          right: -4,
          top: "50%",
          height: thickness,
          background: color ?? theme.colors.lime,
          transform: `translateY(-50%) scaleX(${p})`,
          transformOrigin: "left center",
        }}
      />
    </span>
  );
};
