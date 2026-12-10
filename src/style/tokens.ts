export const COLORS = {
  paper:  "#F2EFE8",
  ink:    "#14202E",
  orange: "#E4572E",
  teal:   "#2A7F7F",
  muted:  "#8A8A80",
  white:  "#FFFFFF",
  shadow: "rgba(20, 32, 46, 0.15)",
} as const;

export const FONT = {
  family: "Fira Sans",
  weights: { regular: 400, medium: 500, bold: 700 },
  size: {
    caption:   56,
    header:    36,
    cardValue: 140,
    cardLabel: 32,
    cta:       64,
  },
} as const;

export const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationSec: 165.68,
} as const;

export const LAYOUT = {
  header:     { top: 0,    height: 150 },
  stage:      { top: 150,  height: 1230 },
  cardZone:   { top: 1000, height: 380 },
  caption:    { top: 1430, height: 190 },
  safeBottom: { top: 1620, height: 300 },
} as const;
