# Background art for the cards & tiles (print.html)

These images sit **behind** the cask cards (2.5″ square) and ship tiles (2.5″ square) in
`print.html`. A card's own text/icons are drawn on top, with a dark scrim for legibility.

## How to use
1. Generate each image (prompts below) with **gemini-3.1-flash-image**.
2. Save it into this `art/` folder with the **exact filename** listed.
3. In `print.html` set `const ART_ON=false` → **`true`** (search "ART slot").
   Until then the slot shows a faint diagonal-hatch placeholder.

## Filenames (the code maps to these)
- Casks: `cask-gruit.png` · `cask-hopped.png` · `cask-broyhan.png` · `cask-keut.png` ·
  `cask-mumme.png` · `cask-bock.png` · `cask-gose.png` · `cask-zerbster.png` ·
  `cask-duckstein.png` · `cask-jopenbier.png`
- Ships: `ship-cog.png` · `ship-hulk.png`
- Buildings (2″ building CARDS, full-bleed art behind the name/effect/cost): `building-<key>.png`,
  one per `BUILDINGS` key in `components.js` — the live v4.6 set (every design owns its file since
  the 2026-08-02 art pass): `building-granary.png` · `building-scriveners.png` · `building-missionq.png` ·
  `building-hiringpost.png` · `building-almoner.png` · `building-racking.png` · `building-assay.png` ·
  `building-abbey.png` · `building-hopex.png` · `building-maltkiln.png` · `building-tollhouse.png` ·
  `building-bonded.png` · `building-cooperage.png` · `building-customs.png` · `building-richberth.png` ·
  `building-victual.png` · `building-exchange.png` · `building-capstan.png`.
  (Legacy files from retired tiles — staple/burgomstr/connoiss/hansediet/festkeller/reliquary/ch_*/
  gauger/workshop/salthouse/smokekiln/partigyle/hopyard — stay in `art/` as an archive; nothing
  references them. The building card BACK is the generic Wild + ★ "displaced" face — no art.)
- Specialists (2″ SQUARE cards, object-shot art): `improve-<slug>.jpg` — the canonical SPEC lives
  BELOW ("The specialist object-shot SPEC", moved out of `components.js` 2026-08-22 — components
  stays clean; each IMPROVE row still carries its one-line `art:` brief as data).
  Live v4.6 set: cellarman · grain-factor · hop-gardener · stevedore · braumeister · guild-scholar ·
  innkeeper · supercargo · chronicler · alderman · town-crier · chandler · shipwright (all own files
  since 2026-08-02; coppersmith/lagerkeeper/quaymaster stay as legacy).

> **Model note (current):** generated with Google's **`gemini-3.1-flash-image`** (nano-banana class) via the
> Generative Language API — `:generateContent` with `responseModalities:["IMAGE"]` + `imageConfig.aspectRatio:"1:1"`
> (`"3:2"` for boards). **The whole pipeline is committed at `art/tools/`** — `gen.py` (the REST core),
> `pipeline.py` (the deframe/band/keyer/fill-frame gates + contact sheets), `marks.py` (the numeral
> recipe) and its README with the per-family flows; **the API key is never committed** (session
> scratchpad `.env` only — if a container reset eats it, the designer re-pastes it).
> `ART_ON` is already `true` in `print.html`. Painted output lands as JPEG-in-`.png` at 1024² — the same as the
> existing cask/ship art (browsers decode by content, not extension); icons as true PNG + alpha at 512².

## THE WORKING PROMPT TEMPLATES (v8-era — the verbatim text the landed batches ran on)

*Substitute `{subject}` / `{scene}` from the brief; keep everything else word for word — the
anti-frame and anti-letterbox language in these is load-bearing (see the gotchas below and
`archive/records/ICON-ROUNDS.md` for the rulings each clause encodes). Standing laws baked in:
no proper nouns for geography (a named strait gets LETTERED onto the water — describe it
namelessly); props strictly pre-1400 (a c.1350 cog steers by TILLER — the model loves the
c.1700 ship's wheel; forbid it by name on ship subjects); an icon shows the action's OWN
components and cost, nothing else.*

**The STICKER ICON template** (icons — `art/icons/`; gates: adaptive keyout → orphan-shadow
scrub → fill-frame; 5 candidates):
> One single game icon: {subject} Hand-painted c. 1350 medieval style — watercolor and gouache
> over sepia ink linework, BOLD dark contour outlines, warm muted palette, soft light from the
> upper left, a small soft ground shadow. ONE object alone, centered on a PURE WHITE background,
> large in the frame. A thin cream die-cut sticker border hugs the object's silhouette. No text,
> no letters, no numbers, no frame, no border box, no scene, no background details. Square 1:1,
> 1024x1024.

**The SPECIALIST PORTRAIT template** (lands as `improve-<slug>.jpg`; gates: deframe → bandcrop;
4 candidates; the spec it implements is above):
> A half-body portrait (waist up) of ONE medieval person, c. 1350, of the Hanseatic League
> world; period dress and props strictly pre-1400. {subject} The figure stands at the LEFT THIRD
> of the frame, angled slightly toward the open right side; the face lit and readable at small
> print size. Behind: {scene} — softly painted, secondary, muted, never competing with the
> figure. Aged-manuscript painterly illustration, muted earthy palette with one deep anchor
> tone. The painting FILLS THE WHOLE SQUARE, edge to edge: no frame, no border, no mat, no
> margin, no letterbox, no flat solid bands at the top or bottom — paint the scene to the very
> top edge and the very bottom edge; the composition is cut off at every edge like a cropped
> photograph. No text, no letters, no numbers, no signs. Square 1:1, 1024x1024.

**The SINGLE-BUILDING TILE template** (private/Kontor faces; gates: deframe → bandcrop; 4
candidates — the v8 landings ran this; it is the shared style block above with the calm-band
clause CUT and the letterbox language folded in):
> A single old north-European merchant-town building, c. 1350. Hand-painted illustration in the
> style of an aged manuscript illumination / old-map vignette — painterly, soft warm light,
> muted earthy palette. {subject} A SINGLE building is the clear subject: ONE structure,
> centered and fairly large in the frame, shown COMPLETE and uncropped — a PORTRAIT of that one
> building, like a single icon being added to a game. It is NOT a city panorama, NOT a row of
> many buildings, NOT a wide harbor scene. Keep the immediate surroundings simple, sparse and
> uncluttered (a little plain ground / quay / sky — at most a faint hint of a neighbour, never a
> crowd). The painting fills the ENTIRE square edge to edge with NO parchment border, NO paper
> margin, NO frame, NO drawn frame line, NO cream or ivory mat, NO vignette ring, NO letterbox,
> NO flat solid bands at the top or bottom edge — paint the sky to the very top edge and the
> ground to the very bottom edge. No text, no letters, no numbers, no signage, no people in the
> foreground, no modern objects. Slightly desaturated, low contrast, reads as a background.
> Square 1:1, about 1024x1024.

**The PORTOLAN CHART template** (boards, aspect `3:2`; gate: deframe ONLY — bandcrop would
square-crop a board; this is the de-nouned text that landed `seamap.png`):
> An aged medieval portolan sea chart, c. 1350, hand-drawn on parchment — a navigator's map of
> two northern seas, seen flat from above. One great sea fills the LEFT half and another the
> right half, separated by a long peninsula reaching down from the top middle, with two narrow
> straits suggested around it: one curling over the peninsula's tip, one slipping past its
> south-east side between the peninsula and the far shore. Coastlines in fine sepia ink with a
> faint verdigris-green wash along the shores, the sea a muted warm parchment tone with sparse
> tiny wave hatching, faint criss-crossing rhumb lines radiating from one small compass rose, a
> few tiny hand-drawn cog ships scattered on the open water. Low contrast, muted and even — it
> reads as a BACKGROUND under game panels. The chart is COMPLETELY WORDLESS, drawn by a
> navigator who cannot write: no lettering, no place names, no words, no letters, no numbers, no
> writing on water or land anywhere. The chart fills the ENTIRE frame edge to edge: no parchment
> border, no drawn frame line, no mat, no rolled edges, no curling corners, no table under the
> map — only the flat chart itself, cut off at every edge. Landscape 3:2.

**Numbered marks** (`die-N` · `quality-N` · `goods-N` · `grain-N`/`hops-N` · `star-*` ·
`bourse-*`) are never generated: composite with `art/tools/marks.py::mark()` over the landed
base icon (single glyph .42H, two-glyph .34H, negatives in `RED`), and validate against an
already-landed sibling (mean channel diff < 8) before landing.

## Shared style block — paste at the top of EVERY prompt
> A single old north-European merchant-town building, c. 1350. Hand-painted illustration in the style of an
> aged manuscript illumination / old-map vignette — painterly, soft warm light, muted earthy palette.
> **FULL-BLEED square 1:1: the painting fills the ENTIRE square edge to edge with NO parchment border, NO
> paper margin, NO frame, NO drawn frame line, NO cream/ivory mat, NO vignette ring, NO rounded corners, NO
> overlay of any kind — the artwork reaches every edge cleanly.** **A SINGLE building is the clear subject:
> ONE structure, centered and fairly large in the frame, shown COMPLETE and uncropped (the whole building
> visible, not running off the top/sides/bottom) — a PORTRAIT of that one building, like a single icon being
> added to a game. It is NOT a city panorama, NOT a row of many buildings, NOT a wide harbor scene, NOT a
> townscape.** Keep the immediate surroundings simple, sparse and uncluttered (a little plain ground / quay /
> sky — at most a faint hint of a neighbour, never a crowd) so the eye reads ONE building. No text, no letters,
> no numbers, no signs/signage, no people in the foreground, no modern objects. Keep the **top ~22% and bottom
> ~28%** calm and a touch darker (plain sky / shadow / still water / muted ground) so overlaid card text stays
> readable, but still painted (no empty band). Slightly desaturated, low-contrast, reads as a background.
> ~1024×1024, PNG.

> **Why this is a SINGLE building (v6.2 art pass):** a first full-bleed pass (v6.1) over-corrected into wide
> *city / harbor scenes* — each card became a townscape rather than "one building being added to the game,"
> which lost the original set's icon feel. v6.2 reverts to a **single hero-building portrait** per card while
> keeping the full-bleed / no-parchment-frame fix. **Three gotchas, in order of nuisance:** (1) the model
> intermittently bakes a **parchment mat + drawn frame line** anyway (worst on interiors — Ratskeller cellar,
> tun-house). Append an explicit "no parchment border / no drawn frame line / bleeds off all four edges" line;
> if it still frames, **auto-crop the mat** (the `trimframe` pass below) — a deterministic fallback. (2) A
> proper place name in the subject (Bergen Bryggen, Novgorod Peterhof) and a leading bare "Hanseatic League"
> can make the model paint a **title banner / gate sign**, especially when there is a lot of empty sky/water to
> fill — describe the structure generically, open with "A single … building" (not a proper noun), and forbid
> "any title/caption/lettering in the sky or water." (3) "the town continues past the edges" wording brings
> back the panorama — say "ONE building alone, not a row."

> **`trimframe` fallback (deterministic):** if a render still ships with a parchment mat, detect a light, warm,
> low-saturation border on the outer edges and crop it, then re-scale to 1024². Classify a pixel as mat if
> `r>185, g>172, b>145, 3<(r−b)<78, (max−min)<74` (cream/ivory, warm — bluish sky is excluded since it needs
> `r>b`). Treat it as a true frame only when a border is found on **all four sides** (so a sky-only top is never
> trimmed); for a partial mat whose bottom edge is water (e.g. London Steelyard), force a fixed ~5% crop. A few
> px of inner drawn frame-line may survive the mat crop — take a second ~2–3% pass to clear it.

---

## Cask cards — subject: a brewing house's cask waiting on the wharf to be shipped
Base subject: *a single sturdy wooden beer cask (barrel) standing on a weathered timber wharf/dock at
the water's edge, a coil of rope and a crate nearby, a Hanseatic harbor town softly blurred behind.*
Vary the wood tone, contents glow, and mood per beer:

- **cask-gruit.png** — a small, humble herb-ale cask; cool **grey-green** tones, sprigs of gruit herbs, plain and rustic.
- **cask-hopped.png** — a standard hopped-beer cask; warm **amber-gold** tones, hop vines curling around it.
- **cask-broyhan.png** — a fine pale Hannover beer cask; bright **copper** tones, clean and well-made.
- **cask-keut.png** — a stout export cask bound tight with extra rope for the long haul; earthy **walnut brown**.
- **cask-mumme.png** — a rich dark Braunschweig "Mumme" cask; deep **gold-brown**, opulent, a faint glow.
- **cask-bock.png** — a strong dark bock cask, premium and heavy; deep **maroon/oxblood red** tones.
- **cask-gose.png** — a salty coastal Goslar gose cask; pale **sage-green**, sea-salt crust, brine and light.
- **cask-zerbster.png** — a very hoppy Zerbst cask; herbal **green** tones, abundant hop cones.
- **cask-duckstein.png** — a smoke-cured Königslutter cask beside a glowing kiln; smoky **brown**, drifting smoke.
- **cask-jopenbier.png** — a vintage Danzig "Jopenbier" cask aging in a candlelit cellar; dark **wine-red**, dusty, cobwebbed, precious.

## Kontor panels (Market & Stores board) — subject: the DESTINATION as a place (2026-07-05)
Wide **16:9 landscape banners** behind the destination panels' parchment stat-plates — unlike the building
cards these ARE scenes (a port you sail to), so the single-building rule does not apply. Same shared style
block, with the full-bleed / no-lettering gotchas, plus "calm sky and lower foreground" (the plate covers the
middle band; the panel foot is the open presence zone, so the waterline should read there). Files:
`kontor-bruges.png` · `kontor-london.png` · `kontor-bergen.png` · `kontor-novgorod.png` · `kontor-hall.png`.

- **kontor-bruges.png** — a Flemish canal-side merchant wharf: stepped-gable brick trading houses on a stone
  quay, ONE wooden treadwheel crane, laden flat barges, still canal water across the foreground; slate-blue over warm brick.
- **kontor-london.png** — the walled riverside trading enclave (the Steelyard): stone river-gate + timber warehouses
  behind a busy wharf, a small crane, one moored cog, wide calm water; warm golden-ochre afternoon light.
- **kontor-bergen.png** — the Bryggen harbourfront: tall narrow pointed wooden gabled trading houses (ochre/rust/green),
  jetties with dried fish and barrels, cold fjord + dark mountains behind, pale northern light.
- **kontor-novgorod.png** — a white-stone walled river compound with helmet-domed churches over a broad slow river,
  wooden palisade + log jetty, birches and early snow, cold pale light with red-brown accents.
- **kontor-hall.png** — the candlelit brick-Gothic guild-hall interior: soaring dark timber roof, long oak tables,
  ONE venerated beer cask enshrined on a stone dais between tall candles, amber glow into violet shadow.

## Ship tiles — subject: the neutral Hanseatic hull the cask is loaded onto
- **ship-cog.png** — *a single-masted, clinker-built Hanseatic **cog** with one square sail, a small sturdy
  merchant ship, moored at a wooden wharf in calm harbor water; modest size.* Cool **blue-grey sea** tones.
- **ship-hulk.png** — *a larger Hanseatic **hulk** with a broad rounded hull and a big square sail, a heavier
  cargo carrier, under open sky on the Baltic/North Sea.* Slightly grander, warmer **sea-green/blue** tones.

## Building cards — subject: the Hanseatic institution / structure itself
Each building is a recognizable medieval structure, centered, with calm sky above and calm ground/water below
for the overlaid name (top) and effect/cost (foot). *Value buildings = trading privileges & patrons; transform
buildings = the brewer's craft & harbor works.* The subjects used:

- **building-richberth.png** — a prime stone-and-timber deepwater dock berth, mooring posts & bollards, a richly laden ship's bow at the best berth.
- **building-staple.png** — a grand staple warehouse (Stapelhaus), a tall stepped-gable brick hall with great loading doors, bales & crates stacked before it.
- **building-burgomstr.png** — a stately burgomaster's gabled patrician townhouse, fine brickwork, a small crest above the door.
- **building-connoiss.png** — a vaulted Ratskeller tasting cellar, stone arches by candlelight, fine casks and a goblet of dark beer.
- **building-hansediet.png** — the great Hanseatic assembly hall (Hansetag chamber), a grand civic hall with arched doorway and banners.
- **building-festkeller.png** — a lively festival beer hall, a timbered hall hung with garlands and banners, full casks and long tables.
- **building-reliquary.png** — a small ornate stone chapel / reliquary shrine, a relic casket on an altar beneath a rose window.
- **building-almoner.png** — a humble almshouse / almoner's charity stall, a modest dispensary with a bread shelf and alms bowl.
- **building-ch_bruges.png** — the Bruges kontor house (Hanzehuis), an elegant Flemish stepped-gable brick merchant house by a canal.
- **building-ch_london.png** — the London Steelyard (Stalhof), a walled riverside compound of brick warehouses on the Thames, gate and crane.
- **building-ch_bergen.png** — the Bergen Bryggen, a row of tall narrow colourful wooden Hanseatic wharf houses along the quay.
- **building-ch_novgo.png** — the Novgorod Peterhof, a fortified Russian timber trading yard with a log stockade and a small onion-domed church behind.
- **building-maltkiln.png** — a malthouse with a malt kiln, a tall pyramidal kiln roof with a vent cowl, golden malt drying, a warm fire glow.
- **building-hopyard.png** — a hop garden, tall timber trellises strung with climbing hop vines heavy with green cones, a drying shed behind.
- **building-cooperage.png** — a cooper's workshop, stacks of barrel staves and iron hoops, a half-built cask on a workbench.
- **building-customs.png** — a customs & toll house at the harbour gate, a small fortified gatehouse with a weighing beam, scales and a tollbar.
- **building-gauger.png** — a gauger's office, a small counting house where casks are measured with gauging rods and rulers.
- **building-workshop.png** — a brewmaster's workshop, a brewhouse interior with a great gleaming copper kettle, mash paddles, steam rising.
- **building-salthouse.png** — a salt warehouse, a timber storehouse with gleaming white mounds of sea salt and salt sacks (the salt trade).
- **building-smokekiln.png** — a smokehouse / smoke kiln, a dark timber curing hut with drifting blue woodsmoke from its roof.
- **building-partigyle.png** — a brewing tun-house, a large wooden mash/lauter tun splitting the runnings, wort flowing into vessels.

### v3.0-A — the five works (historical): only Mission Quay survived into the v4 deck
Pilot's House / Open Staithe / Rope Walk / Grain Exchange were cut with the v4.0 streamline —
their briefs are retired with them. **building-missionq.png LANDED 2026-08-02:** a small seamen's
mission chapel on the quay, a lantern over its door, nets and a moored skiff beside.

### v4.5b — the dice-pass buildings + the Braumeister — ALL LANDED 2026-08-02 (stand-ins retired)
- **building-racking.png** — a racking hall (interior): two casks side-by-side on a stillage with a siphon hose running between them, beer mid-transfer.
- **building-assay.png** — an assay office (interior): a clerk's bench with a balance scale, a gauging rod and a sample tankard of beer by candlelight.
- **building-hopex.png** — a hop exchange: an arcaded market stall heaped with sacks of green hop cones, a hanging steelyard scale.
- **building-tollhouse.png** — a tollhouse on the quay: a striped toll bar over the cartway, a strongbox at the window.
- **building-bonded.png** — a bonded store: a stone-vaulted warehouse with casks behind an iron grille, a great padlock and a customs seal on the door.
- **building-abbey.png** — an abbey cellar (interior, v45d): a candle-lit stone undercroft, great tuns racked in the vaults, a lantern glowing on a barrel.
- **improve-braumeister.jpg** — a long wooden mash paddle over a gleaming copper kettle (the specialist object-shot grammar: one tool, beige field).

### v4.6 "Guildbook" — the art pass of 2026-08-02 (all landed; generated with gen.py, this doc's model note)
*The v4.0 core actions (their stand-ins retired):*
- **building-granary.png** — a tall timber-framed granary barn, a raised loading door with a hoist beam, grain sacks stacked before it. *(shipped with a `trimframe` mat crop)*
- **building-scriveners.png** — a narrow stepped-gable brick scrivener's hall, one tall leaded window glowing, an arched oak door.
- **building-hiringpost.png** — a small open-sided timber muster hall on the wharf, rope coils and tool racks under its deep eaves.

*The v4.6 deck additions:*
- **building-victual.png** — a victualling yard: a wide-doored timber provisioning store by the quay, stacked crates, netted sacks and water casks.
- **building-exchange.png** — a merchants' exchange: an arcaded stone hall, open ground-floor loggia, a small bell turret. *(band-cropped — see the letterbox gotcha)*
- **building-capstan.png** — a great wooden warping capstan alone on a stone quay, hawser wound on its drum, push-bars fitted, bollards and harbor water behind. *(band-cropped)*

*The guild-eight specialists (object shots — the components.js spec; one tool on the flat beige field):*
- **improve-guild-scholar.jpg** — a bundle of sealed recipe scrolls tied with cord, red wax seals.
- **improve-innkeeper.jpg** — a foaming glazed stoneware ale jug with a pewter lid.
- **improve-supercargo.jpg** — a rolled ship's manifest with a hanging wax seal across a rope-bound sea chest.
- **improve-chronicler.jpg** — an open leather-bound chronicle with a goose-quill pen (pages blank — the no-text rule).
- **improve-alderman.jpg** — a gilded chain of office with a medallion on a crimson velvet cushion.
- **improve-town-crier.jpg** — a polished brass handbell with a turned dark-wood handle.
- **improve-chandler.jpg** — a hand-held balance: a sack of barley on one pan, green hop cones on the other (the G↔H swap in one read).
- **improve-shipwright.jpg** — a shipwright's adze resting across a curved oak ship-rib timber.

> **The LETTERBOX gotcha (learned this pass — add it to the mat gotchas above):** wide-scene and
> interior subjects intermittently come back as a 16:9 painting inside flat dark bars (top/bottom) —
> a failure the cream-mat classifier cannot see. Append *"the painting fills the WHOLE square — no
> letterbox, no flat solid bands at the top or bottom edge; paint the sky (or ceiling) to the very
> top edge and the ground (or floor) to the very bottom edge"*, and compose interiors vertically.
> If bands persist, the deterministic fix: detect flat rows (per-row stddev &lt; ~6 on grayscale),
> crop the bands, center square-crop, upscale to 1024².

## Notes
- Keep all ten cask images **consistent** (same wharf, same angle/lighting) so the deck reads as one family —
  only the wood/contents/mood change per beer. Same for the two ships, and for the 18 live building designs
  (painterly single-structure portraits; the specialists are the second family — woodcut object-shots on the
  flat beige field, spec in `components.js`).
- If a beer's color clashes with its card tint, lean the art toward the card's color (the card's `--c`
  shows through the scrim at the edges).

## Queued (2026-12-30 — the single board: the wharf and the map in one painting)

*One board: the wharf fills the left half, the trade map the right half, at true size. The layout
guide gives every position; the painting follows it and carries no words. Names, dice, slot
outlines, frames and the Ship track are drawn in code on top.*

**References, in this order:** 1 the layout guide (flat colours, no text) · 2 `wharf-board.png`
(the deck and the water) · 3 `seamap.png` (the ink coast and the parchment land) ·
4 `kontor-bergen.png` (the brush, the houses).

**The look.** The wharf's teal-green sea runs unbroken under the whole board, so the two halves are
one place: the dock at Hamburg opens straight onto the trade routes. Land is the sea chart's
parchment with sepia ink coasts and a verdigris shore. Towns are small painted clusters of
half-timber and brick, all seen from the same height. The Brass: Birmingham feel is a quality, not a
copy: a dim, moody ground, routes that are broad and physical, and warm lit towns at the nodes. Our
c. 1350 palette and brush stay; nothing industrial.

**The SINGLE BOARD template** (`generate_from`, `4K`; 4 candidates; gate: deframe only, then lay the
guide over it and reject any candidate whose towns or routes have moved):
> Paint the finished board of a medieval trading game, c. 1350, over image 1. Image 1 is a flat
> layout guide: keep the position, size and shape of every area in it exactly, and replace each
> flat colour with painting. {colour key from the guide} Image 2 sets the look of the timber wharf
> and the deep green water. Image 3 sets the look of the land: aged parchment, fine sepia ink
> coastline, a faint verdigris wash along the shore. Image 4 sets the brushwork and the houses.
> One continuous scene seen from above: at the left, a broad timber wharf standing in deep green
> water; that same water flows on to the right and becomes a chart of the northern seas between
> parchment coasts. The sea is dim and moody, darker at the board's edges, with soft low waves.
> The shipping routes are the strongest shapes on the map: each is a BROAD, continuous lane laid
> through the water between two towns, a paler worn channel edged by two fine dark ink lines, its
> width even along its whole length, with nothing drawn inside it. Each town is a small tight
> cluster of c. 1350 houses at its marked place, warm lamplight in a few windows and a small glow on
> the water beside it. The areas marked quiet stay plain, even and low in contrast. Hand-painted
> watercolor and gouache over sepia ink linework, muted earthy palette. COMPLETELY WORDLESS: no
> lettering, no place names, no letters, no numbers, no symbols, no icons, no compass rose. No
> railways, no canals, no chimneys, no factories, no ship's wheel. No frame, no border, no
> parchment margin, no vignette ring, no table: the painting is cut off at every edge.

## Queued (2026-12-28 — v9.0: Riga, and faces that borrow)

Nothing here blocks play: every piece has a stand-in. Use the working templates above.

- **The Riga crest** — `art/icons/kontor-riga.png`, the crest set's shield in violet `#5b3a8e`: the town gate
  with two towers and crossed keys above it. Replaces a recoloured crest.
- **The Riga painting** — `art/wharf-riga.png`, 1:1, the port at dusk from the Daugava: timber warehouses, a low
  brick wall, church spires. Then set `riga.art` in `components.js`. Today it shows `wharf-bruges`.
- **Basic buildings that borrow a painting** — Tavern · Weigh house · Pilot house · Shipyard · Guild house ·
  Cold cellar. The mapping is in `components.js`; look at each before painting a new one.
- **Prestige buildings** — Guildhall · Counting house · Great cellar · Overseas hall · Long quay. They should read
  as grander than the basic ones: full façades, evening light.
- **Two icons** — the pilot (a pawn with a lantern) and the charter (a Ship with a blank banner).

## Queued (2026-09-21 — v8.2: the Bruges Road, the post tiles, the contracts)

*Three new faces landed with the simple core. Each wears a stand-in; on landing, save under the
exact filename and drop the stand-in. No rules change — no KEY bump.*

| File | Subject | Stand-in in use |
|---|---|---|
| `building-road.png` | **the Bruges Road** — the cart road out of Hamburg at dawn: a laden ox-cart on a rutted track past the town gate, the spires behind, casks roped under canvas. The one PERMANENT wharf tile: read as a road, never a building | `building-ch_bruges.png` |
| `contract-back.png` (optional) | **the contract card ground** — a merchant's table: a sealed letter, a wax seal, a tally stick, a quill. Used under the card's scrim if the Bruges panel art reads too busy | `kontor-bruges.png` (the card's artLayer) |
| post-tile discs | the eight **post tiles** carry the existing action icons only (`grain` · `hops` · `age-2` · `flask-conical` · `scroll-text` · `package-plus` · `truck`) — **no new art needed**; the disc is the colour field | — |

## Queued (2026-09-20 — the hall's shelves: eight specialist portraits)

*The specialists are now three shelf decks of six (v8.1a); eight new cards wear stand-in
portraits (`slug:` rows in `components.js`, each marked PLACEHOLDER). THE SPECIALIST PORTRAIT
SPEC below governs: half-body, the trade prop, no text. On landing, save under the exact
filename and drop the `slug:` row; no rules change — no KEY bump.*

| File | Subject (the prop is the trade's signature) | Stand-in in use |
|---|---|---|
| `improve-maltster.jpg` | **the Maltster** — a maltster on the kiln floor turning a bed of barley with a wooden shovel, the kiln's louvred cowl behind; the Market pays 3 grain | `improve-grain-factor.jpg` (`slug:'grain-factor'`) |
| `improve-cooper.jpg` | **the Cooper** — a cooper driving a hoop down a half-made cask with a hammer and driver, staves and shavings about; the Cellar's Age 3 reads Age 4 | `improve-shipwright.jpg` (`slug:'shipwright'`) |
| `improve-hop-merchant.jpg` | **the Hop merchant** — a merchant at a Market stall weighing a sack of dried hop cones on a hanging balance, sacks stacked behind; Gain 3 hops at the Market | `improve-chandler.jpg` (`slug:'chandler'`) |
| `improve-burgher.jpg` | **the Burgher** — a burgher of standing in a fur-trimmed gown before a row of gabled brick houses, a ring of keys at the belt; +1★ per private building | `improve-innkeeper.jpg` (`slug:'innkeeper'`) |
| `improve-navigator.jpg` | **the Navigator** — a navigator at a chart table with dividers and a portolan chart of the Sound, a lodestone compass beside; +2★ per branch held whole | `improve-pilot.jpg` (`slug:'pilot'`) |
| `improve-steward.jpg` | **the Steward** — the house's steward in the cellar doorway with a tally board and a ring of keys, full vessels behind; each cask left in your vessels scores its die | `improve-supercargo.jpg` (`slug:'supercargo'`) |

Two of the eight already wear their own portrait: **the Hop gardener** (`improve-hop-gardener.jpg`)
and **the Brewer's mate** (`improve-brewer-s-mate.jpg`). Also wanted, no code waits: a shelf
badge treatment for the tile's top-right pill (today a die glyph and the shelf's name).

## Queued (2026-09-13 — the goods split: Gain N grain · Gain N hops)
- **icons/grain-1.png · grain-2.png · grain-3.png** and **icons/hops-1.png · hops-2.png ·
  hops-3.png** — the goods gains now name their good (v8.0j): the Market's primary prints **Gain
  2 grain**, every cask tile's bonus **Gain 2 grain**, the yard's and the hall's prizes **1 or 2
  grain**, and the Market's hop trade **Gain 3 hops**. Brief: the `goods-N` numeral recipe on
  the two single-good subjects — the sheaf of barley from `icons/grain.png` and the hop cone
  from `icons/hops.png` — the numeral riding the object at the corrected AGE-icon size (.42H,
  stroke .028H, drop shadow), the same c.1350 sticker treatment, one object, warm palette,
  transparent margin, readable at .3 in. Until they land the faces print the plain `grain` /
  `hops` glyph with the count in the printed words; when a file lands, add its `ICON_ART` entry
  (`'grain-2':'grain-2'` …) and switch the faces' glyph names.
- **icons/dividend.png** (optional) — a hop cone above a ship's open hold, for the Ship tiles'
  berth chip and the Cellar face (today the plain `hops` glyph with "+1").

## Queued (2026-08-09 — designer, off the v4.12 review)
- **icons/bonus-load.png REPLACEMENT** — the *Load 1 more* load-bonus wants its **own,
  distinct icon**: today `bonus-load.png` reads too close to the generic load/package
  glyph, and the verb (an EXTRA cask going aboard, on top of the load you already made) has
  no visual of its own. Brief: a small wax-sealed cask swinging from a rope-and-hook (or a
  dockside crane arm) **above a ship's open hold** — the extra cask in mid-air, going
  aboard. Same c.1350 sticker treatment as the rest of `art/icons/` (one object, warm
  palette, transparent margin, readable at .3in). **Keep the filename** (`bonus-load.png`)
  so the kit swaps it in with no code change.

## Queued (2026-08-17 — the Tastings-board kit pass)
- **building-chancery.png** — the GUILD CHANCERY tile (v4.16b, the Guildhall sheet) has no
  art yet; the building card renders art-less and the page logs a 404. Brief: a clerk's
  writing office off the guildhall — a standing desk, ledger and seal wax, a rack of
  folded letters (the ⚜ Invitations going out). Same painterly single-structure treatment
  as the other 18 building portraits (one building, warm palette, consistent angle/light)
  so the family reads as one.

## v5.1 "Wharf Hands" — new building tiles (2026-08-19)
- **building-ropewalk.png** — a long medieval ropewalk shed on the quay: twisted hemp
  strands stretched down a narrow timber gallery, coils of finished rope by the door;
  the c.1350 sticker-set style (chunky, warm parchment palette, no text).
- **building-weighhouse.png** — a stone Hanseatic weigh house (Waag): a great iron beam
  balance hanging over the door, sacks and a barrel on the scale pans; same sticker style.

## v5.1 — new specialist tiles
- **improve-broker.jpg** — a wax-sealed ledger and a small coin scale on a market cloth
  (the Broker); object-shot on parchment, purple-tile framing as the other specialists.
- **improve-brewer-s-mate.jpg** — a young brewer hefting a long mash rake beside an open tun
  (the Brewer's Mate); same object-shot framing.

## v5.2b — the Source-3 station face (2026-08-22)
- **goods-3.png** — the Market PRIMARY face rose to Source 3 (v5.2b): the round-5
  numbered-Source treatment exactly (the goods basket + the landed numeral), a "3"
  in place of the "2". Until it lands, the board prints the plain basket (`goods.png`)
  as the stand-in — swap the ICON_ART 'goods-3' entry to 'goods-3' when the file exists.

## v5.3b — THE GENERATION LIST (2026-08-22, the kit wording/restyle pass — the open queue in one place)

*Everything the kit currently fakes with a stand-in, ranked. Icons take the c.1350
sticker treatment (`art/icons/` — one object, warm palette, transparent margin, readable
at .3in); tiles take the painterly single-structure portrait treatment (same wharf
angle/light as the other building faces).*

### Icons
1. **bourse.png — LANDED 2026-08-22 as a FAMILY (base A):** the guild BANNER bearing the
   beer CASK (the tally-board and rail-board rounds are retired concepts), plus the numbered
   marks in the age/goods numeral recipe — `bourse-plus1` · `bourse-plus2` · `bourse-pm1` ·
   `bourse-minus1` (RED, the drops-print-red rule). Wired: the Tollhouse toll bench (±1 chip),
   the Venture public lines (±1 / ±2), the Bourse strip header, the aid legends and every
   in-app Bourse header — the lucide trending arrow is fully retired.
2. **goods-3.png** — **LANDED 2026-08-22** in the corrected AGE-icon numeral recipe (size .42H, stroke .028H, drop shadow — goods-2 re-cut to match); the ICON_ART stand-in flipped.
3. **bonus-load.png** — **LANDED 2026-08-22 (cart-only pick A):** the cask on the dock cart, bold woodcut contour, no ship (“you can load a cask anywhere”); same filename, no code change.
4. *(Optional)* **trigger chips** — `load:` / `sail:` / `line:` print as words today
   (the kit-pass shorthand). Three tiny glyphs (a cask on a hook · a departing sail · a
   two-station bracket) would finish the icon-first grammar; words are acceptable until
   then.

### Building tiles (Public Works)
1. **building-ropewalk.png** — **LANDED 2026-08-22 (pick C** — the stone-quay gallery**)**; the Capstan stand-in retired.
2. **building-weighhouse.png** — **LANDED 2026-08-22 (pick E** — the dark-stone Waag**)**; the gauger stand-in retired.
3. *(Optional)* **Staple House crest variants ×4** (`building-staple-bruges/london/
   bergen/novgorod.png`) — all four share the generic `building-staple.png` today; each
   tile already prints its Kontor crest chip, so one shared portrait is playable. A
   variant set (the same warehouse, the port's banner over the door) would let the four
   read apart at arm's length.

### Venture tiles ×8 — RE-DERIVED 2026-08-23 (v5.5 “Four Hands”): 6 KEEP · 2 WANTED
The family re-themed (brew · age · die · points) and four faces changed identity. The
**filenames stay put** — they are keyed to the tile slot, not the name — so six existing
portraits carry straight over and **two need new art**. `components.js` VENTURES names each
face's `art:` explicitly, so a new file can land under any slug without a rename.

**KEEP as-is (the portrait still fits the new name):**
- `venture-rack-l1.png` → **Rack House** *(die L1)* — unchanged name and art.
- `venture-counting-l1.png` → **Counting House** *(points L1)* — unchanged; the counting
  room now banks ★ rather than goods, which the portrait already reads as.
- `venture-counting-l2.png` → **Assay Loft** *(age L2)* — unchanged name and art.
- `venture-factor-l2.png` → **Staple Rights** *(points L2)* — unchanged name and art.
- `venture-warehouse-l1.png` → **Warehouse** *(age L1)* — unchanged name; the private
  store now ages and loads, the crane beam still says it.
- `venture-rack-l2.png` → **Great Copper** *(brew L2)* — was *Brewery*; the copper kettle
  through the door **is** the Great Copper. Name change only, no reshoot.

**WANTED — two new portraits (stand-ins in place, both reading the wrong subject):**
- **venture-factor-l1.png** *Mash Tun* *(brew L1)* — currently the retired **Factor's
  Desk** (a writing desk under a quayside awning). Brief: a single **oak mash tun** in a
  small private brewhouse, the mash paddle upright in the grain bed, steam off the surface,
  a sack of malt tipped at the foot — the *first* vessel of the process, plainly humbler
  than the Great Copper's kettle. Same private-workshop scale as the rest of the family.
- **venture-warehouse-l2.png** *Lagering Cellar* *(die L2)* — currently the retired
  **Guild Residence** (a stepped-gable townhouse). Brief: a **cold vaulted cellar**, casks
  racked deep into the dark on stone cradles, frost or condensation on the vault, a single
  lantern — the room where a beer is held to gain a point of quality. Colder palette than
  the family's warm yard portraits; that contrast is the point.

*Original briefs kept below for regeneration: save as `venture-<k>-l<1|2>.png`; the eight
`art:` fields in `components.js` VENTURES swap over when they land. Portraits want a
**smaller, private-workshop scale** than the civic Public Works — these are the player's
own yard.*
- **venture-rack-l1.png** *Rack House* — a low timber rack shed, two cask cradles, a
  cellarman's ladder.
- **venture-rack-l2.png** *Great Copper* (the Abbey art) — a private brewhouse: copper
  kettle through the door, steam at the louvre, the owner's pennant.
- **venture-counting-l1.png** *Counting House* (the Granary art) — a narrow gabled
  counting room, a lit window, coin chest and ledger visible.
- **venture-counting-l2.png** *Assay Loft* — an upper-floor loft with a fine balance at
  the window, hop samples in dishes.
- **venture-factor-l2.png** *Staple Rights* (the Rich Berth art) — a charter with a
  great seal nailed to a warehouse door, casks queued beneath.
- **venture-warehouse-l1.png** *Warehouse* (the Hop Exchange art) — a half-timbered
  private store, crane beam over the loading door.

### Specialists — LANDED 2026-08-22
- **improve-broker.jpg** (pick A — ledger + coin scale on the cloth) · **improve-brewer-s-mate.jpg** (pick E — the young brewer at the tun, the one figure-shot in the object family, designer-ruled).

## v6.3 "The Voyage" — THE GENERATION LIST (2026-08-30, the sea build-out; the open queue in one place)

*Everything v6.0–v6.3 added or re-derived that the kit currently fakes with a stand-in or a
bare Lucide glyph, ranked. Same treatments as ever: **icons** = the c.1350 sticker set
(`art/icons/` — one object, warm palette, bold contour, alpha-keyed, readable at .3in;
recipe in `art/ICONS.md`); **tiles** = the painterly single-structure portrait (the shared
style block at the top of this file); **specialists** = the object-shot SPEC below.
Supersedes the v5.5 venture queue: the two WANTED venture portraits (`venture-factor-l1` /
`venture-warehouse-l2`) are ON HOLD while the Venture family is tabled — do not generate.*

### 1 · The sea-map board (the flagship piece)
- **seamap.png** — **LANDED 2026-08-30 (pick E** — the left-edge wharf-works chart**)**; hooked behind the print seaBoard and the app Sea panel under a parchment/dark wash. The original brief:
- the SEA MAP board background (the print kit's second board; the app's
  Sea panel can ride a crop). A c.1350 **portolan-style chart of the North & Baltic Seas**:
  parchment-toned open water with fine rhumb lines and a small compass rose, the home wharf
  at the LEFT edge, coastlines faint at top and bottom, calm empty water through the middle
  band (the printed lane tracks, leg cells, post sockets and Kontor caps are overlaid by
  the kit — so no drawn routes, no place names, NO TEXT anywhere). Muted sea-green/slate
  over warm parchment; wide **3:2 landscape**, ~1536×1024. The letterbox/mat gotchas apply.

### 2 · Specialist object-shots ×3 (the v6 re-derives — each currently wearing its ancestor's art)
Per the object-shot SPEC below (2in square, flat beige field, JPEG). On landing, drop the
`slug:` override on the matching `components.js` IMPROVE row so `slug(nm)` finds the file.
- **improve-pilot.jpg** — the Pilot *(rides `improve-broker.jpg` today)*: **a weathered
  seaman at a whipstaff, reading the water** — the family's second figure-shot (the
  Brewer's-Mate precedent, designer-ruled); cold sea light, one figure, no text.
- **improve-surveyor.jpg** — the Surveyor *(rides `improve-brewer-s-mate.jpg`)*: **a divider
  compass open across a small sea chart**, a stick of chart-lead beside it (chart blank —
  the no-text rule).
- **improve-wharfinger.jpg** — the Wharfinger *(rides `improve-quaymaster.jpg`)*: **an
  iron-bound toll chest on a wharf ledger stand**, a few coins on the lid.

### 3 · Establishment tiles ×3 (the v6.1 post upgrades — each borrowing a Public Work's portrait)
The btile face (2.5×1.32 window) with the sea-green foot; these stand ON WATER — paint the
structure on a waypoint (a pier, an islet, a skerry) in open sea, colder palette than the
town buildings, same single-structure rules. On landing, flip the `art:` field on the
matching `ESTABLISHMENTS` row in `components.js`.
- **establishment-tollcourt.png** — **LANDED 2026-08-30 (pick C** — the square keep with the chain-boom**)**.
- **establishment-victpost.png** — **LANDED 2026-08-30 (pick D** — the low deck with the moored cog**)**.
- **establishment-pilotsrest.png** — **LANDED 2026-08-30 (sunset regen off pick A** — designer-ruled calm, restful weather**)**.

### 4 · Icons (the sticker set — `art/icons/`, then wire `ICON_ART` in `components.js`)
1. **chart.png** — **LANDED 2026-08-30 (pick D)**: the divider compass astride the chart scrap; `ICON_ART['compass']='chart'` wired — every compass site swaps.
2. **bourse-pm2.png** — **LANDED 2026-08-30**: the recipe twin of pm1 (deterministic composite); the ICON_ART stand-in swapped.
3. **post.png** — **LANDED 2026-08-30 (tent pick B):** the outpost tent on its islet; the post-meaning `map-pin` sites swap (presence keeps `map-pin`).
4. **kontorhaus.png** — **LANDED 2026-08-30 (pick E** — the blue-grey gable**)**; the app's ⌂ text sites swap to the icon.
5. **current.png** — **LANDED 2026-08-30 (pick E)**; `ICON_ART['waves']='current'`.
6. **closure.png** — **LANDED 2026-08-30 (pick C)**; the closure tile + print sea-board lock sites swap (the brewery slot-cover keeps its Lucide lock — different meaning).
7. **factor.png** — **LANDED 2026-08-30 (pick A)**; mapped as `factor` — call sites swap in the code pass.

### 5 · Closure tiles ×2 — GEOGRAPHIC since 2026-08-30 (designer): Dover A (the chalk cliffs, the London run) · Sound A (the red-brick toll castle, the Novgorod run) — each strait its own painting
- **closure-dover.png** · **closure-sound.png** — REBRIEFED calm by the designer ("closure
  isn't supposed to be scary and stormy"): an ordinary day, a chain drawn across a quiet
  strait between settled headlands — administrative, not menacing. The storm-dark brief is
  retired; the tile carries a dark wash for its printed text.

*Wiring summary for the code pass that follows the art: `components.js` — 3 IMPROVE slug
overrides dropped · 3 ESTABLISHMENTS art fields flipped · `ICON_ART` gains chart/post/
kontorhaus (+ pm2 swap) · the closure/seamap art hooks land in `closureTile`/the print
seaBoard when the files exist. No rules change — no KEY bump.*

## THE SPECIALIST PORTRAIT SPEC (designer-ruled 2026-08-30 — supersedes the object-shot spec below)

Every live specialist redraws as a PERSON — the hire, not the tool. One image per design,
`art/improve-<slug(nm)>.jpg`, replacing the object shots in place:
- **HALF-BODY portrait** (waist up), ONE medieval person, c. 1350 Hanseatic; period dress
  and props only (strictly pre-1400).
- The figure stands at the **LEFT THIRD** of the frame, angled slightly toward the open
  right; face lit and readable at 2in print size.
- **Holding/with the trade's signature object** (the old object-shot subject survives as
  the prop) and a softly painted **workplace scene behind** — secondary, never competing.
- Aged-manuscript painterly style, muted palette, one deep anchor tone; full-bleed square,
  no frame/mat/letterbox; the lower quarter calmer and darker (the kit's text bar rides
  there; the purple foot is added by the kit).
- No text, no letters. The generation batch: 4 candidates per specialist, designer picks.

**THE PORTRAIT PROGRAM — COMPLETE 2026-08-30 (15/15 landed, every file through the frame
gate):** Cellarman C · Grain Factor D · Hop Gardener A · Stevedore D · Braumeister C · Guild
Scholar A · Innkeeper C · Supercargo A · Chronicler D · Alderman B · Town Crier A ·
Wharfinger B · Shipwright B · Pilot B · Surveyor A (fixed 5.8% mat crop). Grain Factor, Hop
Gardener and Guild Scholar are second-round regens — the band-making "calmer lower quarter"
clause is CUT from the spec (it painted the letterbox bands; the kit's own foot bar carries
text legibility) and the anti-frame block above is the standing language. The object shots
retire in place, slug-matched — no code change beyond the three dropped v6 slug overrides.

## THE v7.0a KIT ART QUEUE — LANDED 2026-08-31 (all three groups; D deferred, no code waits)
Picks: **Coper A · Herald B · Chandler B** (the slug overrides dropped; Chandler replaced in
place) · **Mash Tun B · Great Copper B · Assay Loft B · Lagering Cellar C · Staple Rights C**
(the five `art:` override rows deleted — the default `venture-<k>-l<lvl>.png` names resolve) ·
**mail C** (the fleur-de-lis letter; `ICON_ART['mail']` maps — the lucide envelope retires;
candidate B self-disqualified by writing literal lorem-ipsum on the envelope). Every landing
through the deframe gate. The original briefs below stand as the record:

**A · Specialist portraits (3)** — the standing HALF-BODY portrait spec above governs
(one c. 1350 figure at the left third, trade prop in hand, soft workplace behind, aged-
manuscript painterly, no text, full-bleed square ≥1024²; 4 candidates each, designer picks):

| File | Subject (the prop is the retired object-shot brief) |
|---|---|
| `improve-coper.jpg` | **the Coper** — a sharp-eyed beer jobber at a quay-side barge counter, a whisk of hops flying from a pole above (the ale-stake); casks and a slate of falling prices behind. *(stand-in in use: `improve-broker.jpg`; drop the `slug:'broker'` override in `components.js` when this lands)* |
| `improve-herald.jpg` | **the Herald** — a guild messenger with a brass letter-horn slung across the chest, a sealed ⚜ contract book open in hand; the Kontor gate behind. *(stand-in: `improve-quaymaster.jpg`; drop `slug:'quaymaster'` when this lands)* |
| `improve-chandler.jpg` | **the Chandler** — a chandlery keeper at the counter, a hand balance held up (barley on one pan, hop cones on the other); rope coils and tallow behind. *(the current file is the RETIRED object shot — a portrait-program regen, replacing in place)* |

**B · Venture tile faces (5)** — the tile art window is 2.5×1.32in behind a scrim with a
colour foot; medieval-Hanseatic building/interior scenes matching the six landed
`venture-*.png` faces (muted gouache, no text, no people prominent, ≥1024px wide). Save
under the DEFAULT names below and delete the matching `art:` override rows in
`components.js` VENTURES:

| File | Face | Subject |
|---|---|---|
| `venture-brew-l1.png` | Mash Tun (L1) | a steaming wooden mash tun in a low brewhouse, mash rake resting across it *(stand-in: `venture-factor-l1.png`)* |
| `venture-brew-l2.png` | Great Copper (L2) | a great riveted copper kettle over a roaring firebox, twin spouts *(stand-in: `venture-rack-l2.png`)* |
| `venture-age-l2.png` | Assay Loft (L2) | a timber loft room, casks under an assayer's scale and candle, sample tankards in a row *(stand-in: `venture-counting-l2.png`)* |
| `venture-die-l2.png` | Lagering Cellar (L2) | a deep frost-rimed cellar vault, casks racked into the dark, ice blocks *(stand-in: `venture-warehouse-l2.png`)* |
| `venture-points-l2.png` | Staple Rights (L2) | a crested staple-hall gate with the toll beam raised, bales stamped with the guild mark *(stand-in: `venture-factor-l2.png`)* |

**C · Illustrated icon (1)** — the ⚜ contract/invitation glyph, `art/icons/mail.png`:
a small folded letter under a red wax ⚜ seal, the kit's sticker-icon treatment
(transparent PNG, ~15%/side sticker margin, reads at .14in — see `art/ICONS.md` for the
family recipe). Every surface currently falls back to the plain lucide envelope for
`LU('mail')`; the registry wants the sealed letter.

**D · Nice-to-have (no code waiting on them):** a parchment-texture wash for the ⚜
contract card and the demand tile (both currently pure CSS parchment — acceptable in
print; a texture would lift them to the rest of the kit).

## The specialist object-shot SPEC (RETIRED 2026-08-30 — kept for the archive; moved verbatim from components.js, 2026-08-22)

```
// ============================================================================
// SPECIALIST TILE ART — IMAGE-GENERATION SPEC (for the art agent; v2.6.1)
// ============================================================================
// Generate ONE image per Specialist, saved as art/improve-<slug>.jpg (JPEG, not PNG — a flat-field
// object shot with no transparency needs no alpha channel, and compresses ~8x smaller at quality
// ~88 with no visible loss; every other art/ family stays .png) where <slug> = the kit's own
// slug(d.nm) (lowercased, non-alphanumeric runs → a single hyphen — e.g. Coppersmith →
// improve-coppersmith.jpg, Grain Factor → improve-grain-factor.jpg; NOTE the hyphen — a prior
// version of this comment said "grainfactor"/"hopgardener" with no hyphen, which does not match
// what slug() actually emits at runtime; always derive the filename from slug(), not by hand).
// STYLE (all seven, identical treatment):
//   • a plain warm BEIGE field (parchment #e9dcc0-ish), edge-to-edge — NO scene, NO border
//   • ONE object centered — the specialist's trade tool (the art: brief on each row below);
//     medieval-woodcut / muted-gouache feel, readable at 1 inch print size
//   • no text, no people, no player-colour hues (the purple foot bar is added by the kit)
// The card is now SQUARE (2in×2in, matching the Building card): this art sits full-bleed behind a
// scrim; name on top, effect+cost in the purple foot — so keep the object in the middle 60% of the frame.
// The briefs (also carried per-row as art:'…'):
//   coppersmith    → a gleaming copper brew kettle                     (legacy file)
//   cellarman      → an oak cask racked on a wooden stillage
//   grain-factor   → a tied burlap sack overflowing with barley
//   hop-gardener   → a climbing hop bine with cones on a tall pole
//   stevedore      → a medieval wooden treadwheel harbor crane
//   braumeister    → a long wooden mash paddle over a copper kettle (v4.5b)
//   lagerkeeper    → stacked casks dusted with frost and icicles        (legacy file)
//   quaymaster     → a private wooden jetty with a rope-wound mooring bollard (legacy file)
// The guild eight (v4.6 — all landed 2026-08-02):
//   guild-scholar  → a bundle of sealed recipe scrolls (red wax seals)
//   innkeeper      → a foaming glazed stoneware ale jug with a pewter lid
//   supercargo     → a sealed ship's manifest across a rope-bound sea chest
//   chronicler     → an open chronicle with a goose-quill pen (blank pages)
//   alderman       → a gilded chain of office on a crimson velvet cushion
//   town-crier     → a polished brass handbell, dark-wood handle
//   chandler       → a hand balance — barley on one pan, hop cones on the other
//   shipwright     → a shipwright's adze across a curved oak ship rib
// ============================================================================
```

## THE v8.0 KIT ART QUEUE — LANDED 2026-09-06 (all four groups the same day; only the optionals stay open)

*Everything the v8.0 kit faked with a stand-in or a bare Lucide glyph, ranked. Same
treatments as ever: **icons** = the c.1350 sticker set (`art/icons/` — one object, warm palette,
bold contour, alpha-keyed, readable at .3in; recipe in `art/ICONS.md`); **tiles** = the painterly
single-structure portrait (the shared style block at the top of this file, every gotcha applies);
**specialists** = THE SPECIALIST PORTRAIT SPEC above (half-body, the trade prop, no text). On
landing, save under the exact filename and delete the matching `art:` / `slug:` stand-in row in
`components.js` (each was marked PLACEHOLDER); no rules change — no KEY bump.*

**LANDED (designer picks, 2026-09-06):** Shipmaster **A** · Agent **C** · Lodesman **D** ·
Carter **B** · Guildmaster **A** (the five `slug:` stand-ins dropped — `slug(nm)` resolves) ·
Kaufhaus **D** · Guildhall **B** · Cold Store **B** · Shipping Office **C** (the four private
`art:` rows re-pointed) · Kontorhaus **B** · Guildhouse **B** (the artLayer stand-ins
re-pointed) · **load = crane B** replacing `bonus-load.png` in place · **hall D** + the cart
ruling (`ICONS.md` Round 15). Batch notes: Shipmaster A/B were tiller-only regens — the first
pair painted a ship's WHEEL (not invented until c. 1700; the tiller-only clause is now standing
language for ship subjects); carter-D shipped a gilt frame (fixed 6% crop); every painted render
went through the deframe + band gates (frames auto-trimmed on roughly half). The optionals
(§4 item 4, §5's v8 chart, the parchment wash) stay open; nothing waits on them.

### 1 · Specialist portraits ×5 (the v8 hires — each wearing a retired specialist's portrait today)
| File | Subject (the prop is the trade's signature) | Stand-in in use |
|---|---|---|
| `improve-shipmaster.jpg` | **the Shipmaster** — a weathered master at a cog's stern rail, one hand on the tiller, a furled sail behind; he sails a hull unfull | `improve-shipwright.jpg` (`slug:'shipwright'`) |
| `improve-agent.jpg` | **the Agent** — the house's man at a far Kontor: a clerk in a foreign counting-room doorway, a sealed letter of credit in hand, a strange skyline behind | `improve-supercargo.jpg` (`slug:'supercargo'`) |
| `improve-lodesman.jpg` | **the Lodesman** — the pilot of the lead line: a seaman hauling a wet sounding-lead on its line over the bow, the coast a grey band behind; the count reads +1 | `improve-coper.jpg` (`slug:'coper'`) |
| `improve-carter.jpg` | **the Carter** — a carter on the Bruges road beside a two-wheeled cart loaded with a cask, a draught horse's head at the frame edge | `improve-herald.jpg` (`slug:'herald'`) |
| `improve-guildmaster.jpg` | **the Guildmaster** — the master of the brewmasters' guild at the hall's high table, a gilded tasting cup raised, the guild's banner behind | `improve-guild-scholar.jpg` (`slug:'guild-scholar'`) |

### 2 · Private building faces ×4 (the wharf engine — 2.5×1.32in window behind the scrim; four of the eight faces ride existing portraits)
| File | Face | Subject | Stand-in in use |
|---|---|---|---|
| `private-kaufhaus.png` | **Kaufhaus** (Market, tier 2) | a stepped-gable brick merchants' hall with an arcaded ground floor, bales and a laden cart at its door | `building-exchange.png` |
| `private-guildhall.png` | **Brewers' Guildhall** (Brewhouse, tier 2) | the guild's own brewhouse: a great hall with a copper through the open door and the guild's mark over the gate | `venture-brew-l2.png` (the Great Copper) |
| `private-coldstore.png` | **Cold Store** (Cellar, tier 1) | a stone ice-house half sunk into a bank, straw-packed ice blocks at its low door, casks waiting in the shade | `building-abbey.png` |
| `private-shipping.png` | **Shipping Office** (Harbor, tier 2) | a quayside office with a wide window on the harbour, a chart pinned inside, a signal post and flag by the door | `venture-factor-l1.png` |

*Riding existing art, no regen wanted: Granary → `building-granary.png` · Scriptorium →
`building-scriveners.png` · Counting House → `venture-counting-l1.png` · Lagering Cellar →
`venture-die-l2.png`.*

### 3 · Kontor building tiles ×2 (1.32in square, the die seat top-right; the Warehouse rides `venture-warehouse-l1.png`)
| File | Tile | Subject | Stand-in in use |
|---|---|---|---|
| `kontor-tile-kontorhaus.png` | **Kontorhaus** | the League's own house in a foreign port: a fortified gabled trading house behind a low wall, the Hanse banner over its gate | `building-staple.png` |
| `kontor-tile-guildhouse.png` | **Guildhouse** | a guild's meeting house at a far Kontor: a timber hall with a bell turret and a carved guild sign | `building-hansediet.png` |

### 4 · Icons (the sticker set — `art/icons/`, then wire `ICON_ART` in `components.js`)
1. **`cart.png` — LANDED by ruling (2026-09-06):** the road-cart candidates collided with the
   landed cask-on-cart, so the former load art (`bonus-load.png`) **is** the cart — copied to
   `cart.png`, `truck:'cart'` mapped (the Cellar's ALTERNATE, the Carter, the Kaufhaus line, the aid).
2. **`hall.png` — LANDED (pick D, 2026-09-06):** the tasting cup under the arched laurel,
   the brewmasters' guild mark; `crown:'hall'` mapped (the Bruges panel, the aid, the Guildmaster).
3. **`bonus-load.png` re-cut — the OPEN pick:** LOAD becomes **the medieval treadwheel harbor
   crane** lifting a cask (designer-ruled 2026-09-06 — cart and load may not share art). The
   winner replaces `bonus-load.png` IN PLACE so every `package-plus` load site updates; candidates out.
4. **`station-harbor.png` re-cut — REVERTED (designer-ruled 2026-09-06):** the hull + post-die
   cut was landed and pulled the same day; **the Round-3 coin stack stands.** The die is not a
   component of the commission action (the fee is goods — coins read true); an icon shows the
   action's OWN components and cost, nothing else (`ICONS.md` Round 16). If it ever re-cuts,
   the coins become GRAIN — never a die.

### 5 · Boards
- **The sea board** rides `seamap.png` — **the v8 chart LANDED (pick C, 2026-09-06)**: the
  wordless two-seas portolan (a sea per half, the peninsula between, the straits suggested),
  replaced in place under both surfaces (the print sheet's `sb-art`, the app's `.seamap`
  wash). The v7 chart (Hamburg's wharf works at the left edge) lives in git history. Gotcha
  re-proved on this pass: name a strait and the model letters it — describe the geography
  namelessly (see `ICONS.md` Round 16).
- **The Wharf board** is unchanged (`wharf-board.png`).

### 6 · Nothing wanted
The wild Ship face rides `ship-back.png` (a cog at sea — the unnamed hull); the ⚜ token and the
three Kontor chits print their glyph and crest; the hall die is a plain d6.
