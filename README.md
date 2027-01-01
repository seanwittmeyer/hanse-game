# Brew
### The Merchant Brewers of the Hanse

A theme-first **medium euro** for **2–4 players**. It's c. 1350 in Hamburg: you are a **merchant brewer** building a trading house. You brew beer, fill shared Ships that carry your casks abroad, and open taphouses there town by town along four trade lines. The buildings on **the Wharf** (four spaces ringed by eight slots) serve everyone and set what each open taphouse is worth. No money: grain and hops are the only currency.

**A print-and-play tabletop game under active development.** Values and components change between versions; `play.html`'s `KEY` marks the live build. Published from `main` via GitHub Pages.

## The pages
- **`index.html`** — the landing page.
- **`icons.html`** — every icon, with its label, meaning and where it is used (the list is `icons.js`), and every action of the game
  with its conditions, cost and steps (the list is `actions.js`).
- **`rulebook.html`** — the **printed rulebook** (US Letter, duplex — it goes in the box). Rulebook + player aid = the complete rules.
- **`play.html`** — the playable hot-seat client. Any seat can be an AI opponent, up to Monte Carlo tree search; same rules, same information, no cheating.
- **`play.html?learn=new`** — **learn by playing**: a dealt table and ten guided turns that bring up each rule as it first matters, then an ordinary game from there.
- **`print.html`** — the **print-and-play kit**: every board, tile, card and token on 24 in wide sheets, with 2 mm of art past every cut, a cut layer and native print-to-PDF.

## The code
- **`rules-data.js`** — every number and printed line. **`engine.js`** — the rules. **`ai.js`** · **`ai-worker.js`** — the AI players. **`learn.js`** — the guided opening. **`components.js`** — the card faces. **`geom.js`** · **`boards.js`** — where everything lies on the board, and the board and player boards themselves, the same in the game and the print kit.

## The documents
- **`RULES.md`** — the rules: the latest snapshot, nothing else.
- **`COMPONENTS.md`** — the component list, with sizes and counts.
- **`DESIGN.md`** — why the game is the way it is: pillars, the architecture, the one change log, the lessons, the state of play and the open watches.
- **`STYLE.md`** — the term registry: every word printed on a component comes from it.
- **`AUTOMA.md`** — the AI opponents and the harnesses in `playtests/`.
- **`CLAUDE.md`** — how to work in this repo (a change is a ruling, never a local edit).
- **`plan/`** — `SYSTEMS.md`, what each rule touches; `V9-DECISIONS.md`, the decisions waiting for review. **`art/`** — the art, its prompts (`art/PROMPTS.md`) and the icon accounting (`art/ICONS.md`).
- **`archive/`** — the builds before this one (v5.8, v6.5b, v8.2b, all still playable) and the older records. Never edited.

> A tightly-coupled system: theme, mechanics, components and the published pages all state the same facts. Before changing anything, build the whole picture — see `CLAUDE.md`.
