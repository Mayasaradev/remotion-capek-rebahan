#!/usr/bin/env python3
"""Synthesize ambient + SFX kit → public/audio/mix_raw.wav.
Deterministic. Requires numpy. No network."""
import json
import struct
import sys
import wave
from pathlib import Path

import numpy as np

SR = 48000
BPM = 100

# ---------- primitives ----------

def _t(dur):
    return np.arange(int(dur * SR)) / SR

def _lowpass(x, a=0.9):
    y = np.empty_like(x)
    y[0] = x[0]
    for i in range(1, len(x)):
        y[i] = a * y[i - 1] + (1 - a) * x[i]
    return y

def _norm(sig, peak=0.9):
    p = np.max(np.abs(sig))
    return sig * (peak / p) if p > 0 else sig

def whoosh(dur=0.35, low=200, high=2000):
    t = _t(dur)
    noise = np.random.randn(len(t))
    filtered = _lowpass(noise, 0.95)
    f = low + (high - low) * (t / dur)
    phase = 2 * np.pi * np.cumsum(f) / SR
    env = np.exp(-((t - dur * 0.4) ** 2) / (2 * (dur * 0.15) ** 2 + 1e-9))
    return _norm(0.4 * np.sin(phase) * env + 0.3 * filtered * env)

def click(dur=0.03):
    t = _t(dur)
    env = np.exp(-t / 0.005)
    return _norm(0.5 * np.sin(2 * np.pi * 2000 * t) * env + 0.3 * np.random.randn(len(t)) * env)

def pop(dur=0.15):
    t = _t(dur)
    f = 600 * np.exp(-t / 0.05) + 200
    phase = 2 * np.pi * np.cumsum(f) / SR
    env = np.exp(-t / 0.04)
    return _norm(0.6 * np.sin(phase) * env)

def thud(dur=0.3):
    t = _t(dur)
    sig = 0.5 * np.sin(2 * np.pi * 60 * t) * np.exp(-t / 0.1)
    sig += 0.3 * np.sin(2 * np.pi * 100 * t) * np.exp(-t / 0.05)
    sig += 0.2 * np.random.randn(len(t)) * np.exp(-t / 0.02)
    return _norm(sig)

def swell(dur=0.5):
    t = _t(dur)
    env = np.exp(-((dur - t) / dur) ** 2 * 3)
    noise = _lowpass(np.random.randn(len(t)), 0.9)
    return _norm(0.4 * noise * env)

def tick(dur=0.02):
    t = _t(dur)
    return _norm(0.6 * np.random.randn(len(t)) * np.exp(-t / 0.003))

# ---------- ambient ----------

def ambient(dur_s, bpm=BPM):
    n = int(dur_s * SR)
    t = np.arange(n) / SR
    beat = 60.0 / bpm
    drone = 0.15 * np.sin(2 * np.pi * 55 * t)
    fifth = 0.08 * np.sin(2 * np.pi * 82.5 * t + 0.3)
    pad = 0.05 * np.sin(2 * np.pi * 220 * t + 0.5 * np.sin(2 * np.pi * 0.3 * t))
    pulse = 0.5 + 0.5 * np.sin(2 * np.pi * t / beat - np.pi / 2)
    breath = 0.6 + 0.4 * np.sin(2 * np.pi * t / (8 * 4 * beat))
    noise = _lowpass(np.random.randn(n), 0.995) * 0.4
    sig = drone * breath + fifth * breath + pad * (0.3 + 0.7 * pulse) + noise
    fade_in = np.clip(t / 2.0, 0, 1)
    fade_out = np.clip((dur_s - t) / 3.0, 0, 1)
    return sig * fade_in * fade_out

# ---------- placement ----------

def payoff_to_sfx(payoff):
    """Return list of (signal, pre_offset_seconds, gain)."""
    if payoff == "hard-cut":
        return [(thud(0.30), 0.0, 0.70), (click(0.04), 0.0, 0.50)]
    if payoff == "lime-arrival":
        return [(swell(0.50), 0.35, 0.60), (click(0.03), 0.0, 0.70)]
    if payoff == "copy-shift":
        return [(whoosh(0.20), 0.15, 0.50), (tick(0.02), 0.0, 0.60)]
    if payoff == "scale-jump":
        return [(pop(0.15), 0.0, 0.60), (swell(0.40), 0.30, 0.40)]
    if payoff == "invert":
        return [(whoosh(0.50, 100, 800), 0.30, 0.50), (thud(0.40), 0.0, 0.60)]
    return []

def pan_for(shot_id):
    h = abs(hash(shot_id))
    return (h % 1000) / 999.0 * 1.2 - 0.6

def place(L, R, sig, start_sample, pan):
    n = len(sig)
    if start_sample >= len(L) or start_sample < 0:
        return
    end = min(start_sample + n, len(L))
    seg = sig[: end - start_sample]
    lg = np.sqrt((1 - pan) / 2)
    rg = np.sqrt((1 + pan) / 2)
    L[start_sample:end] += seg * lg
    R[start_sample:end] += seg * rg

# ---------- write ----------

def write_wav(path, stereo):
    pcm = np.clip(stereo, -1.0, 1.0)
    pcm16 = (pcm * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm16.tobytes())

# ---------- main ----------

def main():
    sheet = json.loads(Path("src/data/beatsheet.json").read_text())
    fps = sheet["fps"]
    dur_frames = sheet["durationInFrames"]
    dur_s = dur_frames / fps
    n = int(dur_s * SR)

    np.random.seed(42)

    bed = ambient(dur_s) * 0.30
    L = bed.copy()
    R = bed.copy()

    sfx_count = 0
    for scene in sheet["scenes"]:
        for shot in scene["shots"]:
            t_s = shot["start"] / fps
            pan = pan_for(shot["id"])
            for sig, pre_s, gain in payoff_to_sfx(shot["payoff"]):
                place(L, R, sig * gain, int((t_s - pre_s) * SR), pan)
                sfx_count += 1

    stereo = np.stack([L, R], axis=1)
    out = Path("public/audio")
    out.mkdir(parents=True, exist_ok=True)
    write_wav(out / "mix_raw.wav", stereo)

    peak = float(np.max(np.abs(stereo)))
    print(f"ambient dur:  {dur_s:.2f}s")
    print(f"sfx placed:   {sfx_count}")
    print(f"peak:         {peak:.3f} (raw, before loudnorm)")
    print(f"wrote:        public/audio/mix_raw.wav")

if __name__ == "__main__":
    main()
