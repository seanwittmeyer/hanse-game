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
|**Length**     |about 20 turns each between computer players · 60 to 90 minutes is a guess until the table |
|**Genre**      |Medium euro · a shared action grid (the Wharf) · a private brewery · a network of trade lines |
|**Weight**     |*Great Western Trail / Distilled*; for players who like Lacerda and want it faster and lighter |
|**Theme**      |A merchant brewer building a trading house in the Hanseatic League, Hamburg, c. 1350 |
|**Status**     |**v10.14 “Familiar Faces”** — `play.html`, KEY `hanse-v1014a`. The shape: §6. The log: §9. The state of play: §10. Many numbers are the co-designer's picks and wait for the designer's review. |

---

## 2. Design pillars (the north star)

1. **The mechanic *is* the theme.** Hopped beer survives the voyage → it *is* the export cargo.
   Nothing is bolted on.
2. **The squeeze is the soul.** *You can't brew everything, and you can't open taphouses everywhere.*
   Choosing your beers and your destinations is the game.
3. **Crisp turns, deep decisions.** Medium weight: actions are simple; depth lives in placement,
   timing, routing, and interaction — not in turn length or rules mass.
4. **Interaction through a shared board, never take-that.** Occupancy and the living slots
   reshape everyone's options; pressure, never a hard-lock.
5. **Legible scoring.** A player can name how they're winning. Clarity is a feature.

---

## 3. Hard constraints (solved thematically, not worked around)

- **No dice-as-randomizers in play** — a die is rolled only at setup, to place the 3 buildings that start on the Wharf. After that the game is fully deterministic; the quality die is a **marker**, never
  rolled for a result. The managed-uncertainty seat is the *steerable* variance of the face-up Ships and the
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
open taphouses town by town along four lines out of Hamburg — **London · Bergen · Riga ·
Novgorod**. The deeper axis is **the common good against your own house**: the same building
stands on the Wharf for everyone, or in your cellar line for you alone.

---

## 5. Design lineage & comps

The target depth and the lessons we steer by:

| Comp | Its soul | What we take |
|---|---|---|
| **Lisboa** (Lacerda) | a relentless multi-use squeeze + system interlock | **the interlock**: a cask lands in a town, a Build turns it into a taphouse and pays you a building, and the line building on the Wharf makes that taphouse score. A shop in Lisboa earns nothing until a public building matches it; a near taphouse earns nothing until a shield of its line stands on the Wharf |
| **Great Western Trail** (Pfister) | a player-built track; tempo; win by several engines | a **shared board players build into**, cellar lines that grow with you, and winning by several engines |
| **Orléans** (Stockhausen) | steerable variance (bag-building) | **random tiles as small incentives**: what lies on top of the stacks differs every game |
| **Agricola** (Rosenberg) | one rule → a whole decision economy; scarcity/blocking | scarce **cellar spaces, slots and berths**; the race for the last berth; prestige buildings as asymmetric powers |
| **Wingspan** (Hargrave) | a compounding engine; a content spine; "one more turn" | a **content roster under one grammar** (basic and prestige buildings · beers) |
| **Obsession / Viticulture / Unconscious Mind** | theme-mechanism fusion; an approachable bridge | hopped-beer-as-cargo + the **legible scoring spine** |

**Differentiation:** "monks/houses brew beer" is occupied (*Ora et Labora*). Our distinct
ground is **the shared Ship as a contract** (it pays everyone aboard, but only when it is full)
and **the shared Wharf as the price list** (what stands there sets what every taphouse is worth).

---

## 6. The current architecture — v10.14 “Familiar Faces”

**In one breath.** Move your worker to another space, do its one action, then use one of
its two slots. **Brew** sets one of your 4 dice on a beer tile. The **Cellar** runs your line of buildings, which
starts with Age 2 and ends by moving the pilot. A **slot** gives its good and the building on it, or a **load**: a ready
beer goes onto a shared Ship with its die on it. When the Ship is **full** it sails at
once and the dice **land**, the one loaded first going first: each owner picks a town on the line, and the die waits there. At **Build** you **open** a taphouse where a die waits: you pay the
town's price, the die comes home, and the town gives you a building or a recipe. Or you draw 2 buildings and raise 1, or raise a prestige building. For 2 grain
you open another taphouse or raise a prestige building. A building goes on the **Wharf**, where everyone may use it, or **home**,
where it joins your cellar line. A **line building** on the Wharf adds 2★ to every open taphouse on its line, and a near taphouse scores nothing else. The **pilot** sends off Ships that are not full
in time. When enough Ships have sailed full, the round is finished and one more is played.

**The shape, system by system:**

- **The turn** — one action and one slot, always in that order. A second Build can be bought; the Cellar is where your engine runs.
- **The start** — everyone has a Gruit in the cellar and a worker on Brew, as if they had just brewed, so the first turn goes to the Harbor or the Cellar. Each home starts with a different building that works at once, and 3 more stand on the Wharf where a die put them, for everyone.
- **The move** — any space but the one you are on, so no space can be worked twice in a row.
- **The puzzle of the dice** — a die is the cask, and there are only 4. One sent abroad is lost to you until you spend a Build and the
  town's price on it. Brew, send and open have to be kept in step: a house that only brews runs out of dice, and one that only builds has nothing to open.
- **The goods** — grain and hops, from slots and cargo. They pay for beer, buildings and taphouses. Hops
  cost as much grain as there are Ships docked. A slot keeps its good under a building, so the game gives more, and asks more, as the Wharf fills.
- **The choice as the Ship sails** — a near town asks for young beer and a small price, a far one for old beer and a high one. Distance pays 0, 2 or 4★; the line buildings on the Wharf pay the rest.
- **The craft** — house, town, strong, masterpiece. You learn by building at home, by opening a taphouse in Kampen, Lübeck or Danzig, or on a
  Cellar visit with every cellar space filled, for a price.
- **The masterpiece** — the Jopenbier: choose its tile by the bonus on show, brew it, age it to 6, load it, turn the
  tile over at home, use it on every Cellar visit, then build over it for a feast tile.
- **The four lines** — near, middle, far, with rows that ask for older beer. Two lines start with a recipe and two with a building, and each town has its own price,
  so the lines are different roads. Leading a line pays 3★ and a power.
- **The Ship as a contract** — shared berths, several Ships of a line in port at once, cargo for whoever brings it in. Filling it pays no points: it lands
  everyone's dice, yours among them.
- **Three kinds of building** — *basic* ones belong to no line and bring goods and effects. *Line* buildings come later, give more, and are the only thing that
  makes taphouses worth more. *Prestige* ones open the far cities: at home for you, on the Wharf for everybody.
- **The stacks** — one beside each far city, 3 basic buildings over that line's 3 line buildings, the top tile face up. An open taphouse on the line lets you
  draw there, and two let you buy a line building, so to lift a line you first have to trade on it. Nobody draws twice in a turn, except through a town's reward.
- **One board** — the Wharf on the left, the four lines on the right, 711 × 406 mm in six panels.
- **The clock** — the Ship track: 5, 8 or 12 Ships that sail full, with 2, 3 or 4 players. A Ship sent off early goes under the stack and counts for nothing. So the
  end comes from an act that pays somebody.
- **The score** — read off the table: open taphouses, what stands on the Wharf, tokens, tiles.

---

## 7. The tooling (how we verify)

- **`rules-data.js`** holds every number and printed line. **`engine.js`** is the whole game as plain
  data and three functions: `legal`, `apply`, `score`. **`ai.js`** plays it. The page, the AI and the
  harness all drive the same engine.
- **`playtests/referee.js`** — a second reading of `RULES.md`, compared with the engine at every decision of whole games.
- **`playtests/verify.js`** — the rule battery (321 checks, the guided opening among them, whole games of random moves that
  check dice, goods, port and recipes after every move). Seconds. **Always** after a rules change.
- **`playtests/match.js <games> <tier,tier,…>`** — AI seats against each other, seats rotated, with
  what the games looked like: length, points by source, visits, Ships full and part full, beers,
  buildings used. `MS=` caps the search's thinking time, `SEED=`.
- **`playtests/ladder.js <level 1-5 | mix> <games> <shard> <shards>`** — five searching players, each valuing more of
  the table than the last, against themselves or mixed. `AUTOMA.md` describes them.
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

### Buildings lie flat on the player boards (2027-01-02, designer-asked — no rules change, same `KEY`)

*"Move the cost to build and gain a recipe to the red bar where the tiles are placed. You can make the player color bar taller, right now the tiles sit tilted and it would be nice to have them lay flat."*

- The lower card held only the bottom third of a building, so the tile hung over its edge. The bar now runs 1.48 in deep behind all three home sites, with 2 mm of air above and below a building. The board's outer size is the same.
- The costs of the second and third sites and the recipe they earn moved from the painted roof to the foot of the bar. A building covers them. A Jopenbier tile waiting on a site sits above them, because its owner still has to pay that cost.
- `print.html` draws from the same outline, so the lower card of each player board has a new cut line. Kits cut before this have the old one.

### Every button says what it costs (2027-01-02, designer-asked — no rules change)
*"What i want is for the cost to be included in the buttons in the action bar. that way i know when i am paying for something. what is confusing is how much a building costs in various places."*

- A dark pill on a button says *Pay*, with the goods. A pale one says *Free* where such a thing costs goods at other times. No pill, no cost. The same pill stands under the tiles to choose from and on the actions that are not possible now.
- A building has one button for home and one for the Wharf, each with its own price. Drawing buildings shows both prices first, since a draw has to be followed by a building.
- A recipe's button used to show the cost of the beer, which read as the price of the recipe. The price stands in the pill now, and the cost of a brew is a line below it.
- `price` in `engine.js` gives the amount. The battery plays 30 games and compares it with what every possible move takes.


### Why did that happen? (2027-01-02, designer-asked — no rules change, same `KEY`)

*"why did i get a recipe? why did i get a building? i'd like the app to have a button to show why something happens to me."* He had opened a taphouse in Ribe, whose reward is a building, and raised it on his second home site, which brings a recipe.

- **Why?** in the bar opens a list of what happened to you, newest first. A click on one line shows its causes, in one to three short sentences. Nothing opens by itself. What rivals and the pilot do to you is in it too.
- The engine now writes on every log line which line caused it, and `because.js` puts that in words, so a reason can't drift from the rules. The battery plays whole games and fails on any line without one.
- The designer had taken the rewards to come from the die landing. The log left out what a taphouse costs, and the prompt said *the town gives you a building*. Now the log names the price, the prompt names the taphouse, and the reason for a landing says that it gives nothing yet.

### Games reach Studio by themselves (2027-01-02, designer-asked — no rules change, same `KEY`)
After the first game by a person the designer asked that the app "push data automatically to studio". It never had: a
game went only at the end, by hand, and nothing since v5.3b had arrived. Now `studio.js` sends every finished game that
had a person in it, whole, as it ends. An unfinished one goes when a new game takes its place or a new version leaves it
behind, with its log and no scores. A game waits on the device until Studio has it. The key is pasted once on a device.

### The player aid in its old format (2027-01-02, designer-ruled — no rules change, same `KEY`)

*"It needs to go back to the previous format."* The table of conditions, cost and benefit is gone. The aid again has headings with an icon, the turn as numbered steps, the cask's
path in icons, one icon with a bold name and a short line for each action, the trade lines with their shields, a frame of things easily forgotten, and the icons on the printed back.

- The words are new and say today's rules. They still give what an action asks, costs and brings, in whole sentences, and leave out the prices and ages that the board prints.
- One set of words, `AID` in `rules-data.js`, draws the app and the card. The app leaves out the icon key, since the icon page has it.
- The card keeps its size. Its fit was measured in Iowan Old Style on a Mac, since the stand-in fonts break lines in other places.

### Ships show their spaces again, and one font (2027-01-02, designer-ruled — no rules change, same `KEY`)

*"Previous ship tiles were easier to read [...] what we have is cleaner but it lost some of the legibility."*

- Each berth on a Ship is a dashed space again, with 1, 2, 3 in its corner from the bottom up, and a cask. The last one shows a cask & the Ship sailing. The header,
  the soft berths and the cargo stay as they were.
- v9.8 named Georgia in the style of every building, beer and Ship tile. Until then they took the page's own font, Iowan Old Style, which is narrower. Nobody had asked for the
  change and no reason was on record. All pieces and boards are back in Iowan Old Style. Titles stay in Pirata One.
- *"Visually center the wharf icons on the 4 main spaces."* The icon of each space stands in the middle of what its ribbon leaves open. At Build, the cost moved from beside the
  icon to a dark pill under the name, as a building tile prints it. The icons in the slots are 30% smaller.

### Hops are bought, and the slot says so (2027-01-02, designer-asked — no rules change, same `KEY`)

From the designer's play of the guided opening: *"the board shows 2-hops on half of the slots but this looks like you gain 2 hops, not that it's an exchange space."*

- A hops slot prints both sides: a grain with a question mark, the gold arrow, 2 hops. The question mark says that the price moves. The hop price panel opens with the
  same three icons, and below them shows the price now. A grain slot stays a plain 2 grain, since that is a gain.
- The line is `SLOT_SHOW` in `rules-data.js`, and the board, the panel and the icon page read it. The rulebook's drawing of the Wharf shows icons too.
- The aid said to *take* the goods of a slot. It now says to gain the grain or buy the hops. In the app, the button for a building on a hops slot names the price.

### Redrawn icons (2027-01-01, designer-asked — no rules change, same `KEY`)

From the designer's pinned notes. The arrows on the pilot and the Ships start behind the figure and stand clear of it and of the water. The age a beer is ready at has
a green check to the left of its number. Any line is one shield in four stripes, which holds up when it is small. A price that varies has a question mark. *"Building is just
building"*: using one has an icon of its own. A building with two arrows read as *"do both"*, so the ribbons now carry a signpost with two boards: this way or that
way. It is one icon for all four spaces. The building itself was too fine to read when small: it is now a brick house with a stepped gable and a
dark roof, seen from the same angle as the other icons.
A free Gruit is a mug with its name on a banner, since the numbered cask now only means a ready age. Both were picked by the designer.

### Costs wear their number, and the Ship track leaves the board (2027-01-01, designer-asked — no rules change, same `KEY`)

**What was asked.** *"Use the icons with the values on the icon as an overlay, not broken out like this."*

- A cost is one icon for each good with its number on the corner, as a gain is: building tiles, recipe cards, towns, home sites, the Build space, the hop
  price, the rulebook's tables and the app. What stands left of a gold arrow is paid. A player's own supply in the app stays a count beside its icon.
- The painting lost the jetty that carried the Ship track. The sea and the shore run through to the bottom edge.

### One layout for every building (2027-01-01, designer-asked — no rules change, same `KEY`)

*"The buildings redesign lost some of the clarity i had designed into the previous iterations. Title in the top left, cost top right, benefit bottom left, reward bottom right. Bottom right in
a frame. The gradient on the bottom should be subtle enough to read the icons … The shield can be in the top left corner."* All three kinds now follow it. A basic building has no shield and no
line color; a line building has both. The reward frame holds one icon, the building's own
points: *"this is too messy with 3 icons, only one goes here."* The shield is what says that it lifts its line, and with the color it also says which one: *"no need to show the city name … just
the color and shield icon."* Each line building has
its own painting, the same trade in a larger house at dusk, so the two kinds are told apart across the table.
*"The paintings behind should be standalone buildings when they go on the wharf … and internal views when they go on a player board (think an internal room of the brewhouse)."* So the
home side of every tile shows a room, seen from inside it; a line building shares the room of its basic one, in its line's color, and a prestige tile now has two sides that play the same. The home side prints no cost, because the home site does, and a prestige building prints
its goal there instead. *"Add one line of text under the icons for each as an aid for players to know what icons mean"*: each side now says its effect in one short sentence, small, under the
icons. Dice are *increased* and *decreased*, the designer's words, on every surface. Two new icons, picked by the designer: a die dropping into a town square, and a hand setting down a taphouse.

### v10.14 — Familiar Faces (2027-01-02, designer-ruled — `KEY hanse-v1014a`)

**What was asked.** *"I want 3 starting buildings coming from a pool of starting buildings so the placement and the buildings themselves are random."* This answers the comparison that v10.13 was made for: the Wharf opens with buildings, not with a deck of slot tiles.

**What changed.** The 8 starting buildings are now one pool for both uses. Each player keeps one of the two dealt to them, then the ones nobody kept are shuffled and 3 go on the Wharf, where the die says. Before, the Wharf drew from all the basic buildings. The ones still left join the other basic buildings in the stacks. In the guided opening, Greta is now offered the Exchange beside the Cold cellar, because the Market hall is not in the pool.

**What it does.** Over 4,000 deals a player count, two of the three buildings were alike in 12 to 13% of games before, and 76 to 81% of games had at least one of the four kinds that do little early (Market hall, Racking house, Shipyard, Pilot house). Both are now 0. There are still 6,720 ways the Wharf can open: 56 sets of three, each in 120 arrangements. **What it gives up:** those four kinds now come up only in the stacks, and a building kept at home never also opens on the Wharf.

### v10.13 — Old Neighbors (2027-01-02, designer-asked, to compare with slots that differ every game — `KEY hanse-v1013a`)

**What was asked.** *"maybe we consider the starting buildings for players to make their cellars asymmetric but also useful. i also think the wharf could have some starting buildings as well which add some action economy to the mix, randomly placed."* *"The die is only used for setup with the initial basic buildings, maybe 3 to start. then there are more interesting choices for where to move to take actions."*

**What changed.** Starting buildings at home are dealt from 8 kinds, one tile of each, so no two players start alike. Three basic buildings stand on the Wharf from the start. A die, 1 to 6, places each one, so none stands beside Brew; a taken slot passes it clockwise. Nobody owns them, and they score for nobody.

**Why these eight.** Over six rounds of Trader games, the Market hall and the Racking house at home were never used on a Cellar visit. The Shipyard was used on 29% of visits and the Pilot house on 56%. The other eight were used on 67 to 100%. The four left out still come up in the stacks and on the Wharf.

**What a one-minute test showed.** Clues only, about 30 opening rounds by search players and 10 to 14 whole Trader games a count:

| 2 · 3 · 4 players | None on the Wharf | 3 | 4 |
|---|---|---|---|
| First turns that use a building on the Wharf, % | 0 · 0 · 0 | 58 · 37 · 37 | 61 · 56 · 53 |
| Wharf buildings used in a whole game | 10 · 22 · 37 | 15 · 33 · 48 | not comparable |
| Basic buildings raised on the Wharf | 3.6 · 3.1 · 3.6 | 3.1 · 2.8 · 3.0 | 2.5 · 2.3 · 2.7 |
| Slots still open at the end | 2.1 · 1.6 · 0.4 | 0.8 · 0.5 · 0.2 | 1.3 · 0.3 · 0.1 |

Three leaves nearly as much building as before; the fourth costs more of it. The Wharf fills sooner, and line buildings still find a place over basic ones. **Watch:** the gap from first to second grew with 3 players, 5 points to 9, in very few games. Two Trader games, one with no buildings on the Wharf and one with 4, never ended, which is the old trouble of Ships nobody fills.

### v10.12 — First Barrel (2027-01-02, designer-ruled — `KEY hanse-v1012a`)

**What was asked.** *"I think every player should start with a gruit. the first play is always the same."* Then: *"is there any reason you wouldn't start off at brew?"* And, for what comes next: *"we could also number the slots from 1-8 starting with harbor (1 and 2) and moving around clockwise."*

**What changed.** Every player starts with a Gruit in the cellar, its die at 1, paid for by nobody. All workers start on Brew, so the first move is to one of the other three, and the exception "your first move may be to any space" is gone. The first Ship waits at slot 3, beside the Cellar, where it was beside Brew. The slots carry numbers, 1 to 8 clockwise from Harbor. The starting goods stay at 3 grain and 1 hop.

**What a quick test showed.** Round one of about 60 deals a row, played by search players with little thinking time. Clues only:

| First moves, in % with 2 · 3 · 4 players | Brew | Harbor | Cellar |
|---|---|---|---|
| Before | 66 · 90 · 87 | 33 · 6 · 11 | 0 · 2 · 0 |
| The Gruit alone | 92 · 91 · 91 | 5 · 4 · 5 | 1 · 3 · 2 |
| The Gruit, workers on Brew, Ship beside Brew | none | 54 · 82 · 67 | 45 · 17 · 32 |
| The Gruit, workers on Brew, Ship beside the Cellar | none | 55 · 71 · 59 | 44 · 28 · 40 |

The Gruit alone did not open the first turn: a Brew beside the first Ship became better still. Build is nobody's first move, because no die waits abroad yet. Going first brought no clear edge: later seats loaded more often in round one.

**The parts.** Traders had up to 12 Gruit tiles in use at once with 4 players, so the box now holds 12 of them. The print kit waits. The guided opening has a new script: the first round is now played at the Cellar.

### v10.11 — Pay the Mason (2027-01-02, designer-ruled — `KEY hanse-v1011a`)

**What was asked.** In the designer's game a taphouse in Ribe gave a building for nothing, and raised at home it brought a recipe for nothing too. *"But the player board implies that I pay 2 grain and 1 hop to gain the recipe. Is it free or do I pay?"*

**What was ruled.** You always pay the price printed on a home site, also for a building that a town gives. On the Wharf that building stays free. The recipe still comes with the second and third home sites.

**Why.** The board already said so. A rule that makes the print true needs no icon for an exception, and a town no longer pays twice, with a building and a recipe. So the reward is now a choice: free for everyone, or paid for and yours.

**What a two-minute test showed**, on the same deals. Clues only, and the search players had very little thinking time:

| A player | 2 players, before · after | 3 players, before · after |
|---|---|---|
| Recipes gained, 6 games of search players | 6.3 · 5.8 | 4.0 · 4.2 |
| Buildings at home, the same games | 1.6 · 1.5 | 1.8 · 1.6 |
| Round of the first recipe, the same games | 7 · 7 | 7 · 7 |
| Recipes gained, 40 games of quick Traders | 1.7 · 1.8 | 2.9 · 2.8 |
| Buildings at home, 40 games of Traders | 0.8 · 0.6 | 1.2 · 1.0 |
| Round of the first recipe, 40 games of Traders | 9 · 11 | 10 · 12 |

With search players, 25 to 42% of town buildings came when the player could not pay for a home site.

**In the app**, a game begun under v10.10 goes on under this rule. In the guided opening Hinrich pays for his second site.

### v10.10 — Raise the Line (2027-01-02, designer-ruled — `KEY hanse-v1010a`)

**What was asked**, after the designer's first game. The building stacks are a race that *"could be unwinnable by a significant number of players based on player order alone"*, yet buildings should stay *"a conscious challenge"*. *"I like the idea of the buildings
defining scoring values, so our wharf and the build action needs to support this."* *"We need a better way to motivate players to open offices in any given lane."* The model is Lisboa, where a shop scores only through a matching public office.

**What was ruled**, from three drawn options. (1) A taphouse scores 0, 2 or 4★ by distance, where it scored 1, 3 or 5, and **2★ for each line building of its line on the Wharf**, where it was 1. (2) **To buy a line building you need 2 open taphouses on its line.** One that a town
gives asks for none. (3) **The second Build, for 2 grain, opens a taphouse or raises a prestige building and draws nothing.** The stacks stay at 3 basic over 3 line buildings, and a race for the most taphouses waits.

**Why.** In that first game three turns at Build took all six buildings from the Bergen stack before the designer's first taphouse there opened: two town rewards, two paid second Builds and a turn that drew twice. A second Build no longer draws, and the three line buildings now ask for a second taphouse unless a town gives them.

**What the tests showed.** 48 games a version by searching players with little thinking time, a third each with 2, 3 and 4 players, on the same deals. Clues only:

| | v10.9 | v10.10 | The slot decides | Busy lines pay |
|---|---|---|---|---|
| Points from matching line buildings | 22% | 41% | 33% | 23% |
| Town rewards lost to an empty stack | 48% | 30% | 29% | 25% |
| Round of the first line building · with 2 players | 8 · 11 | 13 · 20 | 13 · 19 | 14 · 20 |
| Rounds | 28 | 31 | 30 | 28 |
| Taphouses on a player's busiest line | 51% | 56% | 54% | 49% |
| The winner's lead, points | 7 | 11 | 10 | 11 |

**Turned down.** *The slot decides*: a line building on a grain slot lifts near taphouses, on a hops slot the farther ones. *Busy lines pay*: the old score, and 2 grain for each shield as you open. Letting anyone draw from any stack filled the Wharf far too fast in a few games and was stopped.

**In the app**, a game begun under v10.9 does not go on: the same table would score differently. The guided opening lost its paid draw, so Greta now raises one building and not two.

### v10.9 — Free to Roam (2027-01-02, designer-ruled — `KEY hanse-v109a`)

**What was ruled**, after the designer's first game. *"Let's allow users to go to any of the 4 wharf spaces when moving, as long as they choose a new space."* *"Show all actions, including those the player can't take, and show why the player can't take an
action that is disabled."*

**What changed.** A worker moves to any space but its own; this replaces the one step of v9.5 and keeps its aim, that nobody stays on one space. In the app, each action that is not possible stays in the row with one short reason, and a step that the
game passes over says so too. `why.js` holds the reasons, and the battery compares it with the engine at every decision. The version is set once, in `rules-data.js`, and the homepage reads it. A game begun under v10.8 goes on under these rules.

**What the first game showed.** The log was replayed move by move, to the same end state. The engine kept the rules at every turn, but the page hid what they did. Two of three visits to the Harbor found a full port, and the action was passed
over without a word. Two taphouses in Ribe brought no building, because the rivals had emptied the Bergen stack by round 5, and nothing said so. With every taphouse on that line, no later visit to Build could raise a building, and so no recipe came from one.
In round 5 the worker stood at the Harbor with the price of Ribe in hand and two buildings left in the stack, one corner away from Build.

**Ruled: an emptied stack stays empty.** It takes away a town's reward and the only way to build for a player who trades on that line alone. In 60 games between Traders at each
player count, v10.8 lost the town's building in 22% of openings with 2 players, 48% with 3 and 52% with 4, and nearly every player spent some turns with every line of theirs empty; free movement changes little in it (47% with 3). Drawing from any other
line's stack instead was tested (60 games with 3 players: no reward lost, still 23 rounds) and turned down by the designer. The stack is a race a player can lose.

### v10.8 — Ports of Call (2027-01-02, designer-ruled — `KEY hanse-v108a`)

**What was ruled.** *"Why do I choose the town when loading the ship? Seems like a redundant step and that choice isn't saved anywhere in the physical game state."* *"when the ship sails, players should simply place their dice spaces in
loading order."* *"in real table play, players would resolve the dice at the moment of sail."* And for the screen: *"add a sail mode. the ship becomes a little larger floating over the wharf and in load order, each player choose a destination for
their die, then when that is complete, the active player continues their turn"*, and *"auto choose if there isn't a choice."*

**What changed.** A cask is loaded with its die on it, and no town is named. As the Ship sails full, the dice land one at a time, the first loaded first, and each owner picks the town. The rings beside the towns hold nothing now,
the Ship discs of v10.7 are gone, and no die holds a space while it is at sea. So two Ships of one line need nothing to tell them apart, and the one that sails first takes the spaces. It is the one exception to *nobody acts on a rival's turn*.

**The co-designer's picks**, in `plan/V9-DECISIONS.md` T17 and T20 to T23. A die that can land must land. A die with no town in reach comes home for nothing. The berths fill from the bottom up, so that the order shows. A Duckstein's own die
increases by 1 as it is loaded, where it used to count as 1 older, so the die itself shows it. You choose the town, and the die takes its lowest free row, as before.

**Watch.** Whether the pause in a rival's turn is short enough at the table, whether losing a space to a faster Ship feels like a race or like bad luck, and whether people stop filling berths with cheap casks now that the die is committed. **Clue**, 40 games between
Traders a count, before and after: as many full Ships (5, 8 and 12 a game), the same points within one or two, and about as many taphouses.

**The limit of one docked Ship a line, looked at again.** Under v10.7's rules, stronger players that search ahead played 62 pairs of games with and without the limit, on the same deals. No clear difference in length, points, or Ships left
empty. Second Ships of a line were filled by one player alone in about 1 in 10. They thought for about a quarter of the Guildmaster's time, so this is a clue, not a verdict.

### v10.7 — Ship Now (2027-01-02, designer-asked, a test to review — `KEY hanse-v107a`)

**What was asked.** *"i wonder if it's ok that the same ship can be docked. this would allow players to try and load up their own ship creating a mini race to get your beer delivered. remember, players want to ship now. i want to test this way, we can review later."*

**What changed.** Any Ship may dock while the port has room, whatever its line, and the Shipyard docks the charter for any line. The step that put both face-up Ships under the stack is gone, since either can always dock.

**What the table needed**, both the co-designer's picks. *Ship discs*: a second Ship of a line gets a white disc and a third a black one, and each of its dice on a ring stands on a disc of that color, so nobody has to remember which die
sails with which Ship. *Held spaces*: the dice on a ring hold their spaces in the order they were loaded, whichever Ship sails first, so a later Ship can't push an older die out of its space.

**Watch.** Whether people race to fill a Ship of their own, whether the port jams with Ships nobody fills, and whether the discs are worth their fuss. **Clue**, 40 games between Traders a count: two Ships of a line are in port on 6, 25 and 22 turns in a hundred
with 2, 3 and 4 players. Length, points and full Ships stay about the same, and Ships filled by one player alone do not become more common. The Trader looks one turn ahead and does not plan a race, so only a table can answer.

### v10.6 — No Exceptions (2027-01-02, designer-ruled — `KEY hanse-v106a`)

**What was ruled**, in answer to the questions of v10.5. *"jopenbier is ready at 6 so it can only be loaded at 6 when it is ready. no one-off edge cases here."* *"each building's benefits are optional so you could
gain one but not the other."* *"you must brew the gruit if you have room."* *"redraw the recipes if they are all strong or all town."* *"undo should work up to a draw moment when hidden information is exposed."*
*"first loaded die goes first when ships sail. that is why order matters."*

**What changed.** The Jopenbier's own loading age is gone, from the rules and from its tile. The extra hop of a line building may be taken without its effect, also when the effect can't be done. The recipes are dealt again when all four
are of one kind. The choice that v10.5 gave to whoever fills a Ship is gone: the dice land in the order they were loaded, and a die set on a ring goes behind the ones already there, so the order shows on the table. On the
screen, undo stops at a hidden Ship, at the Ship that replaces a face-up one, and at a building seen for the first time.

**Does one docked Ship a line matter?** The designer asked for the evidence. There was none: the rule was made so that every piece waiting for a Ship belongs to one known Ship. Compared, 60 games between Traders a count, with and without
the limit: 23, 26 and 28 rounds with it, 21, 27 and 27 without, and as many points and full Ships. So nothing breaks in play. What breaks is the table: on 4, 17 and 14 turns in a hundred, two Ships of a line were docked with dice on
that line's rings, and nothing showed which die sailed with which Ship. **Clue on the Jopenbier:** loaded at 6, not 4, it is loaded about a quarter less often with 2 or 3 players, and the feast is held as often.

### v10.5 — By the Book (2027-01-02, designer-asked — `KEY hanse-v105a`)

**What was asked.** *"the digital adaptation must be 100% compliant or we have no chance of being able to test the game."* No rule changed. The game was made to follow `RULES.md`.

**What was wrong, and is fixed.** The searching computer players could bring in a second Ship of a line that already had one docked (22 of 88 test positions). Two dice that wanted
the same space landed in loading order; now whoever filled the Ship chooses, as §5 says. A Jopenbier loaded by a Weigh house at home during a Cellar visit did not pay when the line reached its
tile. The program ended any game at round 60, which no rule says. The screen showed the next round's number before the turn was over, and the tutorial's last sentence was loose about the end.

**What was made clear in the rules.** A Jopenbier's bonus comes before a Ship that it fills sails. You may draw buildings only if you can pay for one and have a place for the face-up one.

**The new check.** `playtests/referee.js` is a second reading of `RULES.md`, written apart from the engine. It plays whole games and compares the allowed moves, goods, dice, Ships and score at every decision.
In 72 games with 2, 3 and 4 players the two agree everywhere. **Run it after any rules change**, and write the rule into it from `RULES.md`, never from the engine.

### v10.4 — Ready to Load (2027-01-02, designer-ruled — `KEY hanse-v104a`)

**What was ruled.** From playing the tutorial: *"hopped must be aged before it can be loaded. the player has cold cellar but it needs to be activated with the cellar action
first."*

**The rule.** A beer can be loaded only when its die shows its ready age or more, for any town and also to fill a berth. Before this, any beer could go if the town's row took its age,
and any at all could fill a berth. A town may still ask for more than ready. The Jopenbier keeps its own age, 4, which its tile prints. A building at home already worked
only in the cellar line, and still does. In the guided opening both houses load a Gruit in round 1, and Hinrich's Hopped is brewed in round 3, aged in round 5 and then loaded.

**Compared**, 120 games between Traders before and after: every game finishes, about one round longer (22, 26 and 27 rounds with 2, 3 and 4 players), and as many Ships sail full. The start
is as quick as before, because a Gruit is ready at once. Hopped is loaded more often, and the strong beers, ready at 5, less: with 4 players about half as many Bocks. **Watch:** whether a
strong beer is still worth the wait.

### v10.3 — Past Ready (2027-01-02, designer-ruled — `KEY hanse-v103a`)

**What was ruled.** *"there is a difference between aging and increasing dice. Increase is for any die and can increase past ready. age allows you to spread age points
across dice up to ready level."*

**The rule.** Only the Age 2 at the start of the cellar line gives age points. The Cold cellar, the Racking house, the Broyhan and the Jopenbier's dice bonus increase a
die, up to 6. Before this they all stopped at the beer's highest age. So a cheap beer can now reach a far city, if a player spends enough increases on it.

**Compared**, 75 games between Traders before and after, and 9 between Merchants: length and points hardly move. Traders load about one cask in six past its ready
age, and a few of those go to a far city. **Watch:** whether a cheap beer taken far makes the strong recipes matter less.

### v10.2 — Full Sail (2027-01-01, designer-ruled — `KEY hanse-v102a`)

**What was ruled.** On the game ending with the Ship stack: *"players may choose not to commission a ship at the end to prolong a game, and it means the last ships are
unlikely to set sail... I liked it being tied to sailed ships, which means the game ends (or is triggered) on an action benefitting players. We probably want an
end trigger plus play the rest of the round and one more round."* Then, by card: 5, 8 and 12.

**The rule.** The Ship track is back on its jetty. The Ship piece moves when a Ship sails full, a charter included. At the last space the round is finished and one more
is played. A Ship the pilot sends off goes under the stack, so the stack can't run out.

**Tested before it went in**, 20 games a count between Merchants: 25, 26 and 27 rounds, the longest 37. Of the last three Ships brought in, 62%, 47% and 37% sailed full,
against 30%, 19% and 33% under the old ending. A player who stalled when behind or rushed when ahead won no more often.

### v10.1 — On the Ring (2027-01-01, designer-ruled — `KEY hanse-v101a`)

**What was ruled.** *"we don't do sideways taphouses anymore, you place the die in the town."*

**The rule.** As you load, the beer tile goes onto the Ship and the die onto the ring of the town you choose, the round mark already painted on the sea lane. When the Ship sails
full, whoever filled it moves the dice from the rings into the towns. One docked Ship a line, so every die on a line's rings belongs to that Ship. A taphouse only ever stands.
Who may choose which town, and at what age, did not change.

**What was weighed.** Landing every die at the line and choosing the town at Build is shorter to explain, but the die never stands in the town it is for, and a young die could be
stuck there. Putting the die straight into its space would leave nothing to tell a landed die from one still at sea.

### v10.0 — Open for Business (2027-01-01, designer-ruled — `KEY hanse-v100a`)

**What was ruled.** *"opening a taphouse is really about delivering casks for points and driving towards far cities … What if taphouses are on their side when
ships land but a build action is required to open the taphouse in exchange for a building or other bonus."* *"you only have so many resources before
you are forced to expand. open tap houses to expand your ability to brew."* *"as the slots fill with buildings, the game speeds up as more resources come in but
more are required to play."* Then, in comments on the drawn proposal: the player chooses the town; each town has its own cost; no points for landing or for
setting sail; the middle towns add 2 to a taphouse and the far cities more; a second Build for 2 more grain; buildings give goods along with their benefit, in
three tiers, with the medium ones under the basic ones, building over on the Wharf and never at home; the game ends when the Ship deck is empty; bigger town spaces.
And last: *"The medium buildings are associated with lines, basic buildings are generic (no modifier to the score of taphouses)."*

**The rule.** `RULES.md` §4 to §8. The medium building is the **line building**. It prints the name of its basic twin; its color and shield say the line.

**What went away.** The building for whoever fills a Ship, and the choice by the beer's strength; the point for a Ship; the Ship track; goods covered by buildings; two dice
a player; the charter's 1★ token.

**What was tried.** One point for each pip on a die that never opened: fewer taphouses opened at every player count, so a waiting die is worth nothing. Stacks of 5, 8 and 11 Ships against
longer ones, for length. 4, 3 and 2 basic buildings on each stack: 3 brings the line buildings in by the middle of the game and seldom empties a stack early.

**The co-designer's picks** are in `plan/V9-DECISIONS.md`.

### v9.10 — Bonus Side Up (2027-01-01, designer-ruled — `KEY hanse-v910a`)

**What was ruled.** The Jopenbier feast needed cleaning up. *"maybe when the jopenbier is loaded on a ship, the tile is flipped over and placed into one
of our cellar building slots. It is worth something when running the cellar and is converted to a feast tile when replaced with a building."* *"so brew,
age, load die, flip and place, then replace and take a feast tile. it's a bunch of steps but worth a bunch, and the beer pays out until you get that
building in place."* *"each jopenbier can have a unique bonus on the back."* On laying them out: *"Bonus side up, you know what is available and can work towards it."*
And yes to four recipe cards, so the cost moves off the tile.

**The rule.** One more tile than players lies above the board. You still need a strong recipe, and one Jopenbier each. It is loaded from age 4 like any cask,
gives its bonus at once, and its tile turns over onto your next empty home site. There the bonus runs on each Cellar visit, after your buildings. A
building raised on that site covers it and earns the best feast tile left.

**What went away.** The feast as an action at Build, and two exceptions: the Jopenbier that never boards a Ship, and the one that no Market hall serves.

**The co-designer's picks:** age 4, the six bonuses, the bonus as you load it, the box when no site is empty, and the feast tiles left at 9, 6, 4 and 2. They
are in `plan/V9-DECISIONS.md`.

**Between searching computer players**, 3 a table: the Jopenbier was brewed in 9 of 24 seats, covered for a feast tile in 7, and its brewers won 4 of their 9. With
richer feast tiles it was brewed in 17. Without the bonus on loading it was seldom worth the trip.

**The search was mended too.** It counted some visits twice. With that fixed and a narrower search, it beat its old self in 17 of 24 games.

### v9.9 — Draw Two (2027-01-01, designer-ruled — `KEY hanse-v99a`)

**What was ruled.** On putting a face-up building under its stack before you build: *"this is an odd rule, just make it draw 2 take 1, which is a common game rule."*

**The rule.** At Build, choose one line where you have a taphouse, draw the top 2 buildings of its stack, raise 1 and put the other at the bottom. The
top tile stays face up, so you know one of the two before you go. You draw only if you can pay, and then you must raise one; every basic building costs the same.

**Filling a Ship follows it.** You draw 1, 2 or 3 by the beer, take 1, and everything you leave goes to the bottom. Before, the face-up tile stayed.
That left two endings for the same act, so the co-designer made them one.

**Between Traders**, 72 games a count, nothing else moves: 21.3, 21.4 and 20.7 rounds, 39, 37 and 35 points, and 1.4, 2.6 and 3.2 of the four stacks run out.

### The wharf spaces, laid out again (2027-01-01, designer-asked — no rules change, same `KEY`)

**What was asked.** The arrows come off the Wharf, the name of a space goes in the corner across from its ribbon and off the edge, the action's icon
goes beside the ribbon, and that end is darkened so the icon stands out. The step to a space beside your own is now in the rules and on the player aid only,
as the 2 by 2 shows it well enough.

### v9.8 — Plain Sight (2027-01-01, designer-asked — `KEY hanse-v98a`)

**What was asked.** *"The thing i struggle with is the disconnect between what i read and what i see. if these conditions exist, they need to be
displayed on the components and boards."* *"i don't want boards and components loaded with text, any situation should be easy enough to see in icons.
anything that is implied shouldn't be shown."*

**The faces.** Every building, beer, Ship and token says what it does in icons: what sets it off or costs, an arrow, what you get. Four things had no
home on a piece, or a hidden one: the 3 taphouses a line token asks (the token covered them), the cost of the Jopenbier, when a beer's trick happens, and the
prestige building a far city needs, whose cup read as a reward. The cost of a Wharf building moved from every tile to the Build space.

**Three rules cut**, those no plain icon could show: *"yes, cut the small rules if they have no impact on play."* A far city is one taphouse, for leading, for the
Guildhall and for line value. Two of the same building may stand on the Wharf, or in one home. A home building that finds no recipe to take
gives nothing instead. Between Traders the length and the points barely move (§10), but they almost never open a far city, so the first cut is hardly tested.

**Kept.** A better beer offers more buildings when it fills a Ship. It is the designer's own idea, and it is a choice players feel.

### One number style and a wooden taphouse (2027-01-01, designer-asked — no rules change, same `KEY`)

**What was asked.** *"if you gain something, it should be an icon with a number overlaid in the corner. if it has a + before the number (star-plus2)
then it is a modifier."* And: *"make a new icon for the taphouse piece so it looks like a meeple and not a pentagon shape."*

- Every gain is one icon with its number on the corner: points, grain, hops, and the basket for goods you choose. A plus or a minus changes something else:
  a Ship's cargo, a slot's grain, a cost, a die. A cost carries its number the same way; the gold arrow says which side is paid.
- The taphouse is a wooden house with a chimney, eaves and a door: plain wood as an icon, the player's color on the board. The market stall means opening one.
- The cellar line has the open cellar as its icon. A Ship that leaves part full has the pilot's lantern aboard.

### Out of the way (2027-01-01, designer-asked — no rules change, same `KEY`)

**What was asked.** *"I know how to play but the aids and text is so overwhelmingly confusing that i am actually unlearning how to play as i read
it."* And: *"people don't need you to tell them how everything works, they just want to know what that one thing means. part of the fun of board
games is uncovering the systems and finding ways to optimize them."*

- Nothing explains itself in play. A click on a piece enlarges it and says what that one piece needs, costs and gives. A **?** in the bar, off at
  first, does the same for whatever the pointer rests on.
- Prompts say only what to do now. What the rivals did waits behind a button.
- The guided opening keeps its ten turns and loses its reasons, the ones for taking a recipe included.
- The player aid is one table: what you do, its conditions, its cost, its benefit. An empty cell stays empty, and what the cards and boards print, the beers and the
  powers of the lines among them, is no longer repeated there. The app and the printed card draw the same words.
- When a Ship sails full, the window names who loaded the last cask and shows the Ship with its last berth ringed, since the designer asked who gets the building.
- The law for all such words is in `STYLE.md` §4.

### The icon glossary (2027-01-01, designer-asked — no rules change, same `KEY`)

**What was asked.** *"Add a icon glossary for all icons we have in the game (including variants like 1/2/3 etc) including all unused icons. I want to
reference them."* The page is `icons.html`, in the site menu. It reads from the pieces themselves where each icon is used.

**Three types of icon.** *"icons are rules. 1. resources/items ... 2. basic actions ... 3. complex actions ... can you make a new reference (same page
as the icon reference) for each action and the documentation for each."* The page now opens on that list, from `actions.js`: each basic action with its
conditions, cost and benefit, each complex action as steps built from the others. Its last part lists what does not fit: actions with no icon, icons
with two meanings, and things that are none of the three. The co-designer's pick: loading a cask is a complex action, and bringing in a Ship a basic one.

**Draw 2, take 1.** Drawing at Build got its own icon, picked by the designer from two: one bright building tile over a faded one. It shows in the app's Build step and on the icon page, and on no printed piece.

### Taphouses (2027-01-01, designer-asked — no rules change, same `KEY`)

**What was asked.** *"instead of offices, let's call them shops... office is too generic, we are opening up shops where our beer goes."* A shop is
one letter from a Ship, and the two share many rules, so the designer chose **taphouse** from a card. Entries below this one still say office.

**What followed.** The Tavern became the Market hall, so that no building sounds like a taphouse: the co-designer's pick, for review.

### v9.7 — Full Sail (2026-12-31, designer-asked — `KEY hanse-v97a`)

**What was asked.** *"so the 2 points was the reward for completing a ship? maybe we keep that. you complete a point and score, you commission one
and gain resources. this seems good. maybe make the point 1."*

**What changed.** Filling a Ship scores again, 1★ where it was 2★. So both ends of a Ship pay: bring one in and take its cargo, fill one and score. The
kept Ship is the point, and the charter, which goes back, leaves a 1★ token. The Long quay counts both.

**What it did.** Between Traders with 2 players the second wins 56%: 66% at 2★, 50% at none. Fewer Ships leave part full than at none.
Between Guildmasters, 8 games: 3 and 5 wins, 31 rounds, against 46 at 2★ and 29 at none.

### v9.6 — No Bounty (2026-12-31, designer-chosen — `KEY hanse-v96a`)

**The choice.** Asked whether to reward the first cask on a Ship as well as the last, the designer chose *no stars for either*.

**Why it was asked.** The last cask took 2★ and a cheap building, the first took nothing, so whoever opened a Ship set a rival up. Between Traders the
second player won 66% of 2-player games, in v9.3 already. Guildmasters saw it coming, left Ships empty, and dragged their games to 46 rounds.

**What changed.** Filling a Ship scores nothing. The reward is the building, for grain alone. Everyone aboard still opens an office.

**What followed.** The 2★ came off the Ship cards, and the charter tokens are gone. The filler keeps the Ship only because the Long quay asks
for 3 filled, and something on the table has to show it. A charter goes back, so it no longer counts for that.

**What it did.** Traders win evenly with 2 players, and Guildmasters' games fell to 29 rounds over 8 games. Twice as many Ships leave part full.

**Not chosen.** 1★ for the first cask and 1★ for the last: the shortest games, 24 rounds between Guildmasters. 2 grain for the first cask: 39 and
62%. The first Ship beside the Cellar: even between Traders, but Guildmasters still stalled.

### v9.5 — Two Choices (2026-12-31, designer-asked — `KEY hanse-v95a`)

**What was asked.** *"the original intent was that you move to an adjacent spot. that means you can't move from brew to
cellar... i don't want a game where you always go to the same space."* *"I want to limit the turn to two actions except where
bonuses trigger and the cellar which is the special place your engine shines."* *"lets only allow brewing one beer per brew
as well. make it more intentional."*

**One step along the Wharf.** A worker moves to a space beside its own. Brew and the Cellar are two turns apart, and so are the
Harbor and Build. The first move of the game, from off the board, may be to any space.

**One beer a visit.** The switch for brewing two is gone. A free Gruit is still a bonus.

**Two choices a turn.** The action, then one slot. A slot with both a building and a Ship gives one of them.

**The bought recipe moved to the Cellar.** It used to come while brewing, a third choice in one turn. It is now a step of the
cellar line, after your buildings and before the pilot, whenever all three spaces are filled: any cask counts, 2 grain 1 hop.

**What it did, between computer players.** Brew stays at about a third of all turns: a step along the ring does not cut it, since
every space is beside a neighbour of Brew's. Going to Brew every second turn got more common, 12% of turns to about 20%, because one
beer a visit needs more visits. Games are 3 to 5 rounds longer. Points and strong beer went up with them.

**Tried and left out.** Buying the recipe before the home buildings: used less. At 3 grain 1 hop: less again. A mark on the Ship
track after which everybody may brew two, and brewing two as a power of a prestige building or a line's token: §10.

### v9.4 — Your Own Turn (2026-12-31, designer-asked — `KEY hanse-v94a`)

**What was asked.** *"players take an action in the middle of other player turns when ships sail."* *"how do we know which
offices need to be stood up vs ones that are waiting for a ship."* *"what if you gain recipes when building on your player
board... it pushes you to build a building quickly but it also requires restraint."* *"maybe the third cellar slot being filled
with a brewing cask allows you to buy a recipe."*

**Nobody acts on a rival's turn.** Whoever fills a Ship stands up every office aboard and gives the dice back. Nothing else
happens to anyone else. An office on its side waits for a Ship; one that stands is open.

**One docked Ship a line.** So an office on its side always belongs to the one Ship of its line. If neither face-up Ship can
dock, both go under the deck and two more come out: without that, a quarter of Harbor visits with 3 or 4 players had no face-up Ship to take.

**Recipes come from the brewery, not from deliveries.** Two ways. Raise any building on home site 2 or 3 and take one free.
Or fill your last cellar space with a cask you pay for and pay 2 grain and 1 hop. The first gives up 3★ and a line's value on
the Wharf; the second gives up goods, and room to brew. The price is printed above the last cask, where it shows with the
beer in place. Being tried: the designer asked "what if" and "maybe".

**Owning the card is enough.** A town recipe opens strong beers, a strong one the Jopenbier. Nobody has to remember what
they once brewed. A strong beer is always among the four, so the second step is always there.

**What followed.** The Great cellar asked for a strong recipe, which had become a late thing: it now asks for a cask aged 3.
The Guild house handed out a recipe every Cellar visit: at home it now gives 1 grain or 1 hop. A first player marker, a tankard.

**Tried and left out.** Recipes at your own next turn, waiting under a die. Recipes for each new town, taken as you brew. A set
recipe for each town: strong beer only by round 11 or 12. A cellar recipe at 2 grain: one player often took every pile. At 3
grain 2 hops: seldom bought. Counting free Gruit too: no difference in play. A Guild house that sells recipes, face up
from the start: a real extra with 2 players, little with more.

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

**What it leaves out, for the length:** prestige buildings beyond a line, the charter, leading a line, the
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
and the prestige sign sits at the head of its own beam. Titles are in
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

**No hand.** The co-designer's answer, waiting for review. Each stack shows its top tile. Build raises one from a line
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

**Where the build stands (2027-01-02).** v10.14 is in the game, the guided opening, the rulebook, the aid and the icon page, and plays from start to end with 2 to 4
players. The print kit loads, but waits for the designer's notes on printing. The designer has played the first game by a person, 14 rounds of v10.8 against two computer players; what it showed is in the v10.9 entry of §9. A table of people comes before any more tuning, and the choices
in `plan/V9-DECISIONS.md` are read against it.

**Figures for v10.0**, which ended with the Ship stack; v10.2's pace is in its log entry. Twenty games of the Merchant, the fourth level of `playtests/ladder.js`, which searches ahead. These are clues from computer
players, and the counts are small:

| | 2 (7 games) | 3 (8 games) | 4 (5 games) |
|---|---|---|---|
| Rounds | 18 | 27 | 24 |
| Points a player | 25 | 40 | 43 |
| Dice landed · taphouses opened, a player | 2.4 · 2.1 | 5.1 · 4.7 | 6.4 · 6.2 |
| Taphouses in a far city, a player | 0.14 | 0.17 | 0.25 |
| Buildings on the Wharf · at home · prestige, a player | 3.4 · 1.1 · 0.2 | 3.8 · 1.6 · 0.5 | 3.0 · 2.0 · 0.9 |
| Second Build paid for, a player | 1.5 | 2.4 | 2.5 |
| Ships full · part full · empty, a game | 3.1 · 1.0 · 2.6 | 7.9 · 2.4 · 2.5 | 12.4 · 2.2 · 3.8 |
| Building stacks empty at the end, of 4 | 1.0 | 2.3 | 2.6 |

**Watch:** two-player games are thin, and
about four Ships in ten leave empty. Far cities are still rare. Turns at Build are now as common as turns at Brew (28% each). **Going second helps with two:** the second player won 38 of 60
games between Traders and all 7 between Merchants.

**Before v10.0**, kept for comparison. **Figures**, from v9.7. The Trader against itself, 72 games a count. The Trader
looks one turn ahead, so read these as clues to pace and to what it finds easy, never as a verdict:

| | 2 | 3 | 4 |
|---|---|---|---|
| Rounds | 20.2 | 21.4 | 20.9 |
| Points a player | 34 | 36 | 34 |
| Turns at Brew · Harbor · Build · Cellar, % | 34 · 26 · 23 · 18 | 34 · 27 · 22 · 17 | 34 · 27 · 22 · 17 |
| Turns at Brew two turns after Brew, % | 19 | 20 | 20 |
| Ships full · part full, a game | 6.2 · 0.9 | 8.8 · 1.5 | 11.8 · 1.6 |
| Round of the first recipe · the second | 2 · 8 | 4 · 7 | 4 · 8 |
| Recipes a game · of them bought at the Cellar | 4.1 · 0.3 | 7.4 · 1.5 | 9.5 · 1.9 |
| Strong beers brewed a game | 0.9 | 2.0 | 2.5 |
| Taphouses a player | 5.6 | 5.7 | 6.0 |
| Buildings raised a game: Wharf · home · prestige | 6.0 · 3.5 · 0.3 | 7.4 · 5.4 · 0.4 | 7.2 · 6.9 · 0.7 |
| Wins by turn order, first to last, % (240 games) | 44 · 56 | 41 · 40 · 19 | 25 · 38 · 23 · 13 |

**The ladder on v9.10**, 540 games: 90 at each of five levels and 90 mixed, a third each with 2, 3 and 4 players (`AUTOMA.md`).
The strong levels, 3 to 5, 90 games a count:

| | 2 | 3 | 4 |
|---|---|---|---|
| Rounds, the middle game · the longest | 29 · 60 | 23 · 31 | 21 · 30 |
| Ships that leave empty, of all that leave | 42% | 26% | 28% |
| Gap from first to second, points | 10 | 4 | 3 |
| Games where anyone reaches a far city | 19 | 15 | 19 |
| Jopenbiers brewed · feasts held, by 100 seats | 60 · 47 | 35 · 20 | 31 · 10 |
| The first seat's wins against a fair share | 1.1 | 1.0 | 0.8 |

Over all 540 games, 11 ran into the 60-round stop, 9 of them with 2 players: nobody would fill the last Ships. A player who brewed a Jopenbier and held
its feast won 1.1 to 1.6 times a fair share; one who never got to the feast won about 0.75.

No Trader game failed to finish. Home counts leave out the starting building. How strong the search tiers are: `AUTOMA.md`.

**Tried on v9.5, not built.** (1) *Fewer Ships*, 6 · 9 · 12 to end the game instead of 7 · 10 · 13: 17.0, 19.2 and 18.5 rounds, a third to
half fewer strong beers. The smallest change that shortens the game. (2) *Two of the same beer after a mark on the Ship
track*, 3, 4 or 6 Ships before the end: Brew's share does not move. The mark at 4 saves about a round; at 6 it saves one to three and costs
strong beer. (3) *The same as a power* of a prestige building or a line's token: no effect that shows. (4) *A step across the corner for 1 grain*: Brew every second turn falls back to 12%.

**Watch at the table:**

- **Do two players still leave Ships empty?** The game no longer hangs on it, but about one Ship in three still goes out empty.
- **Does the first player win too seldom?** In tests of the new ending they won 13 of 68 two-player games, 5 of 20 with three and 3 of 20 with four.
- **Do 4 dice pinch in the right way?** Running short should feel like a plan gone one step too far, never like a lost turn.
- **Is a second Build a real choice?** It now needs a second waiting die or a prestige goal. Before, searching players bought it about twice a game each.
- **Does everyone crowd onto one line?** Shields pull taphouses together: 56% of a player's stood on one line in the tests, and the winner's lead grew from 7 to 11 points.
- **Is the first line building too late with two players?** Round 20 in the tests. One taphouse instead of two would be the lever.
- **Does a face-up line building block a stack?** With one taphouse there you can't draw until you open a second.
- **Is a Build turn too long?** Open, draw, place, take a recipe, build again, then a slot. Watch the others wait.
- **Who opens first on a line, and does a free building outrun a paid one?**
- **Is filling a Ship worth it?** It pays nothing by itself. Do people hold back the last cask?
- **Do line buildings come in time to matter**, and does anyone raise one to spite nobody but themselves, lifting a rival's line?
- **Prestige on the Wharf.** It gives everyone the key to the far cities. Does anyone ever want that?
- **Far cities stay rare.** They need older beer, an open taphouse before them, a prestige building and a high price.
- **Dice left abroad at the end** score nothing. Is that a good last race, or a sting?
- **The last seat** fell behind between Traders in the older game. Look again.
- **Young beer clogs a cellar**, and strong beer is uncommon.
- **Is the Jopenbier a plan?** Do people cover it soon for the big feast tile, or leave it to pay?
- **Guesses:** every price, beer, building and power is a first design.

---

## 11. Glossary

Every term is defined once, in `STYLE.md` §1 and §2.
