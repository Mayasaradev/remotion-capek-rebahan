import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { BrainIcon } from "../components/Icons";
import { NeuralWeb } from "../components/NeuralWeb";
import { SunRays, FloatingDots, PulseRing, Shockwave, StarBurst, EyeIcon, ShineSweep } from "../components/extras";

export const Scene04Teknologi: React.FC = () => {
  const f = useCurrentFrame();
  const scanY = interpolate(f, [200, 400], [15, 85], { easing: theme.ease.inOut,
    extrapolateLeft:"clamp", extrapolateRight:"clamp" });
  return (
    <SceneFrame>
      <FloatingDots count={18} color={theme.colors.accent} />
      <PulseRing color={theme.colors.accent} maxSize={1200} delay={0} count={2} />

      {/* 0-180: BRAIN DECODER */}
      {f < 180 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:24 }}>
          <SunRays size={800} color={theme.colors.accent} opacity={0.15} />
          <Entrance delay={0} y={20}>
            <div style={{ padding:"10px 26px", borderRadius:999,
              border:`2px solid ${theme.colors.accent}`, background: `${theme.colors.accent}15`,
              color:theme.colors.accent, fontSize:22, letterSpacing:"0.4em", fontFamily: theme.fonts.display }}>
              META LAB
            </div>
          </Entrance>
          <Entrance delay={40} y={50}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:110, letterSpacing:"-0.02em",
              textAlign:"center", lineHeight:1.05, color: theme.colors.ink }}>
              BRAIN<br/>PERCEPTION<br/>
              <span style={{ color:theme.colors.accent }}>DECODER</span>
            </div>
          </Entrance>
          <Entrance delay={120} y={20}>
            <div style={{ fontSize:24, color:theme.colors.textDim }}>
              — tanpa implant, hanya MRI
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 180-420: MRI → neural → recon */}
      {f >= 180 && f < 420 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <Shockwave delay={200} color={theme.colors.accent} />
          <BrainIcon progress={1} scanY={scanY} size={380} />
          <NeuralWeb progress={Math.min(1, (f-260)/80)} size={240} />
          <Entrance delay={350} y={0} scale={0.4} config={theme.spring.bouncy}>
            <div style={{ width:240, height:240, borderRadius:16,
              background:`linear-gradient(140deg, ${theme.colors.accent}, ${theme.colors.primary})`,
              boxShadow:`0 20px 60px ${theme.colors.accent}66` }} />
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 420-570: ZAMAN KEEMASAN */}
      {f >= 420 && f < 570 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:20 }}>
          <SunRays size={900} color={theme.colors.accent2} opacity={0.2} />
          <StarBurst delay={430} color={theme.colors.accent2} count={16} />
          <Entrance delay={420} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:90, textAlign:"center",
              letterSpacing:"-0.02em", lineHeight:1.05, color: theme.colors.ink }}>
              ZAMAN<br/>KEEMASAN<br/>
              <span style={{ color:theme.colors.accent }}>NEUROSCIENCE</span>
            </div>
          </Entrance>
          <Entrance delay={500} y={20}>
            <div style={{ fontSize:26, color:theme.colors.textDim }}>— digerakkan oleh AI</div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 570-735: PRIVASI PIKIRAN */}
      {f >= 570 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:24 }}>
          <ShineSweep delay={610} duration={50}>
            <EyeIcon progress={Math.min(1, (f-620)/30)} size={260} />
          </ShineSweep>
          <Entrance delay={580} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:130, letterSpacing:"-0.02em",
              textAlign:"center", lineHeight:1, color: theme.colors.ink }}>
              PRIVASI<br/>
              <span style={{ color:theme.colors.danger }}>PIKIRAN</span>?
            </div>
          </Entrance>
          <Entrance delay={660} y={30}>
            <div style={{ fontSize:28, color:theme.colors.textDim, textAlign:"center", maxWidth:820 }}>
              Jika otak bisa dibaca, di mana batasnya?
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
