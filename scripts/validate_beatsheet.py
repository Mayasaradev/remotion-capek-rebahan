#!/usr/bin/env python3
"""Validate src/data/beatsheet.json. Exit 1 on any error."""
import json
import math
import sys
from pathlib import Path

SHEET = Path("src/data/beatsheet.json")
FPB_MIN_CV = 0.25
STILL_MIN_COUNT = 3
STILL_MIN_FRAC = 0.03
STILL_MIN_LEN = 30  # 1s @ 30fps

def cv(xs):
    n = len(xs)
    if n < 2: return 0.0
    mean = sum(xs) / n
    if mean == 0: return 0.0
    var = sum((x - mean) ** 2 for x in xs) / n
    return math.sqrt(var) / mean

def fail(msg):
    print(f"FAIL: {msg}", file=sys.stderr)
    return 1

def main():
    if not SHEET.exists():
        return fail(f"{SHEET} not found")
    data = json.loads(SHEET.read_text())
    errors = []

    fps = data["fps"]
    fpb = data["framesPerBeat"]
    duration = data["durationInFrames"]
    scenes = data["scenes"]
    stills = data["stills"]

    # --- continuity: scene boundaries ---
    prev_end = 0
    for s in scenes:
        if s["start"] != prev_end:
            errors.append(f"scene {s['id']}: start {s['start']} != previous end {prev_end}")
        prev_end = s["end"]
    if prev_end != duration:
        errors.append(f"last scene end {prev_end} != duration {duration}")

    # --- shot continuity per scene + payoff presence ---
    total_shots = 0
    payoff_counts: dict[str, int] = {}
    scene_stats = []
    for s in scenes:
        acc = s["start"]
        durations = []
        for sh in s["shots"]:
            if sh["start"] != acc:
                errors.append(f"shot {sh['id']}: start {sh['start']} != expected {acc}")
            if sh.get("payoff") not in ("hard-cut","lime-arrival","copy-shift","scale-jump","invert","counter-jump"):
                errors.append(f"shot {sh['id']}: invalid payoff {sh.get('payoff')!r}")
            if not sh.get("content"):
                errors.append(f"shot {sh['id']}: empty content")
            payoff_counts[sh["payoff"]] = payoff_counts.get(sh["payoff"], 0) + 1
            durations.append(sh["dur"])
            acc += sh["dur"]
        if acc != s["end"]:
            errors.append(f"scene {s['id']}: shots sum to {acc}, scene.end is {s['end']}")
        scene_stats.append({
            "id": s["id"], "shots": len(s["shots"]), "durations": durations,
            "cv": cv(durations), "start": s["start"], "end": s["end"],
        })
        total_shots += len(s["shots"])

    # --- CV rule ---
    for st in scene_stats:
        if st["cv"] < FPB_MIN_CV:
            errors.append(
                f"scene {st['id']}: CV {st['cv']:.3f} < {FPB_MIN_CV} (uniform cadence) — shots {st['durations']}"
            )

    # --- stills ---
    still_frac = sum(w["end"] - w["start"] for w in stills) / duration
    long_stills = [w for w in stills if (w["end"] - w["start"]) >= STILL_MIN_LEN]
    if len(long_stills) < STILL_MIN_COUNT:
        errors.append(f"only {len(long_stills)} still windows >= {STILL_MIN_LEN}f, need >= {STILL_MIN_COUNT}")
    if still_frac < STILL_MIN_FRAC:
        errors.append(f"still fraction {still_frac:.3f} < {STILL_MIN_FRAC}")
    for w in stills:
        if w["end"] <= w["start"]:
            errors.append(f"invalid still window {w}")

    # --- burst: >= 3 shot starts inside any 45f window (1.5s @30fps) ---
    starts = sorted(sh["start"] for s in scenes for sh in s["shots"])
    has_burst = False
    for i in range(len(starts)):
        window = [t for t in starts if starts[i] <= t < starts[i] + 45]
        if len(window) >= 3:
            has_burst = True
            break
    if not has_burst:
        errors.append("no burst: need >= 3 shot starts inside a 45f window")

    # --- report ---
    print(f"Scene    shots  start    end     dur    CV")
    print("-" * 50)
    for st in scene_stats:
        dur = st["end"] - st["start"]
        flag = "  " if st["cv"] >= FPB_MIN_CV else "!!"
        print(f"{st['id']:<8} {st['shots']:>3}  {st['start']:>6}  {st['end']:>6}  {dur:>5}   {st['cv']:.3f} {flag}")
    print()
    print(f"Total shots:     {total_shots}")
    print(f"Duration:        {duration}f @ {fps}fps = {duration/fps:.1f}s")
    print(f"FPB / FPBar:     {fpb} / {data['framesPerBar']}")
    print(f"Stills:          {len(long_stills)} windows >= 1s (of {len(stills)} total)")
    print(f"Still fraction:  {still_frac*100:.1f}%")
    print(f"Burst:           {'yes' if has_burst else 'NO'}")
    print()
    print("Payoff distribution:")
    for k, v in sorted(payoff_counts.items(), key=lambda x: -x[1]):
        print(f"  {k:<14} {v}")
    print()

    if errors:
        print("ERRORS:", file=sys.stderr)
        for e in errors:
            print(f"  x {e}", file=sys.stderr)
        return 1

    print("OK: beatsheet valid")
    return 0

if __name__ == "__main__":
    sys.exit(main())
