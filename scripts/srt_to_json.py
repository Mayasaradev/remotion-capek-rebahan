#!/usr/bin/env python3
import json, re, sys
from pathlib import Path

SRT = Path("public/vo.srt")
OUT = Path("src/data/cues.json")
TIMING = re.compile(r"(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)")
WATERMARK = re.compile(r"^\(Disalin oleh TurboScribe[^)]*\)\s*")

def to_s(h,m,s,ms): return int(h)*3600+int(m)*60+int(s)+int(ms)/1000.0

def parse(text):
    text = text.replace("\r\n","\n").replace("\r","\n").strip()
    cues = []
    for block in re.split(r"\n\s*\n", text):
        lines = [l.rstrip() for l in block.split("\n") if l.strip()]
        if not lines: continue
        idx = -1
        for i,ln in enumerate(lines):
            if TIMING.match(ln.strip()): idx = i; break
        if idx < 0: continue
        m = TIMING.match(lines[idx].strip())
        start = to_s(*m.group(1,2,3,4))
        end = to_s(*m.group(5,6,7,8))
        body = " ".join(lines[idx+1:]).strip()
        body = WATERMARK.sub("", body)
        cues.append({"start":start,"end":end,"text":body})

    # Normalize: cue[0].start becomes 0
    shift = cues[0]["start"]
    for c in cues:
        c["start"] -= shift
        c["end"]   -= shift
        c["dur"]   = c["end"] - c["start"]
    for i,c in enumerate(cues):
        c["id"] = i+1
        c["start"] = round(c["start"],3)
        c["end"] = round(c["end"],3)
        c["dur"] = round(c["dur"],3)
    return cues

def main():
    if not SRT.exists():
        print(f"ERROR: {SRT} not found", file=sys.stderr); sys.exit(1)
    cues = parse(SRT.read_text(encoding="utf-8"))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(cues, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Parsed {len(cues)} cues (normalized to start at 0) → {OUT}")
    print(f"First: {cues[0]['start']:.3f} → {cues[0]['end']:.3f}")
    print(f"Last:  {cues[-1]['start']:.3f} → {cues[-1]['end']:.3f}")

if __name__ == "__main__": main()
