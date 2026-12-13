import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { WordRise, HardCut, Center, BrutalBox, Label, Crosshair, Entrance } from "../components";

const H0: React.FC = () => (
  <Center>
    <HardCut>
      <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: theme.colors.ink }}>
        iPhone
      </div>
    </HardCut>
  </Center>
);

const H1: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame >= 9;
  return (
    <Center>
      <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: second ? theme.colors.accent : theme.colors.ink }}>
        {second ? "tanpa" : "iPhone"}
      </div>
    </Center>
  );
};

const H2: React.FC = () => (
  <Center>
    <WordRise
      parts={["iPhone", "tanpa", { text: "iPhone?", color: theme.colors.accent }]}
      stagger={4}
      style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink, textAlign: "center" }}
    />
  </Center>
);

const H3: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s5 }}>
      <WordRise
        parts={["iOS", "di", "Android?"]}
        stagger={2}
        style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}
      />
      <Entrance delay={8}>
        <Label variant="lime" tick size="l">open source · 2026</Label>
      </Entrance>
    </div>
  </Center>
);

const H4: React.FC = () => (
  <Center>
    <WordRise
      parts={["Bagaimana", "bisa?"]}
      stagger={6}
      style={{ fontFamily: mono.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.wide, color: theme.colors.ink, textAlign: "center" }}
    />
  </Center>
);

const H5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.smooth });
  const s = interpolate(p, [0, 1], [0.85, 1]);
  const y = interpolate(p, [0, 1], [40, 0]);
  return (
    <Center>
      <div style={{ position: "relative", transform: `scale(${s}) translateY(${y}px)`, opacity: p }}>
        <BrutalBox fill={theme.colors.lime} pad={40} shadow={theme.brutalism.shadowLarge}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: theme.colors.ink }}>
            IDROID
          </div>
        </BrutalBox>
        <Crosshair size={36} />
      </div>
    </Center>
  );
};

export const Hook: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={12}><H0 /></Sequence>
    <Sequence from={12} durationInFrames={18}><H1 /></Sequence>
    <Sequence from={30} durationInFrames={42}><H2 /></Sequence>
    <Sequence from={72} durationInFrames={36}><H3 /></Sequence>
    <Sequence from={108} durationInFrames={90}><H4 /></Sequence>
    <Sequence from={198} durationInFrames={72}><H5 /></Sequence>
  </>
);
