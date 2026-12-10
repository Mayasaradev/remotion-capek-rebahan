# Electricity Explainer — Remotion

Explainer video vertikal (~2:45) menjelaskan perjalanan listrik antar negara/pulau.

## Status
- Tahap 1 ✅ — Fondasi data + engine 3D + timing.json
- Tahap 2 — UI Layer + Scene 01 (Hook)
- Tahap 3 — Scene 02–07
- Tahap 4 — Scene 08–13
- Tahap 5 — Audio + Mix + Delivery

## Requirements
- Node.js LTS
- Python 3.10+
- ffmpeg (untuk Tahap 5)
- Remotion rendering (Chromium — otomatis saat pertama render)

## Commands
npm install                # install deps
python3 tools/srt_to_timing.py   # regenerate timing.json dari SRT + script.txt
npm run studio             # buka Remotion Studio (preview)
npm run still              # render 1 still
npm run render             # render MP4 penuh

## Struktur
- `src/data/script.txt` — naskah final (VO recorder baca dari sini)
- `src/data/subtitles.srt` — SRT asli (referensi timing per phrase)
- `src/data/timing.json` — word-level timing (auto-generated)
- `src/data/claims.md` — tabel klaim + sumber + confidence
- `src/data/storyboard.json` — 13 scene plan
- `src/engine/` — custom low-poly projector (tanpa GPU)
- `src/style/tokens.ts` — palet, tipografi, easing

## Render di GitHub Actions

Workflow: `.github/workflows/render.yml`

Pipeline lengkap:
1. `python3 tools/gen_sfx.py` — buat 8 SFX
2. `python3 tools/gen_music.py` — buat ambient 168 s
3. `npm install`
4. `npx remotion render ... out/video.mp4` — video + SFX baked in
5. `bash tools/mix.sh` — mux voice + music (ducked) → `out/video_final.mp4`
6. Upload artifact `video-final-<runid>`

**Sebelum trigger:**
- Pastikan `public/audio/voiceover.mp3` sudah di-commit
- Pastikan `src/data/timing.json` sudah di-commit (auto di-generate di Tahap 1)
- Voice harus berdurasi ~165.68 s (sesuai SRT)

**Kalau tidak ada voice:** mix.sh akan tetap output `out/video_final.mp4` = `video.mp4` (tanpa voice/music). Aman.

**Kalau render timeout** (>5 jam): pecah render jadi 2 chunk
```bash
npx remotion render ... out/part1.mp4 --frames=0-2499
npx remotion render ... out/part2.mp4 --frames=2500-4970
echo "file 'part1.mp4'" > out/list.txt
echo "file 'part2.mp4'" >> out/list.txt
ffmpeg -f concat -safe 0 -i out/list.txt -c copy out/video.mp4
Lalu lanjut ke mix.sh seperti biasa.
