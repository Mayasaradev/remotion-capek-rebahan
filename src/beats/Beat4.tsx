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

/* ---------- Baterai / energy bar yang terkuras ---------- */
const EnergyDrain: React.FC<{ opacity: number }> = ({ opacity }) => {
  const frame = useCurrentFrame();

  const level = interpolate(frame, [0, 40], [100, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Warna berubah: cyan → amber → merah
  const color = level > 60 ? COLORS.cyan : level > 30 ? "#FFB84D" : COLORS.red;

  // Getar saat level rendah
  const jitter = level < 20 ? (Math.random() - 0.5) * 2 : 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 380,
        left: "50%",
        transform: `translate(-50%, ${jitter}px)`,
        width: 720,
        opacity,
      }}
    >
      {/* Label */}
      <div
        style={{
          fontFamily: FONTS.body,
          fontWeight: 800,
          fontSize: 32,
          color: COLORS.muted,
          letterSpacing: "0.15em",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        ENERGI MENTAL
      </div>

      {/* Battery shell */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 110,
          borderRadius: 16,
          background: COLORS.panel,
          border: `4px solid ${COLORS.border}`,
          padding: 10,
          overflow: "hidden",
          boxShadow: `0 0 ${40 * (1 - level / 100)}px ${color}66`,
        }}
      >
        {/* Fill */}
        <div
          style={{
            height: "100%",
            width: `${level}%`,
            borderRadius: 8,
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            boxShadow: `0 0 30px ${color}aa`,
            transition: "none",
          }}
        />
        {/* Battery cap */}
        <div
          style={{
            position: "absolute",
            right: -18,
            top: "50%",
            transform: "translateY(-50%)",
            width: 14,
            height: 48,
            background: COLORS.border,
            borderRadius: "0 4px 4px 0",
          }}
        />
      </div>

      {/* Persen */}
      <div
        style={{
          fontFamily: FONTS.headline,
          fontWeight: 900,
          fontSize: 96,
          color,
          textAlign: "center",
          marginTop: 28,
          letterSpacing: "0.02em",
          textShadow: `0 0 40px ${color}88`,
        }}
      >
        {Math.round(level)}%
      </div>
    </div>
  );
};

/* ---------- "DECISION FATIGUE" ---------- */
const DecisionFatigueTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Mulai frame 40
  const local = Math.max(0, frame - 40);

  const springIn = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.8 },
  });

  const scale = interpolate(springIn, [0, 1], [0.85, 1]);
  const opacity = interpolate(local, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Letter-spacing animasi 0 → 6px dalam 24 frame
  const tracking = interpolate(local, [0, 24], [0, 6], {
    extrapolateRight: "clamp",
  });

  // Glow pulse setelah muncul
  const glow = interpolate(local, [10, 24, 55], [0, 1, 0.6], {
    extrapolateRight: "clamp",
  });

  // Garis bawah animasi
  const lineWidth = interpolate(local, [16, 40], [0, 100], {
    extrapolateRight: "clamp",
  });

  if (frame < 40) return null;

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 128,
            color: COLORS.white,
            letterSpacing: `${tracking}px`,
            lineHeight: 1,
            textShadow: `0 0 ${60 * glow}px ${COLORS.cyan}cc, 0 0 ${120 * glow}px ${COLORS.cyan}55`,
          }}
        >
          DECISION
        </div>
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 128,
            color: COLORS.cyan,
            letterSpacing: `${tracking}px`,
            lineHeight: 1,
            marginTop: 8,
            textShadow: `0 0 ${80 * glow}px ${COLORS.cyan}dd, 0 0 ${160 * glow}px ${COLORS.cyan}66`,
          }}
        >
          FATIGUE
        </div>
      </div>

      {/* Garis bawah */}
      <div
        style={{
          marginTop: 60,
          width: `${lineWidth}%`,
          maxWidth: 520,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${COLORS.cyan}, transparent)`,
          opacity,
        }}
      />
    </AbsoluteFill>
  );
};

export const Beat4: React.FC = () => {
  const frame = useCurrentFrame();

  // Energy bar visible frame 0-42, lalu fade out
  const energyOpacity = interpolate(frame, [0, 8, 38, 42], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Background darkening saat title muncul
  const bgDim = interpolate(frame, [40, 55], [1, 0.35], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      {/* Ambient cyan glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.cyan}11 0%, transparent 70%)`,
          opacity: bgDim,
        }}
      />

      {/* Energy drain */}
      <AbsoluteFill style={{ opacity: energyOpacity }}>
        <EnergyDrain opacity={1} />
      </AbsoluteFill>

      {/* DECISION FATIGUE */}
      <DecisionFatigueTitle />

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
