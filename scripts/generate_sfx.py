import numpy as np, wave, os
SR = 44100
OUT = "public/sfx"
os.makedirs(OUT, exist_ok=True)

def wav(name, s):
    s = np.clip(s, -1, 1)
    with wave.open(f"{OUT}/{name}.wav", "w") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((s * 32767).astype(np.int16).tobytes())
    print(f"  ok {name}.wav")

def whoosh(d=0.4):
    n = int(SR*d); noise = np.random.randn(n)
    f = np.cumsum(noise)/40; f -= f.mean(); f /= np.max(np.abs(f))+1e-9
    return f * (np.linspace(0,1,n)**2) * (np.linspace(1,0,n)**3) * 0.7

def reverse_whoosh(d=0.45): return whoosh(d)[::-1].copy()

def click(d=0.05):
    n = int(SR*d); t = np.arange(n)/SR
    return (np.random.randn(n)*0.35 + np.sin(2*np.pi*1600*t)*0.65) * np.exp(-t*180)

def bass_hit(d=0.7):
    n = int(SR*d); t = np.arange(n)/SR
    freq = 90*np.exp(-t*4)+40
    ph = 2*np.pi*np.cumsum(freq)/SR
    return np.sin(ph) * np.exp(-t*3.5)

def riser(d=1.1):
    n = int(SR*d); t = np.arange(n)/SR
    freq = np.linspace(180, 2400, n)
    ph = 2*np.pi*np.cumsum(freq)/SR
    return (np.sin(ph)*0.55 + np.random.randn(n)*0.25) * (np.linspace(0,1,n)**2.2)

def tick(d=0.03):
    n = int(SR*d); t = np.arange(n)/SR
    return np.sin(2*np.pi*2200*t) * np.exp(-t*220) * 0.5

def pop(d=0.16):
    n = int(SR*d); t = np.arange(n)/SR
    freq = np.linspace(850, 180, n)
    ph = 2*np.pi*np.cumsum(freq)/SR
    return np.sin(ph) * np.exp(-t*22) * 0.85

def shimmer(d=0.9):
    n = int(SR*d); t = np.arange(n)/SR
    freqs = [1300, 1750, 2600, 3400, 4600]
    tone = sum(np.sin(2*np.pi*f*t + i) for i, f in enumerate(freqs)) / len(freqs)
    return tone * np.exp(-t*2.5) * 0.6


def star(d=0.5):
    n = int(SR*d); t = np.arange(n)/SR
    tone = np.sin(2*np.pi*3200*t)*0.4 + np.sin(2*np.pi*4200*t)*0.3
    env = np.exp(-t*8) * (1 - np.exp(-t*200))
    return tone * env * 0.6

def shock(d=0.55):
    n = int(SR*d); t = np.arange(n)/SR
    freq = np.linspace(300, 60, n)
    ph = 2*np.pi*np.cumsum(freq)/SR
    return np.sin(ph) * np.exp(-t*6) * 0.8

if __name__ == "__main__":
    print("Generating SFX...")
    wav("whoosh", whoosh()); wav("reverse_whoosh", reverse_whoosh())
    wav("click", click()); wav("bass_hit", bass_hit())
    wav("riser", riser()); wav("tick", tick())
    wav("pop", pop()); wav("shimmer", shimmer())
    wav("star", star()); wav("shock", shock())
    print("Done.")
