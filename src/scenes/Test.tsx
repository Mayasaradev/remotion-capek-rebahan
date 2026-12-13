import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { theme } from "../theme";

const mono = loadMono("normal", { weights: ["400", "700"], subsets: ["latin"] });
const inter = loadInter("normal", { weights: ["400", "700", "800"], subsets: ["latin"] });

export const Test: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.snappy });
  const y = interpolate(p, [0, 1], [80, 0]);
  const s = interpolate(p, [0, 1], [0.9, 1]);

  return (
    <AbsoluteFill style={{ background: theme.colors.paper, fontFamily: inter.fontFamily }}>
      <AbsoluteFill style={{
        backgroundImage: `linear-gradient(${theme.colors.grid} 1px, transparent 1px), linear-gradient(90deg, ${theme.colors.grid} 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
      }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{
          opacity: p,
          transform: `translateY(${y}px) scale(${s})`,
          background: theme.colors.paper,
          border: `${theme.brutalism.border}px solid ${theme.colors.ink}`,
          boxShadow: `${theme.brutalism.shadowOffset}px ${theme.brutalism.shadowOffset}px 0 ${theme.colors.ink}`,
          padding: "48px 64px",
        }}>
          <div style={{
            fontFamily: mono.fontFamily,
            fontSize: 20,
            letterSpacing: "0.12em",
            color: theme.colors.textDim,
            marginBottom: 12,
            fontWeight: 700,
          }}>
            STAGE 01 · OK
          </div>
          <div style={{
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            color: theme.colors.ink,
          }}>
            IDROID
          </div>
          <div style={{
            marginTop: 16,
            display: "inline-block",
            padding: "8px 16px",
            background: theme.colors.lime,
            border: `3px solid ${theme.colors.ink}`,
            fontFamily: mono.fontFamily,
            fontSize: 18,
            fontWeight: 700,
            color: theme.colors.ink,
          }}>
            READY
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
