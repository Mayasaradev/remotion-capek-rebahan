import cues from "./data/cues.json";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Ambient metronome — semua cut snap ke grid ini di Tahap 4+
export const BPM = 100;
export const FRAMES_PER_BEAT = Math.round((FPS * 60) / BPM); // 18
export const FRAMES_PER_BAR = FRAMES_PER_BEAT * 4;           // 72

// Tail setelah cue terakhir: ruang untuk ending card + release musik
export const TAIL_SECONDS = 2.0;

const lastCueEnd = Math.max(...cues.map((c) => c.end));
export const VO_DURATION_SEC = lastCueEnd;
export const DURATION = Math.ceil((lastCueEnd + TAIL_SECONDS) * FPS);
