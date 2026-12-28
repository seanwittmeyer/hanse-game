#!/usr/bin/env python3
# The landing gates and the contact-sheet builder. Flows per family and the exact
# thresholds are documented in art/tools/README.md; prompts in art/PROMPTS.md.
import glob, os
from PIL import Image, ImageDraw, ImageFont, ImageStat

FONT = glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf', recursive=True)[0]
PARCH = (233, 220, 192)


# ── the frame gate ──────────────────────────────────────────────────────────
def _ring_stats(g, t):
    W, H = g.size
    px = g.load()
    ring = ([px[x, y] for y in range(t) for x in range(W)] +
            [px[x, y] for y in range(H - t, H) for x in range(W)] +
            [px[x, y] for x in range(t) for y in range(t, H - t)] +
            [px[x, y] for x in range(W - t, W) for y in range(t, H - t)])
    m = sum(ring) / len(ring)
    var = sum((v - m) ** 2 for v in ring) / len(ring)
    return m, var ** 0.5


def deframe(img, cap=0.08, step=2):
    """Iteratively trim uniform / high-contrast border rings; cap per side.
    Returns (image at original size, px trimmed). A textured mat can pass this
    gate — fall back to a fixed % crop, then re-gate."""
    im = img.convert('RGB')
    W0, H0 = im.size
    trimmed = 0
    while trimmed < cap * min(W0, H0):
        g = im.convert('L')
        W, H = g.size
        m, sd = _ring_stats(g, step)
        core = g.crop((W // 4, H // 4, 3 * W // 4, 3 * H // 4))
        core_m = ImageStat.Stat(core).mean[0]
        if sd < 18 or abs(m - core_m) > 90:
            im = im.crop((step, step, W - step, H - step))
            trimmed += step
        else:
            break
    if trimmed:
        im = im.resize((W0, H0), Image.LANCZOS)
    return im, trimmed


def bandcrop(img, sd_thresh=6):
    """Cut flat letterbox rows top/bottom, center square-crop, re-up to 1024².
    SQUARE ART ONLY — this square-crops, so never run it on a 3:2 board."""
    im = img.convert('RGB')
    g = im.convert('L')
    W, H = g.size
    px = g.load()
    def flat(y):
        row = [px[x, y] for x in range(0, W, 4)]
        m = sum(row) / len(row)
        return (sum((v - m) ** 2 for v in row) / len(row)) ** 0.5 < sd_thresh
    top = 0
    while top < H // 3 and flat(top):
        top += 1
    bot = H
    while bot > 2 * H // 3 and flat(bot - 1):
        bot -= 1
    if top == 0 and bot == H:
        return im, 0
    im = im.crop((0, top, W, bot))
    w, h = im.size
    s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2))
    return im.resize((1024, 1024), Image.LANCZOS), (top + (H - bot))


def edgeproof(img, path, mag=3, strip=28):
    """4 magnified edge strips in one proof image — run when a trim fired."""
    im = img.convert('RGB')
    W, H = im.size
    strips = [im.crop((0, 0, W, strip)), im.crop((0, H - strip, W, H)),
              im.crop((0, 0, strip, H)).rotate(90, expand=True),
              im.crop((W - strip, 0, W, H)).rotate(90, expand=True)]
    sw = W * mag // 2
    out = Image.new('RGB', (sw, strip * mag * 4 + 30), PARCH)
    y = 6
    for s in strips:
        s = s.resize((sw, strip * mag), Image.LANCZOS)
        out.paste(s, (0, y))
        y += strip * mag + 6
    out.save(path)


# ── stickers ────────────────────────────────────────────────────────────────
def keyout_adaptive(raw, tol=26):
    """Flood the backdrop (sampled at the 4 corners) to alpha from the edges.
    Handles the grey studio backdrops that beat a white-only keyer."""
    im = raw.convert('RGBA')
    W, H = im.size
    px = im.load()
    corners = [px[2, 2], px[W - 3, 2], px[2, H - 3], px[W - 3, H - 3]]
    br = sum(c[0] for c in corners) // 4
    bg = sum(c[1] for c in corners) // 4
    bb = sum(c[2] for c in corners) // 4
    def isbg(p):
        return abs(p[0] - br) < tol and abs(p[1] - bg) < tol and abs(p[2] - bb) < tol
    seen = bytearray(W * H)
    stack = ([(x, 0) for x in range(W)] + [(x, H - 1) for x in range(W)] +
             [(0, y) for y in range(H)] + [(W - 1, y) for y in range(H)])
    while stack:
        x, y = stack.pop()
        if x < 0 or y < 0 or x >= W or y >= H or seen[y * W + x]:
            continue
        seen[y * W + x] = 1
        p = px[x, y]
        if isbg(p):
            px[x, y] = (p[0], p[1], p[2], 0)
            stack += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    return im


def components(im, min_alpha=230, min_frac=0.08):
    """Drop orphan soft-shadow blobs: components whose peak alpha < min_alpha
    and size < min_frac of the largest component."""
    W, H = im.size
    px = im.load()
    label = [0] * (W * H)
    comps = []
    for y0 in range(H):
        for x0 in range(W):
            i = y0 * W + x0
            if label[i] or px[x0, y0][3] == 0:
                continue
            cid = len(comps) + 1
            stack = [(x0, y0)]
            cells, peak = [], 0
            while stack:
                x, y = stack.pop()
                if x < 0 or y < 0 or x >= W or y >= H:
                    continue
                j = y * W + x
                if label[j] or px[x, y][3] == 0:
                    continue
                label[j] = cid
                cells.append(j)
                peak = max(peak, px[x, y][3])
                stack += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
            comps.append((cells, peak))
    if not comps:
        return im
    big = max(len(c[0]) for c in comps)
    for cells, peak in comps:
        if peak < min_alpha and len(cells) < min_frac * big:
            for j in cells:
                px[j % W, j // W] = (0, 0, 0, 0)
    return im


def fill_frame(im, margin=0.04, out_size=512):
    """Alpha-bbox trim then scale the longest axis to fill — the padding ruling
    (sticker landings fill their frame). Ships at 512²."""
    bb = im.getbbox()
    if not bb:
        return im
    im2 = im.crop(bb)
    w, h = im2.size
    inner = int(out_size * (1 - 2 * margin))
    sc = inner / max(w, h)
    im2 = im2.resize((max(1, int(w * sc)), max(1, int(h * sc))), Image.LANCZOS)
    out = Image.new('RGBA', (out_size, out_size), (0, 0, 0, 0))
    out.paste(im2, ((out_size - im2.size[0]) // 2, (out_size - im2.size[1]) // 2), im2)
    return out


# ── sheets ──────────────────────────────────────────────────────────────────
def sheet(paths, out, labels=None, cell=300, cols=None, tiny=None, title=None):
    """Contact sheet on parchment, letter labels, aspect-preserving cells.
    ALWAYS pass title= the concept's display name (the designer picks by
    name + letter). tiny=(58,32) adds board-size rows under each icon."""
    imgs = [Image.open(p).convert('RGBA') for p in paths]
    labels = labels or [chr(65 + i) for i in range(len(imgs))]
    cols = cols or len(imgs)
    rows = (len(imgs) + cols - 1) // cols
    PAD = 16
    TH = 52 if title else 0
    extra = (sum(t + 12 for t in tiny) + 8) if tiny else 0
    W = PAD + cols * (cell + PAD)
    H = PAD + TH + rows * (cell + 34 + extra + PAD)
    im = Image.new('RGB', (W, H), PARCH)
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype(FONT, 22)
    if title:
        d.text((PAD + 4, PAD), title, font=ImageFont.truetype(FONT, 34),
               fill=(60, 44, 30))
    for i, (p, g) in enumerate(zip(paths, imgs)):
        r, c = divmod(i, cols)
        x = PAD + c * (cell + PAD)
        y = PAD + TH + r * (cell + 34 + extra + PAD)
        sc = cell / max(g.size)
        t = g.resize((max(1, int(g.size[0] * sc)), max(1, int(g.size[1] * sc))),
                     Image.LANCZOS)
        im.paste(t, (x + (cell - t.size[0]) // 2, y + (cell - t.size[1]) // 2), t)
        d.text((x + 4, y + cell + 4), labels[i], font=f, fill=(60, 44, 30))
        if tiny:
            ty = y + cell + 34
            for tsz in tiny:
                tt = g.resize((tsz, tsz), Image.LANCZOS)
                im.paste(tt, (x + 4, ty), tt)
                ty += tsz + 12
    im.save(out)
    return out
