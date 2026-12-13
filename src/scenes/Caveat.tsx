import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, BrutalBox, HardCut } from "../components";

const C1: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <BrutalBox pad={24} style={{ minWidth: 200, textAlign: "center" }}>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
            1 aplikasi
          </div>
          <div style={{ fontFamily: display.fontFamily, fontSize: 68, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1, marginTop: 6 }}>
            jalan
          </div>
        </BrutalBox>
      </Entrance>
      <Entrance delay={10}>
        <div style={{ fontFamily: display.fontFamily, fontSize: 72, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.accent, lineHeight: 1 }}>
          BUKAN
        </div>
      </Entrance>
      <Entrance delay={18}>
        <BrutalBox fill={theme.colors.lime} pad={24} style={{ minWidth: 380, textAlign: "center" }}>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.ink, textTransform: "uppercase" }}>
            seluruh
          </div>
          <div style={{ fontFamily: display.fontFamily, fontSize: 68, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1, marginTop: 6 }}>
            ekosistem
          </div>
        </BrutalBox>
      </Entrance>
    </div>
  </Center>
);

const C2: React.FC = () => (
  <Center>
    <HardCut>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s3 }}>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          contoh
        </div>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
          trend kripto
        </div>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.displayS, fontWeight: 700, color: theme.colors.accent, lineHeight: 1, letterSpacing: theme.tracking.wide }}>
          ≠
        </div>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
          seluruh ekosistem
        </div>
      </div>
    </HardCut>
  </Center>
);

// C3 — still window 4040-4086 (C3 frames 26-72). Entrance must complete by 22.
const C3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w1 = spring({ frame, fps, config: theme.spring.snappy });
  const w2 = spring({ frame: frame - 4, fps, config: theme.spring.snappy });
  const y1 = interpolate(w1, [0, 1], [40, 0]);
  const y2 = interpolate(w2, [0, 1], [40, 0]);
  return (
    <Center>
      <div style={{ textAlign: "center" }}>
        <div style={{ opacity: w1, transform: `translateY(${y1}px)`, fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: theme.leading.tight }}>
          satu app
        </div>
        <div style={{ opacity: w2, transform: `translateY(${y2}px)`, marginTop: theme.space.s3, fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: theme.leading.tight }}>
          <span style={{ color: theme.colors.accent }}>bukan</span> satu ekosistem
        </div>
      </div>
    </Center>
  );
};

export const Caveat: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={108}><C1 /></Sequence>
    <Sequence from={108} durationInFrames={54}><C2 /></Sequence>
    <Sequence from={162} durationInFrames={72}><C3 /></Sequence>
  </>
);
