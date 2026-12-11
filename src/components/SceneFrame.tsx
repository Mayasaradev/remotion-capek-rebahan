import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
import { BgMesh } from "./BgMesh";
import { Grain } from "./Grain";
import { SceneChrome } from "./SceneChrome";
import { SCENE_START, BEATS } from "../timings";

type SceneKey = keyof typeof SCENE_START;

export const SceneFrame: React.FC<{
  scene: SceneKey;
  sceneNum: string;
  sceneLabel: string;
  sceneColor: string;
  children: React.ReactNode;
}> = ({ scene, sceneNum, sceneLabel, sceneColor, children }) => {
  const beats = BEATS[scene];
  return (
    <AbsoluteFill style={{ background: theme.colors.bg,
      fontFamily: theme.fonts.body, color: theme.colors.ink }}>
      <BgMesh />
      <AbsoluteFill style={{ padding: "220px 70px 200px 70px" }}>
        {children}
      </AbsoluteFill>
      <SceneChrome
        sceneStart={SCENE_START[scene]}
        sceneNum={sceneNum}
        sceneLabel={sceneLabel}
        sceneColor={sceneColor}
        totalBeats={beats.length}
        beatFrames={beats}
      />
      <Grain />
    </AbsoluteFill>
  );
};
