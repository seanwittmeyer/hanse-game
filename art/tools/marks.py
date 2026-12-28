#!/usr/bin/env python3
# THE STANDING NUMERAL RECIPE — every numbered/marked icon family composites
# with this one function over its landed base icon: die-1..6, quality-1..6,
# goods-N, grain-N/hops-N, star-N/star-plusN/star-minusN, bourse-*, die-plus*.
# Deterministic, no API. Validate before landing: re-render a mark that already
# shipped (e.g. mark(star, "+1") vs the landed star-plus1.png) and require mean
# channel diff < 8 — this recipe reproduced the landed family at diff 0.01.
import glob
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FONT = glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf', recursive=True)[0]
RED = (196, 32, 26)          # negative marks (-1, -2 …) fill RED
WHITE = (255, 253, 248)      # the default mark fill


def mark(base, s, fill=WHITE):
    """Composite the glyph string s onto a copy of base (RGBA icon).
    Single glyph ("3") at .42H; two-glyph strings ("+1", "±2") at .34H.
    Black stroke .028H; drop shadow offset (+.012H, +.018H), blur .012H,
    fill (30,22,16,160); anchored bottom-right at (.94W, .97H)."""
    W, H = base.size
    size = int(H * (0.42 if len(s) == 1 else 0.34))
    font = ImageFont.truetype(FONT, size)
    sw = int(H * 0.028)
    probe = ImageDraw.Draw(Image.new('RGBA', (4, 4)))
    bb = probe.textbbox((0, 0), s, font=font, stroke_width=sw)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    x = int(W * 0.94) - tw - bb[0]
    y = int(H * 0.97) - th - bb[1]
    out = base.convert('RGBA').copy()
    sh = Image.new('RGBA', out.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((x + int(H * 0.012), y + int(H * 0.018)), s,
                            font=font, fill=(30, 22, 16, 160), stroke_width=sw,
                            stroke_fill=(30, 22, 16, 160))
    out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(H * 0.012)))
    gl = Image.new('RGBA', out.size, (0, 0, 0, 0))
    ImageDraw.Draw(gl).text((x, y), s, font=font, fill=fill + (255,),
                            stroke_width=sw, stroke_fill=(0, 0, 0, 255))
    out.alpha_composite(gl)
    return out


def validate(base, s, landed_path, bar=8.0):
    """Mean channel diff between a fresh mark(base, s) and a landed file.
    Land nothing off this recipe while this exceeds `bar` — the recipe drifted."""
    from PIL import ImageChops
    ref = Image.open(landed_path).convert('RGB')
    b = base.resize(ref.size, Image.LANCZOS) if base.size != ref.size else base
    test = mark(b, s).convert('RGB')
    diff = ImageChops.difference(test, ref)
    hist = diff.histogram()
    n = ref.size[0] * ref.size[1]
    mean = sum(v * c for ch in range(3)
               for v, c in enumerate(hist[ch * 256:(ch + 1) * 256])) / (3 * n)
    return mean
