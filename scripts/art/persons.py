"""
Exphil persons: 14 cartoon medals and 14 banners, drawn with code at high resolution (no pixelation).
Same idea as the pixel tool (draw with code, save PNG), but smooth.

    python persons.py                 # everything
    python persons.py icons Mill      # only some icons
    python persons.py banners         # all banners
Options: --size 2048 (icons)  --out DIR
"""
import math
import os
import random
import sys

from vector_draw import Canvas, spline

OUT = "#3a3733"
SKIN = "#ffd3bc"
SKIN_D = "#e9a98f"      # wrinkles, blush, shadows
RING = "#a79f8e"
MOT = "#a39b84"         # thin motif lines in icons
BG = {"dark": "#58544f", "sand": "#c9ad83", "marble": "#ecebe6"}
W = 11


# =========================================================== motifs (thin outlines)
def m_dna(c, x, y, s=1.0, col=MOT, w=7):
    for sign in (1, -1):
        c.stroke([(x + sign * 34 * s * math.sin(i / 5), y - 90 * s + i * 9 * s) for i in range(21)], col, w)
    for i in range(0, 21, 3):
        a = x + 34 * s * math.sin(i / 5)
        c.stroke([(a, y - 90 * s + i * 9 * s), (2 * x - a, y - 90 * s + i * 9 * s)], col, w * 0.85)


def m_flask(c, x, y, s=1.0, col=MOT, w=7):
    c.poly([(x - 14 * s, y - 70 * s), (x + 14 * s, y - 70 * s), (x + 14 * s, y - 30 * s), (x + 55 * s, y + 40 * s), (x - 55 * s, y + 40 * s), (x - 14 * s, y - 30 * s)], outline=col, w=w)
    for dx, dy, r in ((-18, 10, 8), (8, 22, 6), (22, 2, 5)):
        c.ellipse(x + dx * s, y + dy * s, r * s, r * s, outline=col, w=w * 0.7)


def m_telescope(c, x, y, s=1.0, col=MOT, w=7):
    c.poly([(x - 70 * s, y + 20 * s), (x + 50 * s, y - 50 * s), (x + 64 * s, y - 28 * s), (x - 56 * s, y + 42 * s)], outline=col, w=w)
    c.stroke([(x + 50 * s, y - 50 * s), (x + 60 * s, y - 68 * s)], col, w)
    c.stroke([(x - 14 * s, y + 24 * s), (x - 38 * s, y + 90 * s)], col, w)
    c.stroke([(x - 14 * s, y + 24 * s), (x + 16 * s, y + 90 * s)], col, w)


def m_sun(c, x, y, s=1.0, col=MOT, w=7):
    c.ellipse(x, y, 42 * s, 42 * s, outline=col, w=w)
    for dx, dy, r in ((-12, -10, 6), (10, 8, 5), (14, -16, 4)):
        c.ellipse(x + dx * s, y + dy * s, r * s, r * s, fill=col)


def m_clock(c, x, y, s=1.0, col=MOT, w=7):
    c.ellipse(x, y, 48 * s, 48 * s, outline=col, w=w)
    c.stroke([(x, y), (x, y - 30 * s)], col, w)
    c.stroke([(x, y), (x + 22 * s, y + 8 * s)], col, w)


def m_grid(c, x, y, s=1.0, col=MOT, w=5):
    for i in range(5):
        c.stroke(spline([(x - 70 * s, y + (i - 2) * 22 * s), (x, y + (i - 2) * 22 * s + 18 * s), (x + 70 * s, y + (i - 2) * 22 * s)]), col, w)
        c.stroke(spline([(x + (i - 2) * 30 * s, y - 50 * s), (x + (i - 2) * 30 * s + 10 * s, y + 4 * s), (x + (i - 2) * 30 * s, y + 56 * s)]), col, w)


def m_scale(c, x, y, s=1.0, col=MOT, w=7):
    c.stroke([(x, y - 60 * s), (x, y + 60 * s)], col, w)
    c.stroke([(x - 60 * s, y - 40 * s), (x + 60 * s, y - 40 * s)], col, w)
    for sx in (-60, 60):
        c.stroke([(x + sx * s, y - 40 * s), (x + (sx - 22) * s, y + 4 * s)], col, w * 0.7)
        c.stroke([(x + sx * s, y - 40 * s), (x + (sx + 22) * s, y + 4 * s)], col, w * 0.7)
        c.poly([(x + (sx - 28) * s, y + 4 * s), (x + (sx + 28) * s, y + 4 * s), (x + (sx + 16) * s, y + 20 * s), (x + (sx - 16) * s, y + 20 * s)], outline=col, w=w * 0.85)
    c.stroke([(x - 28 * s, y + 62 * s), (x + 28 * s, y + 62 * s)], col, w)


def m_mountain(c, x, y, s=1.0, col=MOT, w=7):
    c.poly([(x - 70 * s, y + 50 * s), (x - 10 * s, y - 50 * s), (x + 20 * s, y - 10 * s), (x + 40 * s, y - 30 * s), (x + 80 * s, y + 50 * s)], outline=col, w=w, closed=False)
    c.stroke([(x - 28 * s, y - 14 * s), (x - 10 * s, y - 2 * s), (x + 6 * s, y - 14 * s)], col, w * 0.85)


def m_tree(c, x, y, s=1.0, col=MOT, w=7):
    c.stroke([(x, y + 54 * s), (x, y - 6 * s)], col, w)
    c.ellipse(x, y - 30 * s, 34 * s, 32 * s, outline=col, w=w)
    c.stroke([(x, y + 14 * s), (x - 20 * s, y - 2 * s)], col, w * 0.7)
    c.stroke([(x, y + 4 * s), (x + 18 * s, y - 14 * s)], col, w * 0.7)


def m_fly(c, x, y, s=1.0, col=MOT, w=6):
    c.ellipse(x, y, 12 * s, 26 * s, outline=col, w=w)
    c.ellipse(x - 26 * s, y - 20 * s, 22 * s, 11 * s, outline=col, w=w)
    c.ellipse(x + 26 * s, y - 20 * s, 22 * s, 11 * s, outline=col, w=w)
    c.ellipse(x, y - 34 * s, 9 * s, 9 * s, outline=col, w=w)


def m_column(c, x, y, s=1.0, col=MOT, w=7):
    c.stroke([(x - 36 * s, y - 60 * s), (x + 36 * s, y - 60 * s)], col, w * 1.1)
    c.stroke([(x - 36 * s, y + 60 * s), (x + 36 * s, y + 60 * s)], col, w * 1.1)
    for dx in (-22, 0, 22):
        c.stroke([(x + dx * s, y - 56 * s), (x + dx * s, y + 56 * s)], col, w * 0.8)


def m_solids(c, x, y, s=1.0, col=MOT, w=7):
    c.ellipse(x - 46 * s, y + 20 * s, 30 * s, 30 * s, outline=col, w=w)
    c.rect(x + 2 * s, y - 8 * s, x + 54 * s, y + 44 * s, outline=col, w=w)
    c.poly([(x - 20 * s, y - 20 * s), (x + 12 * s, y - 78 * s), (x + 44 * s, y - 20 * s)], outline=col, w=w)


def m_scroll(c, x, y, s=1.0, col=MOT, w=7):
    c.rect(x - 40 * s, y - 56 * s, x + 40 * s, y + 56 * s, outline=col, w=w, r=10)
    for i in range(3):
        c.stroke([(x - 22 * s, y - 24 * s + i * 22 * s), (x + 22 * s, y - 24 * s + i * 22 * s)], col, w * 0.7)


def m_quill(c, x, y, s=1.0, col=MOT, w=6):
    c.poly([(x - 50 * s, y + 60 * s), (x + 10 * s, y - 40 * s), (x + 56 * s, y - 70 * s), (x + 40 * s, y - 10 * s), (x - 30 * s, y + 50 * s)], outline=col, w=w)
    c.stroke([(x - 50 * s, y + 60 * s), (x + 40 * s, y - 50 * s)], col, w * 0.7)


def m_cubes(c, x, y, s=1.0, col=MOT, w=6):
    for i in range(4):
        c.rect(x - 84 * s + i * 44 * s, y - 20 * s, x - 56 * s + i * 44 * s, y + 8 * s, outline=col, w=w)


def m_acorn(c, x, y, s=1.0, col=MOT, w=6):
    c.ellipse(x - 40 * s, y + 20 * s, 16 * s, 20 * s, outline=col, w=w)
    c.stroke([(x - 22 * s, y + 14 * s), (x, y - 10 * s)], col, w * 0.8)
    m_tree(c, x + 30 * s, y + 10 * s, 0.6 * s, col, w)


def m_shield(c, x, y, s=1.0, col=MOT, w=7):
    c.poly([(x - 44 * s, y - 50 * s), (x + 44 * s, y - 50 * s), (x + 44 * s, y + 6 * s), (x, y + 56 * s), (x - 44 * s, y + 6 * s)], outline=col, w=w)
    c.ellipse(x, y - 8 * s, 16 * s, 16 * s, outline=col, w=w * 0.85)


def m_comet(c, x, y, s=1.0, col=MOT, w=6):
    c.ellipse(x, y, 22 * s, 22 * s, outline=col, w=w)
    for dy in (-8, 8):
        c.stroke([(x - 20 * s, y + dy * s), (x - 90 * s, y - 50 * s + dy * 3 * s)], col, w * 0.8)


def m_book(c, x, y, s=1.0, col=MOT, w=7):
    c.poly([(x - 64 * s, y - 30 * s), (x, y - 14 * s), (x, y + 50 * s), (x - 64 * s, y + 32 * s)], outline=col, w=w)
    c.poly([(x + 64 * s, y - 30 * s), (x, y - 14 * s), (x, y + 50 * s), (x + 64 * s, y + 32 * s)], outline=col, w=w)


def m_lens(c, x, y, s=1.0, col=MOT, w=7):
    c.ellipse(x, y, 38 * s, 38 * s, outline=col, w=w)
    c.stroke([(x + 28 * s, y + 28 * s), (x + 66 * s, y + 66 * s)], col, w * 1.3)


def m_blocks(c, x, y, s=1.0, col=MOT, w=6):
    c.rect(x - 60 * s, y - 20 * s, x - 10 * s, y + 30 * s, outline=col, w=w)
    c.rect(x - 10 * s, y - 20 * s, x + 40 * s, y + 30 * s, outline=col, w=w)
    c.rect(x - 35 * s, y - 70 * s, x + 15 * s, y - 20 * s, outline=col, w=w)


def m_stars_scale(c, x, y, s=1.0, col=MOT, w=7):
    m_scale(c, x, y, s, col, w)
    for dx, dy in ((-80, 40), (-64, 56), (-46, 44)):
        c.ellipse(x + dx * s, y + dy * s - 12 * s, 5 * s, 5 * s, fill=col)


# =========================================================== face parts
def neck_and_body(c, body_color, shape="round", collar=None):
    # neck first, then the clothes on top so the collar hides the join
    c.poly([(446, 600), (578, 600), (590, 790), (434, 790)], fill=SKIN, outline=OUT, w=W)
    c.poly([(446, 700), (578, 700), (584, 740), (440, 740)], fill=SKIN_D)
    c.poly([(446, 600), (578, 600), (590, 790), (434, 790)], outline=OUT, w=W)
    c.poly([(60, 1040), (100, 890), (240, 800), (430, 758), (594, 758), (784, 800), (924, 890), (964, 1040)], fill=body_color, outline=OUT, w=W, smooth=True)


def head(c, rx=154, ry=192, cy=500, skin=SKIN):
    for sx in (-1, 1):
        c.ellipse(512 + sx * (rx + 2), cy + 14, 32, 50, fill=skin, outline=OUT, w=W)
        c.arc(512 + sx * (rx + 6), cy + 16, 15, -90 if sx < 0 else 90, 90 if sx < 0 else 270, SKIN_D, 8)
    pts = [(512 - rx * 0.32, cy - ry), (512 + rx * 0.32, cy - ry), (512 + rx * 0.84, cy - ry * 0.56), (512 + rx, cy - 18),
           (512 + rx * 0.98, cy + ry * 0.42), (512 + rx * 0.62, cy + ry * 0.86), (512, cy + ry * 1.0),
           (512 - rx * 0.62, cy + ry * 0.86), (512 - rx * 0.98, cy + ry * 0.42), (512 - rx, cy - 18), (512 - rx * 0.84, cy - ry * 0.56)]
    c.poly(pts, fill=skin, outline=OUT, w=W, smooth=True)


def eyes(c, y=492, gap=64, brow="#5b5148", brow_w=13, lift=0, r=(15, 19), slant=0):
    for sx in (-1, 1):
        x = 512 + sx * gap
        c.ellipse(x, y, r[0], r[1], fill=OUT)
        c.stroke(spline([(x - 38, y - 38 - lift + slant * sx), (x, y - 54 - lift), (x + 38, y - 36 - lift - slant * sx)]), brow, brow_w)


def nose(c, size=1.0, y=520):
    c.stroke(spline([(520, y - 12), (512, y + 36 * size), (494, y + 58 * size), (516, y + 68 * size), (540, y + 56 * size)]), OUT, 10)


def mouth(c, y=640, w=52, smile=20, thick=11):
    c.stroke(spline([(512 - w, y - 4), (512, y + smile), (512 + w, y - 4)]), OUT, thick)


def wrinkles(c, forehead=True, cheeks=True, eyes_y=492, gap=64):
    if forehead:
        for k, y in enumerate((392, 414)):
            c.stroke(spline([(446 + k * 14, y), (512, y - 8), (578 - k * 14, y)]), SKIN_D, 6)
    if cheeks:
        for sx in (-1, 1):
            c.stroke(spline([(512 + sx * 96, 566), (512 + sx * 112, 606), (512 + sx * 100, 640)]), SKIN_D, 6)
            c.stroke(spline([(512 + sx * (gap + 30), eyes_y + 32), (512 + sx * gap, eyes_y + 44), (512 + sx * (gap - 30), eyes_y + 34)]), SKIN_D, 5)


def glasses(c, y=492, gap=64, r=52, style="round", color=OUT, w=11):
    for sx in (-1, 1):
        x = 512 + sx * gap
        if style == "round":
            c.ellipse(x, y, r, r, outline=color, w=w)
        else:
            c.rect(x - r, y - r * 0.78, x + r, y + r * 0.78, outline=color, w=w, r=16)
    c.stroke([(512 - gap + r - 3, y - 6), (512 + gap - r + 3, y - 6)], color, w)
    c.stroke([(512 - gap - r + 2, y - 4), (512 - gap - r - 40, y - 14)], color, w)
    c.stroke([(512 + gap + r - 2, y - 4), (512 + gap + r + 40, y - 14)], color, w)


def beard(c, color, kind="full", mustache=True, dark=None):
    if kind == "full":
        pts = [(364, 560), (386, 650), (420, 736), (512, 806), (604, 736), (638, 650), (660, 560), (616, 604), (566, 650), (512, 660), (458, 650), (408, 604)]
    elif kind == "short":
        pts = [(374, 590), (396, 668), (446, 732), (512, 752), (578, 732), (628, 668), (650, 590), (612, 636), (566, 672), (512, 680), (458, 672), (412, 636)]
    elif kind == "whiskers":
        pts = [(368, 470), (362, 560), (386, 640), (404, 600), (398, 520)]
    else:
        pts = []
    if kind == "whiskers":
        for sx in (-1, 1):
            c.poly([(512 + sx * 140, 452), (512 + sx * 164, 470), (512 + sx * 166, 560), (512 + sx * 150, 640), (512 + sx * 134, 596), (512 + sx * 136, 520)], fill=color, outline=OUT, w=W, smooth=True)
        return
    if pts:
        c.poly(pts, fill=color, outline=OUT, w=W, smooth=True)
        if dark:
            for dx in (-40, 0, 40):
                c.stroke(spline([(512 + dx, 690), (512 + dx * 1.2, 730), (512 + dx * 0.9, 770)]), dark, 6)
    if mustache:
        c.poly([(512, 598), (460, 584), (414, 608), (446, 634), (490, 624), (512, 618), (534, 624), (578, 634), (610, 608), (564, 584)], fill=color, outline=OUT, w=W, smooth=True)


# =========================================================== hair
def hair_mass(c, color, rx=170, ry=206, length=0, wave=0.05, k=9, start=168, end=372, cx=512, cy=500, dark=None):
    pts = []
    n = 44
    for i in range(n + 1):
        ang = math.radians(start + (end - start) * i / n)
        rr = 1 + wave * math.sin(k * ang)
        pts.append((cx + rx * rr * math.cos(ang), cy + ry * rr * math.sin(ang) * 0.92 - 12))
    if length:
        lx, rx_ = pts[0][0] - 10, pts[-1][0] + 10
        y0 = pts[0][1]
        left = [(lx, y0 + length * 0.4), (lx - 8, y0 + length * 0.8), (lx + 24, y0 + length)]
        right = [(rx_, y0 + length * 0.4), (rx_ + 8, y0 + length * 0.8), (rx_ - 24, y0 + length)]
        pts = list(reversed(left)) + pts + right + [(cx + (rx_ - cx) * 0.45, y0 + length + 16), (cx, y0 + length - 6), (cx - (cx - lx) * 0.45, y0 + length + 16)]
    c.poly(pts, fill=color, outline=OUT, w=W, smooth=True)


def fringe(c, color, top=332, spread=142, depth=92, bumps=5, part=0.0, dark=None):
    pts = [(512 - spread * 1.07, top + depth * 1.0)]
    for i in range(bumps + 1):
        x = 512 - spread + 2 * spread * i / bumps
        pts.append((x, top + (0 if i % 2 == 0 else -14)))
    pts += [(512 + spread * 1.07, top + depth * 1.0), (512 + spread * 0.7, top + depth * 0.62), (512 + part * 60, top + depth * 0.34), (512 - spread * 0.7, top + depth * 0.66)]
    c.poly(pts, fill=color, outline=OUT, w=W, smooth=True)


def bald_sides(c, color, dark=None):
    for sx in (-1, 1):
        c.poly([(512 + sx * 150, 410), (512 + sx * 190, 440), (512 + sx * 200, 524), (512 + sx * 166, 616), (512 + sx * 142, 570), (512 + sx * 150, 474)], fill=color, outline=OUT, w=W, smooth=True)
        if dark:
            c.stroke(spline([(512 + sx * 160, 450), (512 + sx * 182, 500), (512 + sx * 166, 570)]), dark, 6)


def wild_hair(c, color, spikes=14, r_in=190, r_out=272, cy=470, seed=3):
    rnd = random.Random(seed)
    pts = []
    for i in range(spikes * 2):
        ang = math.pi + (i / (spikes * 2 - 1)) * math.pi
        rr = (r_out if i % 2 == 0 else r_in) + rnd.randint(-22, 22)
        pts.append((512 + rr * math.cos(ang) * 1.05, cy + rr * math.sin(ang) * 0.95))
    c.poly([(366, 560)] + pts + [(658, 560)], fill=color, outline=OUT, w=W)


def curls(c, color, pts, r=38, dark=None):
    for x, y in pts:
        c.ellipse(x, y, r, r, fill=color, outline=OUT, w=9)
        if dark:
            c.arc(x, y, r * 0.5, 200, 340, dark, 5)


# =========================================================== clothes
def suit(c, jacket, shirt="#eeede8", tie=None, open_collar=False):
    neck_and_body(c, jacket)
    c.poly([(436, 770), (588, 770), (512, 920)], fill=shirt, outline=OUT, w=W)
    for sx in (-1, 1):
        c.poly([(512 + sx * 76, 770), (512 + sx * 10, 940), (512 + sx * 140, 1040), (512 + sx * 176, 880)], fill=jacket, outline=OUT, w=W)
    if tie:
        c.poly([(498, 800), (526, 800), (538, 836), (486, 836)], fill=tie, outline=OUT, w=9)
        c.poly([(486, 836), (538, 836), (552, 1010), (512, 1030), (472, 1010)], fill=tie, outline=OUT, w=9)
    elif open_collar:
        c.poly([(436, 770), (512, 830), (588, 770), (556, 760), (512, 790), (468, 760)], fill=shirt, outline=OUT, w=10)


def sweater(c, color, line, turtle=True):
    neck_and_body(c, color)
    for i in range(9):
        y = 840 + i * 24
        c.stroke(spline([(180 + i * 6, y + 12), (512, y - 8), (844 - i * 6, y + 12)]), line, 5)
    if turtle:
        c.poly([(430, 722), (594, 722), (606, 800), (418, 800)], fill=color, outline=OUT, w=W, smooth=True)
        for y in (752, 776):
            c.stroke([(426, y), (598, y)], line, 6)


def cardigan(c, color, inner, line):
    neck_and_body(c, inner)
    c.poly([(420, 770), (512, 960), (604, 770), (700, 800), (760, 1040), (264, 1040), (324, 800)], fill=color, outline=OUT, w=W, smooth=True)
    c.stroke([(512, 960), (512, 1040)], OUT, 9)
    for y in (990, 1020):
        c.ellipse(534, y, 9, 9, fill=line)


def tunic(c, color, cloak=None, brooch=False):
    neck_and_body(c, color)
    if cloak:
        c.poly([(70, 1040), (110, 890), (250, 806), (430, 760), (520, 870), (420, 1040)], fill=cloak, outline=OUT, w=W, smooth=True)
        c.stroke([(250, 806), (330, 880), (300, 1040)], OUT, 8)
    for x1 in (360, 640):
        c.stroke(spline([(440 if x1 < 512 else 584, 780), ((440 if x1 < 512 else 584) * 0.5 + x1 * 0.5, 900), (x1, 1040)]), OUT, 7)
    if brooch:
        c.ellipse(258, 812, 26, 26, fill="#d9c9a3", outline=OUT, w=9)


def gown(c, color, collar="#f2f1ec", wide=True):
    neck_and_body(c, color)
    c.poly([(360, 764), (664, 764), (736, 850), (512, 924), (288, 850)], fill=collar, outline=OUT, w=W, smooth=True)
    c.stroke([(440, 780), (512, 900), (584, 780)], OUT, 8)


def victorian(c, coat="#2b2a28"):
    neck_and_body(c, coat)
    c.poly([(440, 700), (584, 700), (596, 790), (428, 790)], fill="#f2f1ec", outline=OUT, w=W)
    c.poly([(470, 790), (554, 790), (586, 880), (512, 920), (438, 880)], fill="#f2f1ec", outline=OUT, w=W, smooth=True)
    for sx in (-1, 1):
        c.poly([(512 + sx * 60, 800), (512 + sx * 8, 960), (512 + sx * 130, 1040), (512 + sx * 166, 900)], fill=coat, outline=OUT, w=W)


def lace_coat(c, coat="#4a423b"):
    neck_and_body(c, coat)
    c.poly([(450, 770), (574, 770), (608, 890), (512, 960), (416, 890)], fill="#f4f3ee", outline=OUT, w=W, smooth=True)
    for dy in (800, 830, 860, 890):
        c.stroke(spline([(470, dy), (512, dy + 14), (554, dy)]), SKIN_D, 5)


# =========================================================== people  (figure, background, motif tuple)
def sokrates(c):
    tunic(c, "#f2f1ec")
    bald_sides(c, "#9d9d9a", "#7a7a77")
    head(c)
    eyes(c, gap=66, brow="#8b8b88", brow_w=17, lift=-2)
    c.ellipse(512, 564, 44, 38, fill=SKIN, outline=OUT, w=W)
    c.arc(512, 574, 20, 15, 165, OUT, 8)
    wrinkles(c)
    beard(c, "#a7a7a3", "full", dark="#8a8a86")
    mouth(c, y=682, w=36, smile=8)


def platon(c):
    hair_mass(c, "#74604e", length=200, dark="#5a4a3b")
    tunic(c, "#f2f1ec", cloak="#4a4743")
    head(c)
    fringe(c, "#74604e", top=330, depth=98, part=0.4, dark="#5a4a3b")
    eyes(c, brow="#4a3d33")
    nose(c)
    wrinkles(c, cheeks=False)
    beard(c, "#5a4a3c", "full", dark="#473a2e")
    mouth(c, y=680, w=32, smile=6)


def aristoteles(c):
    tunic(c, "#8d8a85", cloak="#6f6c68", brooch=True)
    head(c)
    curls(c, "#4b3f36", [(372, 414), (404, 352), (458, 320), (520, 312), (582, 322), (634, 360), (658, 420), (666, 484), (360, 476), (430, 392), (512, 372), (600, 392)], dark="#6b5c50")
    c.poly([(398, 420), (440, 380), (512, 368), (584, 380), (626, 420), (604, 440), (512, 410), (420, 440)], fill="#4b3f36")
    eyes(c, brow="#3c322a")
    nose(c)
    wrinkles(c, forehead=False)
    beard(c, "#5b5047", "short")
    mouth(c, y=668, w=30, smile=8)


def galilei(c):
    hair_mass(c, "#7c6b5b", length=270, wave=0.065, k=11, dark="#5f5044")
    gown(c, "#3c3a37")
    head(c)
    fringe(c, "#7c6b5b", top=336, depth=94, part=-0.4, dark="#5f5044")
    eyes(c, brow="#5c4e42")
    nose(c)
    wrinkles(c)
    beard(c, "#8a7a6c", "full", dark="#6e5f52")
    mouth(c, y=680, w=32, smile=8)


def einstein(c):
    sweater(c, "#6d6a66", "#57544f")
    wild_hair(c, "#eae9e5")
    head(c)
    c.poly([(380, 400), (420, 352), (480, 338), (512, 368), (548, 338), (606, 352), (646, 400), (620, 414), (560, 380), (512, 402), (464, 380), (404, 414)], fill="#eae9e5", outline=OUT, w=W, smooth=True)
    eyes(c, brow="#d3d2cd", brow_w=17, lift=-4, slant=-4)
    c.ellipse(512, 552, 32, 28, fill=SKIN_D, outline=OUT, w=10)
    wrinkles(c, forehead=False)
    beard(c, "#eae9e5", "none", mustache=True)
    mouth(c, y=670, w=34, smile=10)


def dawkins(c):
    hair_mass(c, "#e7e6e1", rx=150, ry=194, wave=0.02, k=7, start=150, end=390)
    suit(c, "#2f3234", shirt="#e8e8e4", open_collar=True)
    head(c, rx=146, ry=196)
    c.poly([(380, 470), (374, 420), (398, 372), (450, 346), (512, 340), (574, 346), (626, 372), (650, 420), (644, 470), (616, 410), (560, 372), (512, 364), (464, 372), (408, 410)], fill=SKIN)
    c.stroke(spline([(382, 452), (390, 402), (424, 368), (482, 346)]), OUT, W)
    c.stroke(spline([(642, 452), (634, 402), (600, 368), (542, 346)]), OUT, W)
    eyes(c, brow="#c4c3bd", lift=-2)
    nose(c)
    wrinkles(c)
    mouth(c, y=648, w=48, smile=22)


def foot(c):
    hair_mass(c, "#aeaca7", length=64, rx=166, ry=206, wave=0.08, k=8, dark="#8d8b86")
    cardigan(c, "#6a665f", "#cfcbc0", "#3a3733")
    head(c, rx=146, ry=190)
    fringe(c, "#aeaca7", top=338, spread=136, depth=90, bumps=6, part=0.5, dark="#8d8b86")
    eyes(c, brow="#8b8985", brow_w=11, r=(14, 17))
    glasses(c, r=52)
    nose(c, size=0.85)
    wrinkles(c, forehead=False, cheeks=True)
    mouth(c, y=646, w=44, smile=16)
    for sx in (-1, 1):
        c.ellipse(512 + sx * 104, 590, 30, 18, fill="#f3b9a6")


def naess(c):
    hair_mass(c, "#f0efeb", length=70, rx=180, ry=220, wave=0.08, k=10, dark="#cfcdc7")
    sweater(c, "#7d786f", "#625d54")
    head(c, rx=148, ry=190)
    fringe(c, "#f0efeb", top=330, spread=148, depth=100, bumps=6, part=0.6, dark="#cfcdc7")
    eyes(c, brow="#dcdbd6", brow_w=20, lift=-2)
    nose(c, size=1.1)
    wrinkles(c)
    mouth(c, y=648, w=48, smile=16)


def mill(c):
    hair_mass(c, "#3e3430", rx=160, ry=204, wave=0.04, k=7, dark="#2b231f")
    victorian(c)
    head(c, rx=148, ry=192)
    fringe(c, "#3e3430", top=334, depth=84, part=-0.6, dark="#2b231f")
    beard(c, "#3e3430", "whiskers", mustache=False)
    eyes(c, brow="#2b231f", brow_w=14, lift=-2)
    nose(c)
    wrinkles(c, forehead=False)
    mouth(c, y=648, w=40, smile=6)


def locke(c):
    hair_mass(c, "#c9c1b5", length=290, rx=186, ry=214, wave=0.1, k=12, dark="#a89f92")
    lace_coat(c)
    # long curled wig: side curls + a high crown
    head(c, rx=146, ry=192)
    fringe(c, "#c9c1b5", top=334, spread=140, depth=96, bumps=6, part=0.0, dark="#a89f92")
    curls(c, "#c9c1b5", [(318, 700), (330, 770), (706, 700), (694, 770)], r=34, dark="#a89f92")
    eyes(c, brow="#7b6f62", brow_w=12)
    nose(c)
    wrinkles(c, forehead=False)
    mouth(c, y=650, w=40, smile=8)


def wikforss(c):
    hair_mass(c, "#b99b75", length=230, rx=172, ry=208, wave=0.06, k=8, dark="#94784f")
    sweater(c, "#4b4d54", "#3a3c42", turtle=False)
    c.poly([(420, 770), (604, 770), (590, 850), (512, 900), (434, 850)], fill="#d8d3c8", outline=OUT, w=W, smooth=True)
    head(c, rx=146, ry=190)
    fringe(c, "#b99b75", top=336, spread=142, depth=104, bumps=5, part=-0.7, dark="#94784f")
    eyes(c, brow="#8a6f4e", brow_w=11, r=(14, 18))
    nose(c, size=0.85)
    mouth(c, y=646, w=44, smile=18)
    for sx in (-1, 1):
        c.ellipse(512 + sx * 106, 592, 28, 17, fill="#f3b9a6")


def street(c):
    hair_mass(c, "#3b322e", length=300, rx=176, ry=210, wave=0.04, k=7, dark="#251f1c")
    suit(c, "#46525a", shirt="#e6e4de", open_collar=True)
    head(c, rx=144, ry=192)
    c.poly([(380, 450), (396, 380), (450, 344), (512, 340), (574, 344), (628, 380), (644, 450), (600, 394), (540, 366), (512, 364), (484, 366), (424, 394)], fill="#3b322e", outline=OUT, w=W, smooth=True)
    c.stroke(spline([(512, 342), (470, 380), (418, 430)]), "#251f1c", 6)
    c.stroke(spline([(512, 342), (554, 380), (606, 430)]), "#251f1c", 6)
    eyes(c, brow="#251f1c", brow_w=12, r=(14, 18))
    nose(c, size=0.85)
    mouth(c, y=646, w=44, smile=18)
    for sx in (-1, 1):
        c.ellipse(512 + sx * 104, 592, 28, 17, fill="#f3b9a6")


def lakatos(c):
    hair_mass(c, "#8d8579", rx=150, ry=194, wave=0.03, k=7, start=150, end=390, dark="#6f685d")
    suit(c, "#2f3135", shirt="#eeede8", tie="#9d9b93")
    head(c, rx=150, ry=194)
    c.poly([(380, 472), (372, 420), (400, 370), (452, 342), (512, 336), (574, 342), (624, 370), (652, 420), (644, 472), (618, 410), (560, 368), (512, 360), (464, 368), (406, 410)], fill=SKIN)
    c.stroke(spline([(382, 454), (390, 400), (426, 364), (484, 344)]), OUT, W)
    c.stroke(spline([(640, 454), (632, 400), (598, 364), (540, 344)]), OUT, W)
    c.poly([(380, 440), (400, 380), (450, 350), (420, 410)], fill="#8d8579", outline=OUT, w=W, smooth=True)
    c.poly([(644, 440), (624, 380), (574, 350), (604, 410)], fill="#8d8579", outline=OUT, w=W, smooth=True)
    eyes(c, brow="#5b544b", lift=-6)
    glasses(c, style="rect", r=58, w=12)
    nose(c)
    wrinkles(c)
    for dx in (-44, -22, 22, 44):
        c.stroke([(512 + dx, 660), (512 + dx * 1.05, 672)], "#b9937f", 4)
    mouth(c, y=648, w=44, smile=16)


def haslanger(c):
    hair_mass(c, "#b3b1ac", rx=166, ry=204, wave=0.09, k=13, start=165, end=375, dark="#8f8d88")
    cardigan(c, "#7a8a91", "#e4e1da", "#3a3733")
    # short cropped gray hair with texture
    head(c, rx=146, ry=190)
    fringe(c, "#b3b1ac", top=340, spread=136, depth=76, bumps=7, part=0.3, dark="#8f8d88")
    eyes(c, brow="#8d8b86", brow_w=11, r=(14, 18))
    nose(c, size=0.85)
    wrinkles(c, forehead=False)
    mouth(c, y=646, w=44, smile=16)


def velleman(c):
    hair_mass(c, "#9a8f80", rx=148, ry=192, wave=0.03, k=7, start=150, end=390, dark="#776d60")
    suit(c, "#3b4a59", shirt="#eeede8", open_collar=True)
    head(c, rx=148, ry=192)
    fringe(c, "#9a8f80", top=330, spread=142, depth=112, bumps=6, part=-0.4, dark="#776d60")
    eyes(c, brow="#6f665a", brow_w=12, lift=-2)
    glasses(c, style="rect", r=54, w=11)
    nose(c)
    wrinkles(c, forehead=True, cheeks=True)
    mouth(c, y=648, w=46, smile=14)


def benatar(c):
    hair_mass(c, "#2c2623", rx=150, ry=194, wave=0.03, k=7, start=150, end=390, dark="#1d1917")
    suit(c, "#4d4a45", shirt="#d9d6cd", open_collar=True)
    head(c, rx=148, ry=192)
    fringe(c, "#2c2623", top=328, spread=144, depth=112, bumps=7, part=0.5, dark="#1d1917")
    beard(c, "#4a413b", "short", mustache=False)
    eyes(c, brow="#1d1917", brow_w=14, lift=-2)
    nose(c)
    wrinkles(c, forehead=False)
    mouth(c, y=660, w=40, smile=8)


# name: (draw, bg, motifs in the icon [(fn, x, y, s)], banner motifs)
PEOPLE = {
    "Velleman": (velleman, "dark", [(m_clock, 800, 440, 1.0), (m_scale, 790, 650, 0.9)]),
    "Benatar": (benatar, "sand", [(m_dna, 800, 440, 1.0), (m_stars_scale, 790, 650, 0.85)]),
    "Wikforss": (wikforss, "marble", [(m_book, 800, 430, 1.0), (m_lens, 790, 640, 1.0)]),
    "Street": (street, "sand", [(m_dna, 800, 430, 1.0), (m_scale, 790, 660, 0.8)]),
    "Lakatos": (lakatos, "dark", [(m_shield, 800, 430, 0.9), (m_comet, 800, 640, 0.9)]),
    "Haslanger": (haslanger, "marble", [(m_blocks, 800, 520, 1.1)]),
    "Mill": (mill, "sand", [(m_stars_scale, 800, 520, 0.95)]),
    "Locke": (locke, "dark", [(m_scroll, 800, 440, 0.9), (m_quill, 800, 650, 0.9)]),
    "Dawkins": (dawkins, "marble", [(m_dna, 800, 420, 1.0), (m_flask, 790, 650, 0.9)]),
    "Galilei": (galilei, "dark", [(m_sun, 800, 430, 1.0), (m_telescope, 795, 650, 0.95)]),
    "Einstein": (einstein, "sand", [(m_clock, 800, 420, 1.0), (m_grid, 790, 650, 0.9)]),
    "Foot": (foot, "marble", [(m_scale, 800, 530, 1.1)]),
    "Naess": (naess, "dark", [(m_mountain, 800, 450, 1.0), (m_tree, 800, 650, 1.0)]),
    "Sokrates": (sokrates, "sand", [(m_fly, 800, 430, 1.0), (m_column, 800, 650, 0.9)]),
    "Platon": (platon, "marble", [(m_solids, 800, 450, 0.95), (m_scroll, 800, 660, 0.8)]),
    "Aristoteles": (aristoteles, "dark", [(m_cubes, 800, 450, 0.9), (m_acorn, 800, 630, 1.0)]),
}

# ================================================================= icons
def medal(name, size=2048, out_dir="."):
    fn, bg, motifs = PEOPLE[name]
    base = Canvas()
    base.ellipse(512, 512, 482, 482, fill=RING, outline=OUT, w=W)
    base.ellipse(512, 512, 412, 412, fill=BG[bg], outline=OUT, w=W)
    layer = Canvas()
    fn(layer)
    layer.scale_about(1.12, 512, 880)
    for m, x, y, s in motifs:
        m(layer, x, y, s)
    layer.clip_circle(512, 512, 406)
    base.paste_layer(layer)
    base.ellipse(512, 512, 412, 412, outline=OUT, w=W)
    os.makedirs(out_dir, exist_ok=True)
    base.save_png(os.path.join(out_dir, f"Person_{name}_Ikon.png"), size=size)
    base.save_jpeg(os.path.join(out_dir, f"Person_{name}_Ikon.jpeg"), size=size)


# ================================================================= banners (3:1, low contrast, left side empty)
BAN_BG = "#272420"
BAN_LINE = "#6a6354"
BAN_HI = "#8a826e"


def banner(name, size=2400, out_dir="."):
    fn, bg, motifs = PEOPLE[name]
    c = Canvas(bg=BAN_BG, w=1800, h=600)
    A = motifs[0][0]
    B = motifs[1][0] if len(motifs) > 1 else motifs[0][0]
    # faint concentric arcs behind everything, centred on the right
    for r, col in ((150, "#33302a"), (250, "#2f2c27"), (350, "#2d2a25")):
        c.arc(1500, 300, r, 100, 260, col, 4)
        c.arc(1500, 300, r, -80, 80, col, 4)
    # dim repeats around the edges, then the two big motifs
    for m, x, y, s in ((A, 1010, 130, 0.8), (B, 1010, 470, 0.8), (B, 1330, 90, 0.7), (A, 1330, 520, 0.7), (A, 1730, 120, 0.8), (B, 1730, 480, 0.8)):
        m(c, x, y, s, "#4a453b", 5)
    A(c, 1190, 300, 2.1, BAN_LINE, 8)
    B(c, 1540, 300, 2.0, BAN_LINE, 8)
    for x, y in ((1010, 300), (1360, 300), (1700, 300), (1130, 60), (1450, 570), (1760, 250)):
        c.ellipse(x, y, 5, 5, fill="#4a453b")
    from PIL import Image
    fade = Image.new("RGBA", c.img.size, (0, 0, 0, 0))
    for x in range(0, 1000 * 3, 3):
        a = int(255 * max(0, 1 - x / (1000 * 3)) ** 1.1)
        fade.paste((39, 36, 32, a), (x, 0, x + 3, c.img.size[1]))
    c.img.alpha_composite(fade)
    os.makedirs(out_dir, exist_ok=True)
    c.save_png(os.path.join(out_dir, f"Person_{name}_Banner.png"), size=size, bg=(39, 36, 32))
    c.save_jpeg(os.path.join(out_dir, f"Person_{name}_Banner.jpeg"), size=size, bg=(39, 36, 32))


if __name__ == "__main__":
    args = sys.argv[1:]
    size, out = 2048, "persons_out"
    mode, names = "all", []
    i = 0
    while i < len(args):
        if args[i] == "--size":
            size = int(args[i + 1]); i += 2
        elif args[i] == "--out":
            out = args[i + 1]; i += 2
        elif args[i] in ("icons", "banners"):
            mode = args[i]; i += 1
        else:
            names.append(args[i]); i += 1
    for n in names or PEOPLE:
        if mode in ("all", "icons"):
            medal(n, size, out)
        if mode in ("all", "banners"):
            banner(n, 2400 if size >= 2048 else 1200, out)
        print(n)
