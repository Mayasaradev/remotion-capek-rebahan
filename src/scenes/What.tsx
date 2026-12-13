import React from "react";
import { Sequence, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, WordRise, Entrance, Strike } from "../components";

const W1: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
          idroid
        </div>
      </Entrance>
      <WordRise
        parts={[{ text: "iOS" }, { text: "di atas" }, { text: "Linux", color: theme.colors.accent }]}
        delay={4}
        stagger={3}
        style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}
      />
    </div>
  </Center>
);

const W2: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
          tanpa
        </div>
      </Entrance>
      <Entrance delay={6}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 0.92, color: theme.colors.ink }}>
          <Strike delay={16} color={theme.colors.lime} thickness={18}>emulasi</Strike>
          <br />
          <Strike delay={22} color={theme.colors.lime} thickness={18}>CPU</Strike>
        </div>
      </Entrance>
      <Entrance delay={34}>
        <div style={{ marginTop: theme.space.s5, fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          — tanpa emulator —
        </div>
      </Entrance>
    </div>
  </Center>
);

const W3: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s4 }}>
          tanpa
        </div>
      </Entrance>
      <Entrance delay={6}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 0.92, color: theme.colors.ink }}>
          <Strike delay={14} color={theme.colors.lime} thickness={18}>mesin</Strike>
          <br />
          <Strike delay={20} color={theme.colors.lime} thickness={18}>virtual</Strike>
        </div>
      </Entrance>
    </div>
  </Center>
);

const W4: React.FC = () => {
  const frame = useCurrentFrame();
  const showAnswer = frame >= 60;
  return (
    <Center>
      <div style={{ textAlign: "center" }}>
        {!showAnswer ? (
          <Entrance>
            <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: theme.leading.snug }}>
              Lalu, bagaimana?
            </div>
          </Entrance>
        ) : (
          <WordRise
            parts={[{ text: "Jawabannya:" }, { text: "lapisan", color: theme.colors.accent }, { text: "kompatibilitas." }]}
            stagger={4}
            style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.snug, color: theme.colors.ink }}
          />
        )}
      </div>
    </Center>
  );
};

export const What: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={72}><W1 /></Sequence>
    <Sequence from={72} durationInFrames={156}><W2 /></Sequence>
    <Sequence from={228} durationInFrames={84}><W3 /></Sequence>
    <Sequence from={312} durationInFrames={120}><W4 /></Sequence>
  </>
);
