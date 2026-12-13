import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, WordRise, BrutalBox, Label } from "../components";

const MM1: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.widest, color: theme.colors.textDim, textTransform: "uppercase" }}>
          lalu,
        </div>
      </Entrance>
      <WordRise
        parts={["mengapa", { text: "menarik?", color: theme.colors.accent }]}
        delay={6}
        stagger={6}
        style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}
      />
    </div>
  </Center>
);

const MM2: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", maxWidth: 900 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
          karena idroid menunjukkan
        </div>
      </Entrance>
      <WordRise
        parts={["sistem", "operasi", "tidak", { text: "selalu", color: theme.colors.accent }, "terisolasi"]}
        delay={6}
        stagger={4}
        style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink, justifyContent: "center" }}
      />
    </div>
  </Center>
);

const MM3: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s3 }}>
          dengan rekayasa perangkat lunak
        </div>
      </Entrance>
      <Entrance delay={4}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
          kompleks
        </div>
      </Entrance>
    </div>
  </Center>
);

const MM4: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          batas antara dua platform
        </div>
      </Entrance>
      <Entrance delay={6}>
        <BrutalBox fill={theme.colors.lime} pad={40}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
            bisa dijembatani.
          </div>
        </BrutalBox>
      </Entrance>
      <Entrance delay={20}>
        <Label variant="default" tick>nyatanya</Label>
      </Entrance>
    </div>
  </Center>
);

export const Meaning: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={120}><MM1 /></Sequence>
    <Sequence from={120} durationInFrames={72}><MM2 /></Sequence>
    <Sequence from={192} durationInFrames={60}><MM3 /></Sequence>
    <Sequence from={252} durationInFrames={54}><MM4 /></Sequence>
  </>
);
