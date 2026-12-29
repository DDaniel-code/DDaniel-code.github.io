"""Whiteboard overviews: the short drawing of a project, written as plain SVG.

Where arch.py draws every part in lanes, a board shows about ten things placed by hand:
a few coloured regions, shapes that mean something, and a word or two on the arrows.

    box      a step or a program
    model    an ellipse: something with a model inside
    check    a diamond: a decision or a test
    store    a cylinder: data at rest
    io       a green box: what a person types in or gets to see
"""
from html import escape

from arch import DIM, FONT, INK, MONO, path_d, text_w, wrap

BG = "#fdfdfb"
EDGE = "#d5dcdf"
LINE = "#26343b"
TONES = {  # stroke and title, tint
    "blue": ("#2a6db0", "#eef4fb"),
    "orange": ("#c9541f", "#fdf2ea"),
    "green": ("#2b8760", "#ecf6f0"),
}
FILL = {"box": "#ffffff", "model": "#fbdcd4", "check": "#fff4cc", "store": "#ffffff", "io": "#cdecd9"}
LEGEND = [("model", "a model inside"), ("check", "a check"), ("store", "stored data"), ("io", "what people see")]


class Board:
    def __init__(self, slug, title, sub, w=1000, h=600, facts=(), foot=None):
        self.slug, self.title, self.sub, self.w, self.h = slug, title, sub, w, h
        self.facts = list(facts)
        self.foot = foot or (30, w - 30, h - 26, h - 26)   # left, right, baseline of the numbers, baseline of the key
        self.regions, self.nodes, self.arrows, self.order = [], {}, [], []

    # ---- content
    def region(self, x, y, w, h, title, tone, right=False):
        self.regions.append((x, y, w, h, title, tone, right))

    def node(self, id, cx, cy, title, sub=None, shape="box", w=None, h=None):
        tw = max(text_w(title, 15, True), text_w(sub or "", 12.5))
        pad = {"box": 30, "io": 30, "store": 34, "model": 56, "check": 84}[shape]
        w = w or max(112, tw + pad)
        h = h or ({"check": 84, "store": 70, "model": 62}.get(shape, 54) if sub else {"check": 70}.get(shape, 42))
        self.nodes[id] = dict(cx=cx, cy=cy, w=w, h=h, title=title, sub=sub, shape=shape)
        self.order.append(id)

    def arrow(self, a, b, label=None, s=None, e=None, so=0, eo=0, dash=False, via=None, mid=0.5,
              lt=0.5, ldx=0, ldy=0, lseg=None):
        self.arrows.append(dict(a=a, b=b, label=label, s=s, e=e, so=so, eo=eo, dash=dash, via=via, mid=mid,
                                lt=lt, ldx=ldx, ldy=ldy, lseg=lseg))

    # ---- geometry
    def anchor(self, n, side, off=0):
        cx, cy, w, h, shape = n["cx"], n["cy"], n["w"], n["h"], n["shape"]
        rx, ry = w / 2, h / 2
        if side in "tb":
            x = cx + off
            f = (off / rx) if rx else 0
            if shape == "model":
                d = ry * (1 - f * f) ** 0.5
            elif shape == "check":
                d = ry * (1 - abs(f))
            else:
                d = ry
            return (x, cy - d if side == "t" else cy + d)
        y = cy + off
        f = (off / ry) if ry else 0
        if shape == "model":
            d = rx * (1 - f * f) ** 0.5
        elif shape == "check":
            d = rx * (1 - abs(f))
        else:
            d = rx
        return (cx - d if side == "l" else cx + d, y)

    def route(self, A):
        a = self.nodes[A["a"]]
        b = self.nodes[A["b"]] if isinstance(A["b"], str) else None
        bx, by = (b["cx"], b["cy"]) if b else A["b"]
        s, e = A["s"], A["e"]
        if not s or not e:
            bw, bh = (b["w"], b["h"]) if b else (0, 0)
            if bx - bw / 2 - (a["cx"] + a["w"] / 2) >= 10:
                s0, e0 = "r", "l"
            elif a["cx"] - a["w"] / 2 - (bx + bw / 2) >= 10:
                s0, e0 = "l", "r"
            elif by > a["cy"]:
                s0, e0 = "b", "t"
            else:
                s0, e0 = "t", "b"
            s, e = s or s0, e or e0
        p0 = self.anchor(a, s, A["so"])
        p1 = self.anchor(b, e, A["eo"]) if b else (bx, by)
        if A["via"]:
            pts = [p0, *A["via"], p1]
        elif (s in "lr" and e in "lr" and p0[1] == p1[1]) or (s in "tb" and e in "tb" and p0[0] == p1[0]):
            pts = [p0, p1]
        elif s in "lr" and e in "lr":
            mx = p0[0] + (p1[0] - p0[0]) * A["mid"]
            pts = [p0, (mx, p0[1]), (mx, p1[1]), p1]
        elif s in "tb" and e in "tb":
            my = p0[1] + (p1[1] - p0[1]) * A["mid"]
            pts = [p0, (p0[0], my), (p1[0], my), p1]
        elif s in "lr":
            pts = [p0, (p1[0], p0[1]), p1]
        else:
            pts = [p0, (p0[0], p1[1]), p1]
        return [p for i, p in enumerate(pts) if i == 0 or p != pts[i - 1]]

    def tint_at(self, x, y):
        for rx, ry, rw, rh, _, tone, _ in self.regions:
            if rx <= x <= rx + rw and ry <= y <= ry + rh:
                return TONES[tone][1]
        return BG

    # ---- drawing
    def shape(self, n, x=None, y=None, w=None, h=None, kind=None):
        cx, cy = (n["cx"], n["cy"]) if n else (x, y)
        w, h, kind = w or n["w"], h or n["h"], kind or n["shape"]
        st = f'fill="{FILL[kind]}" stroke="{INK}" stroke-width="1.5"'
        if kind == "model":
            return f'<ellipse cx="{cx}" cy="{cy}" rx="{w / 2}" ry="{h / 2}" {st}/>'
        if kind == "check":
            return f'<path d="M{cx} {cy - h / 2}L{cx + w / 2} {cy}L{cx} {cy + h / 2}L{cx - w / 2} {cy}z" {st} stroke-linejoin="round"/>'
        if kind == "store":
            l, r, t, b, k = cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2, min(9, h / 6)
            return (f'<path d="M{l} {t + k}V{b - k}A{w / 2} {k} 0 0 0 {r} {b - k}V{t + k}" {st}/>'
                    f'<ellipse cx="{cx}" cy="{t + k}" rx="{w / 2}" ry="{k}" {st}/>')
        return f'<rect x="{cx - w / 2}" y="{cy - h / 2}" width="{w}" height="{h}" rx="9" {st}/>'

    def svg(self):
        o = []
        o.append(f'<text x="30" y="46" font-size="25" font-weight="700" letter-spacing="-0.5" fill="{INK}">{escape(self.title)}</text>')
        tx = 30 + text_w(self.title, 25, True) + 18
        lines = wrap(self.sub, 14, self.w - tx - 30)
        if len(lines) > 2:
            lines = wrap(self.sub, 14, self.w - 60)
            for i, line in enumerate(lines):
                o.append(f'<text x="30" y="{70 + i * 19}" font-size="14" fill="{DIM}">{escape(line)}</text>')
        else:
            y0 = 45 if len(lines) == 1 else 34
            for i, line in enumerate(lines):
                o.append(f'<text x="{tx:.0f}" y="{y0 + i * 18}" font-size="14" fill="{DIM}">{escape(line)}</text>')
        for x, y, w, h, title, tone, right in self.regions:
            col, tint = TONES[tone]
            o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{tint}" stroke="{col}" stroke-width="2"/>')
            tx_, anchor = (x + w - 16, ' text-anchor="end"') if right else (x + 16, "")
            o.append(f'<text x="{tx_}" y="{y + 25}"{anchor} font-size="15" font-weight="700" fill="{col}">{escape(title)}</text>')
        labels = []
        for A in self.arrows:
            pts = self.route(A)
            dash = ' stroke-dasharray="6 5"' if A["dash"] else ""
            o.append(f'<path d="{path_d(pts, 9)}" fill="none" stroke="{LINE}" stroke-width="1.6"{dash} marker-end="url(#tip)"/>')
            if A["label"]:
                segs = [(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
                if A["lseg"] is None:
                    (x0, y0), (x1, y1) = max(segs, key=lambda q: abs(q[1][0] - q[0][0]) + abs(q[1][1] - q[0][1]))
                else:
                    (x0, y0), (x1, y1) = segs[A["lseg"]]
                lx, ly = x0 + (x1 - x0) * A["lt"] + A["ldx"], y0 + (y1 - y0) * A["lt"] + A["ldy"]
                labels.append((lx, ly, A["label"]))
        for id in self.order:
            n = self.nodes[id]
            o.append(self.shape(n))
            dy = {"store": 5}.get(n["shape"], 0)
            if n["sub"]:
                o.append(f'<text x="{n["cx"]}" y="{n["cy"] - 3 + dy}" text-anchor="middle" font-size="15" font-weight="650" fill="{INK}">{escape(n["title"])}</text>')
                o.append(f'<text x="{n["cx"]}" y="{n["cy"] + 15 + dy}" text-anchor="middle" font-size="12.5" fill="#44545c">{escape(n["sub"])}</text>')
            else:
                o.append(f'<text x="{n["cx"]}" y="{n["cy"] + 5 + dy}" text-anchor="middle" font-size="15" font-weight="650" fill="{INK}">{escape(n["title"])}</text>')
        for lx, ly, text in labels:
            bg = self.tint_at(lx, ly)
            o.append(f'<text x="{lx:.1f}" y="{ly + 4.5:.1f}" text-anchor="middle" font-size="12.5" font-style="italic" fill="#2f3d44" '
                     f'stroke="{bg}" stroke-width="6" stroke-linejoin="round" paint-order="stroke">{escape(text)}</text>')
        # foot: numbers on the left, what the shapes mean on the right
        x, xr, fy, ky = self.foot
        for big, small in self.facts:
            o.append(f'<text x="{x:.0f}" y="{fy}" font-size="13.5"><tspan font-family="{MONO}" font-size="16.5" font-weight="600" fill="{INK}">{escape(big)}</tspan><tspan dx="7" fill="{DIM}">{escape(small)}</tspan></text>')
            x += text_w(big, 16.5) * 1.16 + text_w(small, 13.5) + 34
        used = {self.nodes[i]["shape"] for i in self.order}
        x = xr
        for kind, name in reversed([k for k in LEGEND if k[0] in used]):
            x -= text_w(name, 12.5)
            o.append(f'<text x="{x:.0f}" y="{ky}" font-size="12.5" fill="{DIM}">{escape(name)}</text>')
            x -= 20
            o.append(self.shape(None, x + 2, ky - 4.5, 24, 13, kind).replace('stroke-width="1.5"', 'stroke-width="1.2"'))
            x -= 30
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}" font-family="{FONT}" role="img" aria-labelledby="t d">'
                f'<title id="t">{escape(self.title)}: system overview</title><desc id="d">{escape(self.sub)}</desc>'
                f'<defs><marker id="tip" viewBox="0 0 10 10" refX="8.4" refY="5" markerWidth="8.5" markerHeight="8.5" orient="auto"><path d="M1 1.2L9 5L1 8.8z" fill="{LINE}"/></marker></defs>'
                f'<rect x="0.5" y="0.5" width="{self.w - 1}" height="{self.h - 1}" rx="14" fill="{BG}" stroke="{EDGE}"/>')
        return head + "\n" + "\n".join(o) + "\n</svg>\n"
