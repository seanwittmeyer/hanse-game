# Merchant Brewer of the Hanse — Design

> The design story: **why the game is the way it is**, the **current architecture**, **the one
> change log**, the **balance lessons**, and **the state of play with its open watches** (§10).
> Operational rules live in `RULES.md`; the manifest in `COMPONENTS.md`; the printed-copy
> registry in `STYLE.md`; what each rule touches in `plan/SYSTEMS.md`; the v9 decisions waiting for
> review in `plan/V9-DECISIONS.md`. The v8 line, with its full log, lives in `archive/v8/DESIGN.md`;
> everything before it in `archive/records/DESIGN-HISTORY-pre-v8.md`. The playable old builds are at
> `archive/v5/`, `archive/v6/` and `archive/v8/`.

---

## 1. Snapshot

|               |                                                                                   |
|---------------|-----------------------------------------------------------------------------------|
|**Players**    |2–5                                                                                 |
|**Length**     |about 15 turns each between computer players · 60 to 90 minutes is a guess until the table |
|**Genre**      |Medium euro · a shared action grid (the Wharf) · a private brewery · a network of trade lines |
|**Weight**     |*Great Western Trail / Distilled*; for players who like Lacerda and want it faster and lighter |
|**Theme**      |A merchant brewer building a trading house in the Hanseatic League, Hamburg, c. 1350 |
|**Status**     |**v9.0 “The Trading House”** — live (`play.html`, KEY `hanse-v90a`). The shape: §6. The log: §9. The state of play: §10. Many numbers are the co-designer's picks and wait for the designer's review. |

---

## 2. Design pillars (the north star)

1. **The mechanic *is* the theme.** Hopped beer survives the voyage → it *is* the export cargo.
   Nothing is bolted on.
2. **The squeeze is the soul.** *You can't brew everything, and you can't open offices everywhere.*
   Choosing your beers and your destinations is the game.
3. **Crisp turns, deep decisions.** Medium weight: actions are simple; depth lives in placement,
   timing, routing, and interaction — not in turn length or rules mass.
4. **Interaction through a shared board, never take-that.** Occupancy and the living slots
   reshape everyone's options; pressure, never a hard-lock.
5. **Legible scoring.** A player can name how they're winning. Clarity is a feature.

---

## 3. Hard constraints (solved thematically, not worked around)

- **No dice-as-randomizers** — fully deterministic; the quality die is a **marker**, never
  rolled. The managed-uncertainty seat is the *steerable* variance of the face-up Ships and the
  building stacks (Orléans-lite), not randomness.
- **No secret hands** — everything a player holds lies face up; only the order of the Ship deck and
  the building stacks is hidden.
- **No money** — pre-modern barter: **goods (grain `G`, hops `H`) are the only currency;**
  ★ is earned, unspendable score.
- **The component-state constitution:** every value and state is tracked with components on
  the board; players never remember states or values and never do complex calculations — the
  arithmetic ceiling is one die plus one printed marker; no rule may require memory, a ledger
  or app-side tracking (`CLAUDE.md` §1).

---

## 4. Theme & who you are

c. 1350, the Hanse at its height; Hamburg was literally *"the brewhouse of the Hanse."* The
pivotal innovation is **hopped beer**, which (unlike perishable gruit ale) survives a sea voyage
— a preservable, shippable export. You are a **merchant brewer** (literally the title), and
**brewing is the means to building a trading house**: you learn the craft, fill the Ships, and
open offices town by town along four lines out of Hamburg — **London · Bergen · Riga ·
Novgorod**. The deeper axis is **the common good against your own house**: the same building
stands on the Wharf for everyone, or in your cellar line for you alone.

---

## 5. Design lineage & comps

The target depth and the lessons we steer by:

| Comp | Its soul | What we take |
|---|---|---|
| **Lisboa** (Lacerda) | a relentless multi-use squeeze + system interlock | **the interlock**: a cask opens the office, a building on the Wharf makes the office score, and the Ship that carries one wins you the other |
| **Great Western Trail** (Pfister) | a player-built track; tempo; win by several engines | a **shared board players build into**, cellar lines that grow with you, and winning by several engines |
| **Orléans** (Stockhausen) | steerable variance (bag-building) | **random tiles as small incentives**: the building you win differs every game |
| **Agricola** (Rosenberg) | one rule → a whole decision economy; scarcity/blocking | scarce **cellar spaces, slots and berths**; the race for the last berth; prestige buildings as asymmetric powers |
| **Wingspan** (Hargrave) | a compounding engine; a content spine; "one more turn" | a **content roster under one grammar** (basic and prestige buildings · beers) |
| **Obsession / Viticulture / Unconscious Mind** | theme-mechanism fusion; an approachable bridge | hopped-beer-as-cargo + the **legible scoring spine** |

**Differentiation:** "monks/houses brew beer" is occupied (*Ora et Labora*). Our distinct
ground is **the shared Ship as a contract** (it pays everyone aboard, but only when it is full)
and **the shared Wharf as the price list** (what stands there sets what every office is worth).

---

## 6. The current architecture — v9.0 “The Trading House”

**In one breath.** Move your worker to another of four spaces, do its one action, then use one of
its two slots. **Brew** sets a die on a beer tile. The **Cellar** runs your line of buildings, which
starts with Age 2 and turns dice up. A **slot** gives a good, a building's effect, or a **load**: a
cask goes onto a shared Ship and lays an office in a town. When the Ship is **full** it sails at
once, every office aboard opens, and whoever filled it wins a building. That building goes on the
**Wharf**, where everyone may use it and every office on its line is worth 1★ more, or **home**,
where it joins your cellar line. The **pilot** walks the slots and sends off Ships that are not full
in time, and those open nothing. After a set number of Ships the game ends.

**The shape, system by system:**

- **The turn** — one action and one slot, always in that order. The spaces say one thing each; all
  the variety is in the slots, and the players build it.
- **The goods** — grain and hops, from slots and cargo. They pay for beer and for buildings. Hops
  cost as much grain as there are Ships docked, so a busy port is a dear one.
- **The die is the cask** — it starts at the beer's start age and rises to its limit, and the age is
  what a town asks for. It always comes home. Six dice are a limit, never a budget.
- **The craft** — house, town, strong, masterpiece. Your first office in a town lets you learn a
  beer, so opening offices is how you become a better brewer, and better beer is how you go further.
- **The four lines** — near, middle, far. A second and third office in a town ask for older beer, so
  you can go **deep, far or wide**. Leading a line pays 3★ and a power.
- **The Ship as a contract** — shared berths, one line, cargo for whoever brings it in. Full, it pays
  everyone aboard. Part full, it pays 2 grain a cask. This is where the players need each other.
- **The building as a choice** — one tile, two sides. On the Wharf: 3★ now, an effect for everyone,
  line value for everyone on that line. At home: a private step in your line and 1★.
- **Prestige** — a goal first, then a home site. 5★, a lasting power, and the key to a far city.
- **The clock** — Ships that have sailed, visible on one track.
- **The score** — read off the table: offices, what stands on the Wharf, tokens, tiles, Ships.

---

## 7. The tooling (how we verify)

- **`rules-data.js`** holds every number and printed line. **`engine.js`** is the whole game as plain
  data and three functions: `legal`, `apply`, `score`. **`ai.js`** plays it. The page, the AI and the
  harness all drive the same engine.
- **`playtests/verify.js`** — the rule battery (135 checks, and 60 whole games of random moves that
  check dice, goods, port and recipes after every move). Seconds. **Always** after a rules change.
- **`playtests/match.js <games> <tier,tier,…>`** — AI seats against each other, seats rotated, with
  what the games looked like: length, points by source, visits, Ships full and part full, beers,
  buildings used. `MS=` caps the search's thinking time, `BREWTWO=0` turns the switch off, `SEED=`.
- **`playtests/render-check.js`** loads the pages headless and fails on any page error.
  **`playtests/ui-game.js [players]`** plays a whole game through the real page.
- After any rules change: bump the save `KEY`, run the battery and a few matches, then the render
  check. Sim outputs stay out of the repo. The human table is the top oracle.

---

## 8. Balance lessons carried forward (the distilled gold)

Hard-won across v0.9 → v8, in the words of the builds that taught them; they constrain every future change:

- **"No pure path wins."** Balance the *leans*, and measure them with **persona-committed
  bots**, never the greedy bot — which is a robustness/pace oracle only and systematically
  under-pilots deep/prestige lines.
- **Correct *friction* with a *structure* lever, not the *value* lever.** (A free local action
  was fixed by a structural throttle, not a fee; Novgorod was fixed by its gate, not its
  premium — the premium arm was a null.)
- **A beer's *total* brew cost is the WRONG lever for a deep-lane imbalance.** Raising the
  total re-breaks the top quality's reachability; shifting the **ratio** (grain ↔ hops) while
  holding the total is the safe move.
- **Majorities reward shipping WIDE** (presence = cask count) — "go for majorities" is a
  *volume* play. Big majorities tilt the game to the Kontore, so any prestige lane needs a
  matching curve to stay balanced.
- **When the incentive is backwards, find the rule that inverted it** — don't pile on relief
  valves. (Three patches once collapsed into one loop when benefit went back to delivery; the
  Flight once read "brewed" when the designer meant "shipped" — a bug, not a dial.)
- **A "sail full" rule structurally lengthens the game;** the clock is the dice, not the ship
  rules. **The supply size is THE pace dial** (measured repeatedly: ±1 die ≈ ±1 round).
- **Fixed turn order has a real first-player edge;** free opening placement + P1's natural
  turn-1 edge flatten it; compensation goods over-correct under strong play.
- **Content, not rules.** Depth belongs in placement/timing/interaction and a roster of
  content under one grammar — not in action complexity.
- **The pole test: a lane may run HOT; the failure is NEGATION.** Rebalance only when one
  pole *negates the value* of another. Judge by the negation test, not win-rate deltas alone.
- **Every ruling that touches a printed face lands on the manifest and the kit together** or
  the kit silently drifts (a printed minimum once lagged three versions).
- **Reward reachability beats reward size.** A dead lane is almost never underpaid — it is
  unreachable under the clock. Fix the door, not the prize.
- **Component-state discipline finds bad rules early.** The mechanics the constitution
  rejected (a once-per-player ★ nobody could track, an end-count pile, seat records for
  demand cards) were also the *design* failures.
- **Free goods make goods the only resource** — an efficiency game without a soul. A building
  sells an action at a price; it never hands out goods.
- **Depth is not dead when a greedy bot says so.** The "a specialist cannot keep three vessels
  full" finding was the bot failing, not the game: at skill the specialist shipped as many casks
  as anyone, and the gap that remained was the market's price, a structure since retired. Judge
  a lane only from a lane committed to it, at skill.
- **Paying for home as well as for the Wharf empties the Wharf.** In the v9 tests, home buildings
  that scored as much as Wharf ones left almost none on the Wharf, and every line stayed cheap.
- **Ships set how much beer a game needs.** Less brewing never came from the Brew space; it came
  from letting one visit do more.

---

## 9. Change log

*Newest first. The v8 line is in `archive/v8/DESIGN.md` §9; everything before v8.0 is in
`archive/records/DESIGN-HISTORY-pre-v8.md`.*

### v9.0 — The Trading House (2026-12-28, designer-asked — `KEY hanse-v90a`)

**What was asked.** *"Ok, take all of the work and discussions so far and let's build an updated
version of the playable game... archive it and let's update it with the new components and rules. Spin
up a MCTS player i can play against as well... I want the new to match what we have as much as
possible."* And: *"don't quietly work around but do finish the work. Make decisions and document them
so we can review."*

**Why the game changed.** The dice had become the game. They were meant to track the quality and age
of beer and to help build a network, and "spend your twelve dice" lost that. The premise is the title:
you are a merchant brewer, *brewing beer as a means to building a trading house*. So the reward for a
cask is now a place in the world, and the reward for a place is a better brewer.

**What came in.** The four spaces Brew · Harbor · Build · Cellar, with goods, loading and buildings in
the slots. Four trade lines grown one town at a time, with offices, line value and line leaders. Ships
as contracts that must be full, cargo, the charter, the pilot. One building tile with a wharf side and a
home side; prestige buildings with goals. A cellar line that starts with Age 2. Ten beers in four steps
and Jopenbier as the capstone. Hops priced by the port. Ships that have sailed as the clock. A fifth
player.

**What went out.** The twelve dice as a budget, posts and segments, the quality count, the Kontor
buildings and prizes, Bruges by cart with its yard and hall, the specialists, the contracts, the Public
Works and the tide, the private tiles and the Flip, the Flight, the dividend, the majorities, the score
ring and the Market & Stores board.

**Decisions.** Which of these are the designer's rulings and which are the co-designer's picks:
`plan/V9-DECISIONS.md`. Nothing in it is settled until the designer says so.

**The engine and the AI are new.** The rules moved out of the page into `rules-data.js`, `engine.js`
and `ai.js`. The two search tiers are Monte Carlo tree search, thinking in a worker so the table stays
live. The page keeps v8's look: its type, colours, wharf cross, boards, faces and bars.

**Online tables** stay on v8.2: `play.html?net=1` opens the archived game.

**Surfaces.** All of them: `RULES.md` · `COMPONENTS.md` · `STYLE.md` · this file · `AUTOMA.md` ·
`README.md` · `CLAUDE.md` · `rulebook.html` · `print.html` · `play.html` · `components.js` ·
`index.html` · `playtests/` · `art/`.

---

## 10. The state of play and the open watches

**Where the build stands (2026-12-28).** v9.0 is on every surface and plays from start to end with 2 to 5
players. No person has played it yet. The first human table comes before any more tuning, and the choices
in `plan/V9-DECISIONS.md` are read against it.

**First figures.** The Trader against itself, 20 games a count, two of the same beer allowed. The Trader
looks one turn ahead, so read these as clues to pace and to what it finds easy, never as a verdict:

| | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Rounds | 13.7 | 15.2 | 14.4 | 13.4 |
| Points a player | 27 | 33 | 34 | 32 |
| Ships full · part full, a game | 6.8 · 0.5 | 9.6 · 0.7 | 12.5 · 0.9 | 15.2 · 1.2 |
| Offices a player | 6.3 | 6.7 | 6.7 | 6.5 |
| Buildings a player: Wharf · home · prestige | 1.3 · 0.3 · 0.6 | 1.5 · 0.2 · 0.7 | 1.5 · 0.2 · 0.7 | 1.3 · 0.2 · 0.6 |
| Turns at Brew · Harbor · Build · Cellar | 35 · 35 · 18 · 12% | 35 · 33 · 20 · 12% | 36 · 32 · 20 · 12% | 37 · 33 · 19 · 10% |

No game failed to finish. How strong the search tiers are: `AUTOMA.md`.

**Watch at the table:**

- **Far cities stay shut.** Three opened in 280 seats, all with 3 players. The prestige key may ask too much for the length of
  the game, or the players may only be too short-sighted to try. This is the first thing to look for.
- **Home loses to the Wharf.** 3★ now against 1★ and a step in the line. If nobody builds at home, the
  cellar line never becomes an engine and the Cellar is only Age 2.
- **The Cellar is the quiet space**, at 10 to 12% of turns. That was asked for; check that it isn't dull.
- **Young beer clogs a cellar.** Gruit and Hopped stop opening offices once the near towns are past their
  first and second. Three of them leave only filling berths, or a Tavern.
- **Cheap beer does the work.** Gruit, Duckstein, Gose and Broyhan are nearly all the brewing. Strong beer
  is rare, and no feast was held.
- **With 2 players** some Ships wait for one rival who has no reason to come.
- **Guesses:** every beer, building and power is a first design.

---

## 11. Glossary

Every term is defined once, in `STYLE.md` §1 and §2.
