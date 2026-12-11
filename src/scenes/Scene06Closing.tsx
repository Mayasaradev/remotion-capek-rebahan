import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble, ChevronStripe } from "../components/Brutal";
import { Counter } from "../components/Counter";
import { Starburst, Shockwave, BurstLines, GridDots } from "../components/extras";
import { MiniStat, MiniRow, SpeechBubble } from "../components/density";
import { BEATS } from "../timings";

const B = BEATS.closing;

const QCard: React.FC<{ delay: number; index: number; question: React.ReactNode; bg: string; rotate: number }> =
({ delay, index, question, bg, rotate }) => (
  <SnapIn delay={delay} from="left" rotate={rotate}>
    <BrutalBox bg={bg} padding="14px 22px" shadow={8} style={{ width: 860 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 56, height: 56, background: theme.colors.ink, color: bg, border: "3px solid #0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontSize: 30, flexShrink: 0 }}>{index}</div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 54, lineHeight: 1 }}>{question}</div>
      </div>
    </BrutalBox>
  </SnapIn>
);

export const Scene06Closing: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.6);
  return (
    <SceneFrame scene="closing" sceneNum="06" sceneLabel="CLOSING" sceneColor={theme.colors.pink}>
      <GridDots color={theme.colors.pink} />
      <BurstLines color={theme.colors.ink} count={16} opacity={0.1} />

      {/* ── BEAT 1 (0-120): 3 ── */}
      {f < B[1] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <Shockwave delay={20} size={900} color={theme.colors.pink} />
          <SnapIn delay={0} from="scale" rotate={-4}>
            <BrutalBox bg={theme.colors.lime} padding="14px 36px" shadow={14} rotate={w}>
              <Counter from={0} to={3} delay={0} duration={35}
                style={{ fontFamily: theme.fonts.display, fontSize: 300, lineHeight: 1, display: "block" }} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={60} from="bottom">
            <BrutalTag bg={theme.colors.white} size={22}>PERTANYAAN</BrutalTag>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 2 (120-510): 3 questions ── */}
      {f >= B[1] && f < B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <SnapIn delay={B[1]} from="top">
            <SpeechBubble text="▸ MERINGKAS" bg={theme.colors.lime} rotate={-2} />
          </SnapIn>
          <QCard delay={B[1] + 20} index={1} bg={theme.colors.lime} rotate={-1.5}
            question={<>SIAPA<br /><span style={{ color: theme.colors.pink }}>WAPRES</span>?</>} />
          <QCard delay={B[1] + 160} index={2} bg={theme.colors.pink} rotate={1.5}
            question={<span style={{ color: theme.colors.white }}>RUPIAH &lt; 18.000?</span>} />
          <QCard delay={B[1] + 300} index={3} bg={theme.colors.blue} rotate={-1}
            question={<span style={{ color: theme.colors.white }}>AI &amp; PIKIRAN?</span>} />
        </AbsoluteFill>
      )}

      {/* ── BEAT 3 (510-600): SUBSCRIBE ── */}
      {f >= B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 24 }}>
          <Starburst delay={B[2] + 10} color={theme.colors.yellow} count={20} />
          <SnapIn delay={B[2]} from="top">
            <BrutalTag bg={theme.colors.white} size={20}>▼ KOMENTAR DI BAWAH</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[2] + 30} from="scale" rotate={-3}>
            <BrutalBox bg={theme.colors.lime} padding="16px 36px" shadow={14} rotate={w}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 130, letterSpacing: "-0.02em", lineHeight: 1, textAlign: "center" }}>SUBSCRIBE</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[2] + 70} from="bottom">
            <ChevronStripe count={5} size={30} />
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
