import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SFX_MANIFEST } from "./timings";

export const AudioLayer: React.FC = () => (
  <>
    {/* VOICEOVER */}
    <Audio src={staticFile("vo/narration.wav")} volume={1.0} />

    {/* SFX — semua dari manifest */}
    {SFX_MANIFEST.map((ev, i) => (
      <Sequence key={i} from={Math.max(0, ev.at - 2)}>
        <Audio src={staticFile(`sfx/${ev.sfx}.wav`)} volume={ev.vol ?? 0.65} />
      </Sequence>
    ))}
  </>
);
