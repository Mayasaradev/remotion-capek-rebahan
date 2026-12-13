import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, Sequence, interpolate } from "remotion";
import { theme } from "../theme";
import { display } from "../fonts";
import {
  GridPaper, BrutalBox, Label, Rule, Badge, Crosshair, Stamp, Ticker,
  Entrance, SafeArea,
} from "../components";

const BEAT = 18;
const at = (b: number) => b * BEAT;

export const Harness: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = (start: number, end: number) =>
    interpolate(frame, [start, start + 6, end - 6, end], [0, 1, 1, 0], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ background: theme.colors.paper }}>
      <GridPaper />

      {/* 0-2b: Intro */}
      <Sequence from={0} durationInFrames={at(2)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(0, at(2)) }}>
          <Entrance>
            <BrutalBox pad={48}>
              <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}>
                STAGE 03
              </div>
              <div style={{ marginTop: 16 }}>
                <Label variant="lime" tick>design system</Label>
              </div>
            </BrutalBox>
          </Entrance>
        </AbsoluteFill>
      </Sequence>

      {/* 2-6b: BrutalBox */}
      <Sequence from={at(2)} durationInFrames={at(4)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(at(2), at(6)) }}>
          <Entrance>
            <BrutalBox pad={48}>
              <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, color: theme.colors.ink }}>
                BrutalBox
              </div>
              <div style={{ marginTop: 16, fontFamily: display.fontFamily, fontSize: theme.type.bodyM, color: theme.colors.textDim }}>
                4px border · 8px hard shadow · 0 radius
              </div>
            </BrutalBox>
          </Entrance>
        </AbsoluteFill>
      </Sequence>

      {/* 6-10b: Label variants */}
      <Sequence from={at(6)} durationInFrames={at(4)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(at(6), at(10)) }}>
          <div style={{ display: "flex", flexDirection: "column", gap: theme.space.s4, alignItems: "flex-start" }}>
            <Entrance delay={0}><Label variant="default" tick>default mono label</Label></Entrance>
            <Entrance delay={4}><Label variant="lime" tick size="l">lime highlight</Label></Entrance>
            <Entrance delay={8}><Label variant="ink" size="s">inverted meta</Label></Entrance>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 10-14b: Rule + Badge */}
      <Sequence from={at(10)} durationInFrames={at(4)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(at(10), at(14)) }}>
          <div style={{ width: 800 }}>
            <Entrance>
              <div style={{ display: "flex", flexDirection: "column", gap: theme.space.s4 }}>
                <Rule />
                <div style={{ display: "flex", gap: theme.space.s3 }}>
                  <Badge>#idroid</Badge>
                  <Badge fill={theme.colors.paper}>#ios</Badge>
                  <Badge fill={theme.colors.accent}>#android</Badge>
                </div>
                <Rule thickness={theme.brutalism.borderThick} />
              </div>
            </Entrance>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 14-20b: Crosshair + Stamp */}
      <Sequence from={at(14)} durationInFrames={at(6)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(at(14), at(20)) }}>
          <div style={{ position: "relative" }}>
            <Entrance>
              <BrutalBox pad={56}>
                <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayS, fontWeight: 700, color: theme.colors.ink }}>
                  MARKED
                </div>
              </BrutalBox>
            </Entrance>
            <Crosshair size={32} />
          </div>
          <div style={{ position: "absolute", right: 120, top: 400 }}>
            <Stamp text="verified" delay={at(16)} rotate={-10} />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 20-24b: Ticker */}
      <Sequence from={at(20)} durationInFrames={at(4)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(at(20), at(24)) }}>
          <div style={{ width: "100%" }}>
            <Ticker text="idroid · ios on android · open source · 2026" height={96} />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 24-28b: Composition — realistic TikTok frame */}
      <Sequence from={at(24)} durationInFrames={at(4)}>
        <AbsoluteFill style={{ padding: theme.grid.margin, justifyContent: "center", opacity: fade(at(24), at(28)) }}>
          <Entrance>
            <Label variant="ink" tick>chapter 01</Label>
          </Entrance>
          <Entrance delay={4}>
            <div style={{ marginTop: theme.space.s4, fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}>
              iPhone<br />
              <span style={{ color: theme.colors.accent }}>tanpa</span> iPhone?
            </div>
          </Entrance>
          <Entrance delay={8}>
            <div style={{ marginTop: theme.space.s5 }}>
              <BrutalBox fill={theme.colors.lime} pad={32} style={{ display: "inline-block" }}>
                <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.bodyL, fontWeight: 700, color: theme.colors.ink }}>
                  &gt;&gt; Bagaimana caranya
                </div>
              </BrutalBox>
            </div>
          </Entrance>
        </AbsoluteFill>
      </Sequence>

      {/* 28-30b: Outro */}
      <Sequence from={at(28)} durationInFrames={at(2)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(at(28), at(30)) }}>
          <Entrance>
            <BrutalBox fill={theme.colors.ink} pad={48}>
              <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, color: theme.colors.lime, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight }}>
                STAGE 03 · OK
              </div>
            </BrutalBox>
          </Entrance>
        </AbsoluteFill>
      </Sequence>

      <SafeArea />
    </AbsoluteFill>
  );
};
