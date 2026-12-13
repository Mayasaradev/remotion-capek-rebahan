import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, WordRise, BrutalBox, Label, Arrow } from "../components";

const P1: React.FC = () => (
  <Center>
    <WordRise
      parts={["lalu,", "bagaimana", "dengan", "aplikasinya?"]}
      stagger={4}
      style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.snug, color: theme.colors.ink, textAlign: "center" }}
    />
  </Center>
);

const P2: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          idroid
        </div>
      </Entrance>
      <Entrance delay={4}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.snug, color: theme.colors.ink }}>
          proses Linux
          <br />
          <span style={{ color: theme.colors.accent }}>sungguhan</span>
        </div>
      </Entrance>
    </div>
  </Center>
);

const ROWS = [
  { k: "memory", v: "shared" },
  { k: "IPC", v: "komunikasi antar proses" },
  { k: "mach ports", v: "internal macOS" },
];

const P3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Center>
      <div style={{ display: "flex", flexDirection: "column", gap: theme.space.s4, minWidth: 760 }}>
        <Entrance>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
            dikelola oleh idroid
          </div>
        </Entrance>
        {ROWS.map((r, i) => {
          const active = frame >= 30 + i * 50;
          return (
            <div key={r.k} style={{ display: "flex", alignItems: "center", gap: theme.space.s3 }}>
              <div style={{ width: 14, height: 14, background: active ? theme.colors.lime : theme.colors.ink, border: `2px solid ${theme.colors.ink}`, transition: "none" }} />
              <div style={{ fontFamily: mono.fontFamily, fontSize: 48, fontWeight: 700, color: theme.colors.ink, letterSpacing: "0.02em", minWidth: 320 }}>
                {r.k}
              </div>
              <div style={{ flex: 1, height: 4, background: theme.colors.ink }} />
              <div style={{ fontFamily: mono.fontFamily, fontSize: 24, letterSpacing: theme.tracking.wide, color: theme.colors.textDim, textTransform: "uppercase" }}>
                {r.v}
              </div>
            </div>
          );
        })}
      </div>
    </Center>
  );
};

const P4: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          semua
        </div>
      </Entrance>
      <Entrance delay={6}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}>
          mekanisme internal OS
        </div>
      </Entrance>
      <Entrance delay={14}>
        <Label variant="lime" tick size="l">dijembatani</Label>
      </Entrance>
    </div>
  </Center>
);

const P5: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s5 }}>
      <Entrance>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink }}>
          tapi ada satu
          <br />
          masalah besar.
        </div>
      </Entrance>
      <Entrance delay={14}>
        <Arrow dir="down" length={100} thickness={12} color={theme.colors.accent} />
      </Entrance>
    </div>
  </Center>
);

export const Process: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={108}><P1 /></Sequence>
    <Sequence from={108} durationInFrames={108}><P2 /></Sequence>
    <Sequence from={216} durationInFrames={180}><P3 /></Sequence>
    <Sequence from={396} durationInFrames={108}><P4 /></Sequence>
    <Sequence from={504} durationInFrames={90}><P5 /></Sequence>
  </>
);
