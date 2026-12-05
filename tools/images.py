"""Convert Studio screenshots (screenshots/*.png) into AVIF + WebP at two widths.

Dev-time only: the output in assets/img/studio/ is committed, CI does not run this.
Usage: python tools/images.py
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "screenshots"
OUT = ROOT / "assets" / "img" / "studio"
WIDTHS = (1200, 2400)
NAMES = [
    "hub-page", "hub-constructor", "charts-editor", "charts-selected", "hub-chart-card",
    "search-typo", "search-layout", "search-synonym", "search-prefix", "search-editor",
]

OUT.mkdir(parents=True, exist_ok=True)
manifest = {}
for name in NAMES:
    for theme in ("light", "dark"):
        im = Image.open(SRC / f"{name}-{theme}.png").convert("RGB")
        w0, h0 = im.size
        manifest[name] = {"w": w0, "h": h0}
        for w in WIDTHS:
            w = min(w, w0)
            h = round(h0 * w / w0)
            r = im.resize((w, h), Image.LANCZOS)
            base = OUT / f"{name}-{theme}-{w}"
            r.save(f"{base}.avif", quality=58, speed=4)
            r.save(f"{base}.webp", quality=80, method=6)
(OUT / "manifest.json").write_text(json.dumps(manifest, indent=1))
print("done", len(NAMES) * 2 * len(WIDTHS) * 2, "files")
