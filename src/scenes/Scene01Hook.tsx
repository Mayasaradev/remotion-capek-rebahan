import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, BrutalStamp, SnapIn, useWobble, ChevronStripe } from "../components/Brutal";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { Shockwave, Starburst, GridDots, BurstLines } from "../components/extras";

export const Scene01Hook: React.FC = () => {
  const f = useCurrentFrame();
  const w1 = useWobble(0, 0.5);

  return (
    <SceneFrame sceneNum="01" sceneLabel="HOOK" sceneColor={theme.colors.lime}>
      <GridDots />
      <BurstLines color={theme.colors.ink} opacity={0.08} />

      {/* 0-90: MINGGU INI */}
      {f < 90 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.pink} rotate={-4}>● WEEKLY RECAP · EP 01</BrutalTag>
          </SnapIn>
          <SnapIn delay={6} from="bottom" rotate={-5}>
            <BrutalBox bg={theme.colors.lime} rotate={w1} padding="24px 40px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 190, letterSpacing: "-0.02em", lineHeight: 0.9, color: theme.colors.ink }}>MINGGU<br />INI</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={30} from="bottom">
            <BrutalBox bg={theme.colors.white} rotate={2} padding="12px 24px">
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 22, fontWeight: 700, letterSpacing: "0.15em" }}>11 — 17 DES 2026</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={45} from="bottom">
            <ChevronStripe count={5} size={30} />
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* 90-180: INDONESIA BERGERAK */}
      {f >= 90 && f < 180 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 20 }}>
          <SnapIn delay={90} from="left">
            <BrutalTag bg={theme.colors.yellow}>◆ TOP STORIES</BrutalTag>
          </SnapIn>
          <WordReveal
            text="INDONESIA BERGERAK"
            delay={110}
            per={5}
            highlight="BERGERAK"
            highlightBg={theme.colors.lime}
            style={{ fontFamily: theme.fonts.display, fontSize: 130, justifyContent: "center", textAlign: "center", letterSpacing: "-0.02em", lineHeight: 1 }}
          />
          <SnapIn delay={170} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 20px" shadow={4}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.15em" }}>3 GARIS · SATU NAPAS</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {/* 180-290: 3 pilar */}
      {f >= 180 && f < 290 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 20 }}>
          <SnapIn delay={180} from="top">
            <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700, letterSpacing: "0.3em" }}>— SEKTOR —</div>
          </SnapIn>
          {[
            { label: "POLITIK", bg: theme.colors.lime, num: "01" },
            { label: "UANG", bg: theme.colors.blue, num: "02", text: theme.colors.white },
            { label: "TEKNOLOGI", bg: theme.colors.yellow, num: "03" },
          ].map((o, i) => (
            <SnapIn key={o.label} delay={200 + i * 12} from="left" rotate={i % 2 === 0 ? -2 : 2}>
              <BrutalBox bg={o.bg} padding="16px 28px" shadow={8} style={{ width: 820 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: theme.fonts.display, fontSize: 64, color: o.text ?? theme.colors.ink, letterSpacing: "-0.01em" }}>{o.label}</div>
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: 28, fontWeight: 700, color: o.text ?? theme.colors.ink }}>{o.num}</div>
                </div>
              </BrutalBox>
            </SnapIn>
          ))}
        </AbsoluteFill>
      )}

      {/* 290-370: 3 angka kunci */}
      {f >= 290 && f < 370 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 26 }}>
          <Shockwave delay={290} size={900} />
          <SnapIn delay={290} from="top">
            <BrutalTag bg={theme.colors.pink}>★ KEY NUMBERS</BrutalTag>
          </SnapIn>
          {f < 320 && (
            <SnapIn delay={300} from="right" rotate={-3}>
              <BrutalBox bg={theme.colors.pink} padding="16px 32px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 130, color: theme.colors.white, lineHeight: 1 }}>Rp18.400</div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, color: theme.colors.white, letterSpacing: "0.15em", marginTop: 8 }}>RUPIAH / USD</div>
              </BrutalBox>
            </SnapIn>
          )}
          {f >= 320 && f < 345 && (
            <SnapIn delay={320} from="left" rotate={2}>
              <BrutalBox bg={theme.colors.lime} padding="16px 32px" shadow={12}>
                <Counter from={0} to={170} delay={320} duration={25}
                  style={{ fontFamily: theme.fonts.display, fontSize: 200, lineHeight: 1 }} />
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.15em", marginTop: 8 }}>PERSONEL KESEHATAN</div>
              </BrutalBox>
            </SnapIn>
          )}
          {f >= 345 && (
            <SnapIn delay={345} from="bottom" rotate={-2}>
              <Starburst delay={345} color={theme.colors.yellow} />
              <BrutalBox bg={theme.colors.yellow} padding="16px 32px" shadow={12}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 180, lineHeight: 1 }}>5.4<span style={{ fontSize: 100 }}>%</span></div>
                <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.15em", marginTop: 8 }}>ADB 2026 · REVISI NAIK</div>
              </BrutalBox>
            </SnapIn>
          )}
        </AbsoluteFill>
      )}

      {/* 370-450: 2 pertanyaan */}
      {f >= 370 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
          <SnapIn delay={370} from="top">
            <BrutalTag bg={theme.colors.yellow}>? PERTANYAAN</BrutalTag>
          </SnapIn>
          <SnapIn delay={380} from="left" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="14px 28px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 80, lineHeight: 1 }}>SIAPA WAPRES?</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={410} from="right" rotate={2}>
            <BrutalBox bg={theme.colors.pink} padding="14px 28px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 80, lineHeight: 1, color: theme.colors.white }}>Rp18.400?</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={440} from="bottom">
            <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.2em" }}>— JAWABAN DI AKHIR</div>
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
