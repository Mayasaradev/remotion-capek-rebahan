import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble } from "../components/Brutal";
import { BrainIcon, EyeIcon } from "../components/Icons";
import { NeuralWeb } from "../components/charts";
import { Shockwave, Starburst, BurstLines, GridDots } from "../components/extras";
import { MiniStat, MiniRow, SpeechBubble, DottedArrow, PictogramRow } from "../components/density";
import { BEATS } from "../timings";

const B = BEATS.teknologi;

export const Scene04Teknologi: React.FC = () => {
  const f = useCurrentFrame();
  const scanY = interpolate(f, [B[1] + 20, B[1] + 200], [15, 85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = useWobble(0, 0.6);

  return (
    <SceneFrame scene="teknologi" sceneNum="04" sceneLabel="TEKNOLOGI" sceneColor={theme.colors.lime}>
      <GridDots color={theme.colors.lime} />
      <BurstLines color={theme.colors.ink} count={14} opacity={0.1} />

      {/* ── BEAT 1 (0-180): BRAIN DECODER ── */}
      {f < B[1] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.ink} size={20}>◆ META LAB</BrutalTag>
          </SnapIn>
          <SnapIn delay={30} from="bottom" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="22px 30px" shadow={12} rotate={w}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 105, letterSpacing: "-0.02em", lineHeight: 0.9, textAlign: "center" }}>
                BRAIN<br />PERCEPTION<br />DECODER
              </div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={120} from="bottom">
            <MiniRow>
              <MiniStat label="INPUT" value="MRI" sub="SCAN" bg={theme.colors.white} rotate={-2} w={150} />
              <MiniStat label="IMPLANT" value="NO" sub="NEEDED" bg={theme.colors.pink} rotate={2} w={150} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 2 (180-420): MRI → RECON ── */}
      {f >= B[1] && f < B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 12 }}>
          <Shockwave delay={B[1] + 20} color={theme.colors.lime} size={900} />
          <SnapIn delay={B[1]} from="top">
            <BrutalTag bg={theme.colors.pink}>● SCAN → RECONSTRUCTION</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[1] + 20} from="left">
            <BrainIcon progress={1} scanY={scanY} size={260} />
          </SnapIn>
          <DottedArrow dir="down" length={40} />
          <SnapIn delay={B[1] + 100} from="right">
            <NeuralWeb progress={Math.min(1, (f - B[1] - 100) / 70)} size={220} />
          </SnapIn>
          <SnapIn delay={B[1] + 160} from="scale">
            <BrutalBox bg={theme.colors.pink} padding="14px 26px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 40, color: theme.colors.white, lineHeight: 1, textAlign: "center" }}>GAMBAR<br />TEREKONSTRUKSI</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 3 (420-570): ZAMAN KEEMASAN ── */}
      {f >= B[2] && f < B[3] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <Starburst delay={B[2] + 20} color={theme.colors.yellow} count={16} />
          <SnapIn delay={B[2]} from="top">
            <BrutalTag bg={theme.colors.yellow}>★ META</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[2] + 15} from="bottom" rotate={-1.5}>
            <BrutalBox bg={theme.colors.lime} padding="20px 30px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 90, textAlign: "center", lineHeight: 1 }}>
                ZAMAN<br />KEEMASAN<br />
                <span style={{ color: theme.colors.blue }}>NEUROSCIENCE</span>
              </div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[2] + 80} from="bottom">
            <MiniRow>
              <MiniStat label="DIGERAKKAN" value="AI" sub="POWERED" bg={theme.colors.white} rotate={-2} w={170} />
              <MiniStat label="ERA" value="GOLDEN" sub="NEURO" bg={theme.colors.yellow} rotate={2} w={170} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 4 (570-735): PRIVASI ── */}
      {f >= B[3] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 14 }}>
          <SnapIn delay={B[3]} from="top">
            <BrutalTag bg={theme.colors.pink}>⚠ ETIKA</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[3] + 20} from="scale">
            <BrutalBox bg={theme.colors.white} padding="12px" shadow={8}>
              <EyeIcon progress={Math.min(1, (f - B[3] - 20) / 25)} size={180} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[3] + 50} from="bottom">
            <div style={{ fontFamily: theme.fonts.display, fontSize: 100, textAlign: "center", lineHeight: 1, letterSpacing: "-0.02em" }}>
              PRIVASI<br />
              <span style={{ background: theme.colors.pink, border: "4px solid #0A0A0A", padding: "0 12px", display: "inline-block", color: theme.colors.white }}>PIKIRAN</span>?
            </div>
          </SnapIn>
          <SnapIn delay={B[3] + 110} from="bottom">
            <SpeechBubble text="BATAS: DI MANA?" bg={theme.colors.yellow} rotate={-2} tailDir="up" />
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
