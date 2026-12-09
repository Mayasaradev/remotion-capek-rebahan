import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";
import { Grain } from "../components/Grain";
import { Vignette } from "../components/Vignette";

/* ---------- Latar: kamar + kasur + orang rebahan ---------- */
const RoomScene: React.FC = () => (
  <svg
    viewBox="0 0 1080 1920"
    width="100%"
    height="100%"
    preserveAspectRatio="xMidYMid slice"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#141A24" />
        <stop offset="100%" stopColor="#080B10" />
      </linearGradient>
      <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0A0D13" />
        <stop offset="100%" stopColor="#04060A" />
      </linearGradient>
      <linearGradient id="rayGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#FFD9A0" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#FFD9A0" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="phoneGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#4DE1FF" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#4DE1FF" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Dinding */}
    <rect width="1080" height="1920" fill="url(#wallGrad)" />

    {/* Jendela */}
    <rect
      x="70"
      y="220"
      width="380"
      height="560"
      rx="6"
      fill="#0E131C"
      stroke="#232B39"
      strokeWidth="3"
    />
    <line
      x1="260"
      y1="220"
      x2="260"
      y2="780"
      stroke="#232B39"
      strokeWidth="3"
    />
    <line x1="70" y1="500" x2="450" y2="500" stroke="#232B39" strokeWidth="3" />

    {/* God rays */}
    <polygon points="70,260 1080,900 1080,1300 70,700" fill="url(#rayGrad)" />

    {/* Jam dinding 14:30 */}
    <circle
      cx="830"
      cy="470"
      r="95"
      fill="#0C111A"
      stroke="#232B39"
      strokeWidth="4"
    />
    <circle
      cx="830"
      cy="470"
      r="82"
      fill="none"
      stroke="#1A2130"
      strokeWidth="1"
    />
    <text
      x="830"
      y="495"
      textAnchor="middle"
      fill="#8892A6"
      fontFamily="Inter, sans-serif"
      fontSize="44"
      fontWeight="700"
      letterSpacing="2"
    >
      14:30
    </text>

    {/* Lantai */}
    <rect x="0" y="1080" width="1080" height="840" fill="url(#floorGrad)" />
    <line
      x1="0"
      y1="1080"
      x2="1080"
      y2="1080"
      stroke="#232B39"
      strokeWidth="2"
      opacity="0.5"
    />

    {/* Kasur */}
    <rect x="50" y="1000" width="980" height="540" rx="24" fill="#0D1119" />
    <rect x="70" y="960" width="940" height="180" rx="24" fill="#1A2130" />
    <rect x="50" y="820" width="140" height="740" rx="14" fill="#0A0D13" />

    {/* Bantal */}
    <ellipse cx="300" cy="935" rx="130" ry="58" fill="#232B39" />

    {/* Orang di balik selimut */}
    <path
      d="M 210 960 Q 400 850 700 900 Q 900 940 970 980 L 970 1030 L 210 1030 Z"
      fill="#1E2533"
    />
    <ellipse cx="340" cy="905" rx="62" ry="66" fill="#0F131B" />

    {/* HP + glow */}
    <ellipse cx="650" cy="880" rx="110" ry="80" fill="url(#phoneGlow)" />
    <rect
      x="610"
      y="855"
      width="80"
      height="50"
      rx="6"
      fill="#4DE1FF"
      opacity="0.6"
    />
  </svg>
);

/* ---------- Partikel debu mengambang ---------- */
const Dust: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      {Array.from({ length: 26 }).map((_, i) => {
        const seed = (i * 157) % 1000;
        const baseX = 80 + ((seed * 17) % 700);
        const baseY = 260 + ((seed * 23) % 640);
        const speed = 0.25 + (i % 4) * 0.15;
        const y = baseY - ((frame * speed) % 300);
        const x = baseX + Math.sin((frame + i * 12) * 0.03) * 20;
        const op = 0.1 + Math.abs(Math.sin((frame + i * 7) * 0.04)) * 0.25;
        const r = 2 + (i % 3);
        return (
          <circle key={i} cx={x} cy={y} r={r} fill="#FFD9A0" opacity={op} />
        );
      })}
    </svg>
  );
};

export const Beat1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow push-in 100% → 106%
  const scale = interpolate(frame, [0, 92], [1, 1.06], {
    extrapolateRight: "clamp",
  });

  // "CAPEK?" punch-in (mulai frame 10)
  const textSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 8, stiffness: 180, mass: 0.5 },
  });
  const textScale = interpolate(textSpring, [0, 1], [1.35, 1]);
  const textOpacity = interpolate(frame, [8, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <RoomScene />
        <Dust />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 200,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 240,
            color: COLORS.white,
            opacity: textOpacity,
            transform: `scale(${textScale})`,
            letterSpacing: "0.02em",
            textShadow: `0 0 60px ${COLORS.red}66, 0 0 120px ${COLORS.red}33`,
            textAlign: "center",
          }}
        >
          CAPEK?
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
