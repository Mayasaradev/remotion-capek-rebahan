import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble, ChevronStripe } from "../components/Brutal";
import { BrainIcon, EyeIcon } from "../components/Icons";
import { NeuralWeb } from "../components/charts";
import { Shockwave, Starburst, BurstLines, GridDots } from "../components/extras";

export const Scene04Teknologi: React.FC = () => {
  const f = useCurrentFrame();
  const scanY = interpolate(f, [200, 380], [15, 85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = useWobble(0, 0.6);

  return (
    <SceneFrame sceneNum="04" sceneLabel="TEKNOLOGI" sceneColor={theme.colors.lime}>
      <GridDots color={theme.colors.lime} />
      <BurstLines color={theme.colors.ink} count={14} opacity={0.1} />

      {f < 180 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.ink} size={20}>◆ META LAB</BrutalTag>
          </SnapIn>
          <SnapIn delay={30} from="bottom" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="26px 34px" shadow={12} rotate={w}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 120, letterSpacing: "-0.02em", lineHeight: 0.9, textAlign: "center" }}>
                BRAIN<br />PERCEPTION<br />DECODER
              </div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={120} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 22px" shadow={5}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.12em" }}>TANPA IMPLANT · HANYA MRI</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 180 && f < 420 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 20 }}>
          <Shockwave delay={200} color={theme.colors.lime} size={900} />
          <SnapIn delay={180} from="top">
            <BrutalTag bg={theme.colors.pink}>● SCAN → RECONSTRUCTION</BrutalTag>
          </SnapIn>
          <SnapIn delay={200} from="left">
            <BrainIcon progress={1} scanY={scanY} size={320} />
          </SnapIn>
          <SnapIn delay={300} from="right">
            <NeuralWeb progress={Math.min(1, (f - 300) / 70)} size={280} />
          </SnapIn>
          <SnapIn delay={360} from="scale">
            <BrutalBox bg={theme.colors.pink} padding="28px 32px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 48, color: theme.colors.white, lineHeight: 1, textAlign: "center" }}>GAMBAR<br />TEREKONSTRUKSI</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 420 && f < 570 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <Starburst delay={440} color={theme.colors.yellow} count={16} />
          <SnapIn delay={420} from="top">
            <BrutalTag bg={theme.colors.yellow}>★ META</BrutalTag>
          </SnapIn>
          <SnapIn delay={435} from="bottom" rotate={-1.5}>
            <BrutalBox bg={theme.colors.lime} padding="24px 36px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 100, textAlign: "center", lineHeight: 1 }}>
                ZAMAN<br />KEEMASAN<br />
                <span style={{ color: theme.colors.blue }}>NEUROSCIENCE</span>
              </div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={510} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 20px" shadow={4}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.15em" }}>— DIGERAKKAN OLEH AI</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 570 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <SnapIn delay={570} from="top">
            <BrutalTag bg={theme.colors.pink}>⚠ ETIKA</BrutalTag>
          </SnapIn>
          <SnapIn delay={590} from="scale">
            <BrutalBox bg={theme.colors.white} padding="14px" shadow={8}>
              <EyeIcon progress={Math.min(1, (f - 590) / 25)} size={220} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={620} from="bottom">
            <div style={{ fontFamily: theme.fonts.display, fontSize: 120, textAlign: "center", lineHeight: 1, letterSpacing: "-0.02em" }}>
              PRIVASI<br />
              <span style={{ background: theme.colors.pink, border: "4px solid #0A0A0A", padding: "0 12px", display: "inline-block", color: theme.colors.white }}>PIKIRAN</span>?
            </div>
          </SnapIn>
          <SnapIn delay={690} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 22px" shadow={5}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.1em" }}>JIKA OTAK BISA DIBACA,<br />DI MANA BATASNYA?</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
