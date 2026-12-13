import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, WordRise, FlowDiagram, BrutalBox } from "../components";

const L1: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s5 }}>
          kuncinya
        </div>
      </Entrance>
      <WordRise
        parts={["lapisan", { text: "kompatibilitas", color: theme.colors.accent }]}
        delay={6}
        stagger={6}
        style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}
      />
    </div>
  </Center>
);

const L2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.5, 1]);
  const o = interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Center>
      <div style={{ transform: `scale(${s})`, opacity: o }}>
        <FlowDiagram
          nodes={[
            { label: "iOS", sub: "apps" },
            { label: "Layer", sub: "kompatibilitas", highlight: true },
            { label: "Linux", sub: "kernel" },
          ]}
          nodeW={240}
          nodeH={150}
        />
      </div>
    </Center>
  );
};

const L3: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s5 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          lapisannya bernama
        </div>
      </Entrance>
      <Entrance delay={8}>
        <BrutalBox fill={theme.colors.ink} pad={36}>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.displayS, fontWeight: 700, letterSpacing: theme.tracking.wider, color: theme.colors.lime, textTransform: "uppercase" }}>
            iColonel
          </div>
        </BrutalBox>
      </Entrance>
    </div>
  </Center>
);

export const LayerIntro: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={108}><L1 /></Sequence>
    <Sequence from={108} durationInFrames={48}><L2 /></Sequence>
    <Sequence from={156} durationInFrames={60}><L3 /></Sequence>
  </>
);
