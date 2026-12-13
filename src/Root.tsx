import React from "react";
import { Composition, AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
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
import { Question } from "./scenes/Question";
import { Limits } from "./scenes/Limits";
import { Caveat } from "./scenes/Caveat";
import { Meaning } from "./scenes/Meaning";
import { Engineering } from "./scenes/Engineering";
import { Closing } from "./scenes/Closing";
import { GridPaper } from "./components";
import { FPS, WIDTH, HEIGHT, VO_DURATION_SEC } from "./constants";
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
  { key: "QUESTION", comp: Question },
  { key: "LIMITS", comp: Limits },
  { key: "CAVEAT", comp: Caveat },
  { key: "MEANING", comp: Meaning },
  { key: "ENGINEERING", comp: Engineering },
  { key: "CLOSING", comp: Closing },
] as const;

const IdroidFilm: React.FC = () => (
  <AbsoluteFill style={{ background: theme.colors.paper }}>
    <GridPaper />

    {/* Audio stack — ducking by static levels:
        VO at 1.0, ambient+SFX bed at 0.35 (= ~-9 dB).
        Ambient in mix.wav already at 0.30 gain → effective 0.10 under VO (~-20 dB).
        SFX peaks at 0.7 in mix.wav → effective 0.245 → reads above bed, below VO. */}
    <Audio src={staticFile("vo.wav")} volume={1.0} />
    <Audio src={staticFile("audio/mix.wav")} volume={0.35} />

    {SCENES.map(({ key, comp: C }) => {
      const s = SCENE[key];
      return (
        <Sequence key={key} from={s.start} durationInFrames={s.end - s.start}>
          <C />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Harness" component={Harness} durationInFrames={540} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Idroid" component={IdroidFilm} durationInFrames={DURATION_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
