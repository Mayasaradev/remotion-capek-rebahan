"""Render 3 still per scene untuk QA visual.
Usage: python3 tools/render_stills.py S01 S02 ...  (atau kosong = semua)
"""
import subprocess, sys
from pathlib import Path

SCENES = {
    "S01": (0, 240),      "S02": (240, 470),    "S03": (474, 792),
    "S04": (792, 1113),   "S05": (1113, 1461),  "S06": (1461, 1665),
    "S07": (1665, 2025),  "S08": (2049, 2262),  "S09": (2277, 2619),
    "S10": (2634, 3138),  "S11": (3156, 3564),  "S12": (3588, 4194),
    "S13": (4212, 4971),
}

def main():
    args = sys.argv[1:] or list(SCENES.keys())
    out_dir = Path("out/stills")
    out_dir.mkdir(parents=True, exist_ok=True)

    for scene_id in args:
        if scene_id not in SCENES:
            print(f"Unknown scene: {scene_id} (pilihan: {', '.join(SCENES)})")
            continue
        start, end = SCENES[scene_id]
        frames = [start, (start + end) // 2, end - 1]
        for f in frames:
            out = out_dir / f"{scene_id}_f{f:04d}.png"
            print(f"Rendering {out} ...")
            subprocess.run(
                [
                    "npx", "remotion", "still", "src/index.ts",
                    "ElectricityComposition", str(out),
                    f"--frame={f}",
                    "--log=error",
                ],
                check=True,
            )
    print("Done.")

if __name__ == "__main__":
    main()
