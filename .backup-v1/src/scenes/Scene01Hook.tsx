import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { Corner } from "../components/Icons";

export const Scene01Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      <Corner position="tl" /><Corner position="tr" /><Corner position="bl" /><Corner position="br" />

      {/* 0-90: MINGGU INI */}
      {f < 90 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Entrance delay={0} y={60} scale={0.8} config={theme.spring.bouncy}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:220, letterSpacing:"-0.03em",
              lineHeight:0.95, textShadow:`0 0 80px ${theme.colors.glow}` }}>MINGGU INI</div>
          </Entrance>
          <Entrance delay={40} y={20}>
            <div style={{ marginTop:20, fontSize:24, letterSpacing:"0.4em", color:theme.colors.accent }}>
              11 — 17 DES 2026
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 90-180: INDONESIA BERGERAK */}
      {f >= 90 && f < 180 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <WordReveal text="INDONESIA BERGERAK" delay={90} per={5}
            highlight="BERGERAK" highlightColor={theme.colors.accent}
            style={{ fontFamily:theme.fonts.display, fontSize:170, justifyContent:"center",
              letterSpacing:"-0.02em" }} />
        </AbsoluteFill>
      )}

      {/* 180-290: 3 pilar */}
      {f >= 180 && f < 290 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", flexDirection:"column", gap:60 }}>
          <Entrance delay={180} y={30}>
            <div style={{ fontSize:26, letterSpacing:"0.4em", color:theme.colors.textDim }}>TIGA GARIS</div>
          </Entrance>
          <div style={{ display:"flex", gap:36 }}>
            {["POLITIK","UANG","TEKNOLOGI"].map((label, i) => (
              <Entrance key={label} delay={200+i*8} y={40} scale={0.7}>
                <div style={{ padding:"24px 56px", border:`2px solid ${theme.colors.primary}`,
                  borderRadius:999, fontFamily:theme.fonts.display, fontSize:44,
                  letterSpacing:"0.06em", background:`${theme.colors.primary}22`,
                  boxShadow: i===0 ? `0 0 60px ${theme.colors.glow}` : `0 0 30px ${theme.colors.primary}33` }}>
                  {label}
                </div>
              </Entrance>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* 290-370: FLASH angka kunci */}
      {f >= 290 && f < 370 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          {f < 320 && (
            <Entrance delay={290} y={40} scale={0.6} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:340,
                color:theme.colors.danger, textShadow:`0 0 90px ${theme.colors.danger}99` }}>Rp18.400</div>
            </Entrance>
          )}
          {f >= 320 && f < 345 && (
            <Entrance delay={320} y={40} scale={0.6} config={theme.spring.bouncy}>
              <Counter from={0} to={170} delay={320} duration={25}
                style={{ fontFamily:theme.fonts.display, fontSize:380, color:theme.colors.accent,
                  textShadow:`0 0 90px ${theme.colors.glowCyan}` }} />
            </Entrance>
          )}
          {f >= 345 && (
            <Entrance delay={345} y={40} scale={0.6} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:340, color:theme.colors.gold,
                textShadow:`0 0 90px ${theme.colors.gold}99` }}>1</div>
            </Entrance>
          )}
        </AbsoluteFill>
      )}

      {/* 370-450: dua pertanyaan */}
      {f >= 370 && (
        <AbsoluteFill style={{ flexDirection:"row", justifyContent:"space-between",
          alignItems:"center", paddingLeft:140, paddingRight:140 }}>
          <Entrance delay={370} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:64 }}>
              Siapa <span style={{ color:theme.colors.primary, textShadow:`0 0 30px ${theme.colors.glow}` }}>WAPRES</span>?
            </div>
          </Entrance>
          <Entrance delay={410} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:64 }}>
              Rupiah <span style={{ color:theme.colors.danger }}>Rp18.400</span>?
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
