import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { MapIndonesia } from "../components/MapIndonesia";
import { SunRays, PulseRing, Shockwave, PaperTexture, SlideLine } from "../components/extras";

const MprSVG: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width={300} height={200} viewBox="0 0 180 120" style={{ opacity: progress }}>
    <path d="M20 100 L90 20 L160 100 Z" fill="none" stroke={theme.colors.primary} strokeWidth={3}
      strokeDasharray={300} strokeDashoffset={300*(1-progress)} strokeLinecap="round" />
    {[0,1,2,3,4,5].map((i) => (
      <rect key={i} x={32+i*20} y={80} width={8} height={20} fill={theme.colors.primary} opacity={progress} />
    ))}
    <rect x={20} y={100} width={140} height={4} fill={theme.colors.accent} opacity={progress} />
  </svg>
);

export const Scene02Politik: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [0, 50], [0, 1], { easing: theme.ease.out,
    extrapolateLeft:"clamp", extrapolateRight:"clamp" });
  return (
    <SceneFrame>
      <PaperTexture />
      <PulseRing color={theme.colors.primary} maxSize={1400} delay={0} />

      {/* 0-150: MPR + JAKARTA MEMANAS */}
      {f < 150 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <MprSVG progress={draw} />
          <WordReveal text="JAKARTA MEMANAS" delay={60} per={5}
            highlight="MEMANAS" highlightColor={theme.colors.danger}
            style={{ fontFamily:theme.fonts.display, fontSize:100, textAlign:"center",
              justifyContent:"center", letterSpacing:"-0.02em", width:"100%", color: theme.colors.ink }} />
          <Entrance delay={115} y={20}>
            <div style={{ fontSize:28, color:theme.colors.textDim, textAlign:"center", maxWidth:820 }}>
              MPR menyiapkan tiga skenario pemilihan wapres · 11 Desember
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 150-330: 3 SKENARIO (vertikal) */}
      {f >= 150 && f < 330 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <Entrance delay={150} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:90, letterSpacing:"-0.02em",
              color: theme.colors.ink }}>
              3 <span style={{ color:theme.colors.primary }}>SKENARIO</span>
            </div>
          </Entrance>
          {[
            { l:"MUSYAWARAH", c:theme.colors.accent },
            { l:"VOTING",     c:theme.colors.primary },
            { l:"SIDANG LARUT", c:theme.colors.danger },
          ].map((o, i) => (
            <Entrance key={o.l} delay={170+i*12} y={40} scale={0.85}>
              <div style={{ width:820, padding:"26px 40px", borderRadius:20,
                border:`2.5px solid ${o.c}`,
                background: `${o.c}12`,
                display:"flex", alignItems:"center", gap:28,
                boxShadow: `0 16px 40px -20px ${o.c}66` }}>
                <div style={{ width:72, height:72, borderRadius:"50%",
                  border:`3px solid ${o.c}`, display:"flex",
                  alignItems:"center", justifyContent:"center",
                  fontFamily:theme.fonts.display, fontSize:42, color:o.c }}>
                  {i+1}
                </div>
                <div style={{ fontFamily:theme.fonts.display, fontSize:52, color: theme.colors.ink }}>
                  {o.l}
                </div>
              </div>
            </Entrance>
          ))}
        </AbsoluteFill>
      )}

      {/* 330-540: PRABOWO TEGANG (vertikal) */}
      {f >= 330 && f < 540 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:20 }}>
          <Shockwave delay={400} color={theme.colors.danger} size={900} />
          <Entrance delay={330} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:80, textAlign:"center",
              letterSpacing:"-0.02em", color: theme.colors.ink }}>
              PRABOWO <span style={{ color:theme.colors.danger }}>TEGANG</span>
            </div>
          </Entrance>
          <Entrance delay={360} y={40}>
            <div style={{ padding:"30px 50px", border:`3px solid ${theme.colors.primary}`,
              borderRadius:20, background:`${theme.colors.primary}12` }}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:64, color: theme.colors.ink }}>SUGIONO</div>
            </div>
          </Entrance>
          <Entrance delay={420} y={0} scale={0.3} config={theme.spring.bouncy}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:80,
              color:theme.colors.danger }}>VS</div>
          </Entrance>
          <Entrance delay={450} y={40}>
            <div style={{ padding:"30px 50px", border:`3px solid ${theme.colors.accent}`,
              borderRadius:20, background:`${theme.colors.accent}12` }}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:64, color: theme.colors.ink }}>ANDI AMRAN</div>
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 540-720: PAPUA */}
      {f >= 540 && f < 720 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <SunRays size={600} color={theme.colors.accent} opacity={0.12} />
          <Entrance delay={540} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:90, color:theme.colors.accent,
              letterSpacing:"0.1em" }}>PAPUA</div>
          </Entrance>
          <MapIndonesia progress={Math.min(1, (f-550)/40)} width={820} />
          <div style={{ display:"flex", alignItems:"baseline", gap:20, marginTop:10 }}>
            <Counter from={0} to={170} delay={600} duration={50}
              style={{ fontFamily:theme.fonts.display, fontSize:180, color:theme.colors.accent }} />
            <div style={{ fontFamily:theme.fonts.display, fontSize:32, letterSpacing:"0.1em",
              color: theme.colors.ink }}>
              PERSONEL<br/>KESEHATAN
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 720-840: COOLING DOWN */}
      {f >= 720 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <Entrance delay={720} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:100, textAlign:"center",
              letterSpacing:"-0.02em", lineHeight:1.05, color: theme.colors.ink }}>
              MENTERI HAM:<br />
              <span style={{ color:theme.colors.success }}>COOLING<br/>DOWN</span>
            </div>
          </Entrance>
          <SlideLine delay={800} width={400} color={theme.colors.success} />
          <Entrance delay={830} y={20}>
            <div style={{ fontSize:30, color:theme.colors.textDim, textAlign:"center", maxWidth:820 }}>
              Semua pihak diminta menahan diri
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
