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

/* Palette khusus Beat 7 — hangat, sore hari */
const W = {
  bg: '#1A0E08',
  bgDeep: '#0E0705',
  amber: '#FFB84D',
  ember: '#FF8C42',
  red: '#FF4D4D',
  white: '#F5F5F5',
  muted: '#7A6558',
};

/* ---------- Shared: warm ambient + micro shake ---------- */
const ShotWrapper: React.FC<{
  children: React.ReactNode;
  duration: number;
}> = ({ children, duration }) => {
  const frame = useCurrentFrame();
  // Micro shake 2px di 6 frame pertama
  const shake = interpolate(frame, [0, 6], [1, 0], {
    extrapolateRight: 'clamp',
  });
  const sx = Math.sin(frame * 2.7) * 2 * shake;
  const sy = Math.cos(frame * 3.1) * 2 * shake;

  return (
    <AbsoluteFill
      style={{
        background: W.bgDeep,
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${W.amber}15 0%, transparent 70%)`,
        }}
      />
      {children}
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};

/* =========================================================
   SHOT 1 — EMOSI (frame 0–58)
   ========================================================= */

const AngryFace: React.FC<{ browDrop: number; scale: number }> = ({
  browDrop,
  scale,
}) => (
  <svg viewBox="0 0 500 500" width="520" height="520"
    style={{ transform: `scale(${scale})` }}>
    <defs>
      <radialGradient id="faceGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor={W.amber} stopOpacity="0.25" />
        <stop offset="100%" stopColor={W.amber} stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="250" cy="250" r="240" fill="url(#faceGlow)" />

    {/* Kepala siluet */}
    <ellipse cx="250" cy="270" rx="180" ry="200"
      fill="none" stroke={W.amber} strokeWidth="6" opacity="0.55" />

    {/* Alis turun (marah) */}
    <line
      x1="140" y1={180 + browDrop * 22}
      x2="230" y2={190 + browDrop * 8}
      stroke={W.amber} strokeWidth="10" strokeLinecap="round"
    />
    <line
      x1="270" y1={190 + browDrop * 8}
      x2="360" y2={180 + browDrop * 22}
      stroke={W.amber} strokeWidth="10" strokeLinecap="round"
    />

    {/* Mata menyipit */}
    <line x1="150" y1="230" x2="220" y2="230"
      stroke={W.amber} strokeWidth="8" strokeLinecap="round" />
    <line x1="280" y1="230" x2="350" y2="230"
      stroke={W.amber} strokeWidth="8" strokeLinecap="round" />

    {/* Mulut mengerut */}
    <path d="M 200 360 Q 250 335 300 360"
      fill="none" stroke={W.amber} strokeWidth="7" strokeLinecap="round" />
  </svg>
);

const LightningIcon: React.FC<{ opacity: number; scale: number }> = ({
  opacity,
  scale,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 200,
      right: 110,
      width: 120,
      height: 160,
      opacity,
      transform: `scale(${scale})`,
    }}
  >
    <svg viewBox="0 0 100 140" width="100%" height="100%">
      <path
        d="M 60 5 L 20 75 L 48 75 L 38 135 L 82 60 L 52 60 Z"
        fill={W.red}
        stroke={W.red}
        strokeWidth="4"
        strokeLinejoin="round"
        style={{ filter: `drop-shadow(0 0 24px ${W.red})` }}
      />
    </svg>
  </div>
);

const Beat7Shot1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const faceOpacity = interpolate(frame, [4, 16], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const faceScale = interpolate(
    spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 140 } }),
    [0, 1], [0.88, 1]
  );
  const browDrop = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const boltOpacity = interpolate(frame, [8, 18], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const boltSpring = spring({
    frame: frame - 8, fps,
    config: { damping: 8, stiffness: 300, mass: 0.5 },
  });
  const boltScale = interpolate(boltSpring, [0, 1], [0.3, 1]);

  const labelSpring = spring({
    frame: frame - 14, fps,
    config: { damping: 10, stiffness: 250 },
  });
  const labelScale = interpolate(labelSpring, [0, 1], [1.4, 1]);
  const labelOpacity = interpolate(frame, [14, 22], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <ShotWrapper duration={58}>
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          paddingBottom: 200,
        }}
      >
        <div
          style={{
            opacity: faceOpacity,
            transform: `scale(${faceScale})`,
            position: 'relative',
          }}
        >
          <AngryFace browDrop={browDrop} scale={1} />
          <LightningIcon opacity={boltOpacity} scale={boltScale} />
        </div>

        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 200,
            color: W.red,
            letterSpacing: '0.04em',
            marginTop: -40,
            opacity: labelOpacity,
            transform: `scale(${labelScale})`,
            textShadow: `0 0 60px ${W.red}88, 0 0 120px ${W.red}44`,
          }}
        >
          EMOSI
        </div>
      </AbsoluteFill>
    </ShotWrapper>
  );
};

/* =========================================================
   SHOT 2 — FOKUS? (frame 58–94, 36 frame)
   ========================================================= */

const BlurEyes: React.FC<{ blur: number }> = ({ blur }) => (
  <svg viewBox="0 0 500 260" width="720" height="374"
    style={{ filter: `blur(${blur}px)` }}>
    {/* Kiri */}
    <ellipse cx="130" cy="130" rx="90" ry="55"
      fill="none" stroke={W.amber} strokeWidth="6" />
    <ellipse cx="130" cy="130" rx="42" ry="42" fill={W.amber} opacity="0.55" />
    <ellipse cx="130" cy="130" rx="20" ry="20" fill={W.bgDeep} />
    {/* Kanan */}
    <ellipse cx="370" cy="130" rx="90" ry="55"
      fill="none" stroke={W.amber} strokeWidth="6" />
    <ellipse cx="370" cy="130" rx="42" ry="42" fill={W.amber} opacity="0.55" />
    <ellipse cx="370" cy="130" rx="20" ry="20" fill={W.bgDeep} />
  </svg>
);

const LoadingSpinner: React.FC<{ opacity: number }> = ({ opacity }) => {
  const frame = useCurrentFrame();
  const rotation = (frame * 12) % 360;
  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
        width: 420,
        height: 420,
        opacity,
      }}
    >
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <circle cx="50" cy="50" r="42"
          fill="none" stroke={W.amber} strokeWidth="4"
          opacity="0.2" />
        <circle cx="50" cy="50" r="42"
          fill="none" stroke={W.amber} strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="66 200"
          style={{ filter: `drop-shadow(0 0 12px ${W.amber})` }}
        />
      </svg>
    </div>
  );
};

const Beat7Shot2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyesOpacity = interpolate(frame, [4, 12], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const blur = interpolate(frame, [6, 22], [0, 6], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const spinnerOpacity = interpolate(frame, [8, 16], [0, 0.9], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const labelSpring = spring({
    frame: frame - 12, fps,
    config: { damping: 10, stiffness: 260 },
  });
  const labelScale = interpolate(labelSpring, [0, 1], [1.35, 1]);
  const labelOpacity = interpolate(frame, [12, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  // Glitch kecil di "?"
  const qGlitchX = frame >= 20 && frame < 26
    ? Math.sin(frame * 9.1) * 6
    : 0;

  return (
    <ShotWrapper duration={36}>
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <div style={{ position: 'relative', opacity: eyesOpacity }}>
          <BlurEyes blur={blur} />
          <LoadingSpinner opacity={spinnerOpacity} />
        </div>

        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 200,
            color: W.white,
            letterSpacing: '0.04em',
            marginTop: 140,
            opacity: labelOpacity,
            transform: `scale(${labelScale}) translateX(${qGlitchX}px)`,
            textShadow: `0 0 50px ${W.amber}88`,
          }}
        >
          FOKUS<span style={{ color: W.amber }}>?</span>
        </div>
      </AbsoluteFill>
    </ShotWrapper>
  );
};

/* =========================================================
   SHOT 3 — MANIS-MANIS (frame 94–139, 45 frame)
   ========================================================= */

const HandCandy: React.FC<{ riseProgress: number }> = ({ riseProgress }) => {
  const yOffset = interpolate(riseProgress, [0, 1], [400, 0]);
  return (
    <svg viewBox="0 0 500 500" width="620" height="620"
      style={{ transform: `translateY(${yOffset}px)` }}>
      {/* Tangan */}
      <path
        d="M 200 500 L 200 340 Q 200 300 240 300 L 260 300 Q 300 300 300 340 L 300 500"
        fill="none" stroke={W.amber} strokeWidth="8"
        strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Jari */}
      <path d="M 215 320 Q 230 305 250 315"
        fill="none" stroke={W.amber} strokeWidth="6" strokeLinecap="round" />
      <path d="M 215 345 Q 230 330 250 340"
        fill="none" stroke={W.amber} strokeWidth="6" strokeLinecap="round" />
      <path d="M 215 370 Q 230 355 250 365"
        fill="none" stroke={W.amber} strokeWidth="6" strokeLinecap="round" />

      {/* Permen / coklat */}
      <rect x="230" y="230" width="90" height="80" rx="10"
        fill={W.ember} stroke={W.white} strokeWidth="3"
        style={{ filter: `drop-shadow(0 0 24px ${W.ember})` }} />
      {/* Bungkus */}
      <path d="M 230 250 L 190 235 L 190 305 L 230 290 Z"
        fill={W.ember} opacity="0.6" />
      <path d="M 320 250 L 360 235 L 360 305 L 320 290 Z"
        fill={W.ember} opacity="0.6" />
    </svg>
  );
};

const Beat7Shot3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const riseProgress = interpolate(
    spring({ frame, fps, config: { damping: 14, stiffness: 120 } }),
    [0, 1], [0, 1]
  );

  const labelSpring = spring({
    frame: frame - 8, fps,
    config: { damping: 10, stiffness: 280 },
  });
  const labelScale = interpolate(labelSpring, [0, 1], [1.4, 1]);
  const labelOpacity = interpolate(frame, [8, 16], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // Glitch 20-28
  const isGlitch = frame >= 20 && frame < 28;
  const glitchX = isGlitch ? Math.sin(frame * 11.3) * 8 : 0;
  const glitchY = isGlitch ? Math.cos(frame * 8.7) * 4 : 0;
  const glitchRGB = isGlitch ? 3 : 0;

  return (
    <ShotWrapper duration={45}>
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          paddingBottom: 100,
        }}
      >
        <HandCandy riseProgress={riseProgress} />

        <div
          style={{
            fontFamily: FONTS.headline,
            fontWeight: 900,
            fontSize: 150,
            color: W.white,
            letterSpacing: '0.03em',
            marginTop: -80,
            opacity: labelOpacity,
            transform: `scale(${labelScale}) translate(${glitchX}px, ${glitchY}px)`,
            textShadow: isGlitch
              ? `${glitchRGB}px 0 ${W.red}, -${glitchRGB}px 0 ${W.amber}`
              : `0 0 40px ${W.amber}66`,
          }}
        >
          MANIS-MANIS
        </div>
      </AbsoluteFill>
    </ShotWrapper>
  );
};

/* =========================================================
   WRAPPER BEAT 7
   ========================================================= */

export const Beat7: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={58}>
      <Beat7Shot1 />
    </Sequence>
    <Sequence from={58} durationInFrames={36}>
      <Beat7Shot2 />
    </Sequence>
    <Sequence from={94} durationInFrames={45}>
      <Beat7Shot3 />
    </Sequence>
  </AbsoluteFill>
);
