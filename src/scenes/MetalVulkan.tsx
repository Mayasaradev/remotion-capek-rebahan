import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, BrutalBox, Arrow } from "../components";

const M1: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s5 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          iOS pakai
        </div>
      </Entrance>
      <Entrance delay={6}>
        <BrutalBox fill={theme.colors.ink} pad={48} shadow={theme.brutalism.shadowLarge}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.paper, lineHeight: 1 }}>
            Metal
          </div>
          <div style={{ marginTop: 12, fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.lime, textTransform: "uppercase" }}>
            apple · grafis
          </div>
        </BrutalBox>
      </Entrance>
    </div>
  </Center>
);

const M2: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s5 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          android pakai
        </div>
      </Entrance>
      <Entrance delay={4}>
        <BrutalBox fill={theme.colors.paper} pad={48} shadow={theme.brutalism.shadowLarge}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
            Vulkan
          </div>
          <div style={{ marginTop: 12, fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.accent, textTransform: "uppercase" }}>
            android · grafis
          </div>
        </BrutalBox>
      </Entrance>
    </div>
  </Center>
);

const M3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.3, 1]);
  const o = interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Center>
      <div style={{ display: "flex", alignItems: "center", gap: theme.space.s5 }}>
        <div style={{ fontFamily: display.fontFamily, fontSize: 84, fontWeight: 700, color: theme.colors.ink }}>Metal</div>
        <div style={{ fontFamily: display.fontFamily, fontSize: 220, fontWeight: 700, color: theme.colors.accent, transform: `scale(${s})`, opacity: o, lineHeight: 1 }}>
          VS
        </div>
        <div style={{ fontFamily: display.fontFamily, fontSize: 84, fontWeight: 700, color: theme.colors.ink }}>Vulkan</div>
      </div>
    </Center>
  );
};

const M4: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: theme.leading.snug }}>
          bagaimana keduanya
          <br />
          bisa saling paham?
        </div>
      </Entrance>
      <Entrance delay={16}>
        <Arrow dir="down" length={120} thickness={12} color={theme.colors.accent} />
      </Entrance>
    </div>
  </Center>
);

export const MetalVulkan: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={144}><M1 /></Sequence>
    <Sequence from={144} durationInFrames={72}><M2 /></Sequence>
    <Sequence from={216} durationInFrames={60}><M3 /></Sequence>
    <Sequence from={276} durationInFrames={102}><M4 /></Sequence>
  </>
);
