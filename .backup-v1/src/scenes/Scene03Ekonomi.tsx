import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SceneFrame } from "../components/SceneFrame";
import { Entrance } from "../components/Entrance";
import { WordReveal } from "../components/WordReveal";
import { Counter } from "../components/Counter";
import { LineChart } from "../components/LineChart";
import { BarChart } from "../components/BarChart";
import { LockIcon, GasPumpIcon, Corner } from "../components/Icons";

export const Scene03Ekonomi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SceneFrame>
      <Corner position="tr" /><Corner position="bl" />

      {/* 0-150: PARADOKS */}
      {f < 150 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center" }}>
          <WordReveal text="PARADOKS" delay={0} per={5}
            highlight="PARADOKS" highlightColor={theme.colors.primary}
            style={{ fontFamily:theme.fonts.display, fontSize:260, letterSpacing:"-0.03em" }} />
          <Entrance delay={90} y={20}>
            <div style={{ fontSize:34, color:theme.colors.textDim, marginTop:20 }}>
              Di ruang ekonomi, ceritanya paradoks.
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 150-450: Rp18.400 + LINE CHART */}
      {f >= 150 && f < 450 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"row", gap:80 }}>
          <div>
            <div style={{ fontSize:26, color:theme.colors.textDim, letterSpacing:"0.4em",
              marginBottom:10 }}>DALAM RUPIAH</div>
            <Counter from={0} to={18400} delay={170} duration={70} prefix="Rp"
              style={{ fontFamily:theme.fonts.display, fontSize:220, color:theme.colors.danger,
                textShadow:`0 0 80px ${theme.colors.danger}88`, letterSpacing:"-0.03em" }} />
            <Entrance delay={300} y={20}>
              <div style={{ marginTop:10, fontFamily:theme.fonts.display, fontSize:36,
                color:theme.colors.danger, letterSpacing:"0.1em" }}>
                ◆ TERBURUK SEPANJANG SEJARAH
              </div>
            </Entrance>
          </div>
          <div>
            <LineChart progress={Math.min(1, (f-200)/200)} width={760} height={340} />
          </div>
        </AbsoluteFill>
      )}

      {/* 450-660: UNDERVALUED stamp */}
      {f >= 450 && f < 660 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", gap:30 }}>
          <Entrance delay={450} y={0} scale={2.5} config={theme.spring.bouncy}>
            <div style={{ border:`8px solid ${theme.colors.success}`,
              padding:"24px 80px", borderRadius:12, transform:"rotate(-6deg)",
              fontFamily:theme.fonts.display, fontSize:140,
              color:theme.colors.success, letterSpacing:"0.04em",
              textShadow:`0 0 50px ${theme.colors.success}66`,
              boxShadow:`0 0 40px ${theme.colors.success}44` }}>UNDERVALUED</div>
          </Entrance>
          <Entrance delay={520} y={20}>
            <div style={{ fontSize:32, color:theme.colors.textDim, textAlign:"center" }}>
              Bank Indonesia: nilai rupiah masih <span style={{ color:theme.colors.success }}>undervalued</span>
            </div>
          </Entrance>
        </AbsoluteFill>
      )}

      {/* 660-900: ADB + WB BAR CHART */}
      {f >= 660 && f < 900 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center", flexDirection:"column", gap:20 }}>
          <Entrance delay={660} y={30}>
            <div style={{ fontFamily:theme.fonts.display, fontSize:70, textAlign:"center" }}>
              ADB & BANK DUNIA <span style={{ color:theme.colors.success }}>REVISI NAIK</span>
            </div>
          </Entrance>
          <Entrance delay={690} y={20}>
            <div style={{ fontSize:24, color:theme.colors.textDim, letterSpacing:"0.3em" }}>
              PROYEKSI PERTUMBUHAN 2026
            </div>
          </Entrance>
          <BarChart progress={Math.min(1, (f-720)/120)} width={900} height={400}
            items={[
              { label:"ADB (lama)", from:5.2, to:5.2, color:theme.colors.textDim },
              { label:"ADB (baru)", from:5.2, to:5.4, color:theme.colors.accent },
              { label:"BANK DUNIA", from:0, to:5.3, color:theme.colors.success },
            ]} />
        </AbsoluteFill>
      )}

      {/* 900-1125: BBM TIDAK NAIK */}
      {f >= 900 && (
        <AbsoluteFill style={{ justifyContent:"center", alignItems:"center",
          flexDirection:"row", gap:80 }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:20 }}>
            <GasPumpIcon progress={Math.min(1, (f-900)/30)} size={180} />
            <LockIcon progress={Math.min(1, (f-950)/40)} size={140} />
          </div>
          <div>
            <Entrance delay={920} y={30}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:60, color:theme.colors.textDim }}>
                HARGA BBM SUBSIDI
              </div>
            </Entrance>
            <Entrance delay={960} y={50} scale={0.7} config={theme.spring.bouncy}>
              <div style={{ fontFamily:theme.fonts.display, fontSize:200, color:theme.colors.success,
                textShadow:`0 0 80px ${theme.colors.success}88`, letterSpacing:"-0.03em" }}>
                TIDAK NAIK
              </div>
            </Entrance>
            <Entrance delay={1030} y={20}>
              <div style={{ fontSize:28, color:theme.colors.textDim, marginTop:10, maxWidth:800 }}>
                Hingga akhir Desember 2026 · belum ada rencana kenaikan Pertalite 2027
              </div>
            </Entrance>
          </div>
        </AbsoluteFill>
      )}
    </SceneFrame>
  );
};
