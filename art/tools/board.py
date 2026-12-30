#!/usr/bin/env python3
# The single board: style directions painted over the layout guide, then judged under the print.
#   node art/tools/board-layers.js <one-board>/board.html <work>
#   python3 art/tools/board.py paint <work> [A B C]     one render each, saved raw
#   python3 art/tools/board.py proof <work> [A B C]     under the print, and with the guide over it
import io, os, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops
import gen

ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

GUIDE = """Paint the finished game board of a medieval trading game, c. 1350, over image 1.
Image 1 is a flat layout guide seen from straight above. Keep the position, size and shape of every
area in it exactly, and replace each flat colour with painting:
teal = water, one single sea from the harbour at the left to the far right, with no seam in it;
brown cross in that water = a timber quay on piles, seen from straight above, plain worn planks; its outline
is exactly that plus shape, with four square notches of open water at the corners;
tan = land; where its left edge is cut off in a straight vertical line, finish it with a natural coast;
the long curved bands from town to town = shipping routes, already in roughly their final colour;
small yellow discs = port towns; the one large yellow disc = the great home port, the largest town;
dark brown strip along the bottom = a dark, plain, quiet oak table top, with nothing on it."""

COMMON = """One hand paints the whole board: the harbour water on the left turns gradually into the sea
of the map on the right, with no line, frame or change of style between them. Each route is a BROAD,
solid, continuous band of even width from town to town, worn and weighty, sitting IN the water like a
channel cut into it, with nothing drawn inside it; where a route crosses land it becomes a broad cart
road. Each town is a small tight cluster of c. 1350 timber and brick houses on its yellow disc, no wider
than two of the disc. A few crates, casks and coils of rope lie only on the outer edge of the quay; its
middle is bare. Large areas of water and land stay calm, even and low in contrast, because cards and
panels will lie on them. Hand-painted watercolor and gouache over sepia ink linework, muted earthy
palette, warm light from the upper left. COMPLETELY WORDLESS: no lettering, no names, no letters, no
numbers, no symbols, no icons, no compass rose. No boxes, no panels, no cards. No railways, no canals,
no chimneys, no factories. No frame, no border, no parchment margin, no vignette ring: the painting is
cut off at every edge. Landscape 3:2."""

DIRECTIONS = {
 'A': ('Lamplit sea', """THE LOOK: dusk. The sea is deep green, dim and moody, the same water as image 2.
The land is the aged parchment of image 3 but in evening shade: much darker, a deep umber tan, with sepia ink coasts and a faint
verdigris shore. The towns are the light in the picture: lamps in the windows and a warm amber glow on
the water beside each. The routes are pale, worn channels that catch that light."""),
 'B': ('Merchant\'s chart', """THE LOOK: daylight on an old chart. Sea and land follow image 3: aged
parchment land, a pale grey-green washed sea, fine sepia ink coastlines with tiny shore hatching and a
verdigris edge. The harbour water at the left is the deep green of image 2 and pales as it flows right.
The routes are broad bands of dark ink wash with crisp ink edges, the darkest thing on the chart. The
towns are fine ink drawings tinted with brick red and ochre."""),
 'C': ('Painted coast', """THE LOOK: the real country seen from high above on an overcast day. The land
is painted landscape, not parchment: muted olive fields, dark woods, brown heath, low hills, snow-dusted
rock in the far north, all soft and desaturated. The sea is deep slate and green with slow swells, as in
image 2. The routes are heavy, dark, well-used lanes in the water with a pale worn edge. The towns are
solid clusters of tiled roofs with smoke and one or two lit windows."""),
}

# The painter keeps the guide's colours, so each direction recolours it: sea at the map, route bed.
TINT = {'A': ((24, 66, 64), (168, 160, 128)), 'B': ((126, 158, 150), (62, 54, 48)),
        'C': ((38, 78, 82), (24, 38, 42))}

def guide(work, k):
    """The layout guide with one continuous sea and the direction's own route colour."""
    g = Image.open(os.path.join(work, 'guide-clean.png')).convert('RGB').resize((2160, 1440))
    sea, bed = TINT[k]
    harbour = (31, 74, 72)
    def mask(c, tol=60):
        d = ImageChops.difference(g, Image.new('RGB', g.size, c)).split()
        return ImageChops.add(ImageChops.add(d[0], d[1]), d[2]).point(lambda v: 255 if v < tol else 0)
    ramp = Image.new('RGB', (g.width, 1))
    for x in range(g.width):
        t = min(1, max(0, (x / g.width - .38) / .3))
        ramp.putpixel((x, 0), tuple(round(a + (b - a) * t) for a, b in zip(harbour, sea)))
    water = ImageChops.lighter(mask(harbour), mask((47, 127, 142)))
    route = mask((224, 62, 42))
    g.paste(ramp.resize(g.size), (0, 0), water)
    g.paste(bed, (0, 0, *g.size), route)
    return g

def refs(work, k):
    r = lambda p: open(p, 'rb').read()
    g = guide(work, k)
    buf = io.BytesIO(); g.save(buf, 'PNG')
    return [('Image 1, the layout guide:', buf.getvalue()),
            ('Image 2, the look of the quay and the harbour water:', r(ART + '/wharf-board.png')),
            ('Image 3, the look of the chart:', r(ART + '/seamap.png')),
            ('Image 4, the brushwork and the houses:', r(ART + '/kontor-bergen.png'))]

def prompt(k):
    return '\n\n'.join([GUIDE, DIRECTIONS[k][1], 'Image 4 sets the brushwork and the houses. ' + COMMON])

def paint(work, keys, size='2K'):
    def one(k):
        data = gen.generate_from(prompt(k), refs(work, k), aspect='3:2', size=size)
        open(os.path.join(work, f'raw-{k}.img'), 'wb').write(data)
        return k, Image.open(io.BytesIO(data)).size
    with ThreadPoolExecutor(3) as ex:
        for k, s in ex.map(one, keys):
            print(k, DIRECTIONS[k][0], s)

def proof(work, keys):
    over = Image.open(os.path.join(work, 'overlay.png')).convert('RGBA')
    guide = Image.open(os.path.join(work, 'guide-clean.png')).convert('RGB').resize(over.size)
    for k in keys:
        art = Image.open(os.path.join(work, f'raw-{k}.img')).convert('RGB').resize(over.size, Image.LANCZOS)
        art.resize((2400, 1600), Image.LANCZOS).save(os.path.join(work, f'{k}-art.jpg'), quality=90)
        Image.blend(art, guide, .35).resize((1500, 1000)).save(os.path.join(work, f'{k}-aligned.jpg'))
        art.paste(over, (0, 0), over)
        art.resize((2400, 1600), Image.LANCZOS).save(os.path.join(work, f'{k}-board.jpg'), quality=90)

if __name__ == '__main__':
    cmd, work, keys = sys.argv[1], sys.argv[2], sys.argv[3:] or list(DIRECTIONS)
    {'paint': paint, 'proof': proof}[cmd](work, keys)
