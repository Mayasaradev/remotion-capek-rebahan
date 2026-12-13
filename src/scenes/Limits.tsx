import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, Label } from "../components";

// Stack of 5 limits, each scene L shows N accumulated items
type LimitItem = { label: string; sub: string; accent?: boolean };

const ITEMS: LimitItem[] = [
  { label: "kompatibilitas", sub: "aplikasi" },
  { label: "jaringan", sub: "seluler · wifi" },
  { label: "hardware", sub: "persyaratan perangkat" },
  { label: "grafis", sub: "dukungan GPU", accent: true },
  { label: "app store", sub: "trend · kripto" },
];

const Stack: React.FC<{ count: number; hot: number }> = ({ count, hot }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  return (
    <div style={{ width: 880, display: "flex", flexDirection: "column", gap: theme.space.s3 }}>
      <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s2 }}>
        keterbatasan · {count.toString().padStart(2, "0")} / 05
      </div>
      {ITEMS.slice(0, count).map((item, i) => {
        const isNew = i === count - 1;
        const p = isNew ? spring({ frame, fps, config: theme.spring.snappy }) : 1;
        const y = isNew ? interpolate(p, [0, 1], [30, 0]) : 0;
        const isHot = i === hot;
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: theme.space.s3,
              padding: "20px 24px",
              background: isHot ? theme.colors.lime : theme.colors.paper,
              border: `${theme.brutalism.border}px solid ${theme.colors.ink}`,
              boxShadow: `${theme.brutalism.shadowSmall}px ${theme.brutalism.shadowSmall}px 0 ${theme.colors.ink}`,
              opacity: p,
              transform: `translateY(${y}px)`,
            }}
          >
            <div style={{ width: 28, height: 28, background: theme.colors.ink, display: "flex", alignItems: "center", justifyContent: "center", color: theme.colors.lime, fontFamily: mono.fontFamily, fontWeight: 700, fontSize: 18 }}>
              {i + 1}
            </div>
            <div style={{ fontFamily: display.fontFamily, fontSize: 56, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: theme.colors.ink }}>
              {item.label}
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ fontFamily: mono.fontFamily, fontSize: 20, letterSpacing: theme.tracking.wide, color: theme.colors.textDim, textTransform: "uppercase" }}>
              {item.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const L1: React.FC = () => <Center><Stack count={1} hot={-1} /></Center>;
const L2: React.FC = () => <Center><Stack count={2} hot={-1} /></Center>;
const L3: React.FC = () => <Center><Stack count={3} hot={-1} /></Center>;
const L4: React.FC = () => <Center><Stack count={4} hot={3} /></Center>;
const L5: React.FC = () => <Center><Stack count={5} hot={-1} /></Center>;

export const Limits: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={48}><L1 /></Sequence>
    <Sequence from={48} durationInFrames={132}><L2 /></Sequence>
    <Sequence from={180} durationInFrames={84}><L3 /></Sequence>
    <Sequence from={264} durationInFrames={102}><L4 /></Sequence>
    <Sequence from={366} durationInFrames={66}><L5 /></Sequence>
  </>
);
