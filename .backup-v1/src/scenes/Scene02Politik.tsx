import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { MapIndonesia } from "../components/MapIndonesia";
import { Corner } from "../components/Icons";

const MprSVG: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width={420} height={260} viewBox="0 0 180 120" style={{ opacity: progress }}>
    <path d="M20 100 L90 20 L160 100 Z" fill="none" stroke={theme.colors.primary} strokeWidth={2.5}
      strokeDasharray={300} strokeDashoffset={300*(1-progress)} />
    {[0,1,2,3,4,5].map((i) => (
      <rect key={i} x={32+i*20} y={80} width={8} height={20} fill={theme.colors.primary} opacity={progress} />
    ))}
    <rect x={20} y={100} width={140} height={4} fill={theme.colors.accent} opacity={progress} />
  </svg>
);

export const Scene02Politik: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [0, 50], [0, 1], { easing: theme.ease.out,
    extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneFrame>
      <Corner position="tl" /><Corner position="br" />

      {/* 0-150: MPR + JAKARTA MEMANAS */}
      {f < 150 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"row", gap:60 }}>
          <MprSVG progress={draw} />
          <div>
            <WordReveal text="JAKARTA MEMANAS" delay={60} per={5}
              highlight="MEMANAS" highlightColor={theme.colors.danger}
              style={{ fontFamily:theme.fonts.display, fontSize:140, letterSpacing:"-0.02em" }} />
            <Entrance delay={110} y={20}>
              <div style={{ marginTop:20, fontSize:28, color:theme.colors.textDim, maxWidth:640 }}>
                MPR menyiapkan tiga skenario pemilihan wapres · 11 Desember
              </div>
            </Entrance>
          </div>
        </AbsoluteFill>
      )}

      {/* 150-330: 3 SKENARIO */}
      {f >= 150 && f < 330 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Entrance delay={150} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:100, marginBottom:70, letterSpacing:"-0.02em" }}>
              3 <span style={{ color:theme.colors.primary }}>SKENARIO</span>
            </div>
          </Entrance>
          <div style={{ display:"flex", gap:40 }}>
            {[
              { label:"MUSYAWARAH", c:theme.colors.accent },
              { label:"VOTING", c:theme.colors.primary },
              { label:"SIDANG LARUT", c:theme.colors.danger },
            ].map((o, i) => (
              <Entrance key={o.label} delay={170+i*10} y={50} scale={0.85}>
                <div style={{ width:380, height:270, borderRadius:24,
                  border:`1.5px solid ${o.c}55`,
                  background:`linear-gradient(160deg, ${o.c}18, transparent)`,
                  display:"flex", flexDirection:"column", alignItems:"center",
                  justifyContent:"center", gap:20,
                  boxShadow:`0 40px 80px -30px rgba(0,0,0,0.7), 0 0 40px ${o.c}22` }}>
                  <Counter from={0} to={i+1} delay={190+i*10} duration={30}
                    style={{ fontFamily:theme.fonts.display, fontSize:100, color:o.c }} />
                  <div style={{ fontFamily:theme.fonts.display, fontSize:34,
                    letterSpacing:"0.04em", textAlign:"center", padding:"0 20px" }}>
                    {o.label}
                  </div>
                </div>
              </Entrance>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* 330-540: PRABOWO TEGANG + VS */}
      {f >= 330 && f < 540 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Entrance delay={330} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:70, letterSpacing:"-0.02em",
              marginBottom:50, textAlign:"center" }}>
              PRABOWO <span style={{ color:theme.colors.danger, textShadow:`0 0 30px ${theme.colors.danger}88` }}>TEGANG</span>
            </div>
          </Entrance>
          <div style={{ display:"flex", alignItems:"center", gap:80 }}>
            <Entrance delay={360} y={40}>
              <div style={{ padding:"40px 60px", border:`2px solid ${theme.colors.primary}`,
                borderRadius:20, background:`${theme.colors.primary}18`,
                boxShadow:`0 0 40px ${theme.colors.primary}44` }}>
                <div style={{ fontFamily:theme.fonts.display, fontSize:70 }}>SUGIONO</div>
              </div>
            </Entrance>
            <Entrance delay={420} y={0} scale={0.3} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:100, color:theme.colors.danger,
                textShadow:`0 0 40px ${theme.colors.danger}88` }}>VS</div>
            </Entrance>
            <Entrance delay={450} y={40}>
              <div style={{ padding:"40px 60px", border:`2px solid ${theme.colors.accent}`,
                borderRadius:20, background:`${theme.colors.accent}18`,
                boxShadow:`0 0 40px ${theme.colors.accent}44` }}>
                <div style={{ fontFamily:theme.fonts.display, fontSize:70 }}>ANDI AMRAN</div>
              </div>
            </Entrance>
          </div>
        </AbsoluteFill>
      )}

      {/* 540-720: PAPUA MAP */}
      {f >= 540 && f < 720 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", flexDirection:"column", gap:30 }}>
          <Entrance delay={540} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:70, color:theme.colors.accent,
              letterSpacing:"0.1em" }}>PAPUA</div>
          </Entrance>
          <MapIndonesia progress={Math.min(1, (f-550)/40)} width={880} />
          <div style={{ display:"flex", alignItems:"baseline", gap:20 }}>
            <Counter from={0} to={170} delay={600} duration={50}
              style={{ fontFamily:theme.fonts.display, fontSize:200, color:theme.colors.accent,
                textShadow:`0 0 60px ${theme.colors.glowCyan}` }} />
            <div style={{ fontFamily:theme.fonts.display, fontSize:40, letterSpacing:"0.1em" }}>
              PERSONEL KESEHATAN
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 720-840: COOLING DOWN */}
      {f >= 720 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Entrance delay={720} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:120, letterSpacing:"-0.02em",
              textAlign:"center" }}>
              MENTERI HAM:<br />
              <span style={{ color:theme.colors.success }}>COOLING DOWN</span>
            </div>
          </Entrance>
          <Entrance delay={780} y={20}>
            <div style={{ marginTop:30, fontSize:30, color:theme.colors.textDim }}>
              Semua pihak diminta menahan diri
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
