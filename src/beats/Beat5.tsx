import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS } from '../theme';
import { Grain } from '../components/Grain';
import { Vignette } from '../components/Vignette';

/* =========================================================
   SUB-CUT A — Stanford badge + counter (frame 0–107)
   ========================================================= */

const formatId = (n: number) =>
  n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const StanfordBadge: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      padding: '16px 32px',
      borderRadius: 999,
      background: `${COLORS.cyan}15`,
      border: `2px solid ${COLORS.cyan}77`,
      opacity,
      boxShadow: `0 0 40px ${COLORS.cyan}44`,
    }}
  >
    <div
      style={{
        width: 12,
        height: 12,
        borderRadius: 999,
        background: COLORS.cyan,
        boxShadow: `0 0 16px ${COLORS.cyan}`,
      }}
    />
    <div
      style={{
        fontFamily: FONTS.body,
        fontWeight: 800,
        fontSize: 30,
        color: COLORS.cyan,
        letterSpacing: '0.22em',
      }}
    >
      STANFORD
    </div>
  </div>
);

const Beat5A: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Badge fade-in
  const badgeOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // "otak kita membuat" muncul setelah badge
  const subtitleOpacity = interpolate(frame, [10, 22], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Counter: 10–95, ease-out quart
  const counterProgress = interpolate(frame, [10, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = 1 - Math.pow(1 - counterProgress, 4);
  const value = Math.round(eased * 35000);

  // Glow counter saat berhenti di 35000
  const lockGlow = interpolate(frame, [95, 107], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Label bawah
  const labelOpacity = interpolate(frame, [16, 28], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      {/* subtle grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(${COLORS.border}22 1px, transparent 1px),
            linear-gradient(90deg, ${COLORS.border}22 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
          opacity: 0.35,
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          flexDirection: 'column',
          paddingTop: 380,
        }}
      >
        <StanfordBadge opacity={badgeOpacity} />

        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 600,
            fontSize: 46,
            color: COLORS.white,
            opacity: subtitleOpacity * 0.85,
            letterSpacing: '0.02em',
            marginTop: 52,
          }}
        >
          otak kita membuat
        </div>

        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 220,
            color: COLORS.white,
            letterSpacing: '-0.02em',
            marginTop: 20,
            fontVariantNumeric: 'tabular-nums',
            textShadow: lockGlow > 0
              ? `0 0 ${60 * lockGlow}px ${COLORS.cyan}aa, 0 0 ${140 * lockGlow}px ${COLORS.cyan}55`
              : 'none',
          }}
        >
          {formatId(value)}
        </div>

        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 700,
            fontSize: 46,
            color: COLORS.cyan,
            opacity: labelOpacity,
            letterSpacing: '0.14em',
            marginTop: 24,
          }}
        >
          KEPUTUSAN / HARI
        </div>
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SUB-CUT B — Giant 35.000 + punch zoom (frame 107–249)
   ========================================================= */

const Beat5B: React.FC = () => {
  const frame = useCurrentFrame();

  // Jitter deterministik
  const jitterX = (Math.sin(frame * 7.13) + Math.sin(frame * 11.7)) * 1.4;
  const jitterY = (Math.cos(frame * 5.31) + Math.cos(frame * 13.9)) * 1.4;

  // Punch zoom di frame 75 (absolut 825 = 00:27.5)
  const punchScale = interpolate(
    frame, [73, 79, 85], [1, 1.32, 1.18],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Flash putih di puncak punch
  const flash = interpolate(frame, [75, 79, 87], [0, 0.18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Corner badge kecil
  const badgeOpacity = interpolate(frame, [0, 12], [0, 0.7], {
    extrapolateRight: 'clamp',
  });

  // Label bawah
  const labelOpacity = interpolate(frame, [10, 26], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Fade out di akhir sub-cut C (frame 130-142)
  const endFade = interpolate(frame, [130, 142], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{ background: COLORS.bgDeep, opacity: endFade }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.cyan}10 0%, transparent 65%)`,
        }}
      />

      {/* Corner badge */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 90,
          opacity: badgeOpacity,
          fontFamily: FONTS.body,
          fontWeight: 800,
          fontSize: 22,
          color: COLORS.cyan,
          letterSpacing: '0.22em',
          padding: '10px 20px',
          borderRadius: 999,
          background: `${COLORS.cyan}11`,
          border: `1.5px solid ${COLORS.cyan}55`,
        }}
      >
        STANFORD
      </div>

      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            transform: `translate(${jitterX}px, ${jitterY}px) scale(${punchScale})`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.headline,
              fontWeight: 900,
              fontSize: 260,
              color: COLORS.white,
              letterSpacing: '0.01em',
              lineHeight: 0.95,
              fontVariantNumeric: 'tabular-nums',
              textShadow: `0 0 60px ${COLORS.cyan}88, 0 0 140px ${COLORS.cyan}44`,
            }}
          >
            35.000
          </div>
        </div>

        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 700,
            fontSize: 42,
            color: COLORS.cyan,
            opacity: labelOpacity,
            letterSpacing: '0.18em',
            marginTop: 40,
          }}
        >
          KEPUTUSAN / HARI
        </div>
      </AbsoluteFill>

      {/* White flash overlay */}
      <AbsoluteFill
        style={{
          background: '#FFFFFF',
          opacity: flash,
          pointerEvents: 'none',
          mixBlendMode: 'screen',
        }}
      />

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SUB-CUT C — Dots scatter + "SEBAGIAN BESAR" (frame 249–281)
   ========================================================= */

const Beat5C: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dots scatter dari tengah
  const dots = Array.from({ length: 64 }).map((_, i) => {
    const angle = (i / 64) * Math.PI * 2 + Math.sin(i * 1.7) * 0.25;
    const distance = 180 + ((i * 37) % 700);
    const startDelay = (i * 3) % 12;
    const localFrame = frame - startDelay;
    const progress = interpolate(
      localFrame, [0, 18], [0, 1],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    const x = 540 + Math.cos(angle) * distance * progress;
    const y = 960 + Math.sin(angle) * distance * progress;
    const r = 3 + (i % 3);
    const opacity = progress * (0.35 + (i % 4) * 0.12);
    return { x, y, r, opacity };
  });

  // Text punch-in di frame 16
  const textSpring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 9, stiffness: 280, mass: 0.6 },
  });
  const textScale = interpolate(textSpring, [0, 1], [1.45, 1]);
  const textOpacity = interpolate(frame - 16, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Underline animasi
  const lineWidth = interpolate(frame, [22, 32], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      {/* Dots */}
      <svg width="1080" height="1920"
        style={{ position: 'absolute', inset: 0 }}>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r}
            fill={COLORS.cyan} opacity={d.opacity} />
        ))}
      </svg>

      {/* Text */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          transform: `scale(${textScale})`,
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 96,
            color: COLORS.white,
            letterSpacing: '0.02em',
            textAlign: 'center',
            lineHeight: 1.05,
          }}
        >
          SEBAGIAN BESAR
        </div>
        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 96,
            color: COLORS.cyan,
            letterSpacing: '0.02em',
            textAlign: 'center',
            marginTop: 8,
            textShadow: `0 0 50px ${COLORS.cyan}88`,
          }}
        >
          TAK KAMU SADARI
        </div>
        <div
          style={{
            marginTop: 32,
            width: `${lineWidth}%`,
            maxWidth: 620,
            height: 4,
            background: `linear-gradient(90deg, transparent, ${COLORS.cyan}, transparent)`,
          }}
        />
      </AbsoluteFill>

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   WRAPPER BEAT 5
   ========================================================= */

export const Beat5: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={107}>
      <Beat5A />
    </Sequence>
    <Sequence from={107} durationInFrames={142}>
      <Beat5B />
    </Sequence>
    <Sequence from={249} durationInFrames={32}>
      <Beat5C />
    </Sequence>
  </AbsoluteFill>
);
