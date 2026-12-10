"""Generate 8 jenis SFX synthesized (bebas royalti 100%).
Output: public/audio/sfx/*.wav @ 48 kHz mono.
Usage: python3 tools/gen_sfx.py
"""
import numpy as np
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
OUT = Path(__file__).resolve().parent.parent / "public" / "audio" / "sfx"
OUT.mkdir(parents=True, exist_ok=True)

np.random.seed(42)

def write(name, wave):
    wave = np.clip(wave, -1.0, 1.0)
    peak = np.max(np.abs(wave)) or 1.0
    wave = wave / peak * 0.7  # headroom
    samples = (wave * 32767).astype(np.int16)
    path = OUT / name
    wavfile.write(str(path), SR, samples)
    print(f"  {name}  {len(wave)/SR:.2f}s  peak=0.70")

def env_adsr(n, a=0.01, d=0.1, s=0.7, r=0.2):
    a_n = int(a * SR); d_n = int(d * SR); r_n = int(r * SR)
    s_n = max(0, n - a_n - d_n - r_n)
    e = np.ones(n)
    if a_n: e[:a_n] = np.linspace(0, 1, a_n)
    if d_n: e[a_n:a_n+d_n] = np.linspace(1, s, d_n)
    if s_n: e[a_n+d_n:a_n+d_n+s_n] = s
    if r_n: e[-r_n:] = np.linspace(s, 0, r_n)
    return e

def whoosh():
    # More airy, smoother swell (0.7s) — fade-in 0.15, hold, fade-out 0.35
    dur = 0.70; n = int(dur * SR); t = np.arange(n) / SR
    noise = np.random.randn(n)
    # Band-pass 200-1800 Hz (lebih airy, tidak terlalu "pop")
    sos = butter(2, [200, 1800], btype="band", fs=SR, output="sos")
    filtered = sosfilt(sos, noise)
    # Envelope: fade-in 0.15s, hold 0.2s, fade-out 0.35s
    env = np.ones(n)
    fade_in = int(0.15 * SR)
    fade_out = int(0.35 * SR)
    env[:fade_in] = np.linspace(0, 1, fade_in) ** 1.5
    env[-fade_out:] = np.linspace(1, 0, fade_out) ** 1.2
    return filtered * env * 0.8

def thunk():
    dur = 0.30; n = int(dur * SR); t = np.arange(n) / SR
    sine = np.sin(2 * np.pi * 80 * t) * np.exp(-t * 14)
    noise = np.random.randn(n) * np.exp(-t * 30) * 0.35
    return sine + noise

def tick():
    dur = 0.05; n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 90)
            + np.random.randn(n) * np.exp(-t * 150) * 0.25)

def ding():
    dur = 0.70; n = int(dur * SR); t = np.arange(n) / SR
    w = (np.sin(2 * np.pi * 880 * t)
         + 0.4 * np.sin(2 * np.pi * 1760 * t)
         + 0.15 * np.sin(2 * np.pi * 2640 * t))
    return w * np.exp(-t * 4)

def pop():
    dur = 0.12; n = int(dur * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 620 * t) * np.exp(-t * 28)

def rumble():
    dur = 1.50; n = int(dur * SR); t = np.arange(n) / SR
    noise = np.random.randn(n)
    sos = butter(2, 140, btype="low", fs=SR, output="sos")
    filtered = sosfilt(sos, noise)
    env = env_adsr(n, a=0.2, d=0.3, s=0.6, r=0.4) * 0.55
    return filtered * env

def spark():
    dur = 0.25; n = int(dur * SR); t = np.arange(n) / SR
    return np.random.randn(n) * np.exp(-t * 22) * 0.75

def step():
    dur = 0.20; n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 180 * t) * np.exp(-t * 18)
            + np.random.randn(n) * np.exp(-t * 45) * 0.18)

if __name__ == "__main__":
    print(f"Generating SFX -> {OUT}")
    write("whoosh.wav", whoosh())
    write("thunk.wav",  thunk())
    write("tick.wav",   tick())
    write("ding.wav",   ding())
    write("pop.wav",    pop())
    write("rumble.wav", rumble())
    write("spark.wav",  spark())
    write("step.wav",   step())
    print("Done.")
