import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";

// ---------- Beats ----------
import { Beat1 } from "./beats/Beat1";
import { Beat2 } from "./beats/Beat2";
import { Beat3 } from "./beats/Beat3";
import { Beat4 } from "./beats/Beat4";
import { Beat5 } from "./beats/Beat5";
import { Beat6 } from "./beats/Beat6";
import { Beat7 } from "./beats/Beat7";
import { Beat8 } from "./beats/Beat8";
import { Beat9 } from "./beats/Beat9";
import { Beat10 } from "./beats/Beat10";

// ---------- Audio / SFX ----------
import { SfxTrack } from "./audio/Sfx";

// ---------- Theme ----------
import { COLORS } from "./theme";

/**
 * CAPEK REBAHAN — 2025 frame @ 30fps = 67.5 detik
 *
 * ┌─────────────────────────────────────────────────────────┐
 * │  AUDIO STACK (urutan penting — jangan diubah)           │
 * │  1. VO       volume 1.00  ← prioritas utama             │
 * │  2. Music    volume 0.15  ← di bawah VO (opsional)      │
 * │  3. SFX      volume ×cue  ← per-cue di Sfx.tsx          │
 * └─────────────────────────────────────────────────────────┘
 *
 * Timeline anchor ke SRT `01.txt`:
 *   Beat 1  :    5 →  97   (00:00.18 – 00:03.22)  hook + rebahan
 *   Beat 2  :   97 → 257   (00:03.22 – 00:08.58)  otak vs lari 5 km
 *   Beat 3  :  257 → 524   (00:09.34 – 00:17.46)  montase notifikasi
 *   Beat 4  :  524 → 619   (00:17.46 – 00:20.64)  decision fatigue
 *   Beat 5  :  643 → 924   (00:21.42 – 00:30.78)  35.000 keputusan
 *   Beat 6  :  944 → 1172  (00:31.46 – 00:38.42)  bahan bakar sama
 *   Beat 7  : 1172 → 1311  (00:39.06 – 00:43.70)  sore hari
 *   Beat 8  : 1330 → 1606  (00:44.34 – 00:53.52)  solusi checklist
 *   Beat 9  : 1606 → 1784  (00:53.52 – 00:59.46)  produktif
 *   Beat 10 : 1804 → 2025  (01:00.14 – 01:07.52)  closing question
 */
export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      {/* ============================================================
          AUDIO TRACKS
          ============================================================ */}

      {/* ─── VO (voice-over) — WAJIB ───
          File: public/01.mp3
          Durasi: 67.5 detik (2025 frame @ 30fps)
          Kalau file belum ada → render error. Siapkan dulu sebelum render.
      */}
      <Audio src={staticFile("01.wav")} volume={1} />

      {/* ─── Music bed (OPSIONAL) — uncomment kalau sudah ada ───
          File: public/music/bed.mp3
          Volume 0.15 = di bawah VO tapi masih terasa
          Kalau tidak ada music, biarkan di-comment.
      */}
      {/* <Audio src={staticFile('music/bed.mp3')} volume={0.15} /> */}

      {/* ─── SFX — semua cue di src/audio/Sfx.tsx ───
          Pastikan semua file .wav ada di public/sfx/
          Daftar 20 file yang dibutuhkan ada di dalam Sfx.tsx.
      */}
      <SfxTrack />

      {/* ============================================================
          VISUAL BEATS — 10 segments, urut kronologis
          ============================================================ */}

      {/* 1 — HOOK: rebahan + "CAPEK?" */}
      <Sequence from={5} durationInFrames={92}>
        <Beat1 />
      </Sequence>

      {/* 2 — "BUKAN MALAS" + otak vs lari 5 km */}
      <Sequence from={97} durationInFrames={160}>
        <Beat2 />
      </Sequence>

      {/* 3 — MONTASE NOTIFIKASI (BUKA / BALAS / LIKE) */}
      <Sequence from={257} durationInFrames={267}>
        <Beat3 />
      </Sequence>

      {/* 4 — ENERGY DRAIN + "DECISION FATIGUE" */}
      <Sequence from={524} durationInFrames={95}>
        <Beat4 />
      </Sequence>

      {/* 5 — STANFORD + COUNTER 35.000 + "SEBAGIAN BESAR TAK SADAR" */}
      <Sequence from={643} durationInFrames={281}>
        <Beat5 />
      </Sequence>

      {/* 6 — BAJU vs MASA DEPAN + "SAMA" punch */}
      <Sequence from={944} durationInFrames={228}>
        <Beat6 />
      </Sequence>

      {/* 7 — SORE HARI: EMOSI → FOKUS? → MANIS-MANIS */}
      <Sequence from={1172} durationInFrames={139}>
        <Beat7 />
      </Sequence>

      {/* 8 — SOLUSI: ❌ tidur lebih lama + checklist 3 item */}
      <Sequence from={1330} durationInFrames={276}>
        <Beat8 />
      </Sequence>

      {/* 9 — PRODUKTIF: siluet tenang + "untuk apa" */}
      <Sequence from={1606} durationInFrames={178}>
        <Beat9 />
      </Sequence>

      {/* 10 — CLOSING: "AKU CAPEK" → dua opsi → "HAL KECIL?" → CTA */}
      <Sequence from={1804} durationInFrames={221}>
        <Beat10 />
      </Sequence>
    </AbsoluteFill>
  );
};
