import { Easing } from "remotion";

export const theme = {
  colors: {
    ink: "#0A0A0A",
    paper: "#F2EFE6",
    paperAlt: "#E5E0D3",
    lime: "#C6F135",
    accent: "#FF4D2E",
    textDim: "#6B6B63",
    grid: "rgba(10,10,10,0.08)",
  },
  fonts: {
    display: "Clash Display",
    body: "Inter",
    mono: "JetBrains Mono",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
    snap: Easing.bezier(0.2, 0, 0, 1),
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
  },
  brutalism: {
    border: 4,
    shadowOffset: 8,
    radius: 0,
    grid: { cols: 12, gutter: 24, margin: 64 },
  },
} as const;
