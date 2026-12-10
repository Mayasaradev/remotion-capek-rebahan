"""Gabung stills jadi 1 kontak sheet horizontal untuk review cepat.
Requires Pillow: pip install Pillow
Usage: python3 tools/contact_sheet.py S01
"""
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Pillow tidak terpasang. Jalankan: pip install Pillow")
    sys.exit(1)

scene = sys.argv[1] if len(sys.argv) > 1 else "S01"
stills = sorted(Path("out/stills").glob(f"{scene}_*.png"))
if not stills:
    print(f"No stills found for {scene}. Jalankan render_stills.py dulu.")
    sys.exit(1)

imgs = [Image.open(p) for p in stills]
w, h = imgs[0].size
scale = 1 / 3
thumbs = [img.resize((int(w * scale), int(h * scale)), Image.LANCZOS) for img in imgs]

tw, th = thumbs[0].size
gap = 16
sheet = Image.new("RGB", (len(thumbs) * tw + (len(thumbs) - 1) * gap, th), "white")
x = 0
for t in thumbs:
    sheet.paste(t, (x, 0))
    x += tw + gap

out = Path(f"out/stills/{scene}_contact.png")
sheet.save(out)
print(f"✓ {out}")
