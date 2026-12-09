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
   SUB-CUT A — "SEBELUM BILANG 'AKU CAPEK'…" (frame 0–98)
   ========================================================= */

const FadedCallback: React.FC = () => {
  const frame = useCurrentFrame();
  // Opacity 0.15 → 0.22 breathing
  const op = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.13, 0.22]);
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, opacity: op }}
    >
      {/* Kasur + orang rebahan dari Beat 1 — versi simplified */}
      <rect x="80" y="1000" width="920" height="500" rx="20" fill="#0D1119" />
      <rect x="100" y="960" width="880" height="160" rx="20" fill="#1A2130" />
      <ellipse cx="320" cy="930" rx="120" ry="52" fill="#232B39" />
      <path
        d="M 220 960 Q 400 870 680 900 Q 880 940 940 980 L 940 1030 L 220 1030 Z"
        fill="#1E2533"
      />
      <ellipse cx="340" cy="910" rx="55" ry="60" fill="#0F131B" />
    </svg>
  );
};

const Beat10A: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const textOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textY = interpolate(textSpring, [0, 1], [30, 0]);

  // Quote marks muncul lebih dulu
  const quoteOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#05070B" }}>
      <FadedCallback />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          paddingBottom: 120,
        }}
      >
        {/* Quote mark besar */}
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 200,
            color: COLORS.cyan,
            opacity: quoteOpacity * 0.55,
            lineHeight: 0.6,
            marginBottom: 20,
            textShadow: `0 0 60px ${COLORS.cyan}44`,
          }}
        >
          “
        </div>

        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 76,
            color: COLORS.white,
            textAlign: "center",
            letterSpacing: "0.02em",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          SEBELUM BILANG
          <br />
          <span style={{ color: COLORS.cyan }}>“AKU CAPEK”</span>
          <br />
          <span style={{ fontSize: 58, color: COLORS.muted, fontWeight: 600 }}>
            …tanya dulu
          </span>
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SUB-CUT B — Dua opsi (frame 98–208)
   ========================================================= */

const OptionPanel: React.FC<{
  label: string;
  sub: string;
  color: string;
  side: "left" | "right";
  startFrame: number;
  emphasize: boolean;
}> = ({ label, sub, color, side, startFrame, emphasize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  if (local < 0) return null;

  const springIn = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const offsetX = interpolate(
    springIn,
    [0, 1],
    [side === "left" ? -80 : 80, 0],
  );
  const opacity = interpolate(local, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `translateX(${offsetX}px)`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "0 24px",
        flex: 1,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.headline,
          fontWeight: 900,
          fontSize: emphasize ? 62 : 54,
          color,
          letterSpacing: "0.02em",
          lineHeight: 1.1,
          textShadow: emphasize ? `0 0 40px ${color}88` : "none",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONTS.body,
          fontWeight: 500,
          fontSize: 28,
          color: COLORS.muted,
          marginTop: 16,
          letterSpacing: "0.02em",
        }}
      >
        {sub}
      </div>
    </div>
  );
};

const VerticalDivider: React.FC<{ progress: number }> = ({ progress }) => (
  <div
    style={{
      width: 2,
      height: `${progress * 320}px`,
      background: `linear-gradient(180deg, transparent, ${COLORS.border}, transparent)`,
      flexShrink: 0,
    }}
  />
);

const Beat10B: React.FC = () => {
  const frame = useCurrentFrame();

  // Divider tumbuh 20-40
  const dividerProgress = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glitch opsi kanan di frame 60-68
  const isGlitch = frame >= 60 && frame < 68;
  const rightGlitchX = isGlitch ? Math.sin(frame * 12.7) * 6 : 0;
  const rightGlitchY = isGlitch ? Math.cos(frame * 9.3) * 3 : 0;

  return (
    <AbsoluteFill style={{ background: "#05070B" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.cyan}0A 0%, transparent 65%)`,
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          paddingBottom: 100,
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 800,
            fontSize: 28,
            color: COLORS.muted,
            letterSpacing: "0.32em",
            marginBottom: 60,
          }}
        >
          CAPEK KARENA…
        </div>

        {/* Two-column options */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            maxWidth: 960,
            transform: `translate(${rightGlitchX}px, ${rightGlitchY}px)`,
          }}
        >
          <OptionPanel
            label="KERJA"
            sub="produktif, terukur"
            color={COLORS.white}
            side="left"
            startFrame={0}
            emphasize={false}
          />

          <VerticalDivider progress={dividerProgress} />

          <OptionPanel
            label="MIKIR"
            sub="hal kecil, berulang"
            color={COLORS.red}
            side="right"
            startFrame={12}
            emphasize
          />
        </div>

        {/* Sub-baris "HAL KECIL?" muncul frame 100 */}
        <div
          style={{
            marginTop: 80,
            fontFamily: FONTS.body,
            fontWeight: 600,
            fontSize: 40,
            color: COLORS.muted,
            letterSpacing: "0.06em",
            opacity: interpolate(frame, [100, 116], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          …atau karena kebanyakan mikir hal kecil?
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SUB-CUT C — "HAL KECIL?" + fade + CTA (frame 208–221)
   ========================================================= */

const Beat10C: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 320, mass: 0.5 },
  });
  const textScale = interpolate(textSpring, [0, 1], [1.5, 1]);
  const textOpacity = interpolate(frame, [0, 6, 8, 13], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade to black di 10-13
  const blackOpacity = interpolate(frame, [10, 13], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CTA muncul di frame 8
  const ctaOpacity = interpolate(frame, [8, 13], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#05070B" }}>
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
            fontSize: 260,
            color: COLORS.red,
            letterSpacing: "0.01em",
            opacity: textOpacity,
            transform: `scale(${textScale})`,
            textShadow: `0 0 80px ${COLORS.red}cc, 0 0 180px ${COLORS.red}55`,
            textAlign: "center",
            lineHeight: 0.95,
          }}
        >
          HAL
          <br />
          KECIL?
        </div>
      </AbsoluteFill>

      {/* Fade ke hitam */}
      <AbsoluteFill
        style={{
          background: "#000000",
          opacity: blackOpacity,
        }}
      />

      {/* CTA "Kamu yang mana?" muncul saat fade — untuk engagement */}
      <AbsoluteFill
        style={{
          alignItems: "flex-end",
          justifyContent: "flex-end",
          paddingBottom: 320,
          paddingRight: 80,
          paddingLeft: 80,
        }}
      >
        <div
          style={{
            opacity: ctaOpacity,
            fontFamily: FONTS.body,
            fontWeight: 600,
            fontSize: 34,
            color: COLORS.white,
            letterSpacing: "0.02em",
            padding: "18px 36px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.06)",
            border: `1.5px solid ${COLORS.cyan}55`,
            boxShadow: `0 0 30px ${COLORS.cyan}33`,
          }}
        >
          Kamu yang mana? 👇
        </div>
      </AbsoluteFill>

      <Grain opacity={0.03} />
    </AbsoluteFill>
  );
};

/* =========================================================
   WRAPPER BEAT 10
   ========================================================= */

export const Beat10: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={98}>
      <Beat10A />
    </Sequence>
    <Sequence from={98} durationInFrames={110}>
      <Beat10B />
    </Sequence>
    <Sequence from={208} durationInFrames={13}>
      <Beat10C />
    </Sequence>
  </AbsoluteFill>
);
