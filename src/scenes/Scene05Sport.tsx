import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble } from "../components/Brutal";
import { TrophyIcon, FootballIcon } from "../components/Icons";
import { Confetti } from "../components/Confetti";
import { Starburst, Shockwave, BurstLines } from "../components/extras";

export const Scene05Sport: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.7);

  return (
    <SceneFrame sceneNum="05" sceneLabel="SPORT" sceneColor={theme.colors.yellow}>
      <BurstLines color={theme.colors.yellow} count={16} opacity={0.15} />

      {f < 180 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 20 }}>
          <Confetti count={70} />
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.yellow}>★ JUARA</BrutalTag>
          </SnapIn>
          <SnapIn delay={10} from="scale">
            <BrutalBox bg={theme.colors.white} padding="16px" shadow={12} rotate={w}>
              <TrophyIcon progress={Math.min(1, f / 25)} size={240} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={40} from="bottom">
            <BrutalBox bg={theme.colors.lime} padding="16px 32px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 110, letterSpacing: "-0.02em", lineHeight: 1, textAlign: "center" }}>
                TIMNAS<br />JUARA
              </div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={120} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 20px" shadow={5}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.1em", textAlign: "center" }}>FIFA ASEAN CUP ·<br />GUINNESS WORLD RECORDS</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 180 && f < 330 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <Shockwave delay={200} color={theme.colors.blue} size={800} />
          <SnapIn delay={180} from="top">
            <BrutalTag bg={theme.colors.blue}>● REAL MADRID · ARSENAL</BrutalTag>
          </SnapIn>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <SnapIn delay={210} from="left" rotate={-2}>
              <BrutalBox bg={theme.colors.lime} padding="10px 32px" shadow={10}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 200, lineHeight: 1 }}>4</div>
              </BrutalBox>
            </SnapIn>
            <SnapIn delay={250} from="scale">
              <BrutalBox bg={theme.colors.white} padding="12px" shadow={6}>
                <FootballIcon progress={1} size={100} />
              </BrutalBox>
            </SnapIn>
            <SnapIn delay={270} from="right" rotate={2}>
              <BrutalBox bg={theme.colors.yellow} padding="10px 32px" shadow={10}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 200, lineHeight: 1 }}>2</div>
              </BrutalBox>
            </SnapIn>
          </div>
        </AbsoluteFill>
      )}

      {f >= 330 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <Starburst delay={370} color={theme.colors.pink} count={12} />
          <SnapIn delay={330} from="top">
            <BrutalTag bg={theme.colors.pink}>❝ KUTIPAN</BrutalTag>
          </SnapIn>
          <SnapIn delay={350} from="scale" rotate={-1}>
            <BrutalBox bg={theme.colors.white} padding="30px 36px" shadow={12} style={{ maxWidth: 900 }}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 22, fontWeight: 700, letterSpacing: "0.2em", marginBottom: 16 }}>MOURINHO:</div>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 90, lineHeight: 1, textAlign: "center" }}>
                MINTA<br />MAAF<br />
                <span style={{ background: theme.colors.pink, border: "4px solid #0A0A0A", padding: "0 12px", color: theme.colors.white, display: "inline-block", marginTop: 8 }}>VINICIUS JR</span>
              </div>
              <div style={{ marginTop: 24, fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.1em", textAlign: "center" }}>KARENA TIDAK MEMAINKANNYA</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
