import React from "react";
import { COLORS } from "../theme";

export const MockPhone: React.FC<{
  children?: React.ReactNode;
  glow?: number; // 0..1 intensitas cahaya dari layar
  shakeX?: number;
  shakeY?: number;
}> = ({ children, glow = 1, shakeX = 0, shakeY = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: "50%",
      top: "50%",
      width: 760,
      height: 1520,
      transform: `translate(calc(-50% + ${shakeX}px), calc(-50% + ${shakeY}px))`,
      borderRadius: 74,
      background: "#0A0D13",
      border: "10px solid #1A2130",
      boxShadow: `0 0 ${120 * glow}px ${COLORS.cyan}22, 0 0 240px ${COLORS.cyan}11,
                  0 40px 120px rgba(0,0,0,0.8)`,
      overflow: "hidden",
    }}
  >
    {/* Notch */}
    <div
      style={{
        position: "absolute",
        top: 18,
        left: "50%",
        transform: "translateX(-50%)",
        width: 200,
        height: 34,
        borderRadius: 20,
        background: "#05070B",
        zIndex: 30,
      }}
    />
    {children}
  </div>
);
