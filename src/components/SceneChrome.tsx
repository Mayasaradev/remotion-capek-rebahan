import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { SUBS, SFX_MANIFEST, SCENE_DUR } from "../timings";

export const SceneChrome: React.FC<{
  sceneStart: number;
  sceneNum: string;
  sceneLabel: string;
  sceneColor: string;
  totalBeats: number;
  beatFrames: readonly number[];
}> = ({ sceneStart, sceneNum, sceneLabel, sceneColor, totalBeats, beatFrames }) => {
  const f = useCurrentFrame();
  const dur = SCENE_DUR.hook; // placeholder, we compute per-scene below via prop
  const abs = sceneStart + f;

  // Progress (0..1)
  const progress = Math.min(1, f / Math.max(1, SCENE_DUR[sceneKey(sceneStart)]));

  // Active subtitle
  const sub = SUBS.find(s => abs >= s.from && abs <= s.to);

  // Current beat index
  const beatIdx = beatFrames.reduce((acc, b, i) => (f >= b ? i : acc), 0);

  // Beat flash — SFX fires within [f-2, f+4]
  const beatFramesSet = useMemo(() => new Set(SFX_MANIFEST.map(s => s.at)), []);
  const nearBeat = beatFramesSet.has(abs) || beatFramesSet.has(abs - 1) || beatFramesSet.has(abs - 2) || beatFramesSet.has(abs - 3);
  const flashT = nearBeat ? 1 : 0;

  // Timecode
  const totalSec = abs / 30;
  const mm = Math.floor(totalSec / 60).toString().padStart(2, "0");
  const ss = Math.floor(totalSec % 60).toString().padStart(2, "0");
  const cs = Math.floor((totalSec * 100) % 100).toString().padStart(2, "0");

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>

      {/* ── TOP BAR ── */}
      <div style={{ position: "absolute", top: 60, left: 60, right: 60,
        display: "flex", justifyContent: "space-between", alignItems: "stretch", gap: 12 }}>
        {/* Scene chip */}
        <div style={{ background: sceneColor, border: "4px solid #0A0A0A",
          boxShadow: "6px 6px 0 #0A0A0A", padding: "8px 16px",
          fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
          letterSpacing: "0.12em", textTransform: "uppercase" }}>
          [{sceneNum}] {sceneLabel}
        </div>
        {/* Progress bar */}
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <div style={{ flex: 1, height: 12, background: "#FFF",
            border: "3px solid #0A0A0A", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0,
              width: `${progress * 100}%`, background: sceneColor }} />
          </div>
        </div>
        {/* Timecode */}
        <div style={{ background: "#FFF", border: "4px solid #0A0A0A",
          boxShadow: "6px 6px 0 #0A0A0A", padding: "8px 12px",
          fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700,
          letterSpacing: "0.08em" }}>
          {mm}:{ss}.{cs}
        </div>
      </div>

      {/* ── RIGHT RAIL: beats ── */}
      <div style={{ position: "absolute", right: 24, top: "50%",
        transform: "translateY(-50%)", display: "flex",
        flexDirection: "column", gap: 14 }}>
        {Array.from({ length: totalBeats }).map((_, i) => {
          const active = i === beatIdx;
          return <div key={i} style={{
            width: active ? 26 : 14, height: active ? 26 : 14,
            background: active ? sceneColor : "#FFF",
            border: "3px solid #0A0A0A",
            boxShadow: active ? "3px 3px 0 #0A0A0A" : "2px 2px 0 #0A0A0A",
            transition: "none",
            marginLeft: "auto",
          }} />;
        })}
      </div>

      {/* ── BOTTOM: subtitle strip + page ── */}
      <div style={{ position: "absolute", bottom: 60, left: 60, right: 60,
        display: "flex", gap: 12, alignItems: "stretch" }}>
        <div style={{ flex: 1, background: "#0A0A0A",
          border: "4px solid #0A0A0A", boxShadow: "6px 6px 0 #0A0A0A",
          padding: "14px 20px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ background: sceneColor, color: "#0A0A0A",
            fontFamily: theme.fonts.mono, fontSize: 14, fontWeight: 700,
            letterSpacing: "0.15em", padding: "4px 10px", whiteSpace: "nowrap" }}>
            VO ▸
          </div>
          <div style={{ fontFamily: theme.fonts.mono, fontSize: 18, fontWeight: 700,
            color: "#F5F2E8", letterSpacing: "0.02em", lineHeight: 1.3,
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {sub ? sub.text : "…"}
          </div>
        </div>
        <div style={{ background: sceneColor, border: "4px solid #0A0A0A",
          boxShadow: "6px 6px 0 #0A0A0A", padding: "14px 18px",
          fontFamily: theme.fonts.mono, fontSize: 20, fontWeight: 700,
          letterSpacing: "0.1em", whiteSpace: "nowrap" }}>
          {beatIdx + 1}/{totalBeats}
        </div>
      </div>

      {/* ── BEAT FLASH (edge pulse) ── */}
      {flashT > 0 && (
        <>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8,
            background: sceneColor, opacity: 0.85 }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8,
            background: sceneColor, opacity: 0.85 }} />
        </>
      )}
    </AbsoluteFill>
  );
};

// helper (map start frame → duration)
function sceneKey(start: number): keyof typeof SCENE_DUR {
  if (start === 0) return "hook";
  if (start === 450) return "politik";
  if (start === 1290) return "ekonomi";
  if (start === 2415) return "teknologi";
  if (start === 3150) return "sport";
  return "closing";
}
