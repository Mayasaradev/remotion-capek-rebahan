#!/usr/bin/env python3
"""Validate cues ↔ scenes consistency. Exit 1 on any error."""
import json
import math
import sys
from collections import Counter
from pathlib import Path

cues = json.loads(Path("src/data/cues.json").read_text())
scenes = json.loads(Path("src/data/scenes.json").read_text())

cue_by_id = {c["id"]: c for c in cues}
errors = []
used = []

for s in scenes:
    if not s.get("cues"):
        errors.append(f"scene '{s['id']}' has no cues")
        continue
    for cid in s["cues"]:
        if cid not in cue_by_id:
            errors.append(f"scene '{s['id']}' references unknown cue {cid}")
        used.append(cid)

counts = Counter(used)
for cid, n in counts.items():
    if n > 1:
        errors.append(f"cue {cid} used {n} times")
missing = set(cue_by_id) - set(used)
if missing:
    errors.append(f"cues not used in any scene: {sorted(missing)}")

# per-scene timing
for s in scenes:
    cids = [c for c in s["cues"] if c in cue_by_id]
    if not cids:
        continue
    cs = [cue_by_id[c] for c in cids]
    start = min(c["start"] for c in cs)
    end = max(c["end"] for c in cs)
    s["_start"] = round(start, 3)
    s["_end"] = round(end, 3)
    s["_dur"] = round(end - start, 3)

# overlap check: scenes must not overlap
scenes_sorted = sorted(scenes, key=lambda x: x.get("_start", 0))
for a, b in zip(scenes_sorted, scenes_sorted[1:]):
    if a["_end"] > b["_start"] + 0.001:
        errors.append(f"scenes '{a['id']}' and '{b['id']}' overlap")

print(f"Cues:   {len(cues)}")
print(f"Scenes: {len(scenes)}")
print()
print(f"{'ID':<18} {'cues':<10} {'start':>8} {'end':>8} {'dur':>7}")
print("-" * 55)
for s in scenes_sorted:
    lo, hi = s["cues"][0], s["cues"][-1]
    print(f"{s['id']:<18} {lo:>2}-{hi:<3} {s['_start']:>8.2f} {s['_end']:>8.2f} {s['_dur']:>6.2f}s")

last_end = scenes_sorted[-1]["_end"]
print()
print(f"Last scene end: {last_end:.3f}s")
print(f"Expected DURATION: {math.ceil((last_end + 2.0) * 30)} frames @30fps")

if errors:
    print("\nERRORS:", file=sys.stderr)
    for e in errors:
        print(f"  ✗ {e}", file=sys.stderr)
    sys.exit(1)

print("\nOK: cues & scenes valid")
