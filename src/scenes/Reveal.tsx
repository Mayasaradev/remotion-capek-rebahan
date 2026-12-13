import React from "react";
import { Sequence, AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, BrutalBox, Entrance } from "../components";

const R1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 4, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.3, 1]);
  const op = interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Center>
      <div style={{ textAlign: "center" }}>
        <Entrance>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
            namanya adalah
          </div>
        </Entrance>
        <div style={{ display: "inline-block", transform: `scale(${s})`, opacity: op }}>
          <BrutalBox fill={theme.colors.lime} pad={40} shadow={theme.brutalism.shadowLarge}>
            <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: theme.colors.ink }}>
              IDROID
            </div>
          </BrutalBox>
        </div>
      </div>
    </Center>
  );
};

const R2: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance delay={0}>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          proyek
        </div>
      </Entrance>
      <Entrance delay={6}>
        <BrutalBox fill={theme.colors.lime} pad={32}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 0.92, color: theme.colors.ink, textAlign: "center" }}>
            OPEN<br />SOURCE
          </div>
        </BrutalBox>
      </Entrance>
    </div>
  </Center>
);

const R3: React.FC = () => (
  <AbsoluteFill style={{ background: theme.colors.ink, justifyContent: "center", alignItems: "center", padding: theme.grid.margin }}>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.lime, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
          dikembangkan oleh
        </div>
      </Entrance>
      <Entrance delay={6}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: theme.colors.paper }}>
          Tian
        </div>
      </Entrance>
    </div>
  </AbsoluteFill>
);

const R4: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame >= 20;
  return (
    <Center>
      <div style={{ textAlign: "center" }}>
        {!second ? (
          <Entrance>
            <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.textDim, lineHeight: theme.leading.snug }}>
              emulator biasa
            </div>
          </Entrance>
        ) : (
          <Entrance>
            <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: theme.leading.snug }}>
              <span style={{ color: theme.colors.accent }}>BUKAN</span>
              <br />
              emulator biasa
            </div>
          </Entrance>
        )}
      </div>
    </Center>
  );
};

export const Reveal: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={108}><R1 /></Sequence>
    <Sequence from={108} durationInFrames={36}><R2 /></Sequence>
    <Sequence from={144} durationInFrames={108}><R3 /></Sequence>
    <Sequence from={252} durationInFrames={72}><R4 /></Sequence>
  </>
);
