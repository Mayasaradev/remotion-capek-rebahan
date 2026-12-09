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
   SUB-CUT A — Otak wireframe + "MALAS" strikethrough
   ========================================================= */

const BrainScene: React.FC<{ dim: number }> = ({ dim }) => {
  const frame = useCurrentFrame();

  // Kedip saraf
  const flicker = (i: number) => {
    const phase = (frame + i * 9) % 22;
    return phase < 11 ? 0.95 : 0.25;
  };

  const brainPath =
    "M 340 780 Q 240 620 360 480 Q 500 360 660 400 Q 800 340 900 500 " +
    "Q 980 660 880 800 Q 900 950 740 1000 Q 580 1060 460 1000 " +
    "Q 320 1030 280 880 Z";

  const nerveLines = [
    "M 420 540 Q 500 600 560 520",
    "M 520 700 Q 620 640 720 720",
    "M 640 480 Q 720 540 800 500",
    "M 400 800 Q 500 850 570 800",
    "M 720 800 Q 780 880 700 920",
    "M 470 440 Q 500 560 420 620",
    "M 840 600 Q 780 680 820 760",
    "M 560 880 Q 640 920 680 860",
  ];

  const pulse = 0.7 + Math.sin(frame * 0.18) * 0.3;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, opacity: dim }}
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="bgGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#4DE1FF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#4DE1FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1920" fill={COLORS.bg} />
      <rect width="1080" height="1920" fill="url(#bgGlow)" />

      <path
        d={brainPath}
        fill="none"
        stroke={COLORS.cyan}
        strokeWidth="4"
        opacity="0.4"
        filter="url(#glow)"
      />

      {nerveLines.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={COLORS.cyan}
          strokeWidth="2.5"
          opacity={flicker(i) * 0.85}
        />
      ))}

      {nerveLines.map((_, i) => {
        const x = 380 + ((i * 79) % 540);
        const y = 460 + ((i * 113) % 520);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={5}
            fill={COLORS.cyan}
            opacity={flicker(i + 3)}
            filter="url(#glow)"
          />
        );
      })}

      <circle
        cx="600"
        cy="700"
        r={34 * pulse}
        fill={COLORS.cyan}
        opacity="0.22"
      />
      <circle
        cx="600"
        cy="700"
        r={16 * pulse}
        fill={COLORS.cyan}
        opacity="0.55"
        filter="url(#glow)"
      />
    </svg>
  );
};

const Beat2A: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // MALAS: muncul frame 0-8, strike 14-26, memudar 30-44
  const malasOpacity = interpolate(frame, [0, 8, 30, 44], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const strikeWidth = interpolate(frame, [14, 26], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const malasSpring = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const malasScale = interpolate(malasSpring, [0, 1], [1.2, 1]);

  // "OTAKMU / BEKERJA / LEBIH KERAS" dari frame 40
  const bekOpacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bekSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 9, stiffness: 160 },
  });
  const bekScale = interpolate(bekSpring, [0, 1], [1.3, 1]);

  // Otak diredupkan saat teks baru masuk
  const brainDim = interpolate(frame, [30, 50], [1, 0.45], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <BrainScene dim={brainDim} />

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        {/* MALAS + coretan */}
        <div
          style={{
            position: "absolute",
            opacity: malasOpacity,
            transform: `scale(${malasScale})`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.headline,
              fontWeight: 900,
              fontSize: 260,
              color: COLORS.muted,
              letterSpacing: "0.04em",
            }}
          >
            MALAS
          </div>
          <div
            style={{
              position: "absolute",
              top: "52%",
              left: 0,
              height: 14,
              width: `${strikeWidth}%`,
              background: COLORS.red,
              boxShadow: `0 0 24px ${COLORS.red}`,
              transform: "translateY(-50%)",
            }}
          />
        </div>

        {/* OTAKMU / BEKERJA / LEBIH KERAS */}
        <div
          style={{
            position: "absolute",
            opacity: bekOpacity,
            transform: `scale(${bekScale})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            lineHeight: 0.95,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.headline,
              fontWeight: 900,
              fontSize: 82,
              color: COLORS.cyan,
              letterSpacing: "0.04em",
              marginBottom: 12,
              textShadow: `0 0 30px ${COLORS.cyan}77`,
            }}
          >
            OTAKMU
          </div>
          <div
            style={{
              fontFamily: FONTS.headline,
              fontWeight: 900,
              fontSize: 138,
              color: COLORS.white,
              letterSpacing: "0.01em",
            }}
          >
            BEKERJA
          </div>
          <div
            style={{
              fontFamily: FONTS.headline,
              fontWeight: 900,
              fontSize: 138,
              color: COLORS.white,
              letterSpacing: "0.01em",
            }}
          >
            LEBIH KERAS
          </div>
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SUB-CUT B — Siluet pelari + comparison bar
   ========================================================= */

const RunnerFigure: React.FC<{ phase: number }> = ({ phase }) => {
  const legSwing = Math.sin(phase) * 42;
  const armSwing = Math.sin(phase + Math.PI) * 32;
  return (
    <g stroke={COLORS.white} strokeWidth="14" strokeLinecap="round" fill="none">
      <circle cx="0" cy="-150" r="38" fill={COLORS.white} stroke="none" />
      <line x1="0" y1="-110" x2="0" y2="0" />
      <line x1="0" y1="0" x2={-30 + legSwing} y2="140" />
      <line x1="0" y1="0" x2={30 - legSwing} y2="140" />
      <line x1="0" y1="-80" x2={-50 + armSwing} y2="-20" />
      <line x1="0" y1="-80" x2={50 - armSwing} y2="-20" />
    </g>
  );
};

const RunnerTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = frame * 0.5;

  const spacing = 120;
  const speed = 15;
  const offset = (frame * speed) % spacing;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Horizon */}
      <line
        x1="0"
        y1="1250"
        x2="1080"
        y2="1250"
        stroke={COLORS.border}
        strokeWidth="3"
      />

      {/* Lintasan scrolling */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = i * spacing - offset - spacing;
        return (
          <line
            key={i}
            x1={x}
            y1="1250"
            x2={x - 60}
            y2="1920"
            stroke="#1A2130"
            strokeWidth="2"
            opacity="0.55"
          />
        );
      })}

      {/* Pelari + motion blur */}
      <g transform="translate(540, 1110)">
        {[5, 4, 3, 2, 1].map((i) => (
          <g
            key={i}
            opacity={0.12 - i * 0.02}
            transform={`translate(${-i * 22}, 0)`}
          >
            <RunnerFigure phase={phase - i * 0.4} />
          </g>
        ))}
        <RunnerFigure phase={phase} />
      </g>
    </svg>
  );
};

const ComparisonBar: React.FC<{
  label: string;
  value: number;
  color: string;
  visible: boolean;
}> = ({ label, value, color, visible }) => (
  <div style={{ opacity: visible ? 1 : 0, marginBottom: 44 }}>
    <div
      style={{
        fontFamily: FONTS.body,
        fontSize: 40,
        fontWeight: 700,
        color: COLORS.white,
        letterSpacing: "0.08em",
        marginBottom: 16,
      }}
    >
      {label}
    </div>
    <div
      style={{
        width: "100%",
        height: 62,
        borderRadius: 6,
        background: COLORS.panel,
        border: `1px solid ${COLORS.border}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          background: color,
          boxShadow: `0 0 32px ${color}88`,
        }}
      />
    </div>
  </div>
);

const Beat2B: React.FC = () => {
  const frame = useCurrentFrame();

  const runBar = interpolate(frame, [8, 24], [0, 30], {
    extrapolateRight: "clamp",
  });
  const brainBar = interpolate(frame, [14, 34], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <RunnerTrack />

      <AbsoluteFill
        style={{
          paddingTop: 260,
          paddingLeft: 90,
          paddingRight: 90,
        }}
      >
        <ComparisonBar
          label="LARI 5 KM"
          value={runBar}
          color={COLORS.white}
          visible={frame >= 4}
        />
        <ComparisonBar
          label="OTAK: LEBIH BERAT"
          value={brainBar}
          color={COLORS.red}
          visible={frame >= 10}
        />
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   WRAPPER BEAT 2
   ========================================================= */

export const Beat2: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={98}>
      <Beat2A />
    </Sequence>
    <Sequence from={98} durationInFrames={62}>
      <Beat2B />
    </Sequence>
  </AbsoluteFill>
);
