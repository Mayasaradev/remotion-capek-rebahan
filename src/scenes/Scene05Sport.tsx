import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { TrophyIcon, FootballIcon } from "../components/Icons";
import { Confetti } from "../components/Confetti";
import { Fireworks, StarBurst, Shockwave, SunRays, ShineSweep, SlideLine } from "../components/extras";

export const Scene05Sport: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      {/* 0-180: TIMNAS JUARA */}
      {f < 180 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:20 }}>
          <Confetti count={80} />
          <Fireworks count={4} />
          <SunRays size={800} color={theme.colors.gold} opacity={0.22} />
          <ShineSweep delay={30} duration={60}>
            <TrophyIcon progress={Math.min(1, f/25)} size={260} />
          </ShineSweep>
          <Entrance delay={30} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:100, letterSpacing:"-0.02em",
              textAlign:"center", lineHeight:1.05, color: theme.colors.ink }}>
              <span style={{ color:theme.colors.gold }}>TIMNAS</span><br/>JUARA
            </div>
          </Entrance>
          <Entrance delay={100} y={20}>
            <div style={{ fontSize:26, color:theme.colors.textDim, textAlign:"center" }}>
              FIFA ASEAN Cup ·<br/>Guinness World Records
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 180-330: SCORE 4-2 */}
      {f >= 180 && f < 330 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:20 }}>
          <Shockwave delay={200} color={theme.colors.accent} size={600} />
          <Entrance delay={180} y={30}>
            <div style={{ fontSize:22, letterSpacing:"0.4em", color:theme.colors.textDim,
              fontFamily: theme.fonts.display }}>
              REAL MADRID · ARSENAL
            </div>
          </Entrance>
          <div style={{ display:"flex", alignItems:"center", gap:40 }}>
            <Entrance delay={200} y={0} scale={0.5} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:240, color:theme.colors.accent,
                lineHeight:1 }}>4</div>
            </Entrance>
            <FootballIcon progress={1} size={100} />
            <Entrance delay={240} y={0} scale={0.5} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:240, color:theme.colors.textDim,
                lineHeight:1 }}>2</div>
            </Entrance>
          </div>
        </AbsoluteFill>
      )}

      {/* 330-510: MOURINHO */}
      {f >= 330 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <StarBurst delay={380} color={theme.colors.accent2} count={12} />
          <Entrance delay={330} y={40} scale={0.85} config={theme.spring.bouncy}>
            <div style={{ padding:"50px 60px", borderRadius:24,
              border:`3px solid ${theme.colors.accent}`,
              background:"#fff",
              textAlign:"center", maxWidth:900,
              boxShadow:`0 20px 60px ${theme.colors.accent}33` }}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:28,
                color:theme.colors.accent, letterSpacing:"0.3em", marginBottom:20 }}>
                MOURINHO
              </div>
              <div style={{ fontFamily:theme.fonts.display, fontSize:90, lineHeight:1,
                color: theme.colors.ink }}>
                MINTA<br/>MAAF KE<br/>
                <span style={{ color:theme.colors.accent }}>VINICIUS JR</span>
              </div>
              <SlideLine delay={450} width={340} color={theme.colors.accent} />
              <div style={{ fontSize:26, color:theme.colors.textDim, marginTop:24 }}>
                karena tidak memainkannya
              </div>
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
