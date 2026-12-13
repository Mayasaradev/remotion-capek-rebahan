import React from "react";
import { Composition, AbsoluteFill, Sequence } from "remotion";
import { Test } from "./scenes/Test";
import { Harness } from "./scenes/Harness";
import { Hook } from "./scenes/Hook";
import { Reveal } from "./scenes/Reveal";
import { What } from "./scenes/What";
import { LayerIntro } from "./scenes/LayerIntro";
import { Icolonel } from "./scenes/Icolonel";
import { Process } from "./scenes/Process";
import { Problem } from "./scenes/Problem";
import { MetalVulkan } from "./scenes/MetalVulkan";
import { Bridge } from "./scenes/Bridge";
import { GridPaper, Placeholder } from "./components";
import { FPS, WIDTH, HEIGHT } from "./constants";
import { SCENE, DURATION_FRAMES } from "./scenes/timeline";
import { theme } from "./theme";

const SCENES = [
  { key: "HOOK", comp: Hook },
  { key: "REVEAL", comp: Reveal },
  { key: "WHAT", comp: What },
  { key: "LAYER_INTRO", comp: LayerIntro },
  { key: "ICOLONEL", comp: Icolonel },
  { key: "PROCESS", comp: Process },
  { key: "PROBLEM", comp: Problem },
  { key: "METAL_VULKAN", comp: MetalVulkan },
  { key: "BRIDGE", comp: Bridge },
] as const;

const IdroidFilm: React.FC = () => (
  <AbsoluteFill style={{ background: theme.colors.paper }}>
    <GridPaper />
    {SCENES.map(({ key, comp: C }) => {
      const s = SCENE[key];
      return (
        <Sequence key={key} from={s.start} durationInFrames={s.end - s.start}>
          <C />
        </Sequence>
      );
    })}
    <Sequence from={SCENE.QUESTION.start} durationInFrames={DURATION_FRAMES - SCENE.QUESTION.start}>
      <Placeholder text="batch C · stage 7" />
    </Sequence>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Harness" component={Harness} durationInFrames={540} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Idroid" component={IdroidFilm} durationInFrames={DURATION_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
