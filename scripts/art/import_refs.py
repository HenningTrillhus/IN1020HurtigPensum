"""Imports the hand-picked Gemini icons (folder FilosoferICon) as the final person icons.
Crops each medal to its ring and makes everything outside the circle transparent."""
import os
import numpy as np
from PIL import Image, ImageDraw

ROOT = r"C:\Users\henni\OneDrive - Universitetet i Oslo\Prosjekter\IN1020 Hurtig Pensum\Exphil\Podkast"
SRC = os.path.join(ROOT, "FilosoferICon")
ICON_DIR = os.path.join(ROOT, "Icon", "Personer")
SITE = r"C:\Users\henni\code\in1020-scroll\public\personer"

# file in FilosoferICon -> person
REFS = {
    "Gemini_Generated_Image_5usds85usds85usd.jpeg": "Locke",
    "Gemini_Generated_Image_cb2256cb2256cb22.jpeg": "Dawkins",
    "Gemini_Generated_Image_thgu6fthgu6fthgu.jpeg": "Galilei",
    "Imre Lakatos.jpeg": "Lakatos",
}


def medal_from(path):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(int)
    lum = a.mean(axis=2)
    dark = lum < 95
    ys, xs = np.where(dark)
    # the ring outline is the outermost dark thing: take robust extents
    x0, x1 = np.percentile(xs, 0.05), np.percentile(xs, 99.95)
    y0, y1 = np.percentile(ys, 0.05), np.percentile(ys, 99.95)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    r = max(x1 - x0, y1 - y0) / 2 + 1
    box = (int(cx - r), int(cy - r), int(cx + r) + 1, int(cy + r) + 1)
    crop = im.crop(box).convert("RGBA")
    n = crop.size[0]
    ss = 4
    mask = Image.new("L", (n * ss, n * ss), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, n * ss - 1, n * ss - 1], fill=255)
    mask = mask.resize((n, n), Image.LANCZOS)
    crop.putalpha(mask)
    return crop


if __name__ == "__main__":
    os.makedirs(ICON_DIR, exist_ok=True)
    os.makedirs(SITE, exist_ok=True)
    for fn, name in REFS.items():
        m = medal_from(os.path.join(SRC, fn))
        full = m.resize((2048, 2048), Image.LANCZOS)
        full.save(os.path.join(ICON_DIR, f"Person_{name}_Ikon.png"))
        flat = Image.new("RGB", full.size, (255, 255, 255))
        flat.paste(full, (0, 0), full)
        flat.save(os.path.join(ICON_DIR, f"Person_{name}_Ikon.jpeg"), quality=95)
        m.resize((256, 256), Image.LANCZOS).save(os.path.join(SITE, f"{name.lower()}.png"), optimize=True)
        print(name, m.size)
