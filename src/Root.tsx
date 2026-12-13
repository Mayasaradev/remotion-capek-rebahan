import React from "react";
import { Composition, AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
import { Test } from "./scenes/Test";
import { Harness } from "./scenes/Harness";
import { GridPaper } from "./components";
import { FPS, WIDTH, HEIGHT, DURATION, AUDIO_START_FRAME } from "./constants";
import { SHEET, DURATION_FRAMES } from "./scenes/timeline";
import { SHOT_COMPONENTS } from "./shots";
import { theme } from "./theme";

const IdroidFilm: React.FC = () => (
  <AbsoluteFill style={{ background: theme.colors.paper }}>
    <GridPaper />

    {/* vo.wav has 0.42s leading silence; skip it so frame 0 == cue 1 audible. */}
    <Audio src={staticFile("vo.wav")} startFrom={AUDIO_START_FRAME} />
    <Audio src={staticFile("audio/mix.wav")} volume={0.35} />

    {SHEET.scenes.flatMap((scene) =>
      scene.shots.map((shot) => {
        const C = SHOT_COMPONENTS[shot.id];
        if (!C) {
          console.warn(`MISSING shot component: ${shot.id}`);
          return null;
        }
        return (
          <Sequence key={shot.id} from={shot.start} durationInFrames={shot.dur}>
            <C />
          </Sequence>
        );
      })
    )}
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Harness" component={Harness} durationInFrames={540} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Idroid" component={IdroidFilm} durationInFrames={DURATION_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
