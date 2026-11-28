"""
Scriptable high-resolution canvas, the smooth cousin of pixel_draw.py.

Same idea as the pixel tool (draw with code, save as PNG), but nothing is pixelated:
everything is drawn at 3x and scaled down with LANCZOS, so edges are clean at any size.
Coordinates are always on a 1024 x 1024 grid, no matter what size you save at.

    from vector_draw import Canvas
    c = Canvas()
    c.ellipse(512, 512, 200, 200, "#ffd5be", outline="#3a3834", w=10)
    c.save_png("out.png", size=2048)
"""
import math
from PIL import Image, ImageDraw

BASE = 1024  # logical size
SS = 3       # supersampling


def rgb(c):
    if isinstance(c, str):
        c = c.lstrip("#")
        return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))
    return tuple(c)[:3]


def spline(points, closed=False, n=14):
    """Catmull-Rom through the points, returns a dense polyline."""
    p = list(points)
    if len(p) < 3:
        return p
    out = []
    cnt = len(p)
    rng = range(cnt) if closed else range(cnt - 1)
    for i in rng:
        p0 = p[(i - 1) % cnt] if closed or i > 0 else p[0]
        p1 = p[i]
        p2 = p[(i + 1) % cnt]
        p3 = p[(i + 2) % cnt] if closed or i + 2 < cnt else p[-1]
        for k in range(n):
            t = k / n
            t2, t3 = t * t, t * t * t
            x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
            y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
            out.append((x, y))
    if not closed:
        out.append(p[-1])
    return out


class Canvas:
    def __init__(self, bg=None, w=BASE, h=BASE):
        self.lw, self.lh = w, h
        self.n = w * SS
        self.nh = h * SS
        self.img = Image.new("RGBA", (self.n, self.nh), (0, 0, 0, 0) if bg is None else rgb(bg) + (255,))
        self.d = ImageDraw.Draw(self.img)

    def _s(self, v):
        return v * SS

    def _pts(self, pts):
        return [(x * SS, y * SS) for x, y in pts]

    # ---- shapes (fill, optional outline)
    def stroke(self, pts, color, w=10, closed=False):
        """Polyline with round joints and round caps."""
        pts = self._pts(pts)
        if closed:
            pts = pts + [pts[0]]
        r = w * SS / 2
        for a, b in zip(pts, pts[1:]):
            self.d.line([a, b], fill=rgb(color), width=int(w * SS))
        for x, y in pts:
            self.d.ellipse([x - r, y - r, x + r, y + r], fill=rgb(color))

    def poly(self, pts, fill=None, outline=None, w=10, smooth=False, closed=True):
        if smooth:
            pts = spline(pts, closed=closed)
        if fill is not None and closed:
            self.d.polygon(self._pts(pts), fill=rgb(fill))
        if outline is not None:
            self.stroke(pts, outline, w, closed=closed)

    def ellipse(self, cx, cy, rx, ry, fill=None, outline=None, w=10):
        box = [(cx - rx) * SS, (cy - ry) * SS, (cx + rx) * SS, (cy + ry) * SS]
        if fill is not None:
            self.d.ellipse(box, fill=rgb(fill))
        if outline is not None:
            self.d.ellipse(box, outline=rgb(outline), width=int(w * SS))

    def rect(self, x0, y0, x1, y1, fill=None, outline=None, w=10, r=0):
        box = [x0 * SS, y0 * SS, x1 * SS, y1 * SS]
        if r:
            if fill is not None:
                self.d.rounded_rectangle(box, r * SS, fill=rgb(fill))
            if outline is not None:
                self.d.rounded_rectangle(box, r * SS, outline=rgb(outline), width=int(w * SS))
        else:
            if fill is not None:
                self.d.rectangle(box, fill=rgb(fill))
            if outline is not None:
                self.d.rectangle(box, outline=rgb(outline), width=int(w * SS))

    def arc(self, cx, cy, r, a0, a1, color, w=10, n=40):
        pts = [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
        self.stroke(pts, color, w)

    def crescent(self, pts, color, dx=-26, dy=-8, smooth=True):
        """Shades the edge of a shape: the part of the shape not covered by a copy of itself moved by (dx, dy)."""
        if smooth:
            pts = spline(pts, closed=True)
        a = Image.new("L", (self.n, self.nh), 0)
        b = Image.new("L", (self.n, self.nh), 0)
        ImageDraw.Draw(a).polygon(self._pts(pts), fill=255)
        ImageDraw.Draw(b).polygon(self._pts([(x + dx, y + dy) for x, y in pts]), fill=255)
        from PIL import ImageChops
        m = ImageChops.subtract(a, b)
        self.img.paste(Image.new("RGBA", (self.n, self.nh), rgb(color) + (255,)), (0, 0), m)
        self.d = ImageDraw.Draw(self.img)

    # ---- helpers
    def clip_circle(self, cx, cy, r):
        """Everything outside the circle becomes transparent."""
        mask = Image.new("L", (self.n, self.nh), 0)
        ImageDraw.Draw(mask).ellipse([(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS], fill=255)
        out = Image.new("RGBA", (self.n, self.nh), (0, 0, 0, 0))
        out.paste(self.img, (0, 0), mask)
        self.img = out
        self.d = ImageDraw.Draw(self.img)

    def scale_about(self, f, px, py):
        """Scale everything drawn so far by f around the point (px, py) (logical coordinates)."""
        n, nh = self.n, self.nh
        big = self.img.resize((int(n * f), int(nh * f)), Image.LANCZOS)
        ox = int(px * SS * (1 - f))
        oy = int(py * SS * (1 - f))
        out = Image.new("RGBA", (n, nh), (0, 0, 0, 0))
        out.paste(big, (ox, oy))
        self.img = out
        self.d = ImageDraw.Draw(self.img)

    def paste_layer(self, other, mask_circle=None):
        self.img.alpha_composite(other.img)
        self.d = ImageDraw.Draw(self.img)

    def result(self, size=1024, bg=(255, 255, 255)):
        sz = (size, round(size * self.lh / self.lw))
        im = self.img.resize(sz, Image.LANCZOS)
        if bg is None:
            return im
        flat = Image.new("RGB", sz, rgb(bg))
        flat.paste(im, (0, 0), im)
        return flat

    def save_png(self, path, size=1024, bg=None):
        self.result(size, bg).save(path) if bg else self.result(size, None).save(path)

    def save_jpeg(self, path, size=1024, bg=(255, 255, 255), quality=95):
        self.result(size, bg).save(path, quality=quality)
