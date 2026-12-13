import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, BrutalBox } from "../components";

const Q1: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.widest, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
          pertanyaan besar
        </div>
      </Entrance>
      <Entrance delay={4}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 0.92 }}>
          SEMUA
          <br />
          aplikasi?
        </div>
      </Entrance>
    </div>
  </Center>
);

// Q2 — still window 3306-3360 (Q2 frames 30-84). Entrance must complete by 26.
const Q2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Fast spring, settles ~12 frames
  const p = spring({ frame, fps, config: theme.spring.stiff });
  const o = interpolate(p, [0, 1], [0, 1]);
  const s = interpolate(p, [0, 1], [0.92, 1]);
  return (
    <Center>
      <div style={{ textAlign: "center", opacity: o, transform: `scale(${s})` }}>
        <div style={{ fontFamily: display.fontFamily, fontSize: 260, fontWeight: 700, letterSpacing: "-0.04em", color: theme.colors.ink, lineHeight: 0.92 }}>
          BELUM.
        </div>
        <div style={{ marginTop: theme.space.s4, fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          belum semua
        </div>
      </div>
    </Center>
  );
};

const Q3: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          proyek ini
        </div>
      </Entrance>
      <Entrance delay={4}>
        <BrutalBox fill={theme.colors.accent} pad={28}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayS, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.paper }}>
            masih terbatas
          </div>
        </BrutalBox>
      </Entrance>
    </div>
  </Center>
);

export const Question: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={36}><Q1 /></Sequence>
    <Sequence from={36} durationInFrames={90}><Q2 /></Sequence>
    <Sequence from={126} durationInFrames={54}><Q3 /></Sequence>
  </>
);
