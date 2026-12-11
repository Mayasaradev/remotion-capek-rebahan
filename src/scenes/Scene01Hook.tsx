import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble, ChevronStripe } from "../components/Brutal";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { Shockwave, Starburst, GridDots, BurstLines } from "../components/extras";

export const Scene01Hook: React.FC = () => {
  const f = useCurrentFrame();
  const w = useWobble(0, 0.5);

  return (
    <SceneFrame sceneNum="01" sceneLabel="HOOK" sceneColor={theme.colors.lime}>
      <GridDots />
      <BurstLines color={theme.colors.ink} opacity={0.08} />

      {/* ===== BEAT 1: 0-119 — "Minggu ini, Indonesia bergerak di tiga garis sekaligus" ===== */}
      {f < 119 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center",
          flexDirection: "column", gap: 30 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.pink} rotate={-4}>● WEEKLY RECAP · EP 01</BrutalTag>
          </SnapIn>

          {/* "MINGGU INI" 0-70 (VO: "Minggu ini, ...") */}
          {f < 70 && (
            <SnapIn delay={6} from="bottom" rotate={-5}>
              <BrutalBox bg={theme.colors.lime} rotate={w} padding="24px 40px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 190,
                  letterSpacing: "-0.02em", lineHeight: 0.9, color: theme.colors.ink }}>
                  MINGGU<br />INI
                </div>
              </BrutalBox>
            </SnapIn>
          )}

          {/* "INDONESIA BERGERAK DI 3 GARIS" 70-119 (VO: "...bergerak di tiga garis sekaligus") */}
          {f >= 70 && (
            <SnapIn delay={70} from="bottom" rotate={2}>
              <BrutalBox bg={theme.colors.lime} padding="20px 36px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 90,
                  textAlign: "center", lineHeight: 1, color: theme.colors.ink }}>
                  INDONESIA<br />BERGERAK<br />DI 3 GARIS
                </div>
              </BrutalBox>
            </SnapIn>
          )}

          {/* Date pill 20-119 */}
          {f < 119 && (
            <SnapIn delay={20} from="bottom">
              <BrutalBox bg={theme.colors.white} rotate={2} padding="12px 24px">
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 22, fontWeight: 700,
                  letterSpacing: "0.15em" }}>11 — 17 DES 2026</div>
              </BrutalBox>
            </SnapIn>
          )}
        </AbsoluteFill>
      )}

      {/* ===== BEAT 2: 119-215 — "politik, uang, dan masa depan teknologi" ===== */}
      {f >= 119 && f < 215 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center",
          flexDirection: "column", gap: 20 }}>
          <SnapIn delay={119} from="top">
            <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
              letterSpacing: "0.3em" }}>— SEKTOR —</div>
          </SnapIn>
          {/* "politik" ~119-145 */}
          <SnapIn delay={119} from="left" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="16px 28px" shadow={8} style={{ width: 820 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 64, color: theme.colors.ink }}>POLITIK</div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 28, fontWeight: 700 }}>01</div>
              </div>
            </BrutalBox>
          </SnapIn>
          {/* "uang" ~145-175 */}
          <SnapIn delay={145} from="left" rotate={1.5}>
            <BrutalBox bg={theme.colors.blue} padding="16px 28px" shadow={8} style={{ width: 820 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 64, color: theme.colors.white }}>UANG</div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 28, fontWeight: 700, color: theme.colors.white }}>02</div>
              </div>
            </BrutalBox>
          </SnapIn>
          {/* "teknologi" ~175-215 */}
          <SnapIn delay={175} from="left" rotate={-1.5}>
            <BrutalBox bg={theme.colors.yellow} padding="16px 28px" shadow={8} style={{ width: 820 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 64, color: theme.colors.ink }}>TEKNOLOGI</div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 28, fontWeight: 700 }}>03</div>
              </div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* ===== BEAT 3: 215-327 — "Dan satu pertanyaan menggantung, siapa yang akan duduk" ===== */}
      {f >= 215 && f < 327 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center",
          flexDirection: "column", gap: 26 }}>
          <Shockwave delay={215} size={700} color={theme.colors.pink} />
          {/* "satu pertanyaan menggantung" 215-270 */}
          <SnapIn delay={215} from="top">
            <BrutalTag bg={theme.colors.pink} size={22} rotate={-3}>? SATU PERTANYAAN</BrutalTag>
          </SnapIn>
          {/* "siapa yang akan duduk" 270-327 */}
          {f < 270 && (
            <SnapIn delay={220} from="bottom" rotate={-3}>
              <BrutalBox bg={theme.colors.pink} padding="20px 40px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 180,
                  color: theme.colors.white, lineHeight: 1 }}>???</div>
              </BrutalBox>
            </SnapIn>
          )}
          {f >= 270 && (
            <SnapIn delay={270} from="bottom" rotate={1}>
              <BrutalBox bg={theme.colors.lime} padding="24px 40px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 90,
                  textAlign: "center", lineHeight: 1, color: theme.colors.ink }}>
                  SIAPA YANG<br />AKAN DUDUK?
                </div>
              </BrutalBox>
            </SnapIn>
          )}
        </AbsoluteFill>
      )}

      {/* ===== BEAT 4: 327-417 — "di kursi Wapres, dan seberapa dalam tekanan yang" ===== */}
      {f >= 327 && f < 417 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center",
          flexDirection: "column", gap: 18 }}>
          {/* "di kursi Wapres" 327-360 */}
          <SnapIn delay={327} from="left" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="14px 28px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 80,
                lineHeight: 1, color: theme.colors.ink }}>KURSI WAPRES</div>
            </BrutalBox>
          </SnapIn>
          {/* "dan seberapa dalam tekanan" 360-417 — Sugiono vs Andi */}
          {f >= 360 && (
            <SnapIn delay={360} from="right" rotate={2}>
              <BrutalBox bg={theme.colors.white} padding="14px 24px" shadow={8}>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
                  letterSpacing: "0.1em" }}>SUGIONO</div>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 40, color: theme.colors.ink }}>VS</div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
                  letterSpacing: "0.1em" }}>ANDI AMRAN</div>
              </BrutalBox>
            </SnapIn>
          )}
          {f >= 385 && (
            <SnapIn delay={385} from="bottom" rotate={-2}>
              <BrutalTag bg={theme.colors.pink} size={22}>↑ TEKANAN</BrutalTag>
            </SnapIn>
          )}
        </AbsoluteFill>
      )}

      {/* ===== BEAT 5: 417-450 — "harus ditanggung rupiah?" ===== */}
      {f >= 417 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center",
          flexDirection: "column", gap: 22 }}>
          <Starburst delay={425} color={theme.colors.yellow} count={16} />
          <SnapIn delay={417} from="scale" rotate={-2}>
            <BrutalBox bg={theme.colors.pink} padding="16px 32px" shadow={14}>
              <Counter from={0} to={18400} delay={420} duration={20} prefix="Rp"
                style={{ fontFamily: theme.fonts.display, fontSize: 160,
                  color: theme.colors.white, letterSpacing: "-0.03em", lineHeight: 1 }} />
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={440} from="bottom">
            <BrutalTag bg={theme.colors.yellow} size={22}>RUPIAH / USD?</BrutalTag>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
