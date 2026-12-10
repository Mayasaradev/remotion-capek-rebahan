import timingJson from "../data/timing.json";

export type Word = { w: string; t0: number; t1: number; k: boolean; ph: number };

export const FPS = 30;
export const WORDS = timingJson as Word[];

// Buang SEMUA karakter non-alfanumerik (termasuk titik, koma, tanda tanya).
// Konsisten dengan is_kw() di Python. Angka 500.000 → 500000, "detik." → "detik".
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export const word = (text: string, occurrence = 0) => {
  const target = norm(text);
  let count = 0;
  for (const w of WORDS) {
    if (norm(w.w) === target) {
      if (count === occurrence) {
        return {
          start: Math.round(w.t0 * FPS),
          end:   Math.round(w.t1 * FPS),
          t0: w.t0,
          t1: w.t1,
        };
      }
      count++;
    }
  }
  throw new Error(`word not found: "${text}" occ ${occurrence}`);
};

export const seconds = (frame: number) => frame / FPS;
