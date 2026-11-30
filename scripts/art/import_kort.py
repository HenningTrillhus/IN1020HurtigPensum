"""Importerer flashcard-bannere og ramme (Exphil/Podkast/Kort/Banner).
Ramme: magenta (utenfor og i midtfeltet) gjøres gjennomsiktig og bildet beskjæres til rammens ytterkant.
Bannere: 3:4, skaleres ned til samme størrelse som rammen."""
import glob, json, os
import numpy as np
from PIL import Image

SRC = r"C:\Users\henni\OneDrive - Universitetet i Oslo\Prosjekter\IN1020 Hurtig Pensum\Exphil\Podkast\Kort\Banner"
OUT = r"C:\Users\henni\code\in1020-scroll\public\content\exphil"
W, H = 896, 1200


def magenta_alpha(rgb):
    a = rgb.astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # hvor «magenta» pikselen er: høy rød og blå, lav grønn
    m = np.clip(((r + b) / 2 - g - 60) / 120, 0, 1)
    return 1 - m


def main():
    im = Image.open(os.path.join(SRC, "Ramme.jpeg")).convert("RGB")
    rgb = np.asarray(im)
    alpha = magenta_alpha(rgb)
    solid = alpha > 0.5
    # ytterkant = rammens omriss (alt som er ramme); midtfeltet er hullet inni
    ys, xs = np.where(solid)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    crop = rgb[y0:y1, x0:x1]
    al = alpha[y0:y1, x0:x1]
    # fjern magentakanten fra anti-aliasing: dra fargen mot grønn-kanalen der alpha er delvis
    out = crop.astype(float)
    part = (al < 1)[..., None]
    gray = out[..., 1:2]
    out = np.where(part, np.clip(out * 0 + np.concatenate([gray, gray, gray], axis=2), 0, 255), out)
    # mørkere halvgjennomsiktige kanter ser pene ut mot mørk bakgrunn
    rgba = np.dstack([out.astype(np.uint8), (al * 255).astype(np.uint8)])
    frame = Image.fromarray(rgba, "RGBA").resize((W, H), Image.LANCZOS)
    frame.save(os.path.join(OUT, "kort-ramme.webp"), quality=90, method=6)

    # hullet: største sammenhengende gjennomsiktige område innenfor rammen
    a = np.asarray(frame)[..., 3]
    inner = a < 128
    cy, cx = H // 2, W // 2
    row = inner[cy]
    col = inner[:, cx]
    left = cx
    while left > 0 and row[left - 1]:
        left -= 1
    right = cx
    while right < W - 1 and row[right + 1]:
        right += 1
    top = cy
    while top > 0 and col[top - 1]:
        top -= 1
    bottom = cy
    while bottom < H - 1 and col[bottom + 1]:
        bottom += 1
    hole = {"left": left / W, "right": 1 - (right + 1) / W, "top": top / H, "bottom": 1 - (bottom + 1) / H}
    print("hull (andel av kortet):", {k: round(v, 4) for k, v in hole.items()})
    json.dump(hole, open(os.path.join(os.path.dirname(__file__), "_hole.json"), "w"))

    for pattern, name in [("Vite.jpeg", "vite"), ("V*re.jpeg", "vaere"), ("Gj*re.jpeg", "gjore")]:
        f = glob.glob(os.path.join(SRC, pattern))[0]
        b = Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS)
        b.save(os.path.join(OUT, f"kort-{name}.webp"), quality=82, method=6)
        print("banner", name)


if __name__ == "__main__":
    main()
