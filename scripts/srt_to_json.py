#!/usr/bin/env python3
"""Parse public/vo.srt → src/data/cues.json."""
import json
import re
import sys
from pathlib import Path

SRT_PATH = Path("public/vo.srt")
OUT_PATH = Path("src/data/cues.json")

TIMING = re.compile(
    r"(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)"
)
WATERMARK = re.compile(r"^\(Disalin oleh TurboScribe[^)]*\)\s*")

def to_seconds(h, m, s, ms):
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0

def parse(text: str):
    text = text.replace("\r\n", "\n").replace("\r", "\n").strip()
    blocks = re.split(r"\n\s*\n", text)
    cues = []
    for block in blocks:
        lines = [l.rstrip() for l in block.split("\n") if l.strip()]
        if not lines:
            continue
        timing_line = None
        timing_idx = -1
        for i, ln in enumerate(lines):
            if TIMING.match(ln.strip()):
                timing_line = ln
                timing_idx = i
                break
        if timing_line is None:
            continue
        m = TIMING.match(timing_line.strip())
        start = to_seconds(*m.group(1, 2, 3, 4))
        end = to_seconds(*m.group(5, 6, 7, 8))
        body = " ".join(lines[timing_idx + 1:]).strip()
        body = WATERMARK.sub("", body)
        body = re.sub(r"<[^>]+>", "", body)  # strip <i> etc
        cues.append({
            "id": len(cues) + 1,
            "start": round(start, 3),
            "end": round(end, 3),
            "dur": round(end - start, 3),
            "text": body,
        })
    return cues

def main():
    if not SRT_PATH.exists():
        print(f"ERROR: {SRT_PATH} not found", file=sys.stderr)
        sys.exit(1)
    cues = parse(SRT_PATH.read_text(encoding="utf-8"))
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(cues, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Parsed {len(cues)} cues → {OUT_PATH}")
    print(f"First cue: {cues[0]['start']:.3f}s → {cues[0]['end']:.3f}s")
    print(f"Last cue:  {cues[-1]['start']:.3f}s → {cues[-1]['end']:.3f}s")
    print(f"Total narrative: {cues[-1]['end'] - cues[0]['start']:.2f}s")
    if len(cues) != 56:
        print(f"WARN: expected 56 cues, got {len(cues)}", file=sys.stderr)

if __name__ == "__main__":
    main()
