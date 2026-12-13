import React from "react";
import { theme } from "../theme";

type Props = {
  dir?: "right" | "down" | "left" | "up";
  length?: number;
  thickness?: number;
  color?: string;
  style?: React.CSSProperties;
};

export const Arrow: React.FC<Props> = ({
  dir = "right",
  length = 120,
  thickness = 10,
  color = theme.colors.ink,
  style,
}) => {
  const head = thickness * 2.2;
  const shaftLen = length - head;
  const h = thickness;
  const w = shaftLen;
  const rot = dir === "right" ? 0 : dir === "down" ? 90 : dir === "left" ? 180 : 270;
  const svgW = dir === "down" || dir === "up" ? h * 2.4 : length;
  const svgH = dir === "down" || dir === "up" ? length : h * 2.4;

  return (
    <div
      style={{
        display: "inline-block",
        transform: `rotate(${rot}deg)`,
        transformOrigin: "center",
        width: length,
        height: h * 2.4,
        ...style,
      }}
    >
      <svg width={length} height={h * 2.4} viewBox={`0 0 ${length} ${h * 2.4}`} style={{ display: "block" }}>
        <rect x={0} y={h * 0.7} width={w} height={h} fill={color} />
        <polygon points={`${w},${h * 0.7 - head / 2 + h / 2} ${length},${h * 1.2} ${w},${h * 0.7 + head / 2 + h / 2}`} fill={color} />
      </svg>
    </div>
  );
};
