import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble, ChevronStripe } from "../components/Brutal";
import { Counter } from "../components/Counter";
import { Starburst, Shockwave, BurstLines, GridDots } from "../components/extras";

const QCard: React.FC<{ delay: number; index: number; question: React.ReactNode; bg: string; rotate: number }> =
({ delay, index, question, bg, rotate }) => (
  <SnapIn delay={delay} from="left" rotate={rotate}>
    <BrutalBox bg={bg} padding="16px 24px" shadow={8} style={{ width: 860 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 64, height: 64, background: theme.colors.ink, color: bg, border: "3px solid #0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontSize: 34, flexShrink: 0 }}>{index}</div>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 60, lineHeight: 1 }}>{question}</div>
      </div>
    </BrutalBox>
  </SnapIn>
);

export const Scene06Closing: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.6);

  return (
    <SceneFrame sceneNum="06" sceneLabel="CLOSING" sceneColor={theme.colors.pink}>
      <GridDots color={theme.colors.pink} />
      <BurstLines color={theme.colors.ink} count={16} opacity={0.1} />

      {f < 120 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <Shockwave delay={20} size={900} color={theme.colors.pink} />
          <SnapIn delay={0} from="scale" rotate={-4}>
            <BrutalBox bg={theme.colors.lime} padding="16px 40px" shadow={14} rotate={w}>
              <Counter from={0} to={3} delay={0} duration={35}
                style={{ fontFamily: theme.fonts.display, fontSize: 340, lineHeight: 1, display: "block" }} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={60} from="bottom">
            <BrutalTag bg={theme.colors.white} size={26}>PERTANYAAN</BrutalTag>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 120 && f < 510 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 24 }}>
          <SnapIn delay={120} from="top">
            <BrutalTag bg={theme.colors.pink}>▸ MERINGKAS</BrutalTag>
          </SnapIn>
          <QCard delay={140} index={1} bg={theme.colors.lime} rotate={-1.5}
            question={<>SIAPA<br /><span style={{ color: theme.colors.pink }}>WAPRES</span>?</>} />
          <QCard delay={280} index={2} bg={theme.colors.pink} rotate={1.5}
            question={<span style={{ color: theme.colors.white }}>RUPIAH &lt; 18.000?</span>} />
          <QCard delay={420} index={3} bg={theme.colors.blue} rotate={-1}
            question={<span style={{ color: theme.colors.white }}>AI & PIKIRAN?</span>} />
        </AbsoluteFill>
      )}

      {f >= 510 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
          <Starburst delay={520} color={theme.colors.yellow} count={20} />
          <SnapIn delay={510} from="top">
            <BrutalTag bg={theme.colors.white} size={20}>▼ KOMENTAR DI BAWAH</BrutalTag>
          </SnapIn>
          <SnapIn delay={540} from="scale" rotate={-3}>
            <BrutalBox bg={theme.colors.lime} padding="20px 40px" shadow={14} rotate={w}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 150, letterSpacing: "-0.02em", lineHeight: 1, textAlign: "center" }}>SUBSCRIBE</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={580} from="bottom">
            <ChevronStripe count={5} size={34} />
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
