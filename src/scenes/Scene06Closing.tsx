import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { Counter } from "../components/Counter";
import { SunRays, PulseRing, Shockwave, StarBurst, FloatingDots, SlideLine, PaperTexture } from "../components/extras";

const QuestionCard: React.FC<{ delay: number; index: number; question: React.ReactNode; color: string }> =
({ delay, index, question, color }) => (
  <Entrance delay={delay} y={30}>
    <div style={{ display:"flex", alignItems:"center", gap:28, marginBottom:30 }}>
      <div style={{ width:76, height:76, borderRadius:"50%",
        border:`3px solid ${color}`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:theme.fonts.display, fontSize:38, color,
        background: `${color}10` }}>{index}</div>
      <div style={{ fontFamily:theme.fonts.display, fontSize:64, letterSpacing:"-0.02em",
        color: theme.colors.ink, lineHeight:1 }}>{question}</div>
    </div>
  </Entrance>
);

export const Scene06Closing: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      <PaperTexture />
      <FloatingDots count={20} />

      {/* 0-120: angka 3 */}
      {f < 120 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:20 }}>
          <SunRays size={1000} opacity={0.18} />
          <Shockwave delay={20} color={theme.colors.primary} />
          <PulseRing color={theme.colors.primary} maxSize={900} count={3} />
          <Counter from={0} to={3} delay={0} duration={40}
            style={{ fontFamily:theme.fonts.display, fontSize:360, color:theme.colors.primary,
              letterSpacing:"-0.03em", lineHeight:1 }} />
          <Entrance delay={60} y={20}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:54,
              color:theme.colors.textDim, letterSpacing:"0.3em" }}>PERTANYAAN</div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 120-510: 3 pertanyaan */}
      {f >= 120 && f < 510 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <div style={{ width:"100%", maxWidth:960 }}>
            <QuestionCard delay={120} index={1} color={theme.colors.primary}
              question={<>SIAPA<br/><span style={{ color:theme.colors.primary }}>WAPRES</span>?</>} />
            <QuestionCard delay={270} index={2} color={theme.colors.danger}
              question={<>RUPIAH<br/><span style={{ color:theme.colors.danger }}>&lt; 18.000</span>?</>} />
            <QuestionCard delay={420} index={3} color={theme.colors.accent}
              question={<>AI & <span style={{ color:theme.colors.accent }}>PIKIRAN</span>?</>} />
          </div>
        </AbsoluteFill>
      )}

      {/* 510-600: SUBSCRIBE */}
      {f >= 510 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:40 }}>
          <StarBurst delay={520} color={theme.colors.accent2} count={20} />
          <SunRays size={1100} opacity={0.22} />
          <Entrance delay={510} y={40}>
            <div style={{ fontSize:30, color:theme.colors.textDim, letterSpacing:"0.3em",
              fontFamily: theme.fonts.display }}>
              KOMENTAR DI BAWAH
            </div>
          </Entrance>
          <Entrance delay={540} y={50} scale={0.6} config={theme.spring.bouncy}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:150, letterSpacing:"-0.02em",
              color:theme.colors.primary, textAlign:"center", lineHeight:1 }}>
              SUBSCRIBE
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
