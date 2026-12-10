import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, FONT } from "../style/tokens";

type Position = "top" | "mid" | "bottom" | "left" | "right";

export const InfoCard: React.FC<{
  from: number;
  to: number;
  eyebrow?: string;
  value?: string;
  unit?: string;
  label?: string;
  body?: string;
  source?: string;
  icon?: React.ReactNode;
  position?: Position;
  accent?: string;
}> = ({
  from,
  to,
  eyebrow,
  value,
  unit,
  label,
  body,
  source,
  icon,
  position = "mid",
  accent = COLORS.orange,
}) => {
  const g = useCurrentFrame();

  const enterP = interpolate(g, [from, from + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const exitP = interpolate(g, [to - 10, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const p = enterP * exitP;
  if (p <= 0.001) return null;

  const topMap: Record<Position, number> = {
    top: 180,
    mid: 620,
    bottom: 1000,
    left: 500,
    right: 500,
  };
  const leftMap: Record<Position, number> = {
    top: 60,
    mid: 60,
    bottom: 60,
    left: 60,
    right: 380,
  };
  const top = topMap[position] + (1 - enterP) * 40;
  const left = leftMap[position];

  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        right: position === "right" ? 60 : undefined,
        width: position === "right" ? "auto" : 540,
        padding: "26px 28px 22px",
        background: COLORS.paper,
        border: `1.5px solid ${COLORS.ink}`,
        borderRadius: 4,
        boxShadow: `0 10px 32px ${COLORS.shadow}, 0 2px 0 ${COLORS.ink}`,
        opacity: p,
        fontFamily: FONT.family,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 6,
          background: accent,
          borderRadius: "4px 0 0 4px",
        }}
      />

      {eyebrow && (
        <div
          style={{
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: "0.24em",
            color: COLORS.muted,
            textTransform: "uppercase",
            marginBottom: 10,
            marginLeft: 10,
          }}
        >
          {eyebrow}
        </div>
      )}

      {(value || icon) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginLeft: 10,
          }}
        >
          {icon && <div style={{ flexShrink: 0, color: accent }}>{icon}</div>}
          {value && (
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <div
                style={{
                  fontSize: 76,
                  fontWeight: 700,
                  color: accent,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                {value}
              </div>
              {unit && (
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 700,
                    color: accent,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {unit}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {label && (
        <div
          style={{
            fontSize: 26,
            fontWeight: 500,
            color: COLORS.ink,
            marginTop: 10,
            marginLeft: 10,
            lineHeight: 1.25,
          }}
        >
          {label}
        </div>
      )}

      {body && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 400,
            color: COLORS.ink,
            marginTop: 8,
            marginLeft: 10,
            lineHeight: 1.35,
            opacity: 0.85,
          }}
        >
          {body}
        </div>
      )}

      {source && (
        <div
          style={{
            fontSize: 15,
            fontWeight: 400,
            color: COLORS.muted,
            fontStyle: "italic",
            marginTop: 14,
            marginLeft: 10,
            paddingTop: 10,
            borderTop: `1px solid ${COLORS.muted}`,
            opacity: 0.75,
          }}
        >
          Sumber: {source}
        </div>
      )}
    </div>
  );
};
