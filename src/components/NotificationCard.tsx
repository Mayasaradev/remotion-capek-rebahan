import React from "react";
import { COLORS, FONTS } from "../theme";

export const NotificationCard: React.FC<{
  icon: "chat" | "reply" | "heart";
  label: string;
  sub: string;
  accent: string;
  style?: React.CSSProperties;
}> = ({ icon, label, sub, accent, style }) => {
  const iconChar = icon === "chat" ? "💬" : icon === "reply" ? "↩" : "♥";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "26px 30px",
        borderRadius: 26,
        background: "rgba(20, 26, 36, 0.92)",
        border: `2px solid ${accent}55`,
        boxShadow: `0 0 40px ${accent}33, 0 20px 60px rgba(0,0,0,0.6)`,
        backdropFilter: "blur(20px)",
        ...style,
      }}
    >
      <div
        style={{
          width: 78,
          height: 78,
          borderRadius: 20,
          background: `${accent}22`,
          border: `2px solid ${accent}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
          color: accent,
          flexShrink: 0,
        }}
      >
        {iconChar}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 800,
            fontSize: 36,
            color: COLORS.white,
            letterSpacing: "0.02em",
            lineHeight: 1.15,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 500,
            fontSize: 24,
            color: COLORS.muted,
            marginTop: 6,
            letterSpacing: "0.01em",
          }}
        >
          {sub}
        </div>
      </div>
    </div>
  );
};
