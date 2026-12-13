import cues from "./data/cues.json";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const BPM = 100;
export const FRAMES_PER_BEAT = 18;
export const FRAMES_PER_BAR = 72;

export const TAIL_SECONDS = 2.0;
// skip leading silence of vo.wav: cue[0].start (original) was 0.42s = 13 frames
export const AUDIO_START_FRAME = 13;

const lastCueEnd = Math.max(...cues.map((c) => c.end));
export const VO_DURATION_SEC = lastCueEnd;
export const DURATION = Math.ceil((lastCueEnd + TAIL_SECONDS) * FPS);
