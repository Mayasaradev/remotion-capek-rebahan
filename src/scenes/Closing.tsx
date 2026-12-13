import React from "react";
import { Sequence, useCurrentFrame, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, BrutalBox, Label, Crosshair, Ticker } from "../components";

const X1: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s3 }}>
          ikuti untuk tahu
        </div>
      </Entrance>
      <Entrance delay={4}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
          batas berikutnya
        </div>
      </Entrance>
    </div>
  </Center>
);

const X2: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <BrutalBox fill={theme.colors.lime} pad={40} shadow={theme.brutalism.shadowLarge}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
            IDROID
          </div>
          <div style={{ marginTop: 12, fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.ink, textTransform: "uppercase" }}>
            open source · 2026
          </div>
        </BrutalBox>
      </Entrance>
      <Entrance delay={14}>
        <Label variant="ink" tick>follow untuk kelanjutannya</Label>
      </Entrance>
    </div>
  </Center>
);

// X3 — brand end card. Still window 4860-4900 = X3 frames 18-58.
// All 3 entrances complete by frame 14. Then pure still.
const X3: React.FC = () => {
  const frame = useCurrentFrame();
  const ease = (start: number, dur: number) =>
    interpolate(frame - start, [0, dur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: theme.ease.out,
    });
  const p1 = ease(0, 8);
  const p2 = ease(3, 8);
  const p3 = ease(6, 8);
  const y1 = interpolate(p1, [0, 1], [24, 0]);
  const y2 = interpolate(p2, [0, 1], [24, 0]);
  const y3 = interpolate(p3, [0, 1], [24, 0]);
  return (
    <Center>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
        <div style={{ opacity: p1, transform: `translateY(${y1}px)` }}>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.widest, color: theme.colors.textDim, textTransform: "uppercase" }}>
            terima kasih
          </div>
        </div>
        <div style={{ opacity: p2, transform: `translateY(${y2}px)`, position: "relative" }}>
          <BrutalBox fill={theme.colors.ink} pad={48} shadow={theme.brutalism.shadowLarge}>
            <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.lime, lineHeight: 1 }}>
              IDROID
            </div>
          </BrutalBox>
          <Crosshair size={36} />
        </div>
        <div style={{ opacity: p3, transform: `translateY(${y3}px)` }}>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
            open source · 2026
          </div>
        </div>
      </div>
    </Center>
  );
};

export const Closing: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={72}><X1 /></Sequence>
    <Sequence from={72} durationInFrames={144}><X2 /></Sequence>
    <Sequence from={216} durationInFrames={174}><X3 /></Sequence>
  </>
);
