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
import { MockPhone } from "../components/MockPhone";
import { NotificationCard } from "../components/NotificationCard";

/* ---------- Label bergilir di atas HP ---------- */
const StageLabel: React.FC<{
  text: string;
  visible: boolean;
  index: number;
}> = ({ text, visible, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - index * 2,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const slideX = interpolate(s, [0, 1], [-80, 0]);
  const opacity = interpolate(s, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 240 + index * 92,
        left: 90,
        opacity: visible ? opacity : 0,
        transform: `translateX(${slideX}px)`,
        fontFamily: FONTS.headline,
        fontWeight: 900,
        fontSize: 54,
        color: COLORS.white,
        letterSpacing: "0.04em",
        paddingLeft: 26,
        borderLeft: `6px solid ${COLORS.cyan}`,
        textShadow: `0 0 30px ${COLORS.cyan}55`,
      }}
    >
      {text}
    </div>
  );
};

/* ---------- Notifikasi yang jatuh dari atas ---------- */
const FallingNotif: React.FC<{
  startFrame: number;
  endFrame: number;
  icon: "chat" | "reply" | "heart";
  label: string;
  sub: string;
  accent: string;
  x: number; // posisi horizontal (px dari kiri layar HP)
  yTarget: number; // posisi akhir (px dari atas layar HP)
  rotation?: number;
}> = ({
  startFrame,
  endFrame,
  icon,
  label,
  sub,
  accent,
  x,
  yTarget,
  rotation = 0,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0 || frame > endFrame) return null;

  const fall = interpolate(local, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });
  // Easing: masuk cepat lalu bounce halus
  const eased = 1 - Math.pow(1 - fall, 3);
  const y = interpolate(eased, [0, 1], [-260, yTarget]);
  const scale = interpolate(local, [0, 8, 14], [1.15, 1, 1], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(
    local,
    [0, 6, endFrame - startFrame - 8, endFrame - startFrame],
    [0, 1, 1, 0.9],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: x,
        width: 640,
        transform: `scale(${scale}) rotate(${rotation}deg)`,
        opacity,
      }}
    >
      <NotificationCard icon={icon} label={label} sub={sub} accent={accent} />
    </div>
  );
};

/* ---------- Notif generik saat flood ---------- */
const FloodNotif: React.FC<{ i: number; startFrame: number }> = ({
  i,
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame - i * 2;
  if (local < 0) return null;

  const fall = interpolate(local, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - fall, 2);
  const y = interpolate(eased, [0, 1], [-150, 100 + ((i * 137) % 1200)]);
  const x = 40 + ((i * 173) % 500);
  const rotation = ((i * 17) % 20) - 10;
  const op = interpolate(local, [0, 6], [0, 0.85], {
    extrapolateRight: "clamp",
  });
  const accents = [COLORS.cyan, COLORS.red, "#FFD9A0", "#7CFFB2"];

  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: x,
        width: 420,
        transform: `rotate(${rotation}deg)`,
        opacity: op,
      }}
    >
      <NotificationCard
        icon={(["chat", "reply", "heart"] as const)[i % 3]}
        label={["Pesan baru", "Balasan", "Suka"][i % 3]}
        sub={`${((i * 3) % 12) + 1} menit lalu`}
        accent={accents[i % 4]}
      />
    </div>
  );
};

export const Beat3: React.FC = () => {
  const frame = useCurrentFrame();

  // Pre-roll 0-23: HP breathing tanpa notif
  const preGlow = interpolate(frame, [0, 23], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Label stages
  const showNotif = frame >= 23;
  const showScroll = frame >= 110;
  const showDecision = frame >= 175;

  // Flood mulai frame 208
  const floodStart = 208;
  const isFlooding = frame >= floodStart;

  // Screen shake saat flood
  const shakeIntensity = interpolate(
    frame,
    [floodStart, floodStart + 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const shakeX = Math.sin(frame * 1.7) * 8 * shakeIntensity;
  const shakeY = Math.cos(frame * 2.1) * 8 * shakeIntensity;

  // Vignette darkening saat flood
  const darkOverlay = interpolate(
    frame,
    [floodStart, floodStart + 20, 267],
    [0, 0.4, 0.65],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Screen light pulse
  const screenGlow = preGlow * (0.8 + Math.sin(frame * 0.15) * 0.2);

  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      {/* Ambient glow di belakang HP */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.cyan}${Math.round(
            15 * screenGlow,
          )
            .toString(16)
            .padStart(2, "0")} 0%, transparent 60%)`,
        }}
      />

      <MockPhone glow={screenGlow} shakeX={shakeX} shakeY={shakeY}>
        {/* Layar HP */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #0A1018 0%, #050810 100%)",
          }}
        />

        {/* Notif 1 — BUKA APA? (frame 23) */}
        <FallingNotif
          startFrame={23}
          endFrame={175}
          icon="chat"
          label="BUKA APA?"
          sub="Pesan baru · 2 menit lalu"
          accent={COLORS.cyan}
          x={60}
          yTarget={260}
          rotation={-2}
        />

        {/* Notif 2 — BALAS / NGGAK? (frame 73) */}
        <FallingNotif
          startFrame={73}
          endFrame={200}
          icon="reply"
          label="BALAS / NGGAK?"
          sub="Grup keluarga · 5 menit lalu"
          accent={COLORS.red}
          x={100}
          yTarget={470}
          rotation={1.5}
        />

        {/* Notif 3 — LIKE / SKIP? (frame 153) */}
        <FallingNotif
          startFrame={153}
          endFrame={230}
          icon="heart"
          label="LIKE / SKIP?"
          sub="Postingan baru · 8 menit lalu"
          accent="#FFD9A0"
          x={80}
          yTarget={680}
          rotation={-1}
        />

        {/* Flood (frame 208+) */}
        {isFlooding &&
          Array.from({ length: 18 }).map((_, i) => (
            <FloodNotif key={i} i={i} startFrame={floodStart} />
          ))}

        {/* Overlay gelap saat flood */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#000",
            opacity: darkOverlay,
            pointerEvents: "none",
          }}
        />
      </MockPhone>

      {/* Stage labels */}
      <StageLabel text="NOTIFIKASI" visible={showNotif} index={0} />
      <StageLabel text="SCROLL" visible={showScroll} index={1} />
      <StageLabel text="KEPUTUSAN KECIL" visible={showDecision} index={2} />

      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
