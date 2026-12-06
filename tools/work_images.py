"""Work screenshots from kit/ (interface rebuilds with sample data) -> assets/img/work/ as WebP.

kit/ is not committed. Output has no metadata: images are re-encoded from pixels only.
Usage: python tools/work_images.py
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "kit", ROOT / "assets" / "img" / "work"
WIDTHS = (1200, 2400)
# name on the site: (kit file, crop box or None)
SHOTS = {
    "work-charts": ("s01-studio-charts.png", None),
    "work-hubs": ("s02-studio-hubs.png", None),
    "work-design-system": ("s04-design-system.png", None),
    "work-pulse": ("s05-pulse.png", None),
    "work-kpi": ("s08-kpi.png", None),
    "work-bot": ("s09-bot.png", None),
    "work-dispatch": ("s10-dispatch.png", None),
    # only the bottom row of slides: the load heatmap and the block library
    "work-report": ("s13-report.png", (0, 820, 2880, 1700)),
    "work-writing": ("s14-writing.png", None),
}

OUT.mkdir(parents=True, exist_ok=True)
for f in OUT.glob("*"):
    f.unlink()
manifest = {}
for name, (file, box) in SHOTS.items():
    src = Image.open(SRC / file).convert("RGB")
    if box:
        src = src.crop(box)
    im = Image.frombytes("RGB", src.size, src.tobytes())  # pixels only, no metadata
    w0, h0 = im.size
    manifest[name] = {"w": w0, "h": h0, "dir": "work", "ws": list(WIDTHS), "themes": ["light"], "fmt": ["webp"]}
    for w in WIDTHS:
        w = min(w, w0)
        im.resize((w, round(h0 * w / w0)), Image.LANCZOS).save(OUT / f"{name}-light-{w}.webp", quality=80, method=6)
(OUT / "manifest.json").write_text(json.dumps(manifest, indent=1))
print(len(manifest), "shots")
