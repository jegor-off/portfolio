"""Contact sheet of band frames from tools/shoot.mjs (BANDS=1). Usage: python tools/sheet.py <dir> <slug> <width> <theme>"""
import sys, glob
from PIL import Image
d, slug, w, t = sys.argv[1:5]
files = sorted(glob.glob(f"{d}/{slug}-{w}-{t}-band*.png"))
sc = 0.5 if int(w) > 800 else 1
fr = [Image.open(f) for f in files]
fr = [f.resize((int(f.width * sc), int(f.height * sc))) for f in fr]
cols = 2 if int(w) > 800 else len(fr)
rows = -(-len(fr) // cols)
sheet = Image.new("RGB", (fr[0].width * cols + 10 * (cols + 1), fr[0].height * rows + 10 * (rows + 1)), "#777")
for i, f in enumerate(fr):
    sheet.paste(f, (10 + (i % cols) * (f.width + 10), 10 + (i // cols) * (f.height + 10)))
out = f"{d}/_{slug}-{w}-{t}.png"
sheet.save(out); print(out)
