import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, FONT, LAYOUT } from "../style/tokens";

export const NumberCard: React.FC<{
  from: number;
  to: number;
  value: string;
  unit?: string;
  label: string;
  source?: string;
}> = ({ from, to, value, unit, label, source }) => {
  const g = useCurrentFrame();
  const enterP = interpolate(g, [from, from + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exitP = interpolate(g, [to - 10, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const p = enterP * exitP;
  if (p <= 0) return null;

  const y = (1 - enterP) * 40;

  return (
    <div
      style={{
        position: "absolute",
        top: LAYOUT.cardZone.top,
        height: LAYOUT.cardZone.height,
        left: 80,
        right: 80,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        opacity: p,
        transform: `translateY(${y}px)`,
        fontFamily: FONT.family,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
        <div
          style={{
            fontSize: FONT.size.cardValue,
            fontWeight: FONT.weights.bold,
            color: COLORS.orange,
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          {value}
        </div>
        {unit && (
          <div
            style={{
              fontSize: 72,
              fontWeight: FONT.weights.bold,
              color: COLORS.orange,
              letterSpacing: "-0.01em",
            }}
          >
            {unit}
          </div>
        )}
      </div>
      <div
        style={{
          fontSize: FONT.size.cardLabel,
          fontWeight: FONT.weights.medium,
          color: COLORS.ink,
          marginTop: 14,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      {source && (
        <div
          style={{
            fontSize: 22,
            color: COLORS.muted,
            marginTop: 8,
            fontStyle: "italic",
          }}
        >
          Sumber: {source}
        </div>
      )}
    </div>
  );
};
