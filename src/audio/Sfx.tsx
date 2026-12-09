// src/audio/Sfx.tsx
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

type Cue = { src: string; frame: number; volume?: number };

const counterTicks: Cue[] = Array.from({ length: 15 }, (_, i) => ({
  src: "tick.wav",
  frame: 663 + i * 6,
  volume: 0.2 + (i / 15) * 0.4,
}));

export const SFX_CUES: Cue[] = [
  // BEAT 1
  { src: "bass-hit.wav", frame: 5, volume: 0.9 },

  // BEAT 2
  { src: "whoosh.wav", frame: 97, volume: 0.4 },
  { src: "heartbeat.wav", frame: 195, volume: 0.35 },

  // BEAT 3
  { src: "notif-ping-1.wav", frame: 280, volume: 0.55 },
  { src: "notif-ping-2.wav", frame: 330, volume: 0.55 },
  { src: "notif-ping-3.wav", frame: 410, volume: 0.55 },
  { src: "riser-2s.wav", frame: 440, volume: 0.5 },
  { src: "bass-hit.wav", frame: 465, volume: 0.9 },

  // BEAT 4
  { src: "drain.wav", frame: 524, volume: 0.5 },
  { src: "bass-hit.wav", frame: 564, volume: 0.7 },
  { src: "sub-drop.wav", frame: 564, volume: 0.5 },

  // BEAT 5
  { src: "chime.wav", frame: 653, volume: 0.45 },
  ...counterTicks,
  { src: "bass-hit.wav", frame: 750, volume: 0.8 },
  { src: "bass-hit-big.wav", frame: 825, volume: 1.0 },
  { src: "whoosh.wav", frame: 892, volume: 0.6 },
  { src: "bass-hit.wav", frame: 908, volume: 0.55 },

  // BEAT 6
  { src: "whoosh.wav", frame: 1056, volume: 0.5 },
  { src: "chime.wav", frame: 1104, volume: 0.4 },
  { src: "bass-hit-big.wav", frame: 1143, volume: 1.0 },
  { src: "sub-drop.wav", frame: 1143, volume: 0.75 },

  // BEAT 7
  { src: "bass-hit.wav", frame: 1172, volume: 0.8 },
  { src: "zap.wav", frame: 1204, volume: 0.5 },
  { src: "bass-hit.wav", frame: 1230, volume: 0.7 },
  { src: "tick.wav", frame: 1262, volume: 0.35 },
  { src: "bass-hit.wav", frame: 1266, volume: 0.7 },
  { src: "glitch.wav", frame: 1290, volume: 0.5 },

  // BEAT 8
  { src: "bass-hit.wav", frame: 1330, volume: 0.7 },
  { src: "error-buzz.wav", frame: 1354, volume: 0.5 },
  { src: "ding-c.wav", frame: 1442, volume: 0.55 },
  { src: "ding-e.wav", frame: 1506, volume: 0.55 },
  { src: "ding-g.wav", frame: 1554, volume: 0.55 },

  // BEAT 9
  { src: "chime.wav", frame: 1712, volume: 0.35 },
  { src: "chime.wav", frame: 1738, volume: 0.4 },

  // BEAT 10
  { src: "bass-hit.wav", frame: 1804, volume: 0.6 },
  { src: "bass-hit.wav", frame: 1902, volume: 0.7 },
  { src: "bass-hit-big.wav", frame: 2012, volume: 1.0 },
  { src: "sub-drop.wav", frame: 2012, volume: 0.65 },
  { src: "pop.wav", frame: 2013, volume: 0.55 },
];

export const SfxTrack: React.FC = () => (
  <>
    {SFX_CUES.map((cue, i) => (
      <Sequence key={i} from={cue.frame}>
        <Audio src={staticFile(`sfx/${cue.src}`)} volume={cue.volume ?? 1} />
      </Sequence>
    ))}
  </>
);
