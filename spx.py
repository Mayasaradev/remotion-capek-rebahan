# generate_sfx.py
import numpy as np
from scipy.io import wavfile
from scipy import signal as sp
import os

SR = 44100
OUT = "public/sfx"
os.makedirs(OUT, exist_ok=True)
np.random.seed(42)

# ---------------------------------------------------------------- Helpers


def normalize(audio, peak=0.7):
    m = np.max(np.abs(audio))
    return audio * (peak / m) if m > 0 else audio


def exp_env(n, decay=6, attack=0.002):
    t = np.arange(n) / SR
    env = np.exp(-t * decay)
    a = int(SR * attack)
    if a > 0:
        env[:a] *= np.linspace(0, 1, a)
    return env


def save(name, audio):
    wavfile.write(f"{OUT}/{name}", SR,
                  (np.clip(audio, -1, 1) * 32767).astype(np.int16))

# ---------------------------------------------------------------- Generators


def bass_hit(freq=45, dur=0.7, decay=5, click=0.2):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq_curve = freq + 80 * np.exp(-t * 25)
    phase = 2 * np.pi * np.cumsum(freq_curve) / SR
    sig = np.sin(phase)
    sig += 0.35 * np.sin(phase * 0.5)                       # sub-harmonic
    sig += click * np.sin(phase * 3) * np.exp(-t * 20)      # click layer
    return normalize(sig * exp_env(n, decay, 0.001), 0.85)


def whoosh(dur=0.6, direction='up'):
    n = int(SR * dur)
    noise = np.random.randn(n)
    sos_low = sp.butter(2, 500 / (SR / 2), btype='low', output='sos')
    low = sp.sosfilt(sos_low, noise)
    sos_high = sp.butter(2, 2500 / (SR / 2), btype='high', output='sos')
    high = sp.sosfilt(sos_high, noise)
    mix = (np.linspace(0, 1, n) ** 1.5 if direction == 'up'
           else np.linspace(1, 0, n) ** 1.5)
    out = low * (1 - mix) * 0.6 + high * mix * 0.6
    env = np.sin(np.linspace(0, np.pi, n)) ** 2
    return normalize(out * env, 0.5)


def riser(dur=2.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq_curve = 80 * (15 ** (t / dur))
    phase = 2 * np.pi * np.cumsum(freq_curve) / SR
    saw = 2 * ((phase / (2 * np.pi)) % 1) - 1
    noise = np.random.randn(n)
    sig = 0.3 * saw + 0.7 * noise
    return normalize(sig * (t / dur) ** 2, 0.5)


def sub_drop(dur=1.2):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq = 120 * np.exp(-t * 3)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return normalize(np.sin(phase) * exp_env(n, 1.5), 0.85)


def ding(freq=523, dur=0.8, decay=5):
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = (
        np.sin(2 * np.pi * freq * t) * 1.0 +
        np.sin(2 * np.pi * freq * 2 * t) * 0.35 * np.exp(-t * 3) +
        np.sin(2 * np.pi * freq * 3 * t) * 0.15 * np.exp(-t * 5)
    )
    return normalize(sig * exp_env(n, decay), 0.7)


def chime(dur=1.0, root=880):
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = (
        np.sin(2 * np.pi * root * t) * np.exp(-t * 3) +
        np.sin(2 * np.pi * root * 1.5 * t) * 0.4 * np.exp(-t * 4)
    )
    return normalize(sig, 0.4)


def drain(dur=1.0):
    n = int(SR * dur)
    noise = np.random.randn(n)
    out = np.zeros(n)
    state = 0.0
    for i in range(n):
        progress = i / n
        cutoff = 3000 * (1 - progress) + 100
        alpha = np.exp(-2 * np.pi * cutoff / SR)
        state = (1 - alpha) * noise[i] + alpha * state
        out[i] = state
    return normalize(out * np.exp(-np.arange(n) / SR * 1.5), 0.5)


def tick(freq=2000, dur=0.03):
    n = int(SR * dur)
    t = np.arange(n) / SR
    return normalize(np.sin(2 * np.pi * freq * t) * exp_env(n, 200, 0.0005), 0.5)


def zap(dur=0.25):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq = 3000 * np.exp(-t * 15)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    sig = np.sin(phase) * 0.7 + np.random.randn(n) * 0.3
    return normalize(sig * exp_env(n, 12), 0.6)


def glitch(dur=0.15):
    n = int(SR * dur)
    sig = np.round(np.random.randn(n) * 6) / 6
    env = np.ones(n)
    for i in range(0, n, int(SR * 0.02)):
        if np.random.rand() > 0.5:
            end = min(i + int(SR * 0.02), n)
            env[i:end] *= np.random.rand()
    return normalize(sig * env, 0.5)


def pop(dur=0.1):
    n = int(SR * dur)
    t = np.arange(n) / SR
    freq = 800 + 400 * t / dur
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return normalize(np.sin(phase) * exp_env(n, 25, 0.001), 0.6)


def heartbeat(dur=1.5):
    n = int(SR * dur)
    sig = np.zeros(n)

    def thump(start, amp=1.0):
        length = int(SR * 0.2)
        t = np.arange(length) / SR
        f = 55 * np.exp(-t * 12)
        phase = 2 * np.pi * np.cumsum(f) / SR
        thump_sig = np.sin(phase) * np.exp(-t * 15) * amp
        end = min(start + length, n)
        sig[start:end] += thump_sig[:end - start]
    thump(0)
    thump(int(SR * 0.15), 0.75)
    return normalize(sig, 0.75)


def notif_ping(freq=880, dur=0.35):
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = (
        np.sin(2 * np.pi * freq * t) +
        np.sin(2 * np.pi * freq * 1.5 * t) * 0.3 * np.exp(-t * 8) +
        np.sin(2 * np.pi * freq * 2 * t) * 0.15 * np.exp(-t * 6)
    )
    return normalize(sig * exp_env(n, 8, 0.001), 0.5)


def error_buzz(dur=0.35, freq=110):
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = np.sign(np.sin(2 * np.pi * freq * t))
    sig *= (0.6 + 0.4 * np.sin(2 * np.pi * 30 * t))
    return normalize(sig * exp_env(n, 2), 0.4)

# ---------------------------------------------------------------- Build


print("Generating SFX...")

save("bass-hit.wav",      bass_hit(freq=45, decay=5, click=0.15))
save("bass-hit-big.wav",  bass_hit(freq=38, decay=3.5, click=0.35))
save("whoosh.wav",        whoosh(0.6, 'up'))
save("whoosh-down.wav",   whoosh(0.5, 'down'))
save("riser-2s.wav",      riser(2.0))
save("sub-drop.wav",      sub_drop(1.2))
save("ding-c.wav",        ding(523.25))
save("ding-e.wav",        ding(659.25))
save("ding-g.wav",        ding(783.99))
save("chime.wav",         chime(1.0, 880))
save("drain.wav",         drain(1.0))
save("tick.wav",          tick())
save("zap.wav",           zap())
save("glitch.wav",        glitch())
save("pop.wav",           pop())
save("heartbeat.wav",     heartbeat())
save("notif-ping-1.wav",  notif_ping(880))
save("notif-ping-2.wav",  notif_ping(988))
save("notif-ping-3.wav",  notif_ping(1175))
save("error-buzz.wav",    error_buzz())

print(f"✓ {len(os.listdir(OUT))} file di {OUT}/")
