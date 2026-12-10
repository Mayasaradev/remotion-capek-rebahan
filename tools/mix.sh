#!/usr/bin/env bash
# Mix: video+SFX (dari Remotion) + voiceover + ambient music (ducked) -> final
set -euo pipefail

VIDEO="out/video.mp4"
VOICE=""
if [ -f "public/audio/voiceover.wav" ]; then
  VOICE="public/audio/voiceover.wav"
elif [ -f "public/audio/voiceover.mp3" ]; then
  VOICE="public/audio/voiceover.mp3"
fi
MUSIC="public/audio/music/ambient.wav"
OUT="out/video_final.mp4"

if [ ! -f "$VIDEO" ]; then
  echo "❌ ERROR: $VIDEO tidak ditemukan. Render Remotion dulu." >&2
  exit 1
fi

if [ ! -f "$MUSIC" ]; then
  echo "❌ ERROR: $MUSIC tidak ditemukan. Jalankan tools/gen_music.py dulu." >&2
  exit 1
fi

if [ ! -f "$VOICE" ]; then
  echo "⚠️  WARNING: $VOICE tidak ada. Output = video+SFX saja (tanpa voice/music)."
  cp "$VIDEO" "$OUT"
  echo "✓ $OUT (tanpa voice)"
  exit 0
fi

echo "Mixing: $VIDEO + $VOICE + $MUSIC → $OUT"

ffmpeg -y \
  -i "$VIDEO" \
  -i "$VOICE" \
  -i "$MUSIC" \
  -filter_complex "
    [1:a]volume=1.0,apad[voice];
    [2:a]volume=0.22,afade=t=in:st=0:d=2,afade=t=out:st=164:d=4[music];
    [music][voice]sidechaincompress=threshold=0.04:ratio=8:attack=20:release=500[mduck];
    [0:a]volume=1.0[sfx];
    [voice][mduck][sfx]amix=inputs=3:duration=first:dropout_transition=0:normalize=0[mix];
    [mix]alimiter=limit=0.93:level=false[out]
  " \
  -map 0:v -map "[out]" \
  -c:v copy -c:a aac -b:a 192k -ar 48000 \
  -shortest \
  "$OUT"

echo "✓ $OUT"
ls -lh "$OUT"
