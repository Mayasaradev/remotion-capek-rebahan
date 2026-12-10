#!/usr/bin/env bash
# Cek kesiapan proyek sebelum trigger workflow.
# Usage: bash tools/check_readiness.sh
set -uo pipefail

PASS=0
WARN=0
FAIL=0

ok()   { printf "  \033[32m✓\033[0m %s\n" "$1"; PASS=$((PASS+1)); }
warn() { printf "  \033[33m⚠\033[0m %s\n" "$1"; WARN=$((WARN+1)); }
fail() { printf "  \033[31m✗\033[0m %s\n" "$1"; FAIL=$((FAIL+1)); }
head() { printf "\n\033[1m%s\033[0m\n" "$1"; }

head "1. Files Kode"
for f in \
  package.json tsconfig.json remotion.config.ts \
  src/index.ts src/Root.tsx \
  src/style/tokens.ts \
  src/lib/word.ts \
  src/engine/projector.ts src/engine/shading.ts src/engine/camera.ts \
  src/engine/primitives.ts src/engine/Render3D.tsx \
  src/ui/Caption.tsx src/ui/NumberCard.tsx src/ui/Header.tsx src/ui/EndCard.tsx \
  src/audio/SfxLayer.tsx \
  src/scenes/indonesia-map.ts ; do
  [ -f "$f" ] && ok "$f" || fail "$f HILANG"
done

head "2. Scene Files (13 scene)"
for s in S01_hook S02_satu_detik S03_highway S04_pipa S05_sutet S06_loss S07_gateway \
         S08_orb S09_trafo S10_220v S11_peta S12_control_center S13_penutup ; do
  [ -f "src/scenes/${s}.tsx" ] && ok "$s.tsx" || fail "$s.tsx HILANG"
done

head "3. Data Files"
for f in src/data/script.txt src/data/subtitles.srt src/data/timing.json \
         src/data/storyboard.json src/data/claims.md ; do
  [ -f "$f" ] && ok "$f" || fail "$f HILANG"
done

head "4. Tools"
for f in tools/gen_sfx.py tools/gen_music.py tools/mix.sh \
         tools/srt_to_timing.py tools/render_stills.py tools/contact_sheet.py ; do
  [ -f "$f" ] && ok "$f" || fail "$f HILANG"
done
[ -x tools/mix.sh ] && ok "tools/mix.sh executable" || warn "tools/mix.sh tidak executable (chmod +x)"

head "5. Workflow"
[ -f ".github/workflows/render.yml" ] && ok ".github/workflows/render.yml" || fail "workflow HILANG"

head "6. Validasi timing.json"
if [ -f src/data/timing.json ]; then
  python3 - << 'PY'
import json, sys
try:
    t = json.load(open("src/data/timing.json"))
    assert isinstance(t, list) and len(t) > 0
    assert all("w" in x and "t0" in x and "t1" in x for x in t)
    dur = t[-1]["t1"]
    ph = max(x["ph"] for x in t) + 1
    kw = sum(1 for x in t if x.get("k"))
    print(f"  \033[32m✓\033[0m {len(t)} kata, {ph} phrase, {kw} keyword, durasi {dur:.2f}s")
    assert 160 <= dur <= 172, f"durasi {dur} di luar range 160-172s"
except Exception as e:
    print(f"  \033[31m✗\033[0m timing.json invalid: {e}")
    sys.exit(1)
PY
  [ $? -eq 0 ] && PASS=$((PASS+1)) || FAIL=$((FAIL+1))
fi

head "7. Validasi storyboard.json"
if [ -f src/data/storyboard.json ]; then
  python3 - << 'PY'
import json, sys
try:
    s = json.load(open("src/data/storyboard.json"))
    n = len(s["scenes"])
    assert n == 13, f"scene count {n} != 13"
    print(f"  \033[32m✓\033[0m {n} scene tervalidasi")
except Exception as e:
    print(f"  \033[31m✗\033[0m storyboard invalid: {e}")
    sys.exit(1)
PY
  [ $? -eq 0 ] && PASS=$((PASS+1)) || FAIL=$((FAIL+1))
fi

head "8. Audio Assets"
if [ -f public/audio/voiceover.mp3 ]; then
  SZ=$(du -h public/audio/voiceover.mp3 | cut -f1)
  ok "voiceover.mp3 ($SZ)"
  if [ $(stat -c%s public/audio/voiceover.mp3) -gt 104857600 ]; then
    warn "voiceover.mp3 >100 MB — GitHub limit, kompres ke 192kbps"
  fi
elif [ -f public/audio/voiceover.wav ]; then
  SZ=$(du -h public/audio/voiceover.wav | cut -f1)
  ok "voiceover.wav ($SZ)"
  if [ $(stat -c%s public/audio/voiceover.wav) -gt 104857600 ]; then
    fail "voiceover.wav >100 MB — konversi ke mp3 192kbps"
  fi
else
  warn "voiceover.{mp3,wav} belum ada — workflow akan skip voice & music"
fi

head "9. Git Status"
if command -v git >/dev/null 2>&1; then
  if git rev-parse --git-dir >/dev/null 2>&1; then
    BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "?")
    ok "di dalam repo (branch: $BRANCH)"
    DIRTY=$(git status --porcelain | wc -l)
    if [ "$DIRTY" -gt 0 ]; then
      warn "$DIRTY file belum di-commit"
    else
      ok "working tree clean"
    fi
    if git remote get-url origin >/dev/null 2>&1; then
      ok "remote origin: $(git remote get-url origin)"
    else
      warn "remote 'origin' belum diset"
    fi
  else
    warn "belum init git (git init belum jalan)"
  fi
else
  fail "git tidak terpasang"
fi

head "10. Node & Python"
command -v node   >/dev/null && ok "node $(node --version)"   || fail "node HILANG"
command -v python3 >/dev/null && ok "python3 $(python3 --version | cut -d' ' -f2)" || fail "python3 HILANG"
command -v ffmpeg >/dev/null && ok "ffmpeg $(ffmpeg -version | head -1 | cut -d' ' -f3)" || warn "ffmpeg tidak ada lokal (OK, workflow punya)"

printf "\n\033[1m─── RINGKASAN ───\033[0m\n"
printf "  \033[32m✓ PASS:\033[0m %d\n" "$PASS"
printf "  \033[33m⚠ WARN:\033[0m %d\n" "$WARN"
printf "  \033[31m✗ FAIL:\033[0m %d\n" "$FAIL"
if [ "$FAIL" -eq 0 ]; then
  printf "\n\033[32m✅ PROYEK SIAP PUSH & RENDER\033[0m\n"
  exit 0
else
  printf "\n\033[31m❌ ADA %d MASALAH — perbaiki dulu sebelum push\033[0m\n" "$FAIL"
  exit 1
fi
