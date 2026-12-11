import { Easing } from "remotion";

export const theme = {
  colors: {
    bg: "#0A0A0F", bgAlt: "#12121A",
    primary: "#7C3AED", primaryDim: "#5B21B6",
    accent: "#22D3EE", accentDim: "#0E7490",
    text: "#F4F4F5", textDim: "#A1A1AA",
    danger: "#EF4444", success: "#10B981", gold: "#F59E0B",
    glow: "rgba(124,58,237,0.55)", glowCyan: "rgba(34,211,238,0.45)",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
    inOut: Easing.bezier(0.65, 0, 0.35, 1),
    expo: Easing.bezier(0.87, 0, 0.13, 1),
  },
  spring: {
    smooth: { damping: 200, stiffness: 100, mass: 1 },
    snappy: { damping: 20, stiffness: 200, mass: 0.8 },
    bouncy: { damping: 12, stiffness: 180, mass: 1 },
    heavy: { damping: 30, stiffness: 60, mass: 1.2 },
  },
  fonts: {
    display: '"Anton", "Impact", sans-serif',
    body: '"Inter", "Helvetica Neue", sans-serif',
  },
} as const;
