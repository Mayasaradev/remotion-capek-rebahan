import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { SunRays, FloatingDots, ShineSweep, Shockwave, StarBurst, TickerTape } from "../components/extras";

export const Scene01Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      <SunRays size={1200} opacity={0.15} />
      <FloatingDots count={24} />
      <TickerTape text="SATU MINGGU · SATU TARIKAN NAPAS" speed={2.2} />

      {/* 0-90: MINGGU INI */}
      {f < 90 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", flexDirection:"column" }}>
          <Entrance delay={0} y={80} scale={0.7} config={theme.spring.bouncy}>
            <ShineSweep delay={10} duration={60}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:170, letterSpacing:"-0.03em",
                lineHeight:0.95, color: theme.colors.ink }}>MINGGU<br/>INI</div>
            </ShineSweep>
          </Entrance>
          <Entrance delay={45} y={30}>
            <div style={{ marginTop:30, padding:"10px 24px", borderRadius:999,
              background: theme.colors.primary, color:"#fff",
              fontFamily:theme.fonts.display, fontSize:26, letterSpacing:"0.4em" }}>
              11 — 17 DES 2026
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 90-180: INDONESIA BERGERAK */}
      {f >= 90 && f < 180 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <WordReveal text="INDONESIA BERGERAK" delay={90} per={6}
            highlight="BERGERAK" highlightColor={theme.colors.primary}
            style={{ fontFamily:theme.fonts.display, fontSize:130, justifyContent:"center",
              textAlign:"center", letterSpacing:"-0.02em", width:"100%", color: theme.colors.ink }} />
        </AbsoluteFill>
      )}

      {/* 180-290: 3 pilar */}
      {f >= 180 && f < 290 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", flexDirection:"column", gap:50 }}>
          <Entrance delay={180} y={30}>
            <div style={{ fontSize:26, letterSpacing:"0.4em", color:theme.colors.textDim }}>TIGA GARIS</div>
          </Entrance>
          {[
            { l:"POLITIK",   c:theme.colors.primary },
            { l:"UANG",      c:theme.colors.accent },
            { l:"TEKNOLOGI", c:theme.colors.accent2 },
          ].map((o, i) => (
            <Entrance key={o.l} delay={200+i*10} y={40} scale={0.7}>
              <div style={{ padding:"22px 60px", border:`3px solid ${o.c}`,
                borderRadius:999, fontFamily:theme.fonts.display, fontSize:44,
                letterSpacing:"0.06em", background: `${o.c}18`,
                color: theme.colors.ink,
                boxShadow: `0 12px 30px -10px ${o.c}66` }}>{o.l}</div>
            </Entrance>
          ))}
        </AbsoluteFill>
      )}

      {/* 290-370: flash angka kunci */}
      {f >= 290 && f < 370 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Shockwave delay={290} color={theme.colors.danger} />
          {f < 320 && (
            <Entrance delay={290} y={40} scale={0.5} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:200,
                color:theme.colors.danger, letterSpacing:"-0.03em" }}>Rp18.400</div>
            </Entrance>
          )}
          {f >= 320 && f < 345 && (
            <Entrance delay={320} y={40} scale={0.5} config={theme.spring.bouncy}>
              <Counter from={0} to={170} delay={320} duration={25}
                style={{ fontFamily:theme.fonts.display, fontSize:300, color:theme.colors.accent }} />
            </Entrance>
          )}
          {f >= 345 && (
            <Entrance delay={345} y={40} scale={0.5} config={theme.spring.bouncy}>
              <StarBurst delay={345} />
              <div style={{ fontFamily:theme.fonts.display, fontSize:280, color:theme.colors.gold,
                letterSpacing:"-0.03em" }}>1</div>
            </Entrance>
          )}
        </AbsoluteFill>
      )}

      {/* 370-450: pertanyaan */}
      {f >= 370 && (
        <AbsoluteFill style={{ flexDirection:"column", justifyContent:"center",
          alignItems:"center", gap:40 }}>
          <Entrance delay={370} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:70, textAlign:"center" }}>
              Siapa <span style={{ color:theme.colors.primary }}>WAPRES</span>?
            </div>
          </Entrance>
          <Entrance delay={410} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:70, textAlign:"center" }}>
              Rupiah <span style={{ color:theme.colors.danger }}>Rp18.400</span>?
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
