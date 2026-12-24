"""Lane-based system architecture diagrams, written as plain SVG.

A diagram is a row of numbered lanes. Each lane holds a column of nodes; edges run
left to right through the gutters, and anything that loops back runs in a channel
under the lanes. One look for every project: cool paper, ink hairlines, one warm accent.
"""
from html import escape

W = 1280
PAD = 36            # outer margin
HEAD = 92           # title block height
LANE_HEAD = 46      # lane label block
LANE_PAD = 14       # inside a lane panel
GUTTER = 50
NODE_GAP = 20
FONT = "'Inter Tight','Helvetica Neue',Helvetica,Arial,'PingFang SC','Microsoft YaHei',sans-serif"
MONO = "ui-monospace,'SF Mono',Menlo,Consolas,monospace"

INK = "#10171b"
PAPER = "#eef2f4"
PANEL = "#f8fafb"
RULE = "#cfd9dd"
SLATE = "#4d6672"
DIM = "#5b6b73"
WARM = "#c9541f"
LINE = "#34454e"

KINDS = {
    # fill, stroke, bar, title, detail, dash
    "plain": ("#ffffff", "#aebcc3", SLATE, INK, DIM, None),
    "core": (INK, INK, WARM, "#ffffff", "#b7c5cb", None),
    "out": ("#fff6f0", "#e2a988", WARM, INK, "#7a5a49", None),
    "store": ("#e3eaed", "#9fb0b8", "#7d929c", INK, DIM, None),
    "ext": ("#f8fafb", "#8fa1aa", "#aebcc3", "#3b4a52", DIM, "5 4"),
}

NARROW = set("iljtfr.,:;'|!()[] ·/-")
WIDE = set("mwMW@%")


def text_w(s, size, bold=False):
    w = 0.0
    for ch in s:
        if ord(ch) > 0x2E80:
            w += 1.0
        elif ch in NARROW:
            w += 0.31
        elif ch in WIDE:
            w += 0.86
        elif ch.isupper():
            w += 0.66
        elif ch.isdigit():
            w += 0.56
        else:
            w += 0.53
    return w * size * (1.05 if bold else 1.0)


def wrap(s, size, width, bold=False):
    cjk = any(ord(ch) > 0x2E80 for ch in s)
    words, lines, cur = (list(s) if cjk else s.split(" ")), [], ""
    for word in words:
        trial = (cur + word) if cjk else (cur + " " + word).strip()
        if cur and text_w(trial, size, bold) > width:
            lines.append(cur)
            cur = word
        else:
            cur = trial
    if cur:
        lines.append(cur)
    return lines


class Node:
    def __init__(self, id, title, detail="", kind="plain", tag=None, gap=None):
        self.id, self.title, self.detail, self.kind, self.tag = id, title, detail, kind, tag
        self.gap = gap  # extra space above this node


class Lane:
    def __init__(self, name, nodes, width=1.0, align="top"):
        self.name, self.nodes, self.width, self.align = name, nodes, width, align


class Diagram:
    def __init__(self, slug, title, sub, lanes, edges, facts=(), legend=()):
        self.slug, self.title, self.sub = slug, title, sub
        self.lanes, self.edges, self.facts, self.legend = lanes, edges, list(facts), list(legend)

    # ---------- layout ----------
    def layout(self):
        inner = W - 2 * PAD - GUTTER * (len(self.lanes) - 1)
        total = sum(l.width for l in self.lanes)
        x = PAD
        self.pos, self.lane_box = {}, []
        heights = []
        for lane in self.lanes:
            lw = inner * lane.width / total
            nw = lw - 2 * LANE_PAD
            y = 0
            for n in lane.nodes:
                n.tlines = wrap(n.title, 19, nw - 34, True)
                n.dlines = wrap(n.detail, 14.5, nw - 34) if n.detail else []
                n.h = 22 + 23 * len(n.tlines) + 19 * len(n.dlines) + (4 if n.dlines else 0) + 12
                n.h = max(n.h, 62)
                if n is not lane.nodes[0]:
                    y += NODE_GAP + (n.gap or 0)
                n.x, n.w, n.rel = x + LANE_PAD, nw, y
                y += n.h
            heights.append(y)
            self.lane_box.append([x, lw])
            x += lw + GUTTER
        body = max(heights)
        self.top = HEAD + PAD - 8 + (16 if any(e.get("via") == "above" for e in self.edges) else 0)
        for lane, h in zip(self.lanes, heights):
            if lane.align == "spread" and len(lane.nodes) > 1:
                extra = (body - h) / (len(lane.nodes) - 1)
            else:
                extra = 0
            off = (body - h) / 2 if lane.align == "center" else 0
            for i, n in enumerate(lane.nodes):
                n.y = self.top + LANE_HEAD + LANE_PAD + off + n.rel + extra * i
                self.pos[n.id] = n
        self.lanes_bottom = self.top + LANE_HEAD + LANE_PAD + body + LANE_PAD
        self.lane_of = {n.id: i for i, lane in enumerate(self.lanes) for n in lane.nodes}

    def gutter_x(self, i):
        """x of the middle of the gutter to the right of lane i (-1 = left margin)."""
        if i < 0:
            return PAD / 2
        if i >= len(self.lanes) - 1:
            return W - PAD / 2
        x, lw = self.lane_box[i]
        return x + lw + GUTTER / 2

    # ---------- edges ----------
    def routes(self):
        out, below_n = [], 0
        # tracks: edges in one gutter that share an end travel together
        groups = {}
        for e in self.edges:
            a, b = self.pos[e["a"]], self.pos[e["b"]]
            la, lb = self.lane_of[a.id], self.lane_of[b.id]
            if e.get("via") is None and lb == la + 1:
                key = la
                g = groups.setdefault(key, [])
                ka, kb = (("grp", e["grp"]), ("grp", e["grp"])) if e.get("grp") else (a.id, b.id)
                e["_k"] = ka
                hit = [s for s in g if ka in s or kb in s]
                merged = {ka, kb}.union(*hit) if hit else {ka, kb}
                for s in hit:
                    g.remove(s)
                g.append(merged)
        for e in self.edges:
            a, b = self.pos[e["a"]], self.pos[e["b"]]
            la, lb = self.lane_of[a.id], self.lane_of[b.id]
            sy, dy = e.get("sy", 0), e.get("dy", 0)
            via = e.get("via")
            if via is None and la == lb:
                # neighbours in one lane
                if b.y > a.y:
                    pts = [(a.x + a.w / 2 + e.get("sx", 0), a.y + a.h), (b.x + b.w / 2 + e.get("sx", 0), b.y)]
                else:
                    pts = [(a.x + a.w / 2 + e.get("sx", 0), a.y), (b.x + b.w / 2 + e.get("sx", 0), b.y + b.h)]
            elif via is None and lb == la + 1:
                g = groups[la]
                idx = next(i for i, s in enumerate(g) if e["_k"] in s)
                mid = self.gutter_x(la) + (idx - (len(g) - 1) / 2) * 12 + e.get("tx", 0)
                y1, y2 = a.y + a.h / 2 + sy, b.y + b.h / 2 + dy
                pts = [(a.x + a.w, y1), (mid, y1), (mid, y2), (b.x, y2)]
            elif via == "below" or via is None:
                # leave by the side that faces the travel direction, run under the lanes
                ch = self.lanes_bottom + 16 + below_n * 13
                below_n += 1
                fwd = lb > la
                y1, y2 = a.y + a.h / 2 + sy, b.y + b.h / 2 + dy
                if fwd:
                    x1, gx1 = a.x + a.w, self.gutter_x(la) + e.get("tx", 0)
                    x2, gx2 = b.x, self.gutter_x(lb - 1) + e.get("tx2", 0)
                elif e.get("left"):
                    # leave by the left side instead
                    x1, gx1 = a.x, self.gutter_x(la - 1) + e.get("tx", 0)
                    x2, gx2 = b.x, self.gutter_x(lb - 1) + e.get("tx2", 0)
                else:
                    x1, gx1 = a.x + a.w, self.gutter_x(la) + e.get("tx", 0)
                    x2, gx2 = b.x, self.gutter_x(lb - 1) + e.get("tx2", 0)
                pts = [(x1, y1), (gx1, y1), (gx1, ch), (gx2, ch), (gx2, y2), (x2, y2)]
            elif via == "back":
                mid = self.gutter_x(lb) + e.get("tx", 0)
                y1, y2 = a.y + a.h / 2 + sy, b.y + b.h / 2 + dy
                pts = [(a.x, y1), (mid, y1), (mid, y2), (b.x + b.w, y2)]
            elif via == "above":
                ch = self.top - 15
                y1, y2 = a.y + a.h / 2 + sy, b.y + b.h / 2 + dy
                gx1 = self.gutter_x(la) + e.get("tx", 0)
                gx2 = self.gutter_x(lb - 1) + e.get("tx2", 0)
                pts = [(a.x + a.w, y1), (gx1, y1), (gx1, ch), (gx2, ch), (gx2, y2), (b.x, y2)]
            else:
                pts = via(self, a, b)
            out.append((e, pts))
        self.below_n = below_n
        return out

    # ---------- drawing ----------
    def svg(self):
        self.layout()
        routes = self.routes()
        foot_y = self.lanes_bottom + (16 + self.below_n * 13 + 10 if self.below_n else 18)
        has_foot = bool(self.facts or self.legend)
        H = foot_y + (58 if has_foot else 0) + PAD - 14
        o = []
        o.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H:.0f}" width="{W}" height="{H:.0f}" font-family="{FONT}" role="img" aria-labelledby="t d">')
        o.append(f'<title id="t">{escape(self.title)}: system architecture</title><desc id="d">{escape(self.sub)}</desc>')
        o.append('<defs>'
                 f'<marker id="ar" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="8.5" markerHeight="8.5" orient="auto"><path d="M1 1.4L9 5L1 8.6z" fill="{LINE}"/></marker>'
                 f'<marker id="aw" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="8.5" markerHeight="8.5" orient="auto"><path d="M1 1.4L9 5L1 8.6z" fill="{WARM}"/></marker>'
                 '</defs>')
        o.append(f'<rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1:.0f}" rx="16" fill="{PAPER}" stroke="{RULE}"/>')
        # title block
        o.append(f'<text x="{PAD}" y="{PAD + 12}" font-size="12.5" font-weight="600" letter-spacing="2.2" fill="{WARM}">SYSTEM ARCHITECTURE</text>')
        o.append(f'<text x="{PAD}" y="{PAD + 46}" font-size="30" font-weight="700" letter-spacing="-0.6" fill="{INK}">{escape(self.title)}</text>')
        tw = text_w(self.title, 30, True) + 18
        sub = wrap(self.sub, 15.5, W - 2 * PAD - tw - 10)
        for i, line in enumerate(sub[:2]):
            o.append(f'<text x="{PAD + tw}" y="{PAD + 46 - (len(sub[:2]) - 1) * 19 + i * 19}" font-size="15.5" fill="{DIM}">{escape(line)}</text>')
        o.append(f'<line x1="{PAD}" y1="{HEAD + 4}" x2="{W - PAD}" y2="{HEAD + 4}" stroke="{INK}" stroke-width="1.4"/>')
        # lanes
        for i, lane in enumerate(self.lanes):
            x, lw = self.lane_box[i]
            o.append(f'<rect x="{x:.1f}" y="{self.top}" width="{lw:.1f}" height="{self.lanes_bottom - self.top:.1f}" rx="10" fill="{PANEL}" stroke="{RULE}"/>')
            o.append(f'<text x="{x + LANE_PAD:.1f}" y="{self.top + 29}" font-size="12.5" letter-spacing="1.6"><tspan font-family="{MONO}" font-weight="600" fill="{WARM}">{i + 1:02d}</tspan><tspan dx="9" font-weight="700" fill="{INK}">{escape(lane.name.upper())}</tspan></text>')
            o.append(f'<line x1="{x + LANE_PAD:.1f}" y1="{self.top + LANE_HEAD - 5}" x2="{x + lw - LANE_PAD:.1f}" y2="{self.top + LANE_HEAD - 5}" stroke="{RULE}"/>')
        # edges under nodes
        for e, pts in routes:
            warm = e.get("warm")
            col = WARM if warm else LINE
            dash = ' stroke-dasharray="6 5"' if e.get("dash") else ""
            o.append(f'<path d="{path_d(pts)}" fill="none" stroke="{col}" stroke-width="1.6"{dash} stroke-linejoin="round" marker-end="url(#{"aw" if warm else "ar"})"/>')
            if e.get("label"):
                lx, ly = label_at(pts, e.get("lpos", 0.5), e.get("lseg"))
                lx += e.get("lx", 0)
                ly += e.get("ly", 0)
                lw_ = text_w(e["label"], 12.5) + 14
                o.append(f'<rect x="{lx - lw_ / 2:.1f}" y="{ly - 10:.1f}" width="{lw_:.1f}" height="20" rx="10" fill="{PAPER if not e.get("inlane") else PANEL}"/>')
                o.append(f'<text x="{lx:.1f}" y="{ly + 4.3:.1f}" font-size="12.5" font-weight="500" text-anchor="middle" fill="{col}">{escape(e["label"])}</text>')
        # nodes
        for lane in self.lanes:
            for n in lane.nodes:
                fill, stroke, bar, tcol, dcol, dash = KINDS[n.kind]
                da = f' stroke-dasharray="{dash}"' if dash else ""
                o.append(f'<rect x="{n.x:.1f}" y="{n.y:.1f}" width="{n.w:.1f}" height="{n.h:.1f}" rx="7" fill="{fill}" stroke="{stroke}" stroke-width="1.2"{da}/>')
                o.append(f'<rect x="{n.x + 9:.1f}" y="{n.y + 11:.1f}" width="3.5" height="{n.h - 22:.1f}" rx="1.75" fill="{bar}"/>')
                ty = n.y + (n.h - (23 * len(n.tlines) + (19 * len(n.dlines) + 4 if n.dlines else 0))) / 2 + 18
                for line in n.tlines:
                    o.append(f'<text x="{n.x + 23:.1f}" y="{ty:.1f}" font-size="19" font-weight="650" letter-spacing="-0.2" fill="{tcol}">{escape(line)}</text>')
                    ty += 23
                ty += 1
                for line in n.dlines:
                    o.append(f'<text x="{n.x + 23:.1f}" y="{ty:.1f}" font-size="14.5" fill="{dcol}">{escape(line)}</text>')
                    ty += 19
                if n.tag:
                    tw_ = text_w(n.tag.upper(), 10.5, True) + 0.8 * len(n.tag) + 18
                    o.append(f'<rect x="{n.x + n.w - tw_ - 8:.1f}" y="{n.y - 9:.1f}" width="{tw_:.1f}" height="18" rx="9" fill="{WARM if n.kind != "ext" else "#6c7f88"}"/>')
                    o.append(f'<text x="{n.x + n.w - tw_ / 2 - 8:.1f}" y="{n.y + 3.6:.1f}" font-size="10.5" font-weight="700" letter-spacing="0.8" text-anchor="middle" fill="#fff">{escape(n.tag.upper())}</text>')
        # foot: facts on the left, legend on the right
        if has_foot:
            o.append(f'<line x1="{PAD}" y1="{foot_y}" x2="{W - PAD}" y2="{foot_y}" stroke="{RULE}"/>')
            x = PAD
            for big, small in self.facts:
                o.append(f'<text x="{x}" y="{foot_y + 36}" font-size="15"><tspan font-family="{MONO}" font-size="19" font-weight="600" fill="{INK}">{escape(big)}</tspan><tspan dx="8" fill="{DIM}">{escape(small)}</tspan></text>')
                x += text_w(big, 19) * 1.16 + text_w(small, 15) + 44
            lx = W - PAD
            for kind, label in reversed(self.legend):
                lw_ = text_w(label, 13.5)
                lx -= lw_
                o.append(f'<text x="{lx:.1f}" y="{foot_y + 35}" font-size="13.5" fill="{DIM}">{escape(label)}</text>')
                lx -= 40
                if kind in ("solid", "dash", "warm"):
                    col = WARM if kind == "warm" else LINE
                    da = ' stroke-dasharray="6 5"' if kind == "dash" else ""
                    o.append(f'<path d="M{lx:.1f} {foot_y + 30.5} h30" stroke="{col}" stroke-width="1.6"{da} marker-end="url(#{"aw" if kind == "warm" else "ar"})"/>')
                else:
                    fill, stroke, bar, _, _, dash = KINDS[kind]
                    da = f' stroke-dasharray="{dash}"' if dash else ""
                    o.append(f'<rect x="{lx + 4:.1f}" y="{foot_y + 22}" width="26" height="17" rx="4" fill="{fill}" stroke="{stroke}" stroke-width="1.2"{da}/>')
                lx -= 22
        o.append("</svg>")
        return "\n".join(o)


def card(d, kicker, sub=None, width=1040):
    """A short version for a profile page: one box per lane, the names of its parts, the key numbers."""
    P, G = 30, 30
    lanes = d.lanes
    inner = width - 2 * P - G * (len(lanes) - 1)
    total = sum(l.width for l in lanes)
    o = []
    y = P + 11
    o.append(f'<text x="{P}" y="{y}" font-size="12" font-weight="600" letter-spacing="2" fill="{WARM}">{escape(kicker.upper())}</text>')
    y += 36
    o.append(f'<text x="{P}" y="{y}" font-size="29" font-weight="700" letter-spacing="-0.6" fill="{INK}">{escape(d.title)}</text>')
    for line in wrap(sub or d.sub, 15.5, width - 2 * P)[:2]:
        y += 25 if line is not None and y == P + 47 else 20
        o.append(f'<text x="{P}" y="{y}" font-size="15.5" fill="{DIM}">{escape(line)}</text>')
    top = y + 20
    boxes, x = [], P
    for lane in lanes:
        lw = inner * lane.width / total
        rows = [(n, wrap(n.title, 16, lw - 28 - 18, True)) for n in lane.nodes]
        boxes.append((x, lw, lane, rows, 44 + sum(len(r) * 20 + 9 for _, r in rows) + 8))
        x += lw + G
    lh = max(b[4] for b in boxes)
    for i, (x, lw, lane, rows, _) in enumerate(boxes):
        o.append(f'<rect x="{x:.1f}" y="{top}" width="{lw:.1f}" height="{lh}" rx="9" fill="{PANEL}" stroke="{RULE}"/>')
        size, ls, name = 12.0, 1.5, lane.name.upper()
        while text_w(name, size, True) + ls * len(name) + 30 > lw - 28 and size > 9.5:
            size, ls = size - 0.5, max(0.3, ls - 0.25)
        o.append(f'<text x="{x + 14:.1f}" y="{top + 27}" font-size="{size}" letter-spacing="{ls}"><tspan font-family="{MONO}" font-weight="600" fill="{WARM}">{i + 1:02d}</tspan><tspan dx="8" font-weight="700" fill="{INK}">{escape(name)}</tspan></text>')
        o.append(f'<line x1="{x + 14:.1f}" y1="{top + 39}" x2="{x + lw - 14:.1f}" y2="{top + 39}" stroke="{RULE}"/>')
        ry = top + 44 + 9
        for n, lines in rows:
            if n.kind == "ext":
                o.append(f'<rect x="{x + 14.6:.1f}" y="{ry + 4.6}" width="6.8" height="6.8" rx="2" fill="none" stroke="#8fa1aa" stroke-width="1.2" stroke-dasharray="2 1.4"/>')
            else:
                o.append(f'<rect x="{x + 14:.1f}" y="{ry + 4}" width="8" height="8" rx="2.2" fill="{WARM if n.kind in ("core", "out") else "#7d929c"}"/>')
            for line in lines:
                tcol, wt = (DIM, 500) if n.kind == "ext" else (INK, 700 if n.kind == "core" else 550)
                o.append(f'<text x="{x + 32:.1f}" y="{ry + 13.5}" font-size="16" font-weight="{wt}" letter-spacing="-0.1" fill="{tcol}">{escape(line)}</text>')
                ry += 20
            ry += 9
        if i:
            planned = ' stroke-dasharray="5 4"' if all(n.kind == "ext" for n in lane.nodes) else ""
            o.append(f'<path d="M{x - G + 6:.1f} {top + lh / 2:.1f} H{x - 6:.1f}" stroke="{LINE}" stroke-width="1.6"{planned} marker-end="url(#ar)"/>')
    fy = top + lh + 36
    x = P
    for big, small in d.facts:
        o.append(f'<text x="{x}" y="{fy}" font-size="14.5"><tspan font-family="{MONO}" font-size="18" font-weight="600" fill="{INK}">{escape(big)}</tspan><tspan dx="8" fill="{DIM}">{escape(small)}</tspan></text>')
        x += text_w(big, 18) * 1.16 + text_w(small, 14.5) + 40
    H = fy + P - 6
    head = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {H:.0f}" width="{width}" height="{H:.0f}" font-family="{FONT}" role="img" aria-labelledby="t d">'
            f'<title id="t">{escape(d.title)}</title><desc id="d">{escape(sub or d.sub)}</desc>'
            f'<defs><marker id="ar" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="8.5" markerHeight="8.5" orient="auto"><path d="M1 1.4L9 5L1 8.6z" fill="{LINE}"/></marker></defs>'
            f'<rect x="0.5" y="0.5" width="{width - 1}" height="{H - 1:.0f}" rx="14" fill="{PAPER}" stroke="{RULE}"/>')
    return head + "\n" + "\n".join(o) + "\n</svg>"


def path_d(pts, r=7):
    """Orthogonal polyline with small rounded corners."""
    pts = [p for i, p in enumerate(pts) if i == 0 or p != pts[i - 1]]
    d = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for i in range(1, len(pts) - 1):
        (x0, y0), (x1, y1), (x2, y2) = pts[i - 1], pts[i], pts[i + 1]
        l1 = abs(x1 - x0) + abs(y1 - y0)
        l2 = abs(x2 - x1) + abs(y2 - y1)
        rr = min(r, l1 / 2, l2 / 2)
        if rr < 0.5 or (x0 == x1 == x2) or (y0 == y1 == y2):
            d += f" L{x1:.1f} {y1:.1f}"
            continue
        ax = x1 - rr * (1 if x1 > x0 else -1 if x1 < x0 else 0)
        ay = y1 - rr * (1 if y1 > y0 else -1 if y1 < y0 else 0)
        bx = x1 + rr * (1 if x2 > x1 else -1 if x2 < x1 else 0)
        by = y1 + rr * (1 if y2 > y1 else -1 if y2 < y1 else 0)
        d += f" L{ax:.1f} {ay:.1f} Q{x1:.1f} {y1:.1f} {bx:.1f} {by:.1f}"
    d += f" L{pts[-1][0]:.1f} {pts[-1][1]:.1f}"
    return d


def label_at(pts, t=0.5, seg=None):
    """Point on the longest segment (or segment `seg`) at fraction t."""
    segs = list(zip(pts, pts[1:]))
    if seg is None:
        seg = max(range(len(segs)), key=lambda i: abs(segs[i][0][0] - segs[i][1][0]) + abs(segs[i][0][1] - segs[i][1][1]))
    (x0, y0), (x1, y1) = segs[seg]
    return x0 + (x1 - x0) * t, y0 + (y1 - y0) * t


def E(a, b, **kw):
    return dict(a=a, b=b, **kw)
