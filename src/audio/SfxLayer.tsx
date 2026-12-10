import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { word, FPS } from "../lib/word";

type SfxCue = { frame: number; file: string; volume: number };

const cues: SfxCue[] = [];

const addWord = (text: string, file: string, volume: number, occurrence = 0) => {
  try {
    const { start } = word(text, occurrence);
    cues.push({ frame: start, file, volume });
  } catch {
    // Kata tidak ada di timing — skip
  }
};

const addFrame = (frame: number, file: string, volume: number) => {
  cues.push({ frame, file, volume });
};

// Transisi antar scene (whoosh halus)
[240, 470, 474, 792, 1113, 1461, 1665, 2049, 2277, 2634, 3156, 3588, 4212]
  .forEach((f) => addFrame(f, "whoosh.wav", 0.42));

// Kata kunci → SFX
addWord("rahasianya", "ding.wav", 0.32);
addWord("mengalir",   "rumble.wav", 0.24);
addWord("transmisi",  "thunk.wav", 0.45);
addWord("meledak",    "spark.wav", 0.42);
addWord("trafo",      "pop.wav",   0.35);
addWord("220",        "ding.wav",  0.36);
addWord("Pulau",      "ding.wav",  0.32);
addWord("Control",    "spark.wav", 0.32);
addWord("milidetik",  "tick.wav",  0.32);
addWord("saklar",     "thunk.wav", 0.42);
addWord("tinggal",    "ding.wav",  0.36);

// Tick kecil beruntun untuk counter kartu
addWord("500", "tick.wav", 0.30, 0);
addWord("500", "tick.wav", 0.30, 1);
addWord("150", "tick.wav", 0.30, 0);
addWord("20",  "tick.wav", 0.30, 0);

export const SFX_CUES = cues;

export const SfxLayer: React.FC = () => (
  <>
    {cues.map((cue, i) => (
      <Sequence
        key={i}
        from={cue.frame}
        durationInFrames={Math.ceil(FPS * 2)}
        layout="none"
      >
        <Audio
          src={staticFile(`audio/sfx/${cue.file}`)}
          volume={cue.volume}
        />
      </Sequence>
    ))}
  </>
);
