import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, BrutalStamp, SnapIn, useWobble, ChevronStripe, BrutalArrow } from "../components/Brutal";
import { Counter } from "../components/Counter";
import { LineChart, BarChart } from "../components/charts";
import { LockIcon, GasPumpIcon } from "../components/Icons";
import { Shockwave, Starburst, BurstLines } from "../components/extras";
import { MiniStat, MiniRow, SpeechBubble, Sparkline, PictogramRow } from "../components/density";
import { BEATS } from "../timings";

const B = BEATS.ekonomi;

export const Scene03Ekonomi: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.5);
  return (
    <SceneFrame scene="ekonomi" sceneNum="03" sceneLabel="EKONOMI" sceneColor={theme.colors.blue}>
      <BurstLines color={theme.colors.blue} count={14} opacity={0.09} />

      {/* ── BEAT 1 (0-150): PARADOKS ── */}
      {f < B[1] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 20 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.blue}>● UANG</BrutalTag>
          </SnapIn>
          <SnapIn delay={10} from="bottom" rotate={-3}>
            <BrutalBox bg={theme.colors.lime} padding="20px 40px" shadow={12} rotate={w}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 150, letterSpacing: "-0.03em", lineHeight: 0.9 }}>PARADOKS</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={80} from="bottom">
            <MiniRow>
              <MiniStat label="POSISI" value="↓" sub="RUPIAH" bg={theme.colors.pink} rotate={-3} w={150} />
              <MiniStat label="POSISI" value="↑" sub="PROYEKSI" bg={theme.colors.lime} rotate={3} w={150} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 2 (150-450): Rp18.400 + CHART ── */}
      {f >= B[1] && f < B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 12 }}>
          <Shockwave delay={B[1] + 20} color={theme.colors.pink} size={950} />
          <SnapIn delay={B[1]} from="top">
            <BrutalTag bg={theme.colors.pink}>★ RUPIAH / USD</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[1] + 20} from="right" rotate={-2}>
            <BrutalBox bg={theme.colors.pink} padding="10px 24px" shadow={12}>
              <Counter from={0} to={18400} delay={B[1] + 30} duration={55} prefix="Rp"
                style={{ fontFamily: theme.fonts.display, fontSize: 130, color: theme.colors.white, letterSpacing: "-0.03em", lineHeight: 1 }} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[1] + 140} from="bottom">
            <BrutalArrow direction="down" size={60} />
          </SnapIn>
          <SnapIn delay={B[1] + 145} from="left">
            <BrutalBox bg={theme.colors.ink} padding="8px 20px">
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.15em", color: theme.colors.lime }}>◆ TERBURUK SEPANJANG SEJARAH</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[1] + 180} from="bottom">
            <LineChart progress={Math.min(1, (f - B[1] - 180) / 80)} width={820} height={240} />
          </SnapIn>
          <SnapIn delay={B[1] + 200} from="bottom">
            <MiniRow>
              <MiniStat label="PEAK" value="Rp18.400" sub="TERTINGGI" bg={theme.colors.pink} rotate={-2} w={200} />
              <MiniStat label="Δ YTD" value="+12%" sub="SEJAK JAN" bg={theme.colors.yellow} rotate={2} w={200} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 3 (450-660): UNDERVALUED ── */}
      {f >= B[2] && f < B[3] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 20 }}>
          <Starburst delay={B[2] + 20} color={theme.colors.yellow} count={16} />
          <SnapIn delay={B[2]} from="scale">
            <BrutalStamp text="UNDERVALUED" color={theme.colors.lime} rotate={-8} size={100} />
          </SnapIn>
          <SnapIn delay={B[2] + 60} from="bottom">
            <SpeechBubble text="— BANK INDONESIA" bg={theme.colors.white} rotate={-2} tailDir="up" />
          </SnapIn>
          <SnapIn delay={B[2] + 100} from="bottom">
            <MiniStat label="STATUS" value="UNDERVALUE" sub="BI STATEMENT" bg={theme.colors.lime} rotate={2} w={400} />
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 4 (660-900): ADB + WB ── */}
      {f >= B[3] && f < B[4] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 10 }}>
          <SnapIn delay={B[3]} from="top">
            <BrutalTag bg={theme.colors.lime}>◆ PROYEKSI 2026</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[3] + 15} from="bottom">
            <div style={{ fontFamily: theme.fonts.display, fontSize: 62, textAlign: "center", lineHeight: 1 }}>
              ADB & BANK DUNIA<br />
              <span style={{ background: theme.colors.lime, border: theme.border, boxShadow: theme.shadowSm, display: "inline-block", padding: "0 12px", marginTop: 8 }}>REVISI NAIK</span>
            </div>
          </SnapIn>
          <SnapIn delay={B[3] + 80} from="bottom">
            <BarChart progress={Math.min(1, (f - B[3] - 80) / 80)} width={820} height={340}
              items={[
                { label: "ADB LAMA", from: 5.2, to: 5.2, color: theme.colors.gray },
                { label: "ADB BARU", from: 5.2, to: 5.4, color: theme.colors.lime },
                { label: "WORLD BANK", from: 0, to: 5.3, color: theme.colors.blue },
              ]} />
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 5 (900-1125): BBM TIDAK NAIK ── */}
      {f >= B[4] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 12 }}>
          <SnapIn delay={B[4]} from="top">
            <BrutalTag bg={theme.colors.yellow}>⛽ BBM SUBSIDI</BrutalTag>
          </SnapIn>
          <MiniRow>
            <SnapIn delay={B[4] + 20} from="left" rotate={-2}>
              <BrutalBox bg={theme.colors.white} padding="12px" shadow={8}>
                <GasPumpIcon progress={Math.min(1, (f - B[4] - 20) / 30)} size={110} />
              </BrutalBox>
            </SnapIn>
            <SnapIn delay={B[4] + 40} from="right" rotate={2}>
              <BrutalBox bg={theme.colors.white} padding="12px" shadow={8}>
                <LockIcon progress={Math.min(1, (f - B[4] - 40) / 30)} size={110} />
              </BrutalBox>
            </SnapIn>
          </MiniRow>
          <SnapIn delay={B[4] + 80} from="bottom" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="16px 40px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 110, letterSpacing: "-0.02em", lineHeight: 1, textAlign: "center" }}>TIDAK<br />NAIK</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[4] + 140} from="bottom">
            <MiniRow>
              <MiniStat label="PERTALITE" value="OK" sub="2027" bg={theme.colors.white} rotate={-2} w={160} />
              <MiniStat label="SOLAR" value="OK" sub="2027" bg={theme.colors.white} rotate={2} w={160} />
              <MiniStat label="LPG" value="OK" sub="2027" bg={theme.colors.white} rotate={-1} w={160} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
