# Archive — v8.2b "The Simple Core" (frozen, playable)

**This folder is the frozen, playable v8.2b build** (save `KEY hanse-v82b`), archived
**2026-12-28** as the trading-house overhaul (v9) takes the repo root. It is a complete,
self-contained snapshot: the four pages, the shared card library (`components.js`),
`nav.js`/`net.js`, `vendor/`, and every `art/` asset the pages load.

## Play it
Open **`archive/v8/play.html`** — locally, or at that path on the live site. `print.html` is the
v8.2b print-and-play kit and `rulebook.html` its rulebook.

## Instruments
`playtests/` drives THIS archived build (each harness reads `../play.html` relative to itself):
`verify-v8.js` (the rule battery) · `sim.js` (the headless sim) · `oracle.js` and
`oracle-study.js` · `render-check.js` and `ui-game.js` (both need a Chromium).

## Docs
`RULES.md` · `COMPONENTS.md` · `STYLE.md` · `DESIGN.md` · `AUTOMA.md` · `plan/` as they stood.
`CHARTER-v8.md` is that build's working charter (the root `CLAUDE.md` of its day) and
`README-root.md` its front page.

## THIS FOLDER IS FROZEN — never edit it.
All new work happens at the repo root.
