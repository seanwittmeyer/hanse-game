# Icons — the accounting

*The icon files the pages can use, at `art/icons/<slug>.png` (512², transparent, the c.1350
sticker style). `components.js` maps a Lucide name or a virtual name to a file in `ICON_ART`;
`LU(name)` emits the art `<img>` when the name is mapped, else the Lucide glyph; `LUX` forces
Lucide. To add an icon: drop the PNG here, add its `ICON_ART` entry, call `LU`. New briefs go in
`art/PROMPTS.md`. `icons.html` shows every icon with its label, its meaning and where it is used; its list is
`icons.js`, so a new PNG needs a line there too, or `playtests/verify.js` fails. The production record (the prompts, the rounds, the Lucide → PNG inventory) is
archived at `archive/records/ICON-ROUNDS.md`.*

## In use (the faces · play · print · the rulebook)

| Slug | `ICON_ART` key | Meaning |
|---|---|---|
| `grain` · `hops` · `goods` | `grain` · `hops` · `coins` | the two goods, and goods together (cargo) |
| `die-1` … `die-6` | `dice-N` | the age on a cask, or the age a town asks for |
| `die-plus1` | `die-plus1` | increase a die by 1 |
| `quality-die` | `dices` | a die, a cask you can still brew |
| `cask` | `beer` | a cask, a beer, the cellar |
| `star` · `star-N` | `star` · `star-N` | ★ · printed points |
| `ship` · `sail` | `sailboat` · `sail` | a Ship · a full Ship sails |
| `kontor-london` · `kontor-bergen` · `kontor-riga` · `kontor-novgorod` | `kontor-*` | the crests of the four lines. |
| `taphouse` · `taphouse-2` · `taphouse-3` | `taphouse` · — · — | the wooden taphouse piece, the same render as `art/board/taphouse-1..4.webp` · the two that a line building asks for · three of them on a line |
| `land-die` | the same | a die lands in its town and waits |
| `open-taphouse` | `market` | open a taphouse: pay the town, take the die back, stand the house up |
| `grain-N` · `hops-N` · `goods-N` | `grain-N` · `hops-N` | gain or pay that much; goods is your choice of the two |
| `goods-plus1` · `grain-plus1` · `grain-minus1` | — | add to another gain, or take off a cost |
| `presence` | `map-pin` | leading a line |
| `building` | `building-2` | a basic building |
| `gruit` | `gruit` | brew a Gruit without paying: the Malt kiln, the Zerbster, a Jopenbier tile |
| `use-building` | the same | the top of each space's ribbon: a signpost, use the building in one of the space's two slots |
| `hall` | `crown` | a prestige building |
| `recipe` | `scroll-text` | a recipe |
| `station-brew` · `station-harbor` · `build` · `station-cellar` | `flask-conical` · `ship` · `hammer` · `cellar` | the four spaces: Brew · Harbor · Build · Cellar |
| `station-age` · `station-age-2` | `hourglass` · `age-2` | ageing · Age 2, the first step of the cellar line |
| `bonus-load` | `package-plus` | load a cask |
| `wharf` | `anchor` | the Wharf |
| `first-player` | `first-player` | the first player marker |
| `pilot` · `move-pilot` | `waves` · `move-pilot` | the pilot · the pilot steps: the end of the cellar line, the Pilot house, the player aid |
| `ship-piece` · `move-ship` | the same | the wooden cog that counts full Ships · it moves one space forward on the Ship track |
| `sent-off` | `sent-off` | the pilot sends a Ship away part full: the pilot’s path, the player aid |
| `redeal` | `redeal` | take a hidden Ship |
| `draw-building` | the same | draw 2 buildings of a stack, take 1 |
| `worker` | the same | the worker piece, with no arrow |
| `serve` · `learn` · `feast` · `move-worker` | the same | serve a cask · learn a recipe · take a feast tile · move your worker |

Every other file in `art/icons/` is on disk and mapped or free, but no face calls it. The archived builds
use many of them, so do not delete one.

## The larger art the pages load (in `art/`, not `art/icons/`)

`board/` (the one board and everything on it: the painting `board`, the city panels, `frame-*` for panels and recipe
cards, `ribbon`, `hop-price`, `feast-*`, `first-player` with its 2 mm, the four player boards `player-*`, `*-bleed` for the same art with 2 mm to spare for the print kit, `jopen-back`, the cellar on the bonus side of the Jopenbier tiles, and `in-play`, the picture in the rulebook) ·
`logo` · `brewhouse` (the ageing ground) · `favicon`. `boards.js` draws with all of `board/`. The tile art is mapped in
`components.js`: `BEER_LOOK` and the `cask-<beer>` files, the lines' `wharf-<town>` paintings on the Ships and `ship-back`,
and a painting for each building. The Riga Ships borrow
`wharf-bruges`, and the twelve basic and five prestige buildings borrow paintings made for earlier buildings.
