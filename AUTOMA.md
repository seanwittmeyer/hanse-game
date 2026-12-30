# Automa / AI Opponents

*The AI seats in `play.html` and the harnesses that gate them, as they stand. The history lives in
`DESIGN.md`.*

Any seat may be a person or an AI, in any mix, 2 to 5 players. **No tier cheats**: no bonus goods, no
extra moves, and none sees the order of the Ship deck, of the recipes waiting or of the building stacks below the face-up tile. All of them play
`engine.js` through the same `legal` and `apply` as a person does. The code is `ai.js`.

## The four tiers

| Tier | How it plays | Thinking |
|---|---|---|
| **Apprentice** | by feel: a weight for every move, loosely followed | none |
| **Trader** | looks through its whole turn and keeps the best position it can see | none |
| **Guildmaster** | Monte Carlo tree search | 1 second for a big choice, about 3 seconds a turn |
| **Cellarmaster** | the same search, longer | 2.5 seconds for a big choice, about 7 seconds a turn |

## How the search works

- **MCTS.** A tree of moves grows from the position on the table. Each playout walks down the most
  promising branch, plays on with the move weights, and carries the result back up. Every player in the
  tree picks for itself.
- **It never peeks.** Before each playout it reshuffles what no player can see.
- **It aims at the margin over the best rival**, not at raw points.
- **`value`** reads a position part way: points on the table, offices the casks in the cellar can still
  open, Ships about to sail, goods, the buildings a player could raise. It is shared by the Trader and the search.
- **In the page it thinks in a worker** (`ai-worker.js`), so the table stays live. Where a page can't
  start a worker, such as a file opened from disk, the same search runs in short slices.

**How strong it is.** Measured before buildings left the hand, and not yet again: with 2.5 seconds for every choice, a Cellarmaster won 7 of 8 games against two Traders,
about 43 points to 28, and 1 of 1 against three. In the page its smaller choices get less time than that.
A small sample: it says the search beats the Trader, not by how much. No person has played it yet.

## The harnesses

- **`playtests/verify.js`** — the rule battery. Seconds, always.
- **`playtests/match.js <games> <tier,tier,…>`** — seats against each other, rotated, with what the
  games looked like. `MS=` sets the search's time for every choice, `ITERS=` caps its playouts,
  `BREWTWO=0` turns the setup switch off, `SEED=` moves to other games.
- **`playtests/ui-game.js [players]`** — a whole game through the real page.
- **`playtests/render-check.js`** — every page loads without an error.

**How to read a match.** The Trader and Apprentice gate robustness and pace, never balance: they look one
turn ahead, so they undervalue the Cellar, home buildings, strong beer and far cities. A part is not dead
because the Trader ignores it. Give the search its full time before judging it: starved of it, it plays
worse than the Trader. The human table is the top oracle.

## Open

- No committed lanes yet (a player set on one far city, on home buildings, on Jopenbier). They are
  needed before any part is read as weak.
- The physical automa deck waits until the numbers settle.
