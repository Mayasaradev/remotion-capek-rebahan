import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
import { BgMesh } from "./BgMesh";
import { Grade } from "./Grade";
import { Grain } from "./Grain";
import { Vignette } from "./Vignette";
export const SceneFrame: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => (
  <AbsoluteFill style={{ background: bg ?? theme.colors.bg, fontFamily: theme.fonts.body,
    color: theme.colors.text }}>
    <BgMesh />
    <AbsoluteFill style={{ padding: "240px 70px" }}>{children}</AbsoluteFill>
    <Grade /><Grain /><Vignette />
  </AbsoluteFill>
);
