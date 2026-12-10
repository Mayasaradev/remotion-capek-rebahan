import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS, FONT, LAYOUT } from "../style/tokens";
import { WORDS, FPS } from "../lib/word";

export const Caption: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / FPS;

  // Cari phrase aktif
  let currentPh = -1;
  for (const w of WORDS) {
    if (w.t0 <= t && w.t1 > t) {
      currentPh = w.ph;
      break;
    }
  }
  // Jika di jeda antar phrase, tetap tampilkan phrase terakhir sebentar
  if (currentPh < 0) {
    let lastT1 = -1;
    for (const w of WORDS) {
      if (w.t1 <= t && w.t1 > lastT1) {
        lastT1 = w.t1;
        currentPh = w.ph;
      }
    }
    if (currentPh < 0 || t - lastT1 > 0.35) return null;
  }

  const phraseWords = WORDS.filter((w) => w.ph === currentPh);

  return (
    <div
      style={{
        position: "absolute",
        top: LAYOUT.caption.top,
        height: LAYOUT.caption.height,
        left: 60,
        right: 60,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px 14px",
        fontFamily: FONT.family,
        fontSize: FONT.size.caption,
        fontWeight: FONT.weights.bold,
        lineHeight: 1.2,
        textAlign: "center",
      }}
    >
      {phraseWords.map((w, i) => {
        let color: string;
        if (t < w.t0) color = COLORS.muted;
        else if (t < w.t1) color = COLORS.orange;
        else color = COLORS.ink;
        return (
          <span key={i} style={{ color }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};
