import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, FONT } from "../style/tokens";

export const EndCard: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const g = useCurrentFrame();
  const enterP = interpolate(g, [from, from + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (g < from || g >= to) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        top: 900,
        padding: "40px 32px",
        background: COLORS.paper,
        border: `2px solid ${COLORS.ink}`,
        borderRadius: 6,
        boxShadow: `0 12px 40px ${COLORS.shadow}`,
        opacity: enterP,
        transform: `translateY(${(1 - enterP) * 30}px)`,
        fontFamily: FONT.family,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 24,
          fontWeight: 500,
          letterSpacing: "0.22em",
          color: COLORS.muted,
          textTransform: "uppercase",
          marginBottom: 12,
        }}
      >
        Pertanyaan
      </div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 700,
          color: COLORS.ink,
          lineHeight: 1.15,
          letterSpacing: "-0.01em",
        }}
      >
        Kamu tinggal di<br />
        <span style={{ color: COLORS.orange }}>pulau mana?</span>
      </div>
      <div
        style={{
          marginTop: 20,
          fontSize: 26,
          fontWeight: 500,
          color: COLORS.ink,
        }}
      >
        Komentar di bawah ↓
      </div>
      <div
        style={{
          marginTop: 16,
          fontSize: 20,
          color: COLORS.muted,
          fontStyle: "italic",
        }}
      >
        Besok: kenapa listrik di pulau kamu bisa lebih mahal
      </div>
    </div>
  );
};
