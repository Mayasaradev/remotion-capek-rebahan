import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, WordRise } from "../components";

const E1: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", maxWidth: 900 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
          mungkin pertanyaannya bukan lagi
        </div>
      </Entrance>
      <WordRise
        parts={["apakah", "iOS", "bisa", "di", "Android"]}
        delay={6}
        stagger={3}
        style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.snug, color: theme.colors.textDim, justifyContent: "center" }}
      />
    </div>
  </Center>
);

const E2: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s3 }}>
          tapi
        </div>
      </Entrance>
      <Entrance delay={4}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 0.92 }}>
          batas apa
          <br />
          <span style={{ color: theme.colors.accent }}>lagi?</span>
        </div>
      </Entrance>
    </div>
  </Center>
);

const E3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.7, 1]);
  const o = interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Center>
      <div style={{ textAlign: "center", transform: `scale(${s})`, opacity: o }}>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s3 }}>
          yang bisa ditembus oleh
        </div>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 0.92 }}>
          engineer
          <br />
          berikutnya.
        </div>
      </div>
    </Center>
  );
};

export const Engineering: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={108}><E1 /></Sequence>
    <Sequence from={108} durationInFrames={78}><E2 /></Sequence>
    <Sequence from={186} durationInFrames={48}><E3 /></Sequence>
  </>
);
