import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble } from "../components/Brutal";
import { Counter } from "../components/Counter";
import { Starburst, Shockwave, BurstLines, GridDots } from "../components/extras";
import { MiniStat, MiniRow, SpeechBubble, DottedArrow, Sparkline, PictogramRow } from "../components/density";
import { BEATS } from "../timings";

const B = BEATS.hook;

export const Scene01Hook: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.5);

  return (
    <SceneFrame scene="hook" sceneNum="01" sceneLabel="HOOK" sceneColor={theme.colors.lime}>
      <GridDots />
      <BurstLines color={theme.colors.ink} opacity={0.08} />

      {/* ── BEAT 1 (0-119): MINGGU INI ── */}
      {f < B[1] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 24 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.pink} rotate={-4}>● WEEKLY RECAP · EP 01</BrutalTag>
          </SnapIn>

          {f < 70 ? (
            <SnapIn delay={6} from="bottom" rotate={-5}>
              <BrutalBox bg={theme.colors.lime} rotate={w} padding="24px 40px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 180, letterSpacing: "-0.02em", lineHeight: 0.9 }}>MINGGU<br />INI</div>
              </BrutalBox>
            </SnapIn>
          ) : (
            <SnapIn delay={70} from="bottom" rotate={2}>
              <BrutalBox bg={theme.colors.lime} padding="20px 36px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 84, textAlign: "center", lineHeight: 1 }}>INDONESIA<br />BERGERAK<br />DI 3 GARIS</div>
              </BrutalBox>
            </SnapIn>
          )}

          <SnapIn delay={20} from="bottom">
            <MiniRow>
              <MiniStat label="TANGGAL" value="11-17" sub="DES 2026" bg={theme.colors.white} rotate={-2} />
              <MiniStat label="EPISODE" value="01" sub="WEEKLY" bg={theme.colors.yellow} rotate={2} />
            </MiniRow>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ── BEAT 2 (119-215): 3 SEKTOR ── */}
      {f >= B[1] && f < B[2] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 16 }}>
          <SnapIn delay={B[1]} from="top">
            <SpeechBubble text="▸ 3 GARIS BESAR" bg={theme.colors.lime} rotate={-2} />
          </SnapIn>

          {[
            { l: "POLITIK", c: theme.colors.lime, num: "01", sub: "MPR · WAPRES", d: B[1] },
            { l: "UANG", c: theme.colors.blue, num: "02", sub: "RUPIAH · BBM", d: B[1] + 26, t: theme.colors.white },
            { l: "TEKNOLOGI", c: theme.colors.yellow, num: "03", sub: "META · AI", d: B[1] + 52 },
          ].map((o) => (
            <SnapIn key={o.l} delay={o.d} from="left" rotate={parseInt(o.num) % 2 === 0 ? 1.5 : -1.5}>
              <BrutalBox bg={o.c} padding="14px 24px" shadow={8} style={{ width: 880 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: 28, fontWeight: 700, color: o.t ?? theme.colors.ink }}>{o.num}</div>
                  <div style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ fontFamily: theme.fonts.display, fontSize: 60, color: o.t ?? theme.colors.ink, lineHeight: 1 }}>{o.l}</div>
                    <div style={{ fontFamily: theme.fonts.mono, fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", color: o.t ?? theme.colors.ink, marginTop: 4 }}>{o.sub}</div>
                  </div>
                  <PictogramRow count={3} filled={parseInt(o.num)} color={o.t ?? theme.colors.ink} size={10} />
                </div>
              </BrutalBox>
            </SnapIn>
          ))}
        </AbsoluteFill>
      )}

      {/* ── BEAT 3 (215-327): PERTANYAAN ── */}
      {f >= B[2] && f < B[3] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <Shockwave delay={B[2]} size={700} color={theme.colors.pink} />
          <SnapIn delay={B[2]} from="top">
            <BrutalTag bg={theme.colors.pink} size={22} rotate={-3}>? SATU PERTANYAAN</BrutalTag>
          </SnapIn>

          {/* Mini candidates fade in sides */}
          <div style={{ position: "absolute", left: 40, top: 700 }}>
            <SnapIn delay={B[2] + 40} from="left">
              <MiniStat label="KANDIDAT A" value="SUGIONO" bg={theme.colors.white} rotate={-6} w={200} />
            </SnapIn>
          </div>
          <div style={{ position: "absolute", right: 40, top: 700 }}>
            <SnapIn delay={B[2] + 40} from="right">
              <MiniStat label="KANDIDAT B" value="ANDI A." bg={theme.colors.white} rotate={6} w={200} />
            </SnapIn>
          </div>

          <DottedArrow dir="down" length={70} />
          {f < B[2] + 55 ? (
            <SnapIn delay={B[2] + 5} from="bottom" rotate={-3}>
              <BrutalBox bg={theme.colors.pink} padding="16px 40px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 180, color: theme.colors.white, lineHeight: 1 }}>???</div>
              </BrutalBox>
            </SnapIn>
          ) : (
            <SnapIn delay={B[2] + 55} from="bottom" rotate={1}>
              <BrutalBox bg={theme.colors.lime} padding="20px 36px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 76, textAlign: "center", lineHeight: 1 }}>SIAPA YANG<br />AKAN DUDUK?</div>
              </BrutalBox>
            </SnapIn>
          )}
        </AbsoluteFill>
      )}

      {/* ── BEAT 4 (327-417): KURSI WAPRES ── */}
      {f >= B[3] && f < B[4] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 16 }}>
          <SnapIn delay={B[3]} from="left" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="12px 24px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 76, lineHeight: 1 }}>KURSI WAPRES</div>
            </BrutalBox>
          </SnapIn>
          {f >= B[3] + 33 && (
            <>
              <SnapIn delay={B[3] + 33} from="right" rotate={2}>
                <BrutalBox bg={theme.colors.white} padding="12px 22px" shadow={8}>
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.1em" }}>SUGIONO</div>
                  <div style={{ fontFamily: theme.fonts.display, fontSize: 34, textAlign: "center" }}>VS</div>
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.1em" }}>ANDI AMRAN</div>
                </BrutalBox>
              </SnapIn>
              <SnapIn delay={B[3] + 55} from="bottom" rotate={-2}>
                <SpeechBubble text="↑ TEKANAN NAIK" bg={theme.colors.pink} rotate={0} tailDir="down" />
              </SnapIn>
              <PictogramRow count={10} filled={7} color={theme.colors.pink} size={12} />
            </>
          )}
        </AbsoluteFill>
      )}

      {/* ── BEAT 5 (417-450): RUPIAH ── */}
      {f >= B[4] && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 16 }}>
          <Starburst delay={B[4] + 8} color={theme.colors.yellow} count={16} />
          <SnapIn delay={B[4]} from="scale" rotate={-2}>
            <BrutalBox bg={theme.colors.pink} padding="12px 28px" shadow={14}>
              <Counter from={0} to={18400} delay={B[4] + 3} duration={20} prefix="Rp"
                style={{ fontFamily: theme.fonts.display, fontSize: 130, color: theme.colors.white, letterSpacing: "-0.03em", lineHeight: 1 }} />
            </BrutalBox>
          </SnapIn>
          <MiniRow>
            <SnapIn delay={B[4] + 15} from="bottom">
              <Sparkline progress={Math.min(1, (f - B[4]) / 20)} width={140} height={40} color={theme.colors.pink} />
            </SnapIn>
            <SnapIn delay={B[4] + 20} from="bottom">
              <MiniStat label="STATUS" value="↓" sub="SEJARAH" bg={theme.colors.yellow} rotate={3} w={130} />
            </SnapIn>
          </MiniRow>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
