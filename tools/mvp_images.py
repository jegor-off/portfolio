"""Images of the MVP holiday issue: screenshots/mvp/ (exported from the deck, not committed) -> assets/img/mvp/.

Photos and the cut-out go out as AVIF + WebP for <picture>; tinsel backdrops as one WebP each, used from mvp.css.
Usage: python tools/mvp_images.py
"""
import json
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "screenshots" / "mvp", ROOT / "assets" / "img" / "mvp"
OUT.mkdir(parents=True, exist_ok=True)
for f in OUT.glob("*"):
    f.unlink()

manifest = {}
for src in sorted(SRC.iterdir()):
    name, im = src.stem, Image.open(src)
    im = im.convert("RGBA" if im.mode == "RGBA" else "RGB")
    im = Image.frombytes(im.mode, im.size, im.tobytes())  # pixels only, no metadata
    w0, h0 = im.size
    if name.startswith("tinsel"):
        im.save(OUT / f"{name}.webp", quality=66, method=6)
        continue
    ws = [w0] if w0 <= 640 else [w0 // 2, w0]
    for w in ws:
        r = im.resize((w, round(h0 * w / w0)), Image.LANCZOS)
        r.save(OUT / f"{name}-{w}.avif", quality=60, speed=4)
        r.save(OUT / f"{name}-{w}.webp", quality=80, method=6)
    manifest[name] = {"w": w0, "h": h0, "dir": "mvp", "ws": ws}

# The home page wears the silver tinsel in the site's own two colours. The curtain's vignette is levelled out, then
# brightness becomes transparency: ink strands for the light theme (shadows stay), paper strands for the dark one (glints stay).
g = Image.open(SRC / "tinsel-silver.jpeg").convert("L")
g = g.crop((0, 0, g.width, round(g.height * .62))).resize((1440, 680), Image.LANCZOS)
soft = g.filter(ImageFilter.GaussianBlur(52))
flat = Image.frombytes("L", g.size, bytes(min(255, round(105 * a / max(b, 8))) for a, b in zip(g.tobytes(), soft.tobytes())))
flat = ImageOps.autocontrast(flat, cutoff=(1, 1))
for name, rgb, alpha in (("day", (22, 21, 19), ImageOps.invert(flat).point(lambda v: round((v / 255) ** 1.5 * 215))),
                         ("night", (242, 239, 232), flat.point(lambda v: round((v / 255) ** 1.7 * 215)))):
    im = Image.new("RGBA", g.size, rgb)
    im.putalpha(alpha)
    im.save(OUT / f"tinsel-{name}.webp", quality=50, alpha_quality=25, method=6)

(OUT / "manifest.json").write_text(json.dumps(manifest, indent=1))
print(len(manifest), "images")
