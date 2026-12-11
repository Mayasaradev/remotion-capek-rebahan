import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
import { BgMesh } from "./BgMesh";
import { Grain } from "./Grain";

export const SceneFrame: React.FC<{
  sceneNum: string;
  sceneLabel: string;
  sceneColor: string;
  footer?: string;
  children: React.ReactNode;
}> = ({ sceneNum, sceneLabel, sceneColor, footer = "WEEKLY RECAP · DES 2026", children }) => (
  <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.body, color: theme.colors.ink }}>
    <BgMesh />

    {/* Top bar editorial */}
    <div style={{ position: "absolute", top: 110, left: 60, right: 80,
      display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{
        background: sceneColor, border: "4px solid #0A0A0A", boxShadow: "6px 6px 0 #0A0A0A",
        fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
        letterSpacing: "0.1em", padding: "8px 16px", textTransform: "uppercase",
      }}>{sceneNum}</div>
      <div style={{
        background: "#FFF", border: "4px solid #0A0A0A", boxShadow: "6px 6px 0 #0A0A0A",
        fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
        letterSpacing: "0.2em", padding: "8px 16px", textTransform: "uppercase",
      }}>{sceneLabel}</div>
    </div>

    {/* Content */}
    <AbsoluteFill style={{ padding: "260px 60px 240px 60px" }}>{children}</AbsoluteFill>

    {/* Bottom bar */}
    <div style={{ position: "absolute", bottom: 100, left: 60, right: 60,
      paddingTop: 12, borderTop: "4px solid #0A0A0A",
      display: "flex", justifyContent: "space-between",
      fontFamily: theme.fonts.mono, fontSize: 14, fontWeight: 700,
      letterSpacing: "0.15em", textTransform: "uppercase" }}>
      <div>{footer}</div>
      <div>●</div>
    </div>

    <Grain />
  </AbsoluteFill>
);
