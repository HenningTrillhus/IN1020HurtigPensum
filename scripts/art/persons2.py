"""
Second pass on the person icons: bigger faces, thinner line work, ears, eyelids, nose, shading and hair with
strands, modelled on the four Gemini references (Locke, Dawkins, Galilei, Lakatos), which are used as they are.
Everything is still drawn with code at high resolution.

    python persons2.py            # contact sheet only (scratchpad)
"""
import math
import os

import persons as P
from persons import Canvas, spline, OUT, SKIN, BG, RING, MOT

P.W = 7
W = 7
SKIN_S = "#f5bba3"     # soft shade
LINE = "#b58369"       # wrinkles and small facial lines
CY = 500               # head centre (before the 1.2x scale)


# ------------------------------------------------------------------ body
def neck_and_body(c, body_color, shape="round", collar=None):
    c.poly([(450, 600), (574, 600), (586, 790), (438, 790)], fill=SKIN, outline=OUT, w=W)
    c.poly([(450, 660), (574, 660), (580, 712), (512, 744), (444, 712)], fill=SKIN_S)
    c.poly([(450, 600), (574, 600), (586, 790), (438, 790)], outline=OUT, w=W)
    c.poly([(60, 1040), (100, 890), (240, 800), (430, 758), (594, 758), (784, 800), (924, 890), (964, 1040)], fill=body_color, outline=OUT, w=W, smooth=True)


P.neck_and_body = neck_and_body


# ------------------------------------------------------------------ face
def face(c, rx=140, ry=186, cy=CY, skin=SKIN, jaw=1.0, ear=True):
    s = skin
    if ear:
        for sx in (-1, 1):
            x = 512 + sx * (rx - 3)
            c.ellipse(x + sx * 8, cy + 26, 25, 47, fill=s, outline=OUT, w=W)
            c.stroke(spline([(x + sx * 12, cy + 4), (x + sx * 22, cy + 22), (x + sx * 10, cy + 56)]), LINE, 4)
    pts = [(512 - rx * .30, cy - ry), (512 + rx * .30, cy - ry), (512 + rx * .88, cy - ry * .62), (512 + rx, cy - ry * .12),
           (512 + rx * .96, cy + ry * .34), (512 + rx * .72 * jaw, cy + ry * .80), (512 + rx * .30 * jaw, cy + ry * .98), (512, cy + ry),
           (512 - rx * .30 * jaw, cy + ry * .98), (512 - rx * .72 * jaw, cy + ry * .80), (512 - rx * .96, cy + ry * .34),
           (512 - rx, cy - ry * .12), (512 - rx * .88, cy - ry * .62)]
    c.poly(pts, fill=s, outline=OUT, w=W, smooth=True)
    c.crescent(pts, SKIN_S, dx=-22, dy=-6)
    c.poly(pts, outline=OUT, w=W, smooth=True)


def brow(c, sx, x_in, x_out, y_in, y_out, thick, color):
    a = (512 + sx * x_in, y_in)
    b = (512 + sx * (x_in + x_out) / 2, min(y_in, y_out) - thick * .35)
    d = (512 + sx * x_out, y_out)
    pts = [(a[0], a[1] - thick * .5), (b[0], b[1] - thick * .5), (d[0], d[1] - thick * .1), (d[0], d[1] + thick * .15),
           (b[0], b[1] + thick * .55), (a[0], a[1] + thick * .5)]
    c.poly(pts, fill=color, smooth=True)


def eyes(c, y=492, gap=66, bcol="#5b5148", bthick=15, lift=0, tilt=0, bags=True, lash=False, size=1.0, lid=True):
    for sx in (-1, 1):
        x = 512 + sx * gap
        c.ellipse(x, y, 11 * size, 14 * size, fill=OUT)
        c.ellipse(x + 3, y - 5, 3.2, 3.2, fill="#ffffff")
        if lid:
            c.stroke(spline([(x - 28, y - 4), (x - 6, y - 21 * size), (x + 28, y - 7)] if sx < 0 else [(x - 28, y - 7), (x + 6, y - 21 * size), (x + 28, y - 4)]), OUT, 5)
        if bags:
            c.stroke(spline([(x - 22, y + 24), (x, y + 32), (x + 22, y + 24)]), LINE, 4)
        if lash:
            c.stroke([(x + sx * 28, y - 6), (x + sx * 40, y - 14)], OUT, 5)
        brow(c, sx, gap - 36, gap + 38, y - 42 - lift, y - 36 - lift + tilt * sx * -1, bthick, bcol)


def nose(c, y=492, size=1.0, wide=1.0):
    h = 98 * size
    c.stroke(spline([(522, y + 2), (528, y + h * .5), (540 + (wide - 1) * 14, y + h)]), OUT, 5)
    c.stroke(spline([(540 + (wide - 1) * 14, y + h), (524, y + h + 18), (502 - (wide - 1) * 12, y + h + 14), (492 - (wide - 1) * 14, y + h - 2)]), OUT, 5)
    c.stroke(spline([(492 - (wide - 1) * 14, y + h - 2), (488 - (wide - 1) * 14, y + h - 14)]), OUT, 5)
    c.stroke(spline([(504, y + h + 36), (518, y + h + 38), (530, y + h + 34)]), LINE, 4)


def mouth(c, y=648, w=48, smile=18, fem=False):
    top = spline([(512 - w, y - 4), (512 - w * .5, y + smile * .7), (512, y + smile), (512 + w * .5, y + smile * .7), (512 + w, y - 4)])
    if fem:
        low = spline([(512 + w * .92, y - 2), (512 + w * .4, y + smile + 22), (512 - w * .4, y + smile + 22), (512 - w * .92, y - 2)])
        c.poly(top + low, fill="#e89a8e")
    c.stroke(top, OUT, 6)
    c.stroke([(512 - w, y - 4), (512 - w - 7, y - 12)], OUT, 5)
    c.stroke([(512 + w, y - 4), (512 + w + 7, y - 12)], OUT, 5)
    if not fem:
        c.stroke(spline([(512 - w * .4, y + smile + 22), (512, y + smile + 28), (512 + w * .4, y + smile + 22)]), LINE, 4)


def wrinkles(c, forehead=True, nasolabial=True, crow=True, y_eye=492, gap=66, my=648):
    if forehead:
        for k, y in enumerate((CY - 138, CY - 114)):
            c.stroke(spline([(512 - 64 + k * 14, y + 2), (512, y - 8), (512 + 64 - k * 14, y + 2)]), LINE, 4)
    if nasolabial:
        for sx in (-1, 1):
            c.stroke(spline([(512 + sx * 62, y_eye + 96), (512 + sx * 82, y_eye + 140), (512 + sx * 72, my - 4)]), LINE, 4)
    if crow:
        for sx in (-1, 1):
            c.stroke([(512 + sx * (gap + 34), y_eye + 4), (512 + sx * (gap + 52), y_eye - 4)], LINE, 3)
            c.stroke([(512 + sx * (gap + 34), y_eye + 14), (512 + sx * (gap + 54), y_eye + 18)], LINE, 3)


def blush(c):
    for sx in (-1, 1):
        c.ellipse(512 + sx * 92, 590, 26, 15, fill="#f4aea0")


# ------------------------------------------------------------------ hair
def hair_back(c, color, dark, length=0, vol=1.0, rx=158, top=CY - 216, wave=0.0, bottom_flat=False):
    pts = []
    n = 36
    for i in range(n + 1):
        a = math.radians(175 + 190 * i / n)
        pts.append((512 + rx * vol * math.cos(a), CY - 20 + (CY - 20 - top) * math.sin(a) * vol))
    if length:
        lx, rx2 = pts[0][0] - 4, pts[-1][0] + 4
        y0 = pts[0][1]
        pts = [(lx + 18, y0 + length)] + [(lx - 6, y0 + length * .62), (lx, y0 + length * .3)] + pts + [(rx2, y0 + length * .3), (rx2 + 6, y0 + length * .62), (rx2 - 18, y0 + length)]
        if not bottom_flat:
            pts += [(512 + 50, y0 + length + 14), (512, y0 + length - 6), (512 - 50, y0 + length + 14)]
    c.poly(pts, fill=color, outline=OUT, w=W, smooth=True)
    if length:
        y0 = CY - 20
        for sx in (-1, 1):
            for k, off in enumerate((136, 160)):
                x = 512 + sx * off * vol
                c.stroke(spline([(x - sx * 4, y0 - 10 + k * 8), (x + sx * 12, y0 + length * .35), (x - sx * 8, y0 + length * .7), (x + sx * 6 - sx * k * 6, y0 + length * .95)]), dark, 4)


def hair_front(c, color, dark, part=0.3, vol=1.0, rx=150, hair_y=None, sweep=1.0, bump=0.035):
    """Hair over the top of the head with a hairline and strand lines following the skull."""
    hy = hair_y if hair_y is not None else CY - 120
    top = CY - 186 - 18 * vol
    left = (512 - rx * 1.03, CY - 20)
    right = (512 + rx * 1.03, CY - 20)
    outer = [left, (512 - rx * 1.04, CY - 90)]
    n = 22
    ry = (CY - 20) - top
    for i in range(1, n):
        ang = math.radians(188 + 164 * i / n)
        rr = 1 + bump * math.sin(i * 1.7)
        outer.append((512 + rx * 1.06 * rr * math.cos(ang), CY - 24 + ry * rr * math.sin(ang)))
    outer += [(512 + rx * 1.04, CY - 90), right]
    inner = [(512 + rx * .90, CY - 70), (512 + rx * .74, hy + 6), (512 + rx * .30 + part * 30, hy - 18), (512 + part * 70, hy - 4 - 28 * sweep),
             (512 - rx * .34, hy - 6), (512 - rx * .74, hy + 12), (512 - rx * .90, CY - 60)]
    c.poly(outer + inner, fill=color, outline=OUT, w=W, smooth=True)
    for k, t in enumerate((-.62, -.3, .02, .34, .64)):
        x0 = 512 + part * 60 + t * rx * .72
        c.stroke(spline([(x0, hy - 14 - 14 * (1 - abs(t))), (x0 + t * 36 - part * 20, (hy + top) / 2 + 12), (512 + t * rx * .96, top + 38 + abs(t) * 44)]), dark, 4)


def hair_sides(c, color, dark, outer=64, y0=CY - 60, y1=CY + 80):
    """Hair at the sides only (bald top)."""
    for sx in (-1, 1):
        pts = [(512 + sx * 128, y0), (512 + sx * (128 + outer * .6), y0 + 8), (512 + sx * (128 + outer), y0 + 56), (512 + sx * (126 + outer * .8), y1),
               (512 + sx * 140, y1 - 24), (512 + sx * 136, y0 + 60)]
        c.poly(pts, fill=color, outline=OUT, w=W, smooth=True)
        c.stroke(spline([(512 + sx * (136 + outer * .5), y0 + 18), (512 + sx * (136 + outer * .7), y0 + 56), (512 + sx * (134 + outer * .5), y1 - 14)]), dark, 4)


def curls(c, color, dark, pts, r=34):
    for x, y in pts:
        c.ellipse(x, y, r, r, fill=color, outline=OUT, w=6)
        c.arc(x, y, r * .55, 200, 350, dark, 4)


# ------------------------------------------------------------------ extra clothes
def collar_shirt(c, jacket, shirt="#eeede8", tie=None, open_collar=True):
    """Jacket with big lapels like in the references."""
    P.suit(c, jacket, shirt=shirt, tie=tie, open_collar=open_collar)
    for sx in (-1, 1):
        c.stroke([(512 + sx * 150, 940), (512 + sx * 186, 986)], OUT, 5)


# ------------------------------------------------------------------ people
def sokrates(c):
    P.tunic(c, "#f2f1ec")
    hair_sides(c, "#a3a3a0", "#7a7a77", outer=60, y0=CY - 70, y1=CY + 70)
    face(c, rx=146, ry=186)
    eyes(c, gap=68, bcol="#8d8d8a", bthick=20, lift=2, tilt=-4, size=1.05)
    nose(c, size=.95, wide=1.9)
    wrinkles(c, nasolabial=False)
    P.beard(c, "#aaaaa6", "full", dark="#898985")
    mouth(c, y=688, w=34, smile=6)


def platon(c):
    hair_back(c, "#7a6350", "#5a4a3b", length=230, vol=1.08)
    P.tunic(c, "#f2f1ec", cloak="#4a4743")
    face(c)
    hair_front(c, "#7a6350", "#5a4a3b", part=0.4, vol=1.02, hair_y=CY - 128)
    eyes(c, bcol="#4a3d33", bthick=16)
    nose(c)
    wrinkles(c, nasolabial=False)
    P.beard(c, "#5d4a3b", "full", dark="#45382c")
    mouth(c, y=684, w=30, smile=6)


def aristoteles(c):
    P.tunic(c, "#8f8c87", cloak="#6f6c68", brooch=True)
    curls(c, "#4b3f36", "#6b5c50", [(372, 430), (366, 360), (400, 310), (456, 282), (520, 274), (584, 284), (640, 312), (672, 362), (668, 432), (380, 500), (660, 500)], r=40)
    face(c)
    curls(c, "#4b3f36", "#6b5c50", [(404, 372), (456, 346), (512, 338), (568, 346), (620, 372), (440, 392), (512, 384), (584, 392)], r=30)
    eyes(c, bcol="#3c322a", bthick=17, lift=2)
    nose(c)
    wrinkles(c, forehead=False, nasolabial=False)
    P.beard(c, "#5b5047", "short")
    mouth(c, y=672, w=30, smile=7)


def einstein(c):
    P.sweater(c, "#6d6a66", "#57544f")
    P.wild_hair(c, "#eae9e5")
    face(c, jaw=1.04)
    c.poly([(380, 396), (420, 346), (480, 332), (512, 360), (548, 332), (606, 346), (646, 396), (620, 410), (560, 372), (512, 396), (464, 372), (404, 410)], fill="#eae9e5", outline=OUT, w=W, smooth=True)
    eyes(c, bcol="#d7d6d1", bthick=22, lift=-4, tilt=-5, size=1.1)
    nose(c, size=1.12, wide=1.25)
    wrinkles(c, forehead=False)
    P.beard(c, "#eae9e5", "none", mustache=True)
    mouth(c, y=676, w=32, smile=10)


def mill(c):
    hair_back(c, "#3e3430", "#2b231f", vol=1.0)
    P.victorian(c)
    face(c, rx=136, ry=190, jaw=.92)
    hair_front(c, "#3e3430", "#2b231f", part=-0.6, vol=.96, hair_y=CY - 112)
    P.beard(c, "#3e3430", "whiskers", mustache=False)
    eyes(c, bcol="#2b231f", bthick=17, lift=1)
    nose(c, size=1.04)
    wrinkles(c, forehead=False)
    mouth(c, y=654, w=38, smile=4)


def foot(c):
    hair_back(c, "#b0aea9", "#8d8b86", length=70, vol=1.04)
    P.cardigan(c, "#6a665f", "#cfcbc0", "#3a3733")
    face(c, rx=136, ry=184, jaw=.92)
    hair_front(c, "#b0aea9", "#8d8b86", part=0.5, vol=.98, hair_y=CY - 122, sweep=.6)
    eyes(c, bcol="#8f8d88", bthick=13, lift=0, size=.95)
    P.glasses(c, r=52, w=7)
    nose(c, size=.92)
    wrinkles(c, forehead=False, crow=True)
    blush(c)
    mouth(c, y=650, w=44, smile=18)


def naess(c):
    hair_back(c, "#f0efeb", "#cfcdc7", length=74, vol=1.1)
    P.sweater(c, "#7d786f", "#625d54")
    face(c, rx=140, ry=188)
    hair_front(c, "#f0efeb", "#cfcdc7", part=0.6, vol=1.08, hair_y=CY - 126)
    eyes(c, bcol="#e2e1dc", bthick=24, lift=-2, tilt=-3, size=1.05)
    nose(c, size=1.08, wide=1.1)
    wrinkles(c)
    mouth(c, y=654, w=46, smile=14)


def street(c):
    hair_back(c, "#3b322e", "#251f1c", length=290, vol=1.08)
    collar_shirt(c, "#46525a", shirt="#e6e4de")
    face(c, rx=134, ry=186, jaw=.9)
    hair_front(c, "#3b322e", "#251f1c", part=0.0, vol=1.0, hair_y=CY - 118, sweep=.3)
    eyes(c, bcol="#251f1c", bthick=12, lift=1, size=.98, lash=True, bags=False)
    nose(c, size=.92)
    blush(c)
    mouth(c, y=652, w=44, smile=18, fem=True)


def haslanger(c):
    hair_back(c, "#b3b1ac", "#8f8d88", vol=1.04)
    P.cardigan(c, "#7a8a91", "#e4e1da", "#3a3733")
    face(c, rx=136, ry=184, jaw=.92)
    hair_front(c, "#b3b1ac", "#8f8d88", part=0.3, vol=1.0, hair_y=CY - 122, sweep=.5)
    eyes(c, bcol="#908e89", bthick=12, lift=0, size=.98, lash=True, bags=False)
    nose(c, size=.92)
    wrinkles(c, forehead=False, crow=True)
    blush(c)
    mouth(c, y=650, w=44, smile=16, fem=True)


def wikforss(c):
    hair_back(c, "#b99b75", "#94784f", length=230, vol=1.06)
    P.sweater(c, "#4b4d54", "#3a3c42", turtle=False)
    c.poly([(420, 770), (604, 770), (590, 850), (512, 900), (434, 850)], fill="#d8d3c8", outline=OUT, w=W, smooth=True)
    face(c, rx=136, ry=184, jaw=.9)
    hair_front(c, "#b99b75", "#94784f", part=-0.7, vol=1.0, hair_y=CY - 122, sweep=.4)
    eyes(c, bcol="#8a6f4e", bthick=12, lift=0, size=.98, lash=True, bags=False)
    nose(c, size=.9)
    blush(c)
    mouth(c, y=650, w=44, smile=18, fem=True)


def velleman(c):
    hair_back(c, "#9a8f80", "#776d60", vol=1.0)
    collar_shirt(c, "#3b4a59", shirt="#eeede8")
    face(c, rx=140, ry=188)
    hair_front(c, "#9a8f80", "#776d60", part=-0.4, vol=1.0, hair_y=CY - 118)
    eyes(c, bcol="#6f665a", bthick=15, lift=0)
    P.glasses(c, style="rect", r=54, w=8)
    nose(c)
    wrinkles(c)
    mouth(c, y=652, w=46, smile=14)


def benatar(c):
    hair_back(c, "#2c2623", "#1d1917", vol=1.0)
    collar_shirt(c, "#4d4a45", shirt="#d9d6cd")
    face(c, rx=140, ry=188)
    hair_front(c, "#2c2623", "#1d1917", part=0.5, vol=1.0, hair_y=CY - 118)
    P.beard(c, "#4a413b", "short", mustache=False)
    eyes(c, bcol="#1d1917", bthick=17, lift=0, bags=False)
    nose(c)
    wrinkles(c, forehead=False)
    mouth(c, y=664, w=40, smile=8)


NEW = {
    "Velleman": velleman, "Benatar": benatar, "Mill": mill, "Einstein": einstein, "Foot": foot, "Naess": naess,
    "Street": street, "Haslanger": haslanger, "Wikforss": wikforss, "Sokrates": sokrates, "Platon": platon, "Aristoteles": aristoteles,
}
SCALE = 1.2
SCALE_AT = (512, 1000)


def medal(name, size=2048, out_dir="."):
    """Like persons.medal, but with the new figures and a bigger face."""
    fn = NEW[name]
    _, bg, motifs = P.PEOPLE[name]
    base = Canvas()
    base.ellipse(512, 512, 482, 482, fill=RING, outline=OUT, w=W)
    base.ellipse(512, 512, 412, 412, fill=BG[bg], outline=OUT, w=W)
    layer = Canvas()
    fn(layer)
    layer.scale_about(SCALE, *SCALE_AT)
    for m, x, y, s in motifs:
        m(layer, x, y, s)
    layer.clip_circle(512, 512, 406)
    base.paste_layer(layer)
    base.ellipse(512, 512, 412, 412, outline=OUT, w=W)
    os.makedirs(out_dir, exist_ok=True)
    base.save_png(os.path.join(out_dir, f"Person_{name}_Ikon.png"), size=size)
    base.save_jpeg(os.path.join(out_dir, f"Person_{name}_Ikon.jpeg"), size=size)


if __name__ == "__main__":
    import sys
    from PIL import Image
    d = sys.argv[1]
    names = sys.argv[2:] or list(NEW)
    for n in names:
        medal(n, 640, d)
    w = 400
    cols = 4
    rows = (len(names) + cols - 1) // cols
    sh = Image.new("RGB", (w * cols, w * rows), "white")
    for i, n in enumerate(names):
        sh.paste(Image.open(os.path.join(d, f"Person_{n}_Ikon.jpeg")).resize((w, w)), ((i % cols) * w, (i // cols) * w))
    sh.save(os.path.join(d, "sheet_new.jpg"))
