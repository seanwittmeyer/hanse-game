# The art generation tools — `art/tools/`

The reusable pipeline for every art family in the kit. These scripts were rebuilt twice after
cloud-session resets wiped the scratchpad; they live in the repo now so an art session starts
from here instead of from memory. **Prompts and briefs live in `art/PROMPTS.md`** (the working
templates are in its "WORKING PROMPT TEMPLATES" section); **rulings and lessons live in
`archive/records/ICON-ROUNDS.md`**; this folder is only the machinery.

## Setup (per session)

- `pip install pillow` (fresh containers lack PIL).
- The key: save it as a **network secret** on the project's cloud environment (host
  `generativelanguage.googleapis.com`, header `x-goog-api-key`); `gen.py` then needs nothing
  else. Otherwise a `NANOBANANA` or `GEMINI_API_KEY` environment variable (only sessions started after it is saved can read it), or a `.env` beside a scratchpad copy
  of `gen.py`. **Never in a chat, never in the repo.** `python3 art/tools/gen.py check` tests it
  without making an image.
- Candidates and contact sheets go in the scratchpad, never the repo. Only picked winners land
  in `art/`.

## The scripts

- **`gen.py`** — the REST core for `gemini-nano-banana-3`: `generate(prompt, aspect='1:1')`
  and `generate_edit(prompt, png_bytes)` (image-edit: add a prop while keeping the base
  identical). Aspect `'3:2'` for boards; retries built in. `generate_from(prompt, refs, aspect,
  size)` paints from captioned references (a layout guide, then style pictures), up to `'4K'`.
- **`pipeline.py`** — the landing gates and sheet builder:
  - `deframe(img)` — iterative 2 px ring trims while the ring is uniform (stddev < 18) or
    ring-vs-core contrast > 90; cap 8 %/side. Catches baked frames/mats. A textured mat can
    beat it → fixed % crop (the surveyor needed 5.8 %, carter-D 6 %), then re-gate.
  - `bandcrop(img)` — cuts flat letterbox rows (per-row stddev < 6), square-crops, re-ups to
    1024². **Square art only** — it would square-crop a 3:2 board.
  - `edgeproof(img, path)` — 4 magnified edge strips as proof when a trim fired.
  - `keyout_adaptive(raw, tol=26)` — floods the backdrop to alpha from the edges, sampling the
    true backdrop colour at the 4 corners (grey studio backdrops beat a white-only keyer).
  - `components(img)` — drops orphan soft-shadow blobs (peak alpha < 230 and < 8 % of the
    largest component).
  - `fill_frame(img, margin=0.04)` — alpha-bbox trim, longest axis scaled to fill, out at 512².
    The padding ruling: stickers fill their frame.
  - `sheet(paths, out, …)` — contact sheet on parchment `(233,220,192)`, letter labels,
    **`title=` the concept name (the designer picks by name + letter — never send an untitled
    sheet)**, `tiny=(58,32)` rows for icons, aspect-preserving cells.
- **`trim.py`** — the app's copies of the icons for lines of text, in `art/ui/`, with no empty space around the drawing. Run it after any icon changes.
- **`marks.py`** — the standing numeral recipe: `mark(base, "3")`, `mark(base, "-1", fill=RED)`.
  Exact numbers in the module. Validate before landing: re-render a mark that already shipped
  (e.g. `mark(star, "+1")` vs the landed `star-plus1.png`) and require mean channel diff < 8.

## The flows per family

| Family | Flow | Lands as |
|---|---|---|
| Sticker icon | generate (1:1, sticker template) → `keyout_adaptive` → `components` → `fill_frame` → sheet with `tiny` | `art/icons/<slug>.png`, 512², true PNG + alpha |
| Numeral mark | `marks.mark()` over the landed base icon — deterministic, no API | same |
| Specialist portrait | generate (1:1, portrait template) → `deframe` → `bandcrop` | `art/improve-<slug>.jpg`, JPEG q88, 1024² |
| Building/tile face | generate (1:1, building template) → `deframe` → `bandcrop` | `art/<name>.png` — JPEG bytes q88 under a .png name (the kit convention; browsers decode by content) |
| The single board | `board-layers.js` → `board.py paint` → `board.py proof` | brief: `art/PROMPTS.md` “the single board” |
| Board/chart | generate (aspect `'3:2'`) → `deframe` only | match the slot's px size (seamap is 1264×848) |

## The cadence (standing)

4–5 candidates per concept; **the designer picks every winner** — never land unpicked art.
Defects die before the sheet goes out: frames, letterbox bands, baked text (lorem ipsum, place
names), anachronisms (ship's wheel before 1700), off-family treatments — regenerate the slot,
don't show it. On landing: exact filename, delete the PLACEHOLDER stand-in row in
`components.js`, add the `ICON_ART` key, record the round in `archive/records/ICON-ROUNDS.md`,
mark the queue entry in `art/PROMPTS.md`, run `node playtests/verify.js` (no KEY bump for
art), publish to `main` the same turn.
