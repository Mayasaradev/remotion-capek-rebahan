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
   SUB-CUT A — ❌ TIDUR LEBIH LAMA (frame 0–112)
   ========================================================= */

const Pillow: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg viewBox="0 0 500 400" width="640" height="512" style={{ opacity }}>
    <ellipse
      cx="250"
      cy="220"
      rx="220"
      ry="150"
      fill={COLORS.panel}
      stroke={COLORS.border}
      strokeWidth="4"
    />
    <ellipse
      cx="250"
      cy="220"
      rx="200"
      ry="130"
      fill="none"
      stroke={COLORS.border}
      strokeWidth="2"
      opacity="0.5"
    />
    {/* Sudut bantal */}
    <circle
      cx="60"
      cy="110"
      r="18"
      fill={COLORS.panel}
      stroke={COLORS.border}
      strokeWidth="3"
    />
    <circle
      cx="440"
      cy="110"
      r="18"
      fill={COLORS.panel}
      stroke={COLORS.border}
      strokeWidth="3"
    />
    <circle
      cx="60"
      cy="330"
      r="18"
      fill={COLORS.panel}
      stroke={COLORS.border}
      strokeWidth="3"
    />
    <circle
      cx="440"
      cy="330"
      r="18"
      fill={COLORS.panel}
      stroke={COLORS.border}
      strokeWidth="3"
    />
    {/* Zzz samar */}
    <text
      x="250"
      y="230"
      textAnchor="middle"
      fontFamily="Inter, sans-serif"
      fontSize="72"
      fontWeight="900"
      fill={COLORS.muted}
      opacity="0.4"
      letterSpacing="8"
    >
      z z z
    </text>
  </svg>
);

const BigCross: React.FC<{ progress: number }> = ({ progress }) => {
  // Setiap garis punya strokeDasharray animasi
  const length = 800;
  const dash = interpolate(progress, [0, 1], [0, length]);
  return (
    <svg
      viewBox="0 0 800 800"
      width="800"
      height="800"
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <line
        x1="150"
        y1="150"
        x2="650"
        y2="650"
        stroke={COLORS.red}
        strokeWidth="22"
        strokeLinecap="round"
        strokeDasharray={`${length} ${length}`}
        strokeDashoffset={length - dash}
        style={{ filter: `drop-shadow(0 0 24px ${COLORS.red})` }}
      />
      <line
        x1="650"
        y1="150"
        x2="150"
        y2="650"
        stroke={COLORS.red}
        strokeWidth="22"
        strokeLinecap="round"
        strokeDasharray={`${length} ${length}`}
        strokeDashoffset={length - dash}
        style={{ filter: `drop-shadow(0 0 24px ${COLORS.red})` }}
      />
    </svg>
  );
};

const Beat8A: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillowOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const pillowScale = interpolate(
    spring({ frame, fps, config: { damping: 14, stiffness: 130 } }),
    [0, 1],
    [0.9, 1],
  );

  // Label "TIDUR LEBIH LAMA" muncul frame 12-24, coret 32-46
  const labelOpacity = interpolate(frame, [12, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const strikeWidth = interpolate(frame, [32, 46], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // X besar frame 24-40
  const crossProgress = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out saat transisi ke Beat 8B (frame 100-112)
  const endFade = interpolate(frame, [100, 112], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep, opacity: endFade }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.red}10 0%, transparent 70%)`,
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            position: "relative",
            transform: `scale(${pillowScale})`,
          }}
        >
          <Pillow opacity={pillowOpacity} />
          <BigCross progress={crossProgress} />
        </div>

        <div
          style={{
            position: "relative",
            marginTop: 80,
            opacity: labelOpacity,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.headline,
              fontWeight: 900,
              fontSize: 84,
              color: COLORS.white,
              letterSpacing: "0.04em",
              textAlign: "center",
            }}
          >
            TIDUR LEBIH LAMA
          </div>
          <div
            style={{
              position: "absolute",
              top: "52%",
              left: 0,
              height: 10,
              width: `${strikeWidth}%`,
              background: COLORS.red,
              boxShadow: `0 0 24px ${COLORS.red}`,
              transform: "translateY(-50%)",
            }}
          />
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SUB-CUT B — CHECKLIST (frame 112–276, 164 frame)
   ========================================================= */

const ChecklistItem: React.FC<{
  label: string;
  startFrame: number;
}> = ({ label, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  if (local < 0) return null;

  const slideSpring = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const slideX = interpolate(slideSpring, [0, 1], [120, 0]);
  const opacity = interpolate(local, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Checkmark draw-on (frame 6-18 setelah item muncul)
  const checkProgress = interpolate(local, [6, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const checkLength = 40;
  const checkDash = interpolate(checkProgress, [0, 1], [0, checkLength]);

  // Pill background pop
  const pillScale = interpolate(
    spring({ frame: local, fps, config: { damping: 18, stiffness: 200 } }),
    [0, 1],
    [0.95, 1],
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 32,
        padding: "34px 44px",
        borderRadius: 24,
        background: `${COLORS.panel}cc`,
        border: `2px solid ${COLORS.cyan}44`,
        boxShadow: `0 0 40px ${COLORS.cyan}22`,
        transform: `translateX(${slideX}px) scale(${pillScale})`,
        opacity,
        marginBottom: 28,
        minWidth: 780,
      }}
    >
      {/* Checkbox */}
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: 18,
          border: `3px solid ${COLORS.cyan}`,
          background: `${COLORS.cyan}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg viewBox="0 0 60 60" width="52" height="52">
          <path
            d="M 12 30 L 26 44 L 48 18"
            fill="none"
            stroke={COLORS.cyan}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={`${checkLength} ${checkLength}`}
            strokeDashoffset={checkLength - checkDash}
            style={{ filter: `drop-shadow(0 0 10px ${COLORS.cyan})` }}
          />
        </svg>
      </div>

      <div
        style={{
          fontFamily: FONTS.headline,
          fontWeight: 900,
          fontSize: 48,
          color: COLORS.white,
          letterSpacing: "0.02em",
          lineHeight: 1.1,
        }}
      >
        {label}
      </div>
    </div>
  );
};

const Beat8B: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Header "SOLUSINYA" muncul frame 4
  const headerSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [30, 0]);
  const headerOpacity = interpolate(frame, [4, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ambient glow
  const glowOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.cyan}0F 0%, transparent 65%)`,
          opacity: glowOpacity,
        }}
      />

      <AbsoluteFill
        style={{
          paddingTop: 280,
          paddingLeft: 90,
          paddingRight: 90,
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 800,
            fontSize: 36,
            color: COLORS.cyan,
            letterSpacing: "0.28em",
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
            marginBottom: 60,
          }}
        >
          SOLUSINYA
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <ChecklistItem label="PAKAI BAJU YANG SAMA" startFrame={0} />
          <ChecklistItem label="MAKAN MENU YANG SAMA" startFrame={64} />
          <ChecklistItem label="MATIKAN NOTIFIKASI" startFrame={112} />
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   WRAPPER BEAT 8
   ========================================================= */

export const Beat8: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={112}>
      <Beat8A />
    </Sequence>
    <Sequence from={112} durationInFrames={164}>
      <Beat8B />
    </Sequence>
  </AbsoluteFill>
);
