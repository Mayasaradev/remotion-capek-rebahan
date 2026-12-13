#!/usr/bin/env python3
"""Report VO metadata. Non-blocking: fails only if vo.wav missing."""
import json
import subprocess
import sys
from pathlib import Path

VO = Path("public/vo.wav")
OUT = Path("src/data/vo_meta.json")

def probe(path):
    try:
        r = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries",
             "format=duration,bit_rate:stream=sample_rate,channels",
             "-of", "json", str(path)],
            capture_output=True, text=True, timeout=15,
        )
        if r.returncode != 0:
            return None
        return json.loads(r.stdout)
    except (FileNotFoundError, subprocess.TimeoutExpired):
        return None

def main():
    if not VO.exists():
        print(f"ERROR: {VO} not found", file=sys.stderr)
        sys.exit(1)

    cues = json.loads(Path("src/data/cues.json").read_text())
    cue_end = max(c["end"] for c in cues)

    info = probe(VO)
    if info:
        dur = float(info["format"]["duration"])
        print(f"vo.wav duration (ffprobe): {dur:.3f}s")
        print(f"cues.json last end:        {cue_end:.3f}s")
        print(f"delta:                     {abs(dur - cue_end):.3f}s")
        if abs(dur - cue_end) > 1.0:
            print("WARN: VO duration and cue end differ by >1s", file=sys.stderr)
        OUT.write_text(json.dumps({
            "duration": dur,
            "bit_rate": info["format"].get("bit_rate"),
            "sample_rate": (info.get("streams") or [{}])[0].get("sample_rate"),
            "channels": (info.get("streams") or [{}])[0].get("channels"),
            "cue_end": cue_end,
        }, indent=2))
        print(f"wrote {OUT}")
    else:
        print("WARN: ffprobe unavailable — skipping (cues.json is still authoritative)")

if __name__ == "__main__":
    main()
