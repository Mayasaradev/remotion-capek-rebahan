import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { FPS, WIDTH, HEIGHT } from "./theme";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CapekRebahan"
    component={Video}
    durationInFrames={2025} // 67.5s × 30fps — sesuai durasi audio
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
