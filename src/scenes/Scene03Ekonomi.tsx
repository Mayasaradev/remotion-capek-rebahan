import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { LineChart } from "../components/LineChart";
import { BarChart } from "../components/BarChart";
import { LockIcon, GasPumpIcon } from "../components/Icons";
import { SunRays, Coin, ArrowDown, Shockwave, PulseRing, StarBurst } from "../components/extras";

export const Scene03Ekonomi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      <PulseRing color={theme.colors.danger} maxSize={1400} delay={0} count={2} />

      {/* 0-150: PARADOKS */}
      {f < 150 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <SunRays size={900} color={theme.colors.accent} opacity={0.1} />
          <WordReveal text="PARADOKS" delay={0} per={6}
            highlight="PARADOKS" highlightColor={theme.colors.primary}
            style={{ fontFamily:theme.fonts.display, fontSize:200, letterSpacing:"-0.03em",
              justifyContent:"center", width:"100%", color: theme.colors.ink }} />
          <Entrance delay={100} y={20}>
            <div style={{ fontSize:32, color:theme.colors.textDim, textAlign:"center" }}>
              Di ruang ekonomi,<br/>ceritanya paradoks.
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 150-450: Rp18.400 + LINE CHART */}
      {f >= 150 && f < 450 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:20 }}>
          <Shockwave delay={170} color={theme.colors.danger} />
          <div style={{ fontSize:24, color:theme.colors.textDim, letterSpacing:"0.4em",
            marginBottom:4 }}>PER DOLAR AS</div>
          <div style={{ display:"flex", alignItems:"center", gap:20 }}>
            <Coin delay={180} size={100} />
            <Counter from={0} to={18400} delay={180} duration={70}
              style={{ fontFamily:theme.fonts.display, fontSize:170, color:theme.colors.danger,
                letterSpacing:"-0.03em" }} />
          </div>
          <ArrowDown progress={Math.min(1, (f-280)/30)} size={80} />
          <Entrance delay={310} y={20}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:34,
              color:theme.colors.danger, letterSpacing:"0.1em" }}>
              ◆ TERBURUK SEPANJANG SEJARAH
            </div>
          </Entrance>
          <div style={{ marginTop:16 }}>
            <LineChart progress={Math.min(1, (f-260)/180)} width={940} height={280} />
          </div>
        </AbsoluteFill>
      )}

      {/* 450-660: UNDERVALUED stamp */}
      {f >= 450 && f < 660 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <StarBurst delay={470} color={theme.colors.success} count={16} />
          <Entrance delay={450} y={0} scale={2.5} config={theme.spring.bouncy}>
            <div style={{ border:`8px solid ${theme.colors.success}`,
              padding:"22px 60px", borderRadius:10, transform:"rotate(-6deg)",
              fontFamily:theme.fonts.display, fontSize:110,
              color:theme.colors.success, letterSpacing:"0.04em",
              boxShadow:`0 0 40px ${theme.colors.success}44` }}>UNDERVALUED</div>
          </Entrance>
          <Entrance delay={540} y={20}>
            <div style={{ fontSize:30, color:theme.colors.textDim, textAlign:"center", maxWidth:820 }}>
              Bank Indonesia: nilai rupiah masih <span style={{ color:theme.colors.success }}>undervalued</span>
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 660-900: ADB + WB BAR CHART */}
      {f >= 660 && f < 900 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:10 }}>
          <Entrance delay={660} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:64, textAlign:"center",
              color: theme.colors.ink, letterSpacing:"-0.02em" }}>
              ADB & BANK DUNIA<br/>
              <span style={{ color:theme.colors.success }}>REVISI NAIK</span>
            </div>
          </Entrance>
          <Entrance delay={700} y={20}>
            <div style={{ fontSize:22, color:theme.colors.textDim, letterSpacing:"0.3em" }}>
              PROYEKSI PERTUMBUHAN 2026
            </div>
          </Entrance>
          <BarChart progress={Math.min(1, (f-730)/120)} width={940} height={420}
            items={[
              { label:"ADB LAMA",   from:5.2, to:5.2, color:theme.colors.textDim },
              { label:"ADB BARU",   from:5.2, to:5.4, color:theme.colors.accent },
              { label:"BANK DUNIA", from:0,   to:5.3, color:theme.colors.success },
            ]} />
        </AbsoluteFill>
      )}

      {/* 900-1125: BBM TIDAK NAIK */}
      {f >= 900 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"column", gap:30 }}>
          <SunRays size={700} color={theme.colors.success} opacity={0.12} />
          <Entrance delay={920} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:52, color:theme.colors.textDim,
              textAlign:"center", letterSpacing:"0.15em" }}>
              HARGA BBM SUBSIDI
            </div>
          </Entrance>
          <div style={{ display:"flex", gap:40, alignItems:"center" }}>
            <GasPumpIcon progress={Math.min(1, (f-940)/30)} size={150} />
            <LockIcon progress={Math.min(1, (f-970)/40)} size={130} />
          </div>
          <Entrance delay={1000} y={50} scale={0.7} config={theme.spring.bouncy}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:150, color:theme.colors.success,
              letterSpacing:"-0.03em", textAlign:"center", lineHeight:1 }}>
              TIDAK<br/>NAIK
            </div>
          </Entrance>
          <Entrance delay={1080} y={20}>
            <div style={{ fontSize:26, color:theme.colors.textDim, textAlign:"center", maxWidth:820 }}>
              Hingga akhir Desember 2026 · belum ada rencana kenaikan Pertalite 2027
            </div>
          </Entrance>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
