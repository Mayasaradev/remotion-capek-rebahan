import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { Counter } from "../components/Counter";
import { TrophyIcon, FootballIcon, Corner } from "../components/Icons";
import { Confetti } from "../components/Confetti";

export const Scene05Sport: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      <Corner position="tl" /><Corner position="br" />

      {/* 0-180: TIMNAS JUARA */}
      {f < 180 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", gap:20 }}>
          <Confetti count={70} />
          <div style={{ display:"flex", alignItems:"center", gap:60 }}>
            <TrophyIcon progress={Math.min(1, f/30)} size={280} />
            <div>
              <Entrance delay={20} y={30}>
                <div style={{ fontFamily:theme.fonts.display, fontSize:120, letterSpacing:"-0.02em",
                  lineHeight:1.05 }}>
                  <span style={{ color:theme.colors.gold, textShadow:`0 0 50px ${theme.colors.gold}88` }}>TIMNAS</span> JUARA
                </div>
              </Entrance>
              <Entrance delay={90} y={20}>
                <div style={{ fontSize:30, color:theme.colors.textDim, marginTop:10 }}>
                  FIFA ASEAN Cup · Guinness World Records
                </div>
              </Entrance>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 180-330: SCORE 4-2 */}
      {f >= 180 && f < 330 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Entrance delay={180} y={30}>
            <div style={{ fontSize:26, letterSpacing:"0.4em", color:theme.colors.textDim, marginBottom:40 }}>
              REAL MADRID — ARSENAL
            </div>
          </Entrance>
          <div style={{ display:"flex", alignItems:"center", gap:60 }}>
            <Entrance delay={200} y={0} scale={0.5} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:280, color:theme.colors.accent,
                textShadow:`0 0 60px ${theme.colors.glowCyan}` }}>4</div>
            </Entrance>
            <FootballIcon progress={1} size={120} />
            <Entrance delay={240} y={0} scale={0.5} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:280, color:theme.colors.textDim }}>2</div>
            </Entrance>
          </div>
        </AbsoluteFill>
      )}

      {/* 330-510: MOURINHO quote */}
      {f >= 330 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Entrance delay={330} y={40} scale={0.85} config={theme.spring.bouncy}>
            <div style={{ padding:"60px 100px", borderRadius:24,
              border:`2px solid ${theme.colors.accent}66`,
              background:`${theme.colors.accent}10`,
              textAlign:"center", maxWidth:1400,
              boxShadow:`0 0 60px ${theme.colors.glowCyan}` }}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:34,
                color:theme.colors.accent, letterSpacing:"0.3em", marginBottom:24 }}>
                MOURINHO
              </div>
              <div style={{ fontFamily:theme.fonts.display, fontSize:90, lineHeight:1.05 }}>
                MINTA MAAF KE<br />
                <span style={{ color:theme.colors.accent }}>VINICIUS JR</span>
              </div>
              <div style={{ fontSize:28, color:theme.colors.textDim, marginTop:24 }}>
                karena tidak memainkannya
              </div>
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
