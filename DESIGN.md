# Brew, the Merchant Brewers of the Hanse — Design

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
|**Players**    |2–4                                                                                 |
|**Length**     |about 15 turns each between computer players · 60 to 90 minutes is a guess until the table |
|**Genre**      |Medium euro · a shared action grid (the Wharf) · a private brewery · a network of trade lines |
|**Weight**     |*Great Western Trail / Distilled*; for players who like Lacerda and want it faster and lighter |
|**Theme**      |A merchant brewer building a trading house in the Hanseatic League, Hamburg, c. 1350 |
|**Status**     |**v9.3 “Under Sail”** — `play.html`, KEY `hanse-v93a`. The shape: §6. The log: §9. The state of play: §10. Many numbers are the co-designer's picks and wait for the designer's review. |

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
- **No hands at all** — nobody holds tiles for later. What you can build lies face up on the board for
  everyone; only the order of the Ship deck and what lies under the top of a building stack is hidden.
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
— a preservable, shippable export. You are a **merchant brewer** (literally the subtitle), and
**brewing is the means to building a trading house**: you learn the craft, fill the Ships, and
open offices town by town along four lines out of Hamburg — **London · Bergen · Riga ·
Novgorod**. The deeper axis is **the common good against your own house**: the same building
stands on the Wharf for everyone, or in your cellar line for you alone.

---

## 5. Design lineage & comps

The target depth and the lessons we steer by:

| Comp | Its soul | What we take |
|---|---|---|
| **Lisboa** (Lacerda) | a relentless multi-use squeeze + system interlock | **the interlock**: a cask opens the office, a building on the Wharf makes the office score, and filling the Ship lets you raise that building at once |
| **Great Western Trail** (Pfister) | a player-built track; tempo; win by several engines | a **shared board players build into**, cellar lines that grow with you, and winning by several engines |
| **Orléans** (Stockhausen) | steerable variance (bag-building) | **random tiles as small incentives**: what lies on top of the stacks differs every game |
| **Agricola** (Rosenberg) | one rule → a whole decision economy; scarcity/blocking | scarce **cellar spaces, slots and berths**; the race for the last berth; prestige buildings as asymmetric powers |
| **Wingspan** (Hargrave) | a compounding engine; a content spine; "one more turn" | a **content roster under one grammar** (basic and prestige buildings · beers) |
| **Obsession / Viticulture / Unconscious Mind** | theme-mechanism fusion; an approachable bridge | hopped-beer-as-cargo + the **legible scoring spine** |

**Differentiation:** "monks/houses brew beer" is occupied (*Ora et Labora*). Our distinct
ground is **the shared Ship as a contract** (it pays everyone aboard, but only when it is full)
and **the shared Wharf as the price list** (what stands there sets what every office is worth).

---

## 6. The current architecture — v9.3 “Under Sail”

**In one breath.** Move your worker to another of four spaces, do its one action, then use one of
its two slots. **Brew** sets a die on a beer tile. The **Cellar** runs your line of buildings, which
starts with Age 2, which turns dice up, and ends by moving the pilot. A **slot** gives a good, a building's effect, or a **load**: a
cask goes onto a shared Ship and places an office on its side in a town. When the Ship is **full** it sails at
once, every office aboard opens, and whoever filled it may raise a building of its line there and then,
for grain alone. At **Build** you raise the face-up building of a line where you have an office. A building goes on the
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
- **The craft** — house, town, strong, masterpiece. Your first office in a town, as it opens, lets you learn a
  beer, so opening offices is how you become a better brewer, and better beer is how you go further.
- **The four lines** — near, middle, far. Each town has rows of office spaces that taper as they ask for
  older beer: 4, 3, 2 in a near town, 3, 2, 1 in a middle one, 2 in a far city. One office a row each, so
  you can go **deep, far or wide**, and a full row sends you up to the next. Leading a line pays 3★ and a power, printed on
  the token the leader holds.
- **Four recipes in play** — dealt from seven, any mix, so each game teaches a different craft.
- **The Ship as a contract** — shared berths, one line, cargo for whoever brings it in. Full, it pays
  everyone aboard. Part full, it pays 2 grain a cask. This is where the players need each other.
- **The building as a choice** — one tile, two sides. On the Wharf: 3★ now, an effect for everyone,
  line value for everyone on that line. At home: a private step in your line and 1★.
- **The stacks** — one a line, beside its far city, top tile face up. Everyone sees what can be built, and
  an office on the line is what lets you build it. The first building already stands in your home at setup.
- **One board** — the Wharf on the left, the four lines on the right, 711 × 406 mm in six panels. Every
  stack of cards or tiles that players draw from sits at a notch in its edge or beside its far city.
- **Prestige** — a goal first, then a home site. 5★, a lasting power, and the key to a far city.
- **The clock** — Ships that have sailed, visible on one track.
- **The score** — read off the table: offices, what stands on the Wharf, tokens, tiles, Ships.

---

## 7. The tooling (how we verify)

- **`rules-data.js`** holds every number and printed line. **`engine.js`** is the whole game as plain
  data and three functions: `legal`, `apply`, `score`. **`ai.js`** plays it. The page, the AI and the
  harness all drive the same engine.
- **`playtests/verify.js`** — the rule battery (171 checks, the guided opening among them, whole games of random moves that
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

### v9.3 — Under Sail (2026-12-31, designer-asked — `KEY hanse-v93a`)

**What was asked.** *"Let's say you place it on it's side."* *"I shouldn't gain the recipe until the ship sets sail. I don't
see me putting a recipe card under the ship on the board... remember that the game state must be tracked with boards and
components, this is not a digital app."* *"Cellar should be a track of things to do ending on move pilot."*

**The recipe comes with the open office.** A recipe used to be chosen while loading and kept under the cask. Now nothing is
chosen or kept until the Ship sails full. Then, in loading order, each office that is its owner's only one in the town earns
a recipe on the spot, or 2 grain if none fits. The board shows who is owed one at the moment it is paid, and a Ship that
leaves part full has no cards to give back. Recipes come before the filler's building, so that grain can help pay for it.

**The cost.** A player can now have a card to pick on a rival's turn. The co-designer's pick, for review: `plan/V9-DECISIONS.md` 6.

**The story comes first.** *"the beginning of the game should set the story of you as a player and your role."* And: *"hops are the new
thing to brewing and the thing that is making the trading network possible."* One short opening, the same in the guided opening, the New Game screen, the rulebook and the rules: who you are, what you build, how
you win. The app reads it from `rules-data.js`.

**The words.** An office is placed on its side as you load, and stands up as it opens. The pilot is the last step of the
cellar line, printed in a small tower at the right end of every player board with its steps for 2 players and for 3 or 4; the
rule did not change.

**Surfaces.** The rules, the engine, the computer players, the app, the guided opening, the rulebook, the aid, the registry, the player boards and
their two pilot icons.

### The guided opening (2026-12-31, designer-asked — no rules change, same `KEY`)

**What was asked.** *"i don't really know how to evaluate the game playing against myself or an AI with all of the changes
happening so fast so I would like you to build a click through tutorial for the game."* The models: Wingspan's quick start
and Luthier's *Rehearsal*, where the players are told their first turns.

**What it is.** Two houses, five turns each, on a table dealt for it. One move is open at a time, with why, what it did, and
often the move it passed up. It stops with a Ship one cask short and the pilot one visit away, and the game goes on from
there against a computer player or with both houses by hand. It runs on the real engine, and the battery plays its script.

**Why this recipe.** *"it's unclear in the tutorial why the players take one recipe over another."* At each pick the recipes on
offer stand side by side, with how far each can go and what it is good for to that player now. The three picks ask three
questions: what can I pay for next turn (Duckstein), what can I spare (Gose), where do I want to end up (Zerbster). Later turns
show each one paying off.

**What it leaves out, for the length:** prestige buildings beyond a line, turning a stack, the charter, leading a line, the
feast, and a Ship that leaves part full, which it only warns of.

### v9.2 — Four Brewers (2026-12-31, designer-asked — `KEY hanse-v92b`)

**What was asked.** *"make it water instead, but it should have some treatment to show it's the ship display."* On the
Ship track: *"remove the 5 player spaces."* *"i wonder if we widen the board an inch."* On the city powers: *"boil down
the actions to their essence and ideally replace words with icons."* On the kit: *"consolidate the prints to fill
24x18" sheets."* By card: the game seats up to 4, and the power of a line is shown on its leader's token.

**Four players.** The fifth player board, the 16-Ship game and the fourth copy of each recipe are gone. Values for 2, 3 and
4 players did not move. The first row of a near town has 4 spaces, not 5: with one office a row each, a fifth could never fill.
All five prestige buildings stay, for 4 players.

**The board.** 28 × 16 in, so the docked Ships and the map have room. Ships lie in open water along a row of mooring posts,
the Ship track is a jetty with a bay for each Ship, and the prestige sign sits at the head of its own beam. Titles are in
Pirata One.

**Powers.** The far cities lose their power text, which read as if it happened there. The line token carries it in icons.
The rule is the same.

**The kit.** Art and cut come from one box and cannot drift apart, 2 mm of art runs past every cut, and four big sheets and
two of backs replace the letter pages. The board keeps its own.

**Two-sided recipes.** *"the cards should have a back side with the same content."* A recipe reads the same on both sides, so
nothing can wait face down: the three recipes not dealt stand in a pile in the order dealt, and anyone may see what comes next.

**Strong beers stand out.** *"strong beer should have a special border."* By card: black oak and gold, on Zerbster, Mumme and Bock.

### v9.1 — One Board (2026-12-30, designer-asked — `KEY hanse-v91a`)

**What was asked.** *"Let's rebuild the digital play app with all of this. Board is full width."* And:
*"i don't like having a hand to manage. let's consider how we can build without the building sitting in
our hand."*

**The one board.** The Wharf and the trade map are one 686 × 406 mm board, painted as one coast, with
carved beams, city panels and recipe cards in one ornate style. In the app it fills the width of the
window, and every choice is made on it. Player boards are gabled houses in two layers, a different house for each
of five seats. The line colours moved to sand, teal, plum and rust so that none is also a player's. The game is
called **Brew**.

**The race for offices.** Spaces taper by row (5, 3, 2 · 3, 2, 1 · 2). One office a row for each player; the
lowest row with room is the one you fill.

**Four recipes.** Four of the seven are in play; an empty pile is replaced by the next one waiting.

**No hand.** The co-designer's answer, waiting for review. The stacks turn their top tile up. Build raises one from a line
where you have an office, after turning one stack if you like. Filling a Ship raises one of its line at once, for grain
alone. The starting building begins the game on the first home site. What this buys: the office is now the way to the
building, as the building is the way to a better office, and there is nothing to hold, forget or hide.

**Surfaces.** All of them. New: `geom.js` (the board's measures), `boards.js` (the board and the player
boards, one drawing for the app and the kit), `art/board/`. Gone: the wharf cross and the sea chart as separate sheets.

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

**Where the build stands (2026-12-31).** v9.3 is on every surface and plays from start to end with 2 to 4
players. No person has played it yet. The first human table comes before any more tuning, and the choices
in `plan/V9-DECISIONS.md` are read against it.

**Figures**, from v9.2. The Trader against itself, 40 games a count, two of the same beer allowed. The Trader
looks one turn ahead, so read these as clues to pace and to what it finds easy, never as a verdict:

| | 2 | 3 | 4 |
|---|---|---|---|
| Rounds | 14.3 | 14.8 | 13.8 |
| Points a player | 34 | 39 | 36 |
| Ships full · part full, a game | 6.6 · 0.5 | 9.4 · 0.9 | 12.4 · 1.0 |
| Offices a player | 6.1 | 6.5 | 6.4 |
| Buildings raised a player: Wharf · home · prestige | 2.3 · 0.9 · 0.4 | 2.3 · 0.9 · 0.5 | 1.8 · 0.8 · 0.5 |
| Line stacks that run out, of 4 | 0.3 | 1.1 | 1.7 |
| Stacks turned a game | 3.0 | 4.2 | 5.0 |
| Wins of the first seat | 35% | 38% | 23% |

No game failed to finish. Home counts leave out the starting building. How strong the search tiers are has not been
measured again since the hand went away: `AUTOMA.md`.

**Watch at the table:**

- **Does raising on a full Ship feel like a reward?** The computer players take it nearly every time. If it is
  automatic, the choice may be too cheap.
- **Does picking a recipe on a rival's turn slow the table?** Two or three players may pick from one sailing.
- **Are the town beers different enough?** All four reach age 3, the first row of a middle town, and no further. They differ in
  cost, in a step or two of ageing and in a small trick, so the pick is mostly about what you hold that turn.
- **Stacks run dry** with 4 players, one or two of the four before the end. Is that a race, or a shut door?
- **Is the face-up building ever nothing you want?** Turning one stack a visit is the relief.
- **Recipes run low.** By the last rounds most of the seven piles can be gone, and a first office pays 2 grain
  instead. Check whether that feels like a race or a letdown.
- **Far cities stay shut.** About one office in a hundred seats. The prestige key may ask too much for the length of
  the game, or the players may only be too short-sighted to try.
- **The rows seldom bite** with 2 players. Do they with 4?
- **The Cellar is the quiet space**, at 15 to 17% of turns. That was asked for; check that it isn't dull.
- **Young beer clogs a cellar.** Gruit and Hopped stop opening offices once the near towns are past their
  first and second rows. Three of them leave only filling berths, or a Tavern.
- **Strong beer is rare**, and no feast was held.
- **With 2 players** some Ships wait for one rival who has no reason to come.
- **Guesses:** every beer, building and power is a first design.

---

## 11. Glossary

Every term is defined once, in `STYLE.md` §1 and §2.
