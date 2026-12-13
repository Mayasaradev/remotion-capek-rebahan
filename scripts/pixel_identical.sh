#!/usr/bin/env bash
# Compare two PNGs by decoded RGB pixels (not bytes). Exit 0 if identical.
set -u
a="$1"; b="$2"
if [ ! -f "$a" ] || [ ! -f "$b" ]; then
  echo "MISSING: $a or $b"
  exit 2
fi
# strip metadata → raw RGB24 → sha256
ha=$(ffmpeg -v error -i "$a" -f rawvideo -pix_fmt rgb24 - 2>/dev/null | sha256sum | cut -d' ' -f1)
hb=$(ffmpeg -v error -i "$b" -f rawvideo -pix_fmt rgb24 - 2>/dev/null | sha256sum | cut -d' ' -f1)
if [ "$ha" = "$hb" ]; then
  echo "IDENTICAL $a == $b ($ha)"
  exit 0
else
  # diagnostic: psnr
  psnr=$(ffmpeg -v error -i "$a" -i "$b" -lavfi psnr -f null - 2>&1 | grep -oP 'average:\K\S+' | head -1)
  echo "DIFFERS   $a != $b  psnr=$psnr"
  exit 1
fi
