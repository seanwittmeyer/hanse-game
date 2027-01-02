#!/usr/bin/env python3
# The app's copies of the icons, for lines of text: art/icons/<name>.png -> art/ui/<name>.webp, for every name in
# components.js ICON_ART. The empty space around the drawing is cut away, so each drawing fills its picture from top
# to bottom. A good, star or basket with a number is the plain drawing, trimmed, with the number put back on its
# corner inside that height; so it is as large as the plain one beside it. Run it again when an icon changes:
#   python3 art/tools/trim.py
import os, re
from PIL import Image, ImageDraw, ImageFont
from marks import FONT, RED, WHITE

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
SRC, OUT = os.path.join(ROOT, 'art/icons'), os.path.join(ROOT, 'art/ui')
H, WIDE, NUM = 96, 1.4, .6     # height in pixels; the widest a picture may be and the number's size, in heights


def trim(name):
    i = Image.open(os.path.join(SRC, name + '.png')).convert('RGBA')
    i = i.crop(i.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox())
    k = min(H / i.height, H * WIDE / i.width)
    i = i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS)
    out = Image.new('RGBA', (i.width, H), (0, 0, 0, 0))
    out.alpha_composite(i, (0, (H - i.height) // 2))
    return out


def number(base, s, fill):
    S = 4                       # drawn large, then reduced
    font, sw = ImageFont.truetype(FONT, int(H * S * (NUM if len(s) == 1 else NUM * .85))), int(H * S * .045)
    x0, y0, x1, y1 = ImageDraw.Draw(base).textbbox((0, 0), s, font=font, stroke_width=sw)
    w, h = x1 - x0, y1 - y0
    x = base.width * S - w * (.62 if len(s) == 1 else .75)      # the number stands partly off the drawing, to the right
    gl = Image.new('RGBA', (int(x + w), H * S), (0, 0, 0, 0))
    ImageDraw.Draw(gl).text((x - x0, H * S - h - y0), s, font=font, fill=fill + (255,), stroke_width=sw, stroke_fill=(0, 0, 0, 255))
    out = Image.new('RGBA', (round(gl.width / S), H), (0, 0, 0, 0))
    out.alpha_composite(base)
    out.alpha_composite(gl.resize(out.size, Image.LANCZOS))
    return out


if __name__ == '__main__':
    src = open(os.path.join(ROOT, 'components.js')).read()
    names = sorted(set(re.findall(r":'([\w-]+)'", re.search(r'const ICON_ART=\{(.*?)\};', src, re.S).group(1))))
    os.makedirs(OUT, exist_ok=True)
    for n in names:
        m = re.fullmatch(r'(grain|hops|goods|star)-(plus|minus)?(\d|q)', n)
        if m:
            s = {'plus': '+', 'minus': '-'}.get(m[2], '') + ('?' if m[3] == 'q' else m[3])
            out = number(trim(m[1]), s, RED if m[2] == 'minus' else WHITE)
        else:
            out = trim(n)
        out.save(os.path.join(OUT, n + '.webp'), quality=88, method=6)
    print(len(names), 'icons')
