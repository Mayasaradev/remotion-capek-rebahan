"""Generate ambient pad musik (bebas royalti, synthetic).
Output: public/audio/music/ambient.wav @ 48 kHz stereo, 168 detik.
Usage: python3 tools/gen_music.py
"""
import numpy as np
from pathlib import Path
from scipy.io import wavfile

SR = 48000
DURATION = 168.0  # 2:48, over-length untuk fade-out
OUT = Path(__file__).resolve().parent.parent / "public" / "audio" / "music"
OUT.mkdir(parents=True, exist_ok=True)

np.random.seed(7)

N = int(DURATION * SR)
t = np.arange(N) / SR

# A minor 7 chord (A2, C3, E3, G3)
fundamentals = [110.0, 130.81, 164.81, 196.0]
pad = np.zeros(N)

for i, f in enumerate(fundamentals):
    # Slight detune per voice untuk warmth
    detune = 1 + 0.0015 * np.sin(2 * np.pi * (0.07 + 0.01 * i) * t + i)
    phase = 2 * np.pi * f * t * detune
    # Sine + soft harmonics
    voice = (np.sin(phase)
             + 0.22 * np.sin(2 * phase)
             + 0.08 * np.sin(3 * phase)
             + 0.04 * np.sin(4 * phase))
    # Per-voice slow amplitude LFO (breathing)
    lfo = 0.7 + 0.3 * np.sin(2 * np.pi * (0.03 + 0.01 * i) * t + i * 1.3)
    pad += voice * lfo

pad /= len(fundamentals) * 1.34

# Gentle noise floor untuk texture
noise = np.random.randn(N) * 0.006
pad += noise

# High-pass rumble removal
from scipy.signal import butter, sosfilt
sos_hp = butter(2, 40, btype="high", fs=SR, output="sos")
pad = sosfilt(sos_hp, pad)

# Fade in 2s, fade out 3s
fade_in = int(2.0 * SR); fade_out = int(3.0 * SR)
pad[:fade_in] *= np.linspace(0, 1, fade_in)
pad[-fade_out:] *= np.linspace(1, 0, fade_out)

# Normalize ke peak 0.5 (headroom untuk mix)
peak = np.max(np.abs(pad)) or 1.0
pad = pad / peak * 0.5

# Stereo dengan slight stereo width
left  = pad
right = pad * 0.97 + np.roll(pad, int(0.008 * SR)) * 0.03

stereo = np.stack([left, right], axis=1)
samples = (np.clip(stereo, -1, 1) * 32767).astype(np.int16)
path = OUT / "ambient.wav"
wavfile.write(str(path), SR, samples)
print(f"  ambient.wav  {DURATION:.1f}s  stereo  {path}")
print("Done.")
