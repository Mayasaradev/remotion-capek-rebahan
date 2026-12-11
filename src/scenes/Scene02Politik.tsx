import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { BrutalBox, BrutalTag, SnapIn, useWobble } from "../components/Brutal";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { MapIndonesia } from "../components/charts";
import { Shockwave, BurstLines, ChevronStripe } from "../components/extras";

const MprSVG: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width={280} height={180} viewBox="0 0 180 120" style={{ opacity: progress }}>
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
  const draw = interpolate(f, [0, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = useWobble(0, 0.4);
  return (
    <SceneFrame sceneNum="02" sceneLabel="POLITIK" sceneColor={theme.colors.pink}>
      <BurstLines color={theme.colors.pink} count={12} opacity={0.1} />

      {f < 150 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 24 }}>
          <SnapIn delay={0} from="top">
            <BrutalTag bg={theme.colors.pink}>● JAKARTA</BrutalTag>
          </SnapIn>
          <SnapIn delay={10} from="scale">
            <BrutalBox bg={theme.colors.white} padding="20px" shadow={12} rotate={w}>
              <MprSVG progress={draw} />
            </BrutalBox>
          </SnapIn>
          <WordReveal
            text="JAKARTA MEMANAS"
            delay={60}
            per={5}
            highlight="MEMANAS"
            highlightBg={theme.colors.pink}
            style={{ fontFamily: theme.fonts.display, fontSize: 110, justifyContent: "center", textAlign: "center", letterSpacing: "-0.02em", lineHeight: 1 }}
          />
          <SnapIn delay={130} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="12px 22px" shadow={4}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.1em" }}>MPR · 3 SKENARIO · 11 DES</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 150 && f < 330 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 22 }}>
          <SnapIn delay={150} from="top">
            <div style={{ fontFamily: theme.fonts.display, fontSize: 100, letterSpacing: "-0.02em" }}>
              3 <span style={{ background: theme.colors.lime, border: theme.border, padding: "0 12px", boxShadow: theme.shadowSm, display: "inline-block" }}>SKENARIO</span>
            </div>
          </SnapIn>
          {[
            { l: "MUSYAWARAH", c: theme.colors.lime, n: "01" },
            { l: "VOTING", c: theme.colors.blue, n: "02", t: theme.colors.white },
            { l: "SIDANG LARUT", c: theme.colors.pink, n: "03", t: theme.colors.white },
          ].map((o, i) => (
            <SnapIn key={o.l} delay={180 + i * 14} from="left" rotate={i % 2 === 0 ? -1.5 : 1.5}>
              <BrutalBox bg={o.c} padding="16px 28px" shadow={8} style={{ width: 800 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: 32, fontWeight: 700, color: o.t ?? theme.colors.ink }}>{o.n}</div>
                  <div style={{ fontFamily: theme.fonts.display, fontSize: 52, color: o.t ?? theme.colors.ink, letterSpacing: "-0.01em" }}>{o.l}</div>
                </div>
              </BrutalBox>
            </SnapIn>
          ))}
        </AbsoluteFill>
      )}

      {f >= 330 && f < 540 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 18 }}>
          <Shockwave delay={360} size={900} color={theme.colors.pink} />
          <SnapIn delay={330} from="top">
            <BrutalBox bg={theme.colors.white} padding="10px 24px" shadow={6} rotate={-2}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 68, letterSpacing: "-0.01em" }}>
                PRABOWO <span style={{ background: theme.colors.pink, border: "3px solid #0A0A0A", padding: "0 10px", color: theme.colors.white }}>TEGANG</span>
              </div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={380} from="left" rotate={-3}>
            <BrutalBox bg={theme.colors.lime} padding="16px 32px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.15em" }}>KANDIDAT A</div>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 72, lineHeight: 1 }}>SUGIONO</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={420} from="scale">
            <div style={{ background: theme.colors.ink, color: theme.colors.lime, border: "4px solid #0A0A0A", boxShadow: theme.shadow, fontFamily: theme.fonts.display, fontSize: 64, padding: "8px 24px" }}>VS</div>
          </SnapIn>
          <SnapIn delay={450} from="right" rotate={3}>
            <BrutalBox bg={theme.colors.yellow} padding="16px 32px" shadow={10}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.15em" }}>KANDIDAT B</div>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 72, lineHeight: 1 }}>ANDI AMRAN</div>
            </BrutalBox>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 540 && f < 720 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 20 }}>
          <SnapIn delay={540} from="top">
            <BrutalTag bg={theme.colors.blue} rotate={-3}>● PAPUA</BrutalTag>
          </SnapIn>
          <SnapIn delay={555} from="bottom">
            <MapIndonesia progress={Math.min(1, (f - 555) / 30)} width={780} highlightPapua />
          </SnapIn>
          <SnapIn delay={600} from="bottom">
            <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
              <Counter from={0} to={170} delay={600} duration={45}
                style={{ fontFamily: theme.fonts.display, fontSize: 200, color: theme.colors.blue, lineHeight: 1 }} />
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700, letterSpacing: "0.15em", lineHeight: 1.3 }}>PERSONEL<br />KESEHATAN</div>
            </div>
          </SnapIn>
        </AbsoluteFill>
      )}

      {f >= 720 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 26 }}>
          <SnapIn delay={720} from="top">
            <BrutalTag bg={theme.colors.yellow}>— HAM</BrutalTag>
          </SnapIn>
          <SnapIn delay={735} from="bottom" rotate={-2}>
            <BrutalBox bg={theme.colors.lime} padding="24px 40px" shadow={12}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: 100, textAlign: "center", lineHeight: 1 }}>COOLING<br />DOWN</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={800} from="bottom">
            <BrutalBox bg={theme.colors.white} padding="10px 20px" shadow={4}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700, letterSpacing: "0.1em" }}>SEMUA PIHAK DIMINTA MENAHAN DIRI</div>
            </BrutalBox>
          </SnapIn>
          <SnapIn delay={830} from="bottom">
            <ChevronStripe count={4} size={28} />
          </SnapIn>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
