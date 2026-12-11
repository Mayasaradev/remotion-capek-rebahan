import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble } from "../components/Brutal";
import { Counter } from "../components/Counter";
import { MapIndonesia } from "../components/charts";
import { Shockwave, BurstLines } from "../components/extras";
import { MiniStat, MiniRow, SpeechBubble, PictogramRow } from "../components/density";
import { BEATS } from "../timings";

const B = BEATS.politik;

const MprSVG: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width={240} height={160} viewBox="0 0 180 120">
    <path d="M20 100 L90 20 L160 100 Z" fill={theme.colors.lime} stroke={theme.colors.ink}
      strokeWidth={5} strokeDasharray={300} strokeDashoffset={300 * (1 - progress)} />
    {[0, 1, 2, 3, 4, 5].map(i => (
      <rect key={i} x={32 + i * 20} y={80} width={8} height={20} fill={theme.colors.ink} opacity={progress} />
    ))}
    <rect x={20} y={100} width={140} height={6} fill={theme.colors.ink} opacity={progress} />
  </svg>
);

export const Scene02Politik: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = useWobble(0, 0.4);
  return (
    <SceneFrame scene="politik" sceneNum="02" sceneLabel="POLITIK" sceneColor={theme.colors.pink}>
      <BurstLines color={theme.colors.pink} count={12} opacity={0.1} />

      {/* ── BEAT 1 (0-150): JAKARTA MEMANAS ── */}
      {f < B[1] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.pink}>● JAKARTA</BrutalTag>
          </SnapIn>
          <SnapIn delay={10} from="scale">
            <BrutalBox bg={theme.colors.white} padding="16px" shadow={12} rotate={w}>
              <MprSVG progress={draw} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={30} from="bottom">
            <BrutalBox bg={theme.colors.pink} padding="14px 28px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 76, color: theme.colors.white, letterSpacing: "-0.02em", lineHeight: 1 }}>JAKARTA<br />MEMANAS</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={80} from="bottom">
            <MiniRow>
              <MiniStat label="MPR" value="711" sub="ANGGOTA" bg={theme.colors.white} rotate={-2} />
              <MiniStat label="PEMILIHAN" value="11/12" sub="DES 2026" bg={theme.colors.yellow} rotate={2} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 2 (150-330): 3 SKENARIO ── */}
      {f >= B[1] && f < B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 16 }}>
          <SnapIn delay={B[1]} from="top">
            <SpeechBubble text="▸ MPR: 3 SKENARIO" bg={theme.colors.yellow} rotate={-2} />
          </SnapIn>
          {[
            { l: "MUSYAWARAH", c: theme.colors.lime, n: "01", s: "KONSENSUS" },
            { l: "VOTING", c: theme.colors.blue, n: "02", s: "SUARA TERBANYAK", t: theme.colors.white },
            { l: "SIDANG LARUT", c: theme.colors.pink, n: "03", s: "DEADLOCK", t: theme.colors.white },
          ].map((o, i) => (
            <SnapIn key={o.l} delay={B[1] + 20 + i * 14} from="left" rotate={i % 2 === 0 ? -1.5 : 1.5}>
              <BrutalBox bg={o.c} padding="14px 24px" shadow={8} style={{ width: 860 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: 26, fontWeight: 700, color: o.t ?? theme.colors.ink }}>{o.n}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: theme.fonts.display, fontSize: 46, color: o.t ?? theme.colors.ink, lineHeight: 1 }}>{o.l}</div>
                    <div style={{ fontFamily: theme.fonts.mono, fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: o.t ?? theme.colors.ink, marginTop: 4, opacity: 0.8 }}>{o.s}</div>
                  </div>
                </div>
              </BrutalBox>
            </SnapIn>
          ))}
        </AbsoluteFill>
      )}

      {/* ── BEAT 3 (330-540): PRABOWO TEGANG ── */}
      {f >= B[2] && f < B[3] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 14 }}>
          <Shockwave delay={B[2] + 30} size={900} color={theme.colors.pink} />
          <SnapIn delay={B[2]} from="top">
            <BrutalBox bg={theme.colors.white} padding="10px 22px" shadow={6} rotate={-2}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 60, letterSpacing: "-0.01em" }}>PRABOWO <span style={{ background: theme.colors.pink, border: "3px solid #0A0A0A", padding: "0 10px", color: theme.colors.white }}>TEGANG</span></div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[2] + 50} from="left" rotate={-3}>
            <BrutalBox bg={theme.colors.lime} padding="14px 28px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.15em" }}>KANDIDAT A</div>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 60, lineHeight: 1 }}>SUGIONO</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[2] + 90} from="scale">
            <div style={{ background: theme.colors.ink, color: theme.colors.lime, border: "4px solid #0A0A0A", boxShadow: theme.shadow, fontFamily: theme.fonts.display, fontSize: 54, padding: "6px 22px" }}>VS</div>
          </SnapIn>
          <SnapIn delay={B[2] + 120} from="right" rotate={3}>
            <BrutalBox bg={theme.colors.yellow} padding="14px 28px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.15em" }}>KANDIDAT B</div>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 60, lineHeight: 1 }}>ANDI AMRAN</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[2] + 140} from="bottom">
            <MiniRow>
              <MiniStat label="SUGIONO" value="45%" sub="POLL" bg={theme.colors.lime} rotate={-2} w={180} />
              <MiniStat label="ANDI A." value="42%" sub="POLL" bg={theme.colors.yellow} rotate={2} w={180} />
              <MiniStat label="UNDECIDED" value="13%" sub="SWING" bg={theme.colors.white} rotate={-1} w={180} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 4 (540-720): PAPUA ── */}
      {f >= B[3] && f < B[4] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 14 }}>
          <SnapIn delay={B[3]} from="top">
            <BrutalTag bg={theme.colors.blue} rotate={-3}>● PAPUA</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[3] + 15} from="bottom">
            <MapIndonesia progress={Math.min(1, (f - B[3] - 15) / 30)} width={720} highlightPapua />
          </SnapIn>
          <SnapIn delay={B[3] + 60} from="bottom">
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <Counter from={0} to={170} delay={B[3] + 60} duration={40}
                style={{ fontFamily: theme.fonts.display, fontSize: 160, color: theme.colors.blue, lineHeight: 1 }} />
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.15em", lineHeight: 1.3 }}>PERSONEL<br />KESEHATAN</div>
            </div>
          </SnapIn>
          <SnapIn delay={B[3] + 120} from="bottom">
            <PictogramRow count={10} filled={8} color={theme.colors.blue} size={12} />
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 5 (720-840): COOLING DOWN ── */}
      {f >= B[4] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <SnapIn delay={B[4]} from="top">
            <BrutalTag bg={theme.colors.yellow}>— HAM</BrutalTag>
          </SnapIn>
          <SnapIn delay={B[4] + 15} from="bottom" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="20px 36px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 90, textAlign: "center", lineHeight: 1 }}>COOLING<br />DOWN</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[4] + 60} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 20px" shadow={4}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.12em" }}>SEMUA PIHAK MENAHAN DIRI</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={B[4] + 90} from="bottom">
            <MiniRow>
              <MiniStat label="STATUS" value="↓" sub="TENANG" bg={theme.colors.lime} rotate={-2} w={170} />
              <MiniStat label="IMBAUAN" value="DIALOG" sub="DAMAI" bg={theme.colors.yellow} rotate={2} w={170} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
