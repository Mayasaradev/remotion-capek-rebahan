import raw from "../data/beatsheet.json";

export type Payoff =
  | "hard-cut"
  | "lime-arrival"
  | "copy-shift"
  | "scale-jump"
  | "invert"
  | "counter-jump";

export type Shot = {
  id: string;
  start: number;
  dur: number;
  payoff: Payoff;
  content: string;
};

export type Scene = {
  id: string;
  start: number;
  end: number;
  shots: Shot[];
};

export type Still = { start: number; end: number; note: string };

type Sheet = {
  version: number;
  fps: number;
  framesPerBeat: number;
  framesPerBar: number;
  durationInFrames: number;
  scenes: Scene[];
  stills: Still[];
};

const sheet = raw as Sheet;

export const SHEET = sheet;
export const SCENE: Record<string, Scene> = Object.fromEntries(
  sheet.scenes.map((s) => [s.id, s])
);
export const SCENE_LIST: Scene[] = sheet.scenes;
export const SHOT: Record<string, Shot> = Object.fromEntries(
  sheet.scenes.flatMap((s) => s.shots.map((sh) => [sh.id, sh]))
);
export const STILLS: Still[] = sheet.stills;
export const DURATION_FRAMES = sheet.durationInFrames;
export const FPB = sheet.framesPerBeat;
export const FPBAR = sheet.framesPerBar;

export function sceneAt(frame: number): Scene | null {
  for (const s of sheet.scenes) {
    if (frame >= s.start && frame < s.end) return s;
  }
  return null;
}

export function shotAt(frame: number): Shot | null {
  const s = sceneAt(frame);
  if (!s) return null;
  for (const sh of s.shots) {
    if (frame >= sh.start && frame < sh.start + sh.dur) return sh;
  }
  return null;
}

export function isStill(frame: number): boolean {
  return sheet.stills.some((w) => frame >= w.start && frame < w.end);
}

export function stillsFrames(): number {
  return sheet.stills.reduce((sum, w) => sum + (w.end - w.start), 0);
}
