import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { theme } from "../theme";

export const SafeArea: React.FC = () => {
  const { height } = useVideoConfig();
  const padTop = height * 0.10;
  const padBottom = height * 0.15;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: padTop,
          background: "rgba(255, 61, 0, 0.08)",
          borderBottom: `2px dashed ${theme.colors.accent}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: padBottom,
          background: "rgba(255, 61, 0, 0.08)",
          borderTop: `2px dashed ${theme.colors.accent}`,
        }}
      />
    </AbsoluteFill>
  );
};
