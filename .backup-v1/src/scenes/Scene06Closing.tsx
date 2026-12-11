import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { Counter } from "../components/Counter";
import { Corner } from "../components/Icons";

const QuestionCard: React.FC<{ delay: number; index: number; question: React.ReactNode }> =
({ delay, index, question }) => (
  <Entrance delay={delay} y={30}>
    <div style={{ display:"flex", alignItems:"center", gap:32, marginBottom:30 }}>
      <div style={{ width:72, height:72, borderRadius:"50%",
        border:`2px solid ${theme.colors.primary}`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:theme.fonts.display, fontSize:38, color:theme.colors.primary,
        boxShadow:`0 0 30px ${theme.colors.primary}44` }}>{index}</div>
      <div style={{ fontFamily:theme.fonts.display, fontSize:80, letterSpacing:"-0.02em" }}>
        {question}
      </div>
    </div>
  </Entrance>
);

export const Scene06Closing: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      <Corner position="tl" /><Corner position="tr" /><Corner position="bl" /><Corner position="br" />

      {/* 0-120: "3" */}
      {f < 120 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <Counter from={0} to={3} delay={0} duration={40}
            style={{ fontFamily:theme.fonts.display, fontSize:420, color:theme.colors.primary,
              textShadow:`0 0 100px ${theme.colors.glow}`, letterSpacing:"-0.03em" }} />
          <Entrance delay={50} y={20}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:60,
              color:theme.colors.textDim, letterSpacing:"0.3em" }}>PERTANYAAN</div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 120-510: 3 pertanyaan */}
      {f >= 120 && f < 510 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <div style={{ width:"100%", maxWidth:1500 }}>
            <QuestionCard delay={120} index={1}
              question={<>SIAPA <span style={{ color:theme.colors.primary }}>WAPRES</span>?</>} />
            <QuestionCard delay={270} index={2}
              question={<>RUPIAH <span style={{ color:theme.colors.danger }}>&lt; 18.000</span>?</>} />
            <QuestionCard delay={420} index={3}
              question={<>AI & <span style={{ color:theme.colors.accent }}>PIKIRAN</span>?</>} />
          </div>
        </AbsoluteFill>
      )}

      {/* 510-600: SUBSCRIBE CTA */}
      {f >= 510 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", gap:40 }}>
          <Entrance delay={510} y={40}>
            <div style={{ fontSize:32, color:theme.colors.textDim, letterSpacing:"0.3em" }}>
              KOMENTAR DI BAWAH
            </div>
          </Entrance>
          <Entrance delay={540} y={50} scale={0.6} config={theme.spring.bouncy}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:220, letterSpacing:"-0.02em",
              color:theme.colors.primary,
              textShadow:`0 0 90px ${theme.colors.glow}, 0 0 160px ${theme.colors.glowCyan}` }}>
              SUBSCRIBE
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
