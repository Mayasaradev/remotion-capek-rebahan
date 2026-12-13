import React from "react";
import { theme } from "../theme";

// NOTE: parent must have `position: relative` for corner marks to anchor.
type Corner = "tl" | "tr" | "bl" | "br";

type Props = {
  size?: number;
  thickness?: number;
  color?: string;
  corners?: Corner[];
};

export const Crosshair: React.FC<Props> = ({
  size = 32,
  thickness = theme.brutalism.borderThin,
  color = theme.colors.ink,
  corners = ["tl", "tr", "bl", "br"],
}) => {
  const arm = size / 2;
  const pos = (p: Corner): React.CSSProperties => {
    const base: React.CSSProperties = { position: "absolute", width: size, height: size };
    if (p === "tl") return { ...base, top: -arm, left: -arm };
    if (p === "tr") return { ...base, top: -arm, right: -arm };
    if (p === "bl") return { ...base, bottom: -arm, left: -arm };
    return { ...base, bottom: -arm, right: -arm };
  };
  const bar = (dir: "h" | "v"): React.CSSProperties => ({
    position: "absolute",
    background: color,
    ...(dir === "h"
      ? { left: 0, right: 0, top: arm - thickness / 2, height: thickness }
      : { top: 0, bottom: 0, left: arm - thickness / 2, width: thickness }),
  });
  return (
    <>
      {corners.map((c) => (
        <div key={c} style={pos(c)}>
          <div style={bar("h")} />
          <div style={bar("v")} />
        </div>
      ))}
    </>
  );
};
