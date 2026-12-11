import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, BrutalStamp, SnapIn, useWobble, ChevronStripe, BrutalArrow } from "../components/Brutal";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { LineChart, BarChart } from "../components/charts";
import { LockIcon, GasPumpIcon } from "../components/Icons";
import { Shockwave, Starburst, BurstLines } from "../components/extras";

export const Scene03Ekonomi: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.5);

  return (
    <SceneFrame sceneNum="03" sceneLabel="EKONOMI" sceneColor={theme.colors.blue}>
      <BurstLines color={theme.colors.blue} count={14} opacity={0.09} />

      {f < 150 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 26 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.blue}>● UANG</BrutalTag>
          </SnapIn>
          <SnapIn delay={10} from="bottom" rotate={-3}>
            <BrutalBox bg={theme.colors.lime} padding="22px 40px" shadow={12} rotate={w}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 170, letterSpacing: "-0.03em", lineHeight: 0.9 }}>PARADOKS</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={90} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="12px 24px" shadow={5}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700, letterSpacing: "0.1em" }}>DI RUANG EKONOMI,<br />CERITANYA PARADOKS.</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 150 && f < 450 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 12 }}>
          <Shockwave delay={170} color={theme.colors.pink} size={950} />
          <SnapIn delay={150} from="top">
            <BrutalTag bg={theme.colors.pink}>★ RUPIAH / USD</BrutalTag>
          </SnapIn>
          <SnapIn delay={170} from="right" rotate={-2}>
            <BrutalBox bg={theme.colors.pink} padding="12px 26px" shadow={12}>
              <Counter from={0} to={18400} delay={180} duration={60} prefix="Rp"
                style={{ fontFamily: theme.fonts.display, fontSize: 170, color: theme.colors.white, letterSpacing: "-0.03em", lineHeight: 1 }} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={300} from="bottom">
            <BrutalArrow direction="down" size={70} />
          </SnapIn>
          <SnapIn delay={310} from="left">
            <BrutalBox bg={theme.colors.ink} padding="8px 20px">
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.15em", color: theme.colors.lime }}>◆ TERBURUK SEPANJANG SEJARAH</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={350} from="bottom">
            <LineChart progress={Math.min(1, (f - 350) / 80)} width={880} height={280} />
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 450 && f < 660 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 26 }}>
          <Starburst delay={470} color={theme.colors.yellow} count={16} />
          <SnapIn delay={450} from="scale">
            <BrutalStamp text="UNDERVALUED" color={theme.colors.lime} rotate={-8} size={110} />
          </SnapIn>
          <SnapIn delay={540} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="14px 26px" shadow={5}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.1em", textAlign: "center" }}>BANK INDONESIA:<br />NILAI RUPIAH MASIH UNDERVALUED</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 660 && f < 900 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 12 }}>
          <SnapIn delay={660} from="top">
            <BrutalTag bg={theme.colors.lime}>◆ PROYEKSI 2026</BrutalTag>
          </SnapIn>
          <SnapIn delay={675} from="bottom">
            <div style={{ fontFamily: theme.fonts.display, fontSize: 78, textAlign: "center", lineHeight: 1 }}>
              ADB & BANK DUNIA<br />
              <span style={{ background: theme.colors.lime, border: theme.border, boxShadow: theme.shadowSm, display: "inline-block", padding: "0 12px", marginTop: 8 }}>REVISI NAIK</span>
            </div>
          </SnapIn>
          <SnapIn delay={740} from="bottom">
            <BarChart progress={Math.min(1, (f - 740) / 80)} width={880} height={400}
              items={[
                { label: "ADB LAMA", from: 5.2, to: 5.2, color: theme.colors.gray },
                { label: "ADB BARU", from: 5.2, to: 5.4, color: theme.colors.lime },
                { label: "BANK DUNIA", from: 0, to: 5.3, color: theme.colors.blue },
              ]} />
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 900 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <SnapIn delay={900} from="top">
            <BrutalTag bg={theme.colors.yellow}>⛽ BBM SUBSIDI</BrutalTag>
          </SnapIn>
          <SnapIn delay={920} from="left" rotate={-2}>
            <BrutalBox bg={theme.colors.white} padding="16px" shadow={8}>
              <GasPumpIcon progress={Math.min(1, (f - 920) / 30)} size={140} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={950} from="right" rotate={2}>
            <BrutalBox bg={theme.colors.white} padding="16px" shadow={8}>
              <LockIcon progress={Math.min(1, (f - 950) / 30)} size={140} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={1000} from="bottom" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="18px 40px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 130, letterSpacing: "-0.02em", lineHeight: 1, textAlign: "center" }}>TIDAK<br />NAIK</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={1080} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 20px" shadow={4}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.1em", textAlign: "center" }}>SAMPAI DES 2026 · PERTALITE 2027 AMAN</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
