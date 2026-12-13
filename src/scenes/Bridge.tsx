import React from "react";
import { Sequence } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, WordRise, FlowDiagram, Label, BrutalBox } from "../components";

const B1: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          solusinya
        </div>
      </Entrance>
      <WordRise
        parts={["idroid", { text: "menjembatani", color: theme.colors.accent }]}
        delay={6}
        stagger={6}
        style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink, textAlign: "center" }}
      />
    </div>
  </Center>
);

const B2: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s5 }}>
          lapisan penerjemah grafis
        </div>
      </Entrance>
      <FlowDiagram
        nodes={[
          { label: "Metal", sub: "operasi" },
          { label: "Vulkan", sub: "operasi", highlight: true },
        ]}
        arrowLabel="translate"
        nodeW={260}
        nodeH={170}
      />
    </div>
  </Center>
);

const B3: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s5 }}>
          dengan kata lain
        </div>
      </Entrance>
      <Entrance delay={6}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}>
          dua ekosistem
          <br />
          grafis yang <span style={{ color: theme.colors.accent }}>berbeda</span>
          <br />
          bekerja bersama
        </div>
      </Entrance>
    </div>
  </Center>
);

const B4: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <BrutalBox pad={32}>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.ink, textTransform: "uppercase" }}>
          pertanyaannya
        </div>
      </BrutalBox>
      <Entrance delay={6}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: theme.leading.snug }}>
          semua aplikasi
          <br />
          bisa?
        </div>
      </Entrance>
    </div>
  </Center>
);

export const Bridge: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={132}><B1 /></Sequence>
    <Sequence from={132} durationInFrames={72}><B2 /></Sequence>
    <Sequence from={204} durationInFrames={66}><B3 /></Sequence>
    <Sequence from={270} durationInFrames={72}><B4 /></Sequence>
  </>
);
