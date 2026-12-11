export const theme = {
  colors: {
    bg: "#F5F2E8",      // cream paper
    ink: "#0A0A0A",     // pure black
    lime: "#C6FF3D",    // hero accent
    limeDim: "#A8DC1A",
    pink: "#FF3366",
    blue: "#0066FF",
    yellow: "#FFD60A",
    white: "#FFFFFF",
    gray: "#8A8578",
    gridLine: "rgba(10,10,10,0.08)",
  },
  fonts: {
    display: '"Anton", "Impact", sans-serif',
    body: '"Inter", "Helvetica Neue", sans-serif',
    mono: '"Space Mono", "Courier New", monospace',
  },
  spring: {
    snap: { damping: 20, stiffness: 350, mass: 0.5 },
    pop: { damping: 14, stiffness: 280, mass: 0.6 },
    settle: { damping: 30, stiffness: 200, mass: 0.8 },
  },
  // Neo-brutalist helpers
  border: "4px solid #0A0A0A",
  shadow: "8px 8px 0 #0A0A0A",
  shadowSm: "4px 4px 0 #0A0A0A",
  shadowLg: "12px 12px 0 #0A0A0A",
} as const;
