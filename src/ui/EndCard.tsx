import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, FONT } from "../style/tokens";

export const EndCard: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const g = useCurrentFrame();
  const enterP = interpolate(g, [from, from + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exitP = interpolate(g, [to - 15, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const p = enterP * exitP;
  if (p <= 0.001) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 520,
        padding: "46px 34px 40px",
        background: COLORS.paper,
        border: `2.5px solid ${COLORS.ink}`,
        borderRadius: 6,
        boxShadow: `0 18px 48px ${COLORS.shadow}, 0 4px 0 ${COLORS.ink}`,
        opacity: p,
        transform: `translateY(${(1 - enterP) * 40}px) scale(${0.96 + 0.04 * enterP})`,
        fontFamily: FONT.family,
        textAlign: "center",
      }}
    >
      {/* Accent bar top */}
      <div
        style={{
          position: "absolute",
          left: 0, right: 0, top: 0,
          height: 8,
          background: COLORS.orange,
          borderRadius: "4px 4px 0 0",
        }}
      />
      <div
        style={{
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: "0.28em",
          color: COLORS.muted,
          textTransform: "uppercase",
          marginTop: 8,
          marginBottom: 16,
        }}
      >
        Pertanyaan
      </div>
      <div
        style={{
          fontSize: 54,
          fontWeight: 700,
          color: COLORS.ink,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
        }}
      >
        Kamu tinggal di<br />
        <span style={{ color: COLORS.orange }}>pulau mana?</span>
      </div>
      <div
        style={{
          marginTop: 24,
          fontSize: 28,
          fontWeight: 500,
          color: COLORS.ink,
        }}
      >
        Komentar di bawah ↓
      </div>
      <div
        style={{
          marginTop: 20,
          paddingTop: 18,
          fontSize: 19,
          color: COLORS.muted,
          fontStyle: "italic",
          borderTop: `1px solid ${COLORS.muted}`,
          lineHeight: 1.35,
        }}
      >
        Besok: kenapa listrik di pulau kamu bisa lebih mahal
      </div>
    </div>
  );
};
