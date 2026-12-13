import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";

type Props = { drift?: boolean; showMargin?: boolean };

export const GridPaper: React.FC<Props> = ({ drift = false, showMargin = false }) => {
  const frame = useCurrentFrame();
  const cs = theme.grid.cellSize;
  const offset = drift ? (frame * 0.3) % cs : 0;

  return (
    <AbsoluteFill style={{ background: theme.colors.paper }}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${theme.colors.grid} 1px, transparent 1px), linear-gradient(90deg, ${theme.colors.grid} 1px, transparent 1px)`,
          backgroundSize: `${cs}px ${cs}px`,
          backgroundPosition: `${offset}px ${offset}px`,
        }}
      />
      {showMargin && (
        <div
          style={{
            position: "absolute",
            top: theme.grid.margin,
            left: theme.grid.margin,
            right: theme.grid.margin,
            bottom: theme.grid.margin,
            border: `1px dashed ${theme.colors.rule}`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
