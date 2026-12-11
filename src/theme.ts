import { Easing } from "remotion";

export const theme = {
  colors: {
    bg: "#FFFBF5",          // cream paper
    bgAlt: "#FFF5E6",
    surface: "#FFFFFF",
    primary: "#FF5A36",     // coral vivid — hero
    primaryDim: "#E63E1A",
    accent: "#2563EB",      // electric blue
    accentDim: "#1D4ED8",
    accent2: "#FFD60A",     // vivid yellow
    pink: "#EC4899",
    ink: "#1A1614",
    text: "#1A1614",
    textDim: "#6B6660",
    danger: "#DC2626",
    success: "#059669",
    gold: "#FFB800",
    glow: "rgba(255,90,54,0.35)",
    glowCyan: "rgba(37,99,235,0.30)",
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
