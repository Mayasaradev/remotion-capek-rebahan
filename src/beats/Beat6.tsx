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

/* ---------- Icon: kemeja ---------- */
const ShirtIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <path
      d="M36 14 L22 22 L22 38 L30 38 L30 86 L70 86 L70 38 L78 38 L78 22 L64 14 L56 20 L50 24 L44 20 Z"
      fill="none"
      stroke={color}
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);

/* ---------- Icon: jam pasir (masa depan) ---------- */
const HourglassIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <line
      x1="24"
      y1="16"
      x2="76"
      y2="16"
      stroke={color}
      strokeWidth="5"
      strokeLinecap="round"
    />
    <line
      x1="24"
      y1="84"
      x2="76"
      y2="84"
      stroke={color}
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M28 18 L50 48 L72 18 M28 82 L50 52 L72 82"
      fill="none"
      stroke={color}
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);

/* ---------- Icon box ---------- */
const IconBox: React.FC<{
  label: string;
  children: React.ReactNode;
  x: number;
  color: string;
  glow: number;
}> = ({ label, children, x, color, glow }) => (
  <div
    style={{
      position: "absolute",
      top: 480,
      left: x - 180,
      width: 360,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      transform: "translateX(0)",
    }}
  >
    <div
      style={{
        width: 260,
        height: 260,
        borderRadius: 32,
        background: COLORS.panel,
        border: `3px solid ${color}`,
        boxShadow: `0 0 ${60 * glow}px ${color}66, 0 30px 80px rgba(0,0,0,0.55)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 46,
      }}
    >
      {children}
    </div>
    <div
      style={{
        fontFamily: FONTS.body,
        fontWeight: 800,
        fontSize: 34,
        color: COLORS.white,
        letterSpacing: "0.14em",
        marginTop: 26,
      }}
    >
      {label}
    </div>
  </div>
);

/* ---------- Battery horizontal ---------- */
const Battery: React.FC<{ value: number; color: string; opacity: number }> = ({
  value,
  color,
  opacity,
}) => (
  <div
    style={{
      position: "absolute",
      bottom: 560,
      left: "50%",
      transform: "translateX(-50%)",
      width: 720,
      opacity,
    }}
  >
    <div
      style={{
        fontFamily: FONTS.body,
        fontWeight: 800,
        fontSize: 24,
        color: COLORS.muted,
        letterSpacing: "0.2em",
        textAlign: "center",
        marginBottom: 16,
      }}
    >
      ENERGI MENTAL
    </div>
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 74,
        borderRadius: 12,
        background: COLORS.panel,
        border: `3px solid ${COLORS.border}`,
        padding: 8,
      }}
    >
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          borderRadius: 6,
          background: color,
          boxShadow: `0 0 26px ${color}aa`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -14,
          top: "50%",
          transform: "translateY(-50%)",
          width: 10,
          height: 30,
          borderRadius: "0 3px 3px 0",
          background: COLORS.border,
        }}
      />
    </div>
  </div>
);

/* =========================================================
   BEAT 6 — satu komponen, state kontinu
   ========================================================= */

export const Beat6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Icons appear
  const iconOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Swap: ikon bertukar posisi frame 112-152
  const swapProgress = interpolate(frame, [112, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const swapEased =
    swapProgress < 0.5
      ? 2 * swapProgress * swapProgress
      : 1 - Math.pow(-2 * swapProgress + 2, 2) / 2;

  // Posisi X ikon (shirt kiri → kanan, hourglass kanan → kiri)
  const LEFT_X = 340;
  const RIGHT_X = 740;
  const shirtX = interpolate(swapEased, [0, 1], [LEFT_X, RIGHT_X]);
  const hourglassX = interpolate(swapEased, [0, 1], [RIGHT_X, LEFT_X]);

  // Battery drain: 100 → 15 selama 0–199
  const batteryValue = interpolate(frame, [30, 199], [100, 15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const batteryOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const batteryColor =
    batteryValue > 60
      ? COLORS.cyan
      : batteryValue > 30
        ? "#FFB84D"
        : COLORS.red;

  // Glow pulse pada ikon (mereka "mengonsumsi" baterai)
  const shirtGlow = 0.4 + Math.sin(frame * 0.18) * 0.3 + 0.3;
  const hourglassGlow = 0.4 + Math.cos(frame * 0.18) * 0.3 + 0.3;

  // Label "BAHAN BAKAR: SAMA"
  const labelOpacity = interpolate(frame, [160, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelSpring = spring({
    frame: frame - 160,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const labelY = interpolate(labelSpring, [0, 1], [30, 0]);

  // SAMA punch — frame 199
  const samaSpring = spring({
    frame: frame - 199,
    fps,
    config: { damping: 9, stiffness: 320, mass: 0.5 },
  });
  const samaScale = interpolate(samaSpring, [0, 1], [3.2, 1]);
  const samaOpacity = interpolate(frame - 199, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Flash impact
  const samaFlash = interpolate(frame, [199, 203, 215], [0, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Konten visual memudar saat SAMA masuk
  const contentFade = interpolate(frame, [195, 205], [1, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      {/* Ambient */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.cyan}0D 0%, transparent 65%)`,
        }}
      />

      {/* Split area */}
      <AbsoluteFill style={{ opacity: iconOpacity * contentFade }}>
        <IconBox label="BAJU" x={shirtX} color={COLORS.white} glow={shirtGlow}>
          <ShirtIcon color={COLORS.white} />
        </IconBox>

        <IconBox
          label="MASA DEPAN"
          x={hourglassX}
          color={COLORS.cyan}
          glow={hourglassGlow}
        >
          <HourglassIcon color={COLORS.cyan} />
        </IconBox>

        <Battery
          value={batteryValue}
          color={batteryColor}
          opacity={batteryOpacity}
        />

        {/* Label bahan bakar */}
        <div
          style={{
            position: "absolute",
            bottom: 440,
            left: "50%",
            transform: `translate(-50%, ${labelY}px)`,
            opacity: labelOpacity * contentFade,
            fontFamily: FONTS.body,
            fontWeight: 800,
            fontSize: 34,
            color: COLORS.white,
            letterSpacing: "0.22em",
            textAlign: "center",
          }}
        >
          BAHAN BAKAR: <span style={{ color: COLORS.cyan }}>SAMA</span>
        </div>
      </AbsoluteFill>

      {/* SAMA punch overlay */}
      {frame >= 199 && (
        <AbsoluteFill
          style={{
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.headline,
              fontWeight: 900,
              fontSize: 320,
              color: COLORS.white,
              letterSpacing: "0.01em",
              transform: `scale(${samaScale})`,
              opacity: samaOpacity,
              textShadow: `0 0 80px ${COLORS.cyan}cc, 0 0 180px ${COLORS.cyan}66`,
            }}
          >
            SAMA
          </div>
        </AbsoluteFill>
      )}

      {/* Flash impact */}
      <AbsoluteFill
        style={{
          background: "#FFFFFF",
          opacity: samaFlash,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
