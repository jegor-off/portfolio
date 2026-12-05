"""Convert screenshots into AVIF + WebP at two widths, plus a manifest the build reads.

Dev-time only: the output in assets/img/ is committed, CI does not run this.
  screenshots/*.png       Studio (light/dark pairs)  -> assets/img/studio/ at 1200 and 2400 px
  screenshots/apps/*.png  side projects, phone size  -> assets/img/apps/   at 390 and 780 px
Usage: python tools/images.py
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SETS = {
    "studio": (ROOT / "screenshots", (1200, 2400), [
        "hub-page", "hub-constructor", "charts-editor", "charts-selected", "hub-chart-card",
        "search-typo", "search-layout", "search-synonym", "search-prefix", "search-editor",
    ]),
    "apps": (ROOT / "screenshots" / "apps", (390, 780), [
        "coach-muscles", "coach-today", "coach-plan", "coach-library", "coach-gym", "coach-trend",
        "phrasebook-show", "phrasebook-list", "phrasebook-ai", "phrasebook-vi", "phrasebook-ms", "phrasebook-trip",
        "chisto-today", "chisto-flat", "chisto-rhythm", "chisto-task", "chisto-run", "chisto-kit",
    ]),
}

count = 0
for folder, (src, widths, names) in SETS.items():
    out = ROOT / "assets" / "img" / folder
    out.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for name in names:
        themes = [t for t in ("light", "dark") if (src / f"{name}-{t}.png").exists()]
        for theme in themes:
            im = Image.open(src / f"{name}-{theme}.png").convert("RGB")
            w0, h0 = im.size
            manifest[name] = {"w": w0, "h": h0, "dir": folder, "ws": list(widths), "themes": themes}
            for w in widths:
                w = min(w, w0)
                r = im.resize((w, round(h0 * w / w0)), Image.LANCZOS)
                base = out / f"{name}-{theme}-{w}"
                r.save(f"{base}.avif", quality=58, speed=4)
                r.save(f"{base}.webp", quality=80, method=6)
                count += 2
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1))
print("done", count, "files")
