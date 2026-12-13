import React from "react";
import { Composition, AbsoluteFill, Sequence } from "remotion";
import { Test } from "./scenes/Test";
import { Harness } from "./scenes/Harness";
import { Hook } from "./scenes/Hook";
import { Reveal } from "./scenes/Reveal";
import { What } from "./scenes/What";
import { GridPaper, Placeholder } from "./components";
import { FPS, WIDTH, HEIGHT } from "./constants";
import { SCENE, DURATION_FRAMES } from "./scenes/timeline";
import { theme } from "./theme";

const IdroidFilm: React.FC = () => (
  <AbsoluteFill style={{ background: theme.colors.paper }}>
    <GridPaper />
    <Sequence from={SCENE.HOOK.start} durationInFrames={SCENE.HOOK.end - SCENE.HOOK.start}>
      <Hook />
    </Sequence>
    <Sequence from={SCENE.REVEAL.start} durationInFrames={SCENE.REVEAL.end - SCENE.REVEAL.start}>
      <Reveal />
    </Sequence>
    <Sequence from={SCENE.WHAT.start} durationInFrames={SCENE.WHAT.end - SCENE.WHAT.start}>
      <What />
    </Sequence>
    <Sequence from={SCENE.LAYER_INTRO.start} durationInFrames={DURATION_FRAMES - SCENE.LAYER_INTRO.start}>
      <Placeholder text="batch B + C · stage 6" />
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
