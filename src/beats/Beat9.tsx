import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";
import { Grain } from "../components/Grain";
import { Vignette } from "../components/Vignette";

/* =========================================================
   SUB-CUT A — Siluet tenang + slow push (frame 0–106)
   ========================================================= */

const CalmFigure: React.FC = () => {
  const frame = useCurrentFrame();
  // Breathing halus — scale 1.000 → 1.008 dalam 100 frame
  const breath = 1 + Math.sin(frame * 0.045) * 0.008;
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Lantai / pedestal */}
      <line
        x1="0"
        y1="1420"
        x2="1080"
        y2="1420"
        stroke={COLORS.border}
        strokeWidth="2"
        opacity="0.4"
      />

      {/* Siluet duduk (meditasi santai) */}
      <g transform={`translate(540, 1230) scale(${breath})`}>
        {/* Kepala */}
        <circle
          cx="0"
          cy="-260"
          r="60"
          fill="#0F131B"
          stroke={COLORS.muted}
          strokeWidth="2"
          opacity="0.85"
        />
        {/* Leher */}
        <rect x="-22" y="-210" width="44" height="40" fill="#0F131B" />
        {/* Badan */}
        <path
          d="M -110 -170 Q -140 -20 -120 120 L 120 120 Q 140 -20 110 -170 Z"
          fill="#0F131B"
          stroke={COLORS.muted}
          strokeWidth="2"
          opacity="0.85"
        />
        {/* Kaki bersila */}
        <path
          d="M -120 120 Q -220 160 -180 220 Q -100 210 0 210 Q 100 210 180 220 Q 220 160 120 120 Z"
          fill="#0F131B"
          stroke={COLORS.muted}
          strokeWidth="2"
          opacity="0.7"
        />
        {/* Lengan di lutut */}
        <path
          d="M -110 -140 Q -180 20 -150 130"
          stroke={COLORS.muted}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 110 -140 Q 180 20 150 130"
          stroke={COLORS.muted}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>

      {/* Warm side light glow */}
      <radialGradient id="sideLight" cx="0.15" cy="0.55" r="0.55">
        <stop offset="0%" stopColor="#FFD9A0" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#FFD9A0" stopOpacity="0" />
      </radialGradient>
      <rect width="1080" height="1920" fill="url(#sideLight)" />
    </svg>
  );
};

const SlowParticles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      {Array.from({ length: 18 }).map((_, i) => {
        const seed = (i * 251) % 1000;
        const baseX = 120 + ((seed * 19) % 800);
        const baseY = 400 + ((seed * 31) % 1000);
        const speed = 0.12 + (i % 3) * 0.08;
        const y = baseY - ((frame * speed) % 400);
        const x = baseX + Math.sin((frame + i * 15) * 0.018) * 30;
        const op = 0.08 + Math.abs(Math.sin((frame + i * 11) * 0.025)) * 0.18;
        const r = 1.5 + (i % 3);
        return (
          <circle key={i} cx={x} cy={y} r={r} fill="#FFD9A0" opacity={op} />
        );
      })}
    </svg>
  );
};

const Beat9A: React.FC = () => {
  const frame = useCurrentFrame();

  // Slow push 100% → 104% sepanjang 106 frame
  const push = interpolate(frame, [0, 106], [1, 1.04], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <CalmFigure />
        <SlowParticles />
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SUB-CUT B — Text dua baris (frame 106–178)
   ========================================================= */

const Beat9B: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Baris 1: "Bukan punya energi lebih."
  const line1Spring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const line1Opacity = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Y = interpolate(line1Spring, [0, 1], [24, 0]);

  // Baris 2: "Tapi tahu untuk apa."
  const line2Spring = spring({
    frame: frame - 26,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const line2Opacity = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Y = interpolate(line2Spring, [0, 1], [24, 0]);

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      <AbsoluteFill style={{ transform: "scale(1.04)" }}>
        <CalmFigure />
        <SlowParticles />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          paddingBottom: 120,
        }}
      >
        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
            fontFamily: FONTS.body,
            fontWeight: 600,
            fontSize: 58,
            color: COLORS.muted,
            letterSpacing: "0.02em",
            textAlign: "center",
            lineHeight: 1.35,
          }}
        >
          Bukan punya{" "}
          <span style={{ color: COLORS.white, fontWeight: 800 }}>
            energi lebih
          </span>
          .
        </div>

        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
            fontFamily: FONTS.body,
            fontWeight: 600,
            fontSize: 58,
            color: COLORS.muted,
            letterSpacing: "0.02em",
            textAlign: "center",
            marginTop: 18,
            lineHeight: 1.35,
          }}
        >
          Tapi tahu{" "}
          <span style={{ color: COLORS.cyan, fontWeight: 800 }}>untuk apa</span>
          .
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   WRAPPER BEAT 9
   ========================================================= */

export const Beat9: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={106}>
      <Beat9A />
    </Sequence>
    <Sequence from={106} durationInFrames={72}>
      <Beat9B />
    </Sequence>
  </AbsoluteFill>
);
