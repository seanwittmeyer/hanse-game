# Automa / AI Opponents

*The AI seats in `play.html` and the harnesses that gate them, as they stand. The history lives in
`DESIGN.md`.*

Any seat may be a person or an AI, in any mix, 2 to 4 players. **No tier cheats**: no bonus goods, no
extra moves, and none sees the order of the Ship stack or of the building stacks. All of them play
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
- **`value`** reads a position part way: points on the table, taphouses the casks in the cellar can still
  open, Ships about to sail, goods, the buildings a player could raise. It is shared by the Trader and the search.
- **In the page it thinks in a worker** (`ai-worker.js`), so the table stays live. Where a page can't
  start a worker, such as a file opened from disk, the same search runs in short slices.

**How strong it is.** Measured on v9.10, before dice stayed in the towns. With 2 players, a Guildmaster at its normal pace won 20 of 20 games against a Trader, on equal deals
with each going first ten times, by about 47 points to 29. Two Guildmasters against each other can leave Ships empty for a long time: see
`DESIGN.md` §10. The Cellarmaster, and games of 3 and 4, were not measured. No person has played it yet.

## The harnesses

- **`playtests/referee.js`** — a second reading of `RULES.md`, compared with the engine move by move.
- **`playtests/verify.js`** — the rule battery. Seconds, always.
- **`playtests/match.js <games> <tier,tier,…>`** — seats against each other, rotated, with what the
  games looked like. `MS=` sets the search's time for every choice, `ITERS=` caps its playouts,
  `SEED=` moves to other games.
- **`playtests/ladder.js <level 1-5 | mix> <games> <shard> <shards>`** — the five searching players below, one line of
  JSON a game; `cat <files> | node playtests/ladder.js read` sums them up. Run the shards side by side.
- **`playtests/ui-game.js [players]`** — a whole game through the real page.
- **`playtests/render-check.js`** — every page loads without an error.

## The ladder

Five players for testing the rules, `LADDER` in `ai.js`. They are not seats in `play.html`. Each one sees more of the table
than the one below it, and thinks twice as long, by a fixed number of playouts, so a run repeats on any machine.

| Level | What it values in a position | Playouts a choice |
|---|---|---|
| 1 **Peddler** | the points on the table | 120 |
| 2 **Brewer** | also goods, casks that can be loaded, and dice waiting in towns | 240 |
| 3 **Shipper** | also casks aboard a Ship | 480 |
| 4 **Merchant** | also recipes, home buildings, the Jopenbier and prestige | 960 |
| 5 **Alderman** | the same, with prestige and far cities weighed higher, and one round further ahead | 1,920 |

In 90 mixed games on v9.10, wins against a fair share (1.0): Peddler 0, Brewer 0.6, Shipper 0.6, Merchant 1.6, Alderman 2.3. The
Brewer and the Shipper play level, so valuing casks aboard adds nothing by itself. Values and thinking time rise together,
so the ladder does not say which of the two makes a level stronger.

**How to read a match.** The Trader and Apprentice gate robustness and pace, never balance: they look one
turn ahead, so they undervalue the Cellar, home buildings, strong beer and far cities. A part is not dead
because the Trader ignores it. Give the search its full time before judging it: starved of it, it plays
worse than the Trader. The human table is the top oracle.

## Open

- No committed lanes yet (a player set on one far city, on home buildings, on Jopenbier). They are
  needed before any part is read as weak.
- The physical automa deck waits until the numbers settle.
