import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { BrainIcon, Corner } from "../components/Icons";
import { NeuralWeb } from "../components/NeuralWeb";

export const Scene04Teknologi: React.FC = () => {
  const f = useCurrentFrame();
  const scanY = interpolate(f, [180, 420], [10, 90], {
    easing: theme.ease.inOut, extrapolateLeft:"clamp", extrapolateRight:"clamp" });
  return (
    <SceneFrame>
      <Corner position="tl" /><Corner position="tr" /><Corner position="bl" /><Corner position="br" />

      {/* 0-180: BRAIN DECODER */}
      {f < 180 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", gap:30 }}>
          <Entrance delay={0} y={20}>
            <div style={{ fontSize:26, color:theme.colors.accent, letterSpacing:"0.4em" }}>META LAB</div>
          </Entrance>
          <Entrance delay={30} y={50}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:140, letterSpacing:"-0.02em",
              textAlign:"center", lineHeight:1.05 }}>
              BRAIN PERCEPTION<br />
              <span style={{ color:theme.colors.accent, textShadow:`0 0 60px ${theme.colors.glowCyan}` }}>
                DECODER
              </span>
            </div>
          </Entrance>
          <Entrance delay={110} y={20}>
            <div style={{ fontSize:26, color:theme.colors.textDim }}>— tanpa implant, hanya MRI</div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 180-420: MRI + reconstruction + NeuralWeb */}
      {f >= 180 && f < 420 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"row", gap:100 }}>
          <BrainIcon progress={1} scanY={scanY} size={440} />
          <NeuralWeb progress={Math.min(1, (f-250)/80)} size={280} />
          <Entrance delay={350} y={0} scale={0.4} config={theme.spring.bouncy}>
            <div style={{ width:320, height:320, borderRadius:16,
              background:`linear-gradient(140deg, ${theme.colors.accent}44, ${theme.colors.primary}66)`,
              border:`2px solid ${theme.colors.accent}`,
              boxShadow:`0 0 80px ${theme.colors.glowCyan}` }} />
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 420-570: ZAMAN KEEMASAN */}
      {f >= 420 && f < 570 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", gap:20 }}>
          <Entrance delay={420} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:120, textAlign:"center",
              letterSpacing:"-0.02em", lineHeight:1.05 }}>
              ZAMAN KEEMASAN<br />
              <span style={{ color:theme.colors.accent }}>NEUROSCIENCE</span>
            </div>
          </Entrance>
          <Entrance delay={490} y={20}>
            <div style={{ fontSize:30, color:theme.colors.textDim }}>— digerakkan oleh AI</div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 570-735: PRIVASI PIKIRAN */}
      {f >= 570 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Entrance delay={570} y={40}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:160,
              letterSpacing:"-0.02em", textAlign:"center" }}>
              PRIVASI<br /><span style={{ color:theme.colors.danger,
                textShadow:`0 0 40px ${theme.colors.danger}88` }}>PIKIRAN</span>?
            </div>
          </Entrance>
          <Entrance delay={650} y={30}>
            <div style={{ fontSize:32, color:theme.colors.textDim, marginTop:30 }}>
              Jika otak bisa dibaca, di mana batasnya?
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
