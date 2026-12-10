import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRT   = ROOT / "src" / "data" / "subtitles.srt"
SCRIPT= ROOT / "src" / "data" / "script.txt"
OUT   = ROOT / "src" / "data" / "timing.json"

KEYWORDS = {
    "listrik", "grid", "transmisi", "trafo", "volt",
    "pln", "plta", "gateway", "nasa", "milidetik",
    "gardu", "induk", "control", "center",
    "500", "150", "220", "20",
}

def parse_srt(text):
    blocks = re.split(r"\n\s*\n", text.strip())
    out = []
    for b in blocks:
        lines = [ln for ln in b.strip().split("\n") if ln.strip()]
        if len(lines) < 3:
            continue
        m = re.match(
            r"(\d+):(\d+):(\d+),(\d+)\s*-->\s*(\d+):(\d+):(\d+),(\d+)",
            lines[1].strip(),
        )
        if not m:
            continue
        g = list(map(int, m.groups()))
        start = g[0]*3600 + g[1]*60 + g[2] + g[3]/1000.0
        end   = g[4]*3600 + g[5]*60 + g[6] + g[7]/1000.0
        body  = " ".join(lines[2:]).strip()
        body  = re.sub(r"\(Disalin oleh TurboScribe\..*?\)\s*", "", body)
        out.append({"start": start, "end": end, "text": body})
    return out

def parse_script(path):
    return [ln.strip() for ln in path.read_text(encoding="utf-8").splitlines() if ln.strip()]

def syllables(word):
    w = re.sub(r"[^a-z0-9]", "", word.lower())
    if not w:
        return 1
    if w.isdigit():
        return max(1, len(w))
    groups = re.findall(r"[aiueo]+", w)
    return max(1, len(groups))

def is_kw(word):
    w = re.sub(r"[^a-z0-9.]", "", word.lower())
    return w in KEYWORDS

def build(srt, phrases):
    if len(srt) != len(phrases):
        sys.exit(f"MISMATCH: {len(srt)} SRT blocks vs {len(phrases)} script phrases")
    out, ph_id = [], 0
    for block, phrase in zip(srt, phrases):
        dur = block["end"] - block["start"]
        words = phrase.split()
        syls  = [syllables(w) for w in words]
        total = sum(syls) or 1
        t = block["start"]
        for w, s in zip(words, syls):
            d = dur * (s / total)
            out.append({
                "w": w,
                "t0": round(t, 3),
                "t1": round(t + d, 3),
                "k": is_kw(w),
                "ph": ph_id,
            })
            t += d
        ph_id += 1
    return out

if __name__ == "__main__":
    srt = parse_srt(SRT.read_text(encoding="utf-8"))
    phrases = parse_script(SCRIPT)
    timing = build(srt, phrases)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(timing, ensure_ascii=False, indent=0), encoding="utf-8")
    print(f"OK: {len(timing)} words, {len(srt)} phrases, last t1={timing[-1]['t1']}s")
    print(f"    first: {timing[0]}")
    print(f"    last : {timing[-1]}")
    print(f"    written → {OUT}")
