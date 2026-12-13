import { Composition } from "remotion";
import { Test } from "./scenes/Test";
import { FPS, WIDTH, HEIGHT, DURATION } from "./constants";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Idroid" component={Test} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
