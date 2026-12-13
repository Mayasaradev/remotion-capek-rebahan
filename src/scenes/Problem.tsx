import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display } from "../fonts";
import { Center } from "../components";

const PR1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.4, 1]);
  const o = interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Center>
      <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, transform: `scale(${s})`, opacity: o }}>
        GRAFIS?
      </div>
    </Center>
  );
};

// PR2 (frame 48-144 of scene) — still window at 84-144 must be static.
// Entrance done by frame 30, then pure hold. Breathe OFF.
const PR2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 2, fps, config: theme.spring.snappy });
  const y = interpolate(p, [0, 1], [40, 0]);
  const o = interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Center>
      <div style={{ textAlign: "center", transform: `translateY(${y}px)`, opacity: o }}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
          GRAFIS?
        </div>
        <div style={{ marginTop: 20, fontFamily: "ui-monospace, monospace", fontSize: 24, letterSpacing: "0.2em", color: theme.colors.textDim, textTransform: "uppercase" }}>
          satu masalah tersisa
        </div>
      </div>
    </Center>
  );
};

export const Problem: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={48}><PR1 /></Sequence>
    <Sequence from={48} durationInFrames={96}><PR2 /></Sequence>
  </>
);
