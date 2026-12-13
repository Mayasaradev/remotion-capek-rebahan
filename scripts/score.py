#!/usr/bin/env python3
"""Normalize mix_raw.wav to -14 LUFS via ffmpeg loudnorm (2-pass)."""
import json
import re
import subprocess
import sys
from pathlib import Path

SRC = Path("public/audio/mix_raw.wav")
DST = Path("public/audio/mix.wav")
TARGET_I = -14.0
TARGET_TP = -1.0
TARGET_LRA = 11.0

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def measure():
    """Pass 1 — measure with loudnorm in print_format=json."""
    r = run([
        "ffmpeg", "-hide_banner", "-i", str(SRC),
        "-af", f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA={TARGET_LRA}:print_format=json",
        "-f", "null", "-",
    ])
    # loudnorm writes the json to stderr, between { and } at the end
    txt = r.stderr
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", txt, re.S)
    if not m:
        print("ERROR: loudnorm json not found in stderr", file=sys.stderr)
        print(txt[-1000:], file=sys.stderr)
        sys.exit(1)
    return json.loads(m.group(0))

def apply(m):
    r = run([
        "ffmpeg", "-hide_banner", "-y", "-i", str(SRC),
        "-af", (
            f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA={TARGET_LRA}"
            f":measured_I={m['input_i']}"
            f":measured_TP={m['input_tp']}"
            f":measured_LRA={m['input_lra']}"
            f":measured_thresh={m['input_thresh']}"
            f":offset={m['target_offset']}"
            ":linear=true"
        ),
        "-ar", str(SR := 48000),
        "-ac", "2",
        str(DST),
    ])
    if r.returncode != 0:
        print("ERROR: ffmpeg pass 2 failed", file=sys.stderr)
        print(r.stderr[-1000:], file=sys.stderr)
        sys.exit(1)

def verify():
    """Report integrated LUFS + true peak of result."""
    r = run([
        "ffmpeg", "-hide_banner", "-i", str(DST),
        "-af", "ebur128=peak=true", "-f", "null", "-",
    ])
    txt = r.stderr
    integ = re.findall(r"I:\s*(-?\d+\.\d+)\s*LUFS", txt)
    peak = re.findall(r"Peak:\s*(-?\d+\.\d+)\s*dBFS", txt)
    if integ:
        print(f"integrated:  {integ[-1]} LUFS  (target {TARGET_I})")
    if peak:
        print(f"true peak:   {peak[-1]} dBFS  (target <= {TARGET_TP})")
    return integ[-1] if integ else None, peak[-1] if peak else None

def main():
    if not SRC.exists():
        print(f"ERROR: {SRC} not found. Run scripts/sfx_gen.py first.", file=sys.stderr)
        sys.exit(1)
    print(f"source: {SRC}")
    m = measure()
    print(f"measured: I={m['input_i']}  TP={m['input_tp']}  LRA={m['input_lra']}  thresh={m['input_thresh']}")
    apply(m)
    print(f"wrote:   {DST}")
    integ, peak = verify()
    if integ:
        try:
            i = float(integ)
            if abs(i - TARGET_I) > 2:
                print(f"WARN: integrated {i} not within {TARGET_I}±2", file=sys.stderr)
        except ValueError:
            pass

if __name__ == "__main__":
    main()
