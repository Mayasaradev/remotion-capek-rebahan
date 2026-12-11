import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble } from "../components/Brutal";
import { TrophyIcon, FootballIcon } from "../components/Icons";
import { Confetti } from "../components/Confetti";
import { Starburst, Shockwave, BurstLines } from "../components/extras";
import { MiniStat, MiniRow, SpeechBubble, PictogramRow } from "../components/density";
import { BEATS } from "../timings";

const B = BEATS.sport;

export const Scene05Sport: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.7);
  return (
    <SceneFrame scene="sport" sceneNum="05" sceneLabel="SPORT" sceneColor={theme.colors.yellow}>
      <BurstLines color={theme.colors.yellow} count={16} opacity={0.15} />

      {/* ── BEAT 1 (0-180): TIMNAS JUARA ── */}
      {f < B[1] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 14 }}>
          <Confetti count={70} />
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.yellow}>★ JUARA</BrutalTag>
          </SnapIn>
          <SnapIn delay={10} from="scale">
            <BrutalBox bg={theme.colors.white} padding="14px" shadow={12} rotate={w}>
              <TrophyIcon progress={Math.min(1, f / 25)} size={200} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={40} from="bottom">
            <BrutalBox bg={theme.colors.lime} padding="14px 30px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 90, letterSpacing: "-0.02em", lineHeight: 1, textAlign: "center" }}>TIMNAS<br />JUARA</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={100} from="bottom">
            <MiniRow>
              <MiniStat label="CUP" value="1st" sub="ASEAN" bg={theme.colors.yellow} rotate={-2} w={170} />
              <MiniStat label="RECORD" value="WORLD" sub="GUINNESS" bg={theme.colors.white} rotate={2} w={170} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 2 (180-330): 4-2 ── */}
      {f >= B[1] && f < B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <Shockwave delay={B[1] + 20} color={theme.colors.blue} size={800} />
          <SnapIn delay={B[1]} from="top">
            <BrutalTag bg={theme.colors.blue}>● REAL MADRID · ARSENAL</BrutalTag>
          </SnapIn>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <SnapIn delay={B[1] + 30} from="left" rotate={-2}>
              <BrutalBox bg={theme.colors.lime} padding="8px 28px" shadow={10}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 170, lineHeight: 1 }}>4</div>
              </BrutalBox>
            </SnapIn>
            <SnapIn delay={B[1] + 70} from="scale">
              <BrutalBox bg={theme.colors.white} padding="10px" shadow={6}>
                <FootballIcon progress={1} size={80} />
              </BrutalBox>
            </SnapIn>
            <SnapIn delay={B[1] + 90} from="right" rotate={2}>
              <BrutalBox bg={theme.colors.yellow} padding="8px 28px" shadow={10}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 170, lineHeight: 1 }}>2</div>
              </BrutalBox>
            </SnapIn>
          </div>
          <SnapIn delay={B[1] + 110} from="bottom">
            <SpeechBubble text="LA LIGA · MATCHDAY" bg={theme.colors.white} rotate={-2} />
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 3 (330-510): MOURINHO ── */}
      {f >= B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 14 }}>
          <Starburst delay={B[2] + 40} color={theme.colors.pink} count={12} />
          <SnapIn delay={B[2]} from="top">
            <BrutalTag bg={theme.colors.pink}>❝ KUTIPAN</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[2] + 20} from="scale" rotate={-1}>
            <BrutalBox bg={theme.colors.white} padding="24px 30px" shadow={12} style={{ maxWidth: 820 }}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.2em", marginBottom: 12 }}>MOURINHO:</div>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 74, lineHeight: 1, textAlign: "center" }}>
                MINTA<br />MAAF<br />
                <span style={{ background: theme.colors.pink, border: "4px solid #0A0A0A", padding: "0 12px", color: theme.colors.white, display: "inline-block", marginTop: 6 }}>VINICIUS JR</span>
              </div>
              <div style={{ marginTop: 16, fontFamily: theme.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", textAlign: "center", opacity: 0.8 }}>KARENA TIDAK MEMAINKANNYA</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
