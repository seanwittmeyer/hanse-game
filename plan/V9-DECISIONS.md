# The decisions to review

*Every choice made to finish the playable build, so you can keep it, change it or strike it. Nothing here was hidden in the build: each line says where to change it. **You decided** lists what came from you, so it is clear what is not up for guessing.*

## You decided

- Brew only brews. The Cellar sits opposite and only runs your cellar line, which starts with Age 2.
- Grain and hops pay for buildings as well as beer. Buildings score. There are basic and prestige ones.
- The number of docked Ships sets the hop price.
- Only a full Ship opens taphouses. Beer on a Ship that leaves part full gives a minor benefit.
- Sailed Ships end the game. Leading a line gives a power and 3★. Each line has its own first town.
- A hard-won building is the key to a far city. Nothing to collect or decide on a rival's turn.
- One board, 711 × 406 mm, six panels, in the painted coast look, with the ornate city panels and recipe cards.
- Up to 4 players. Taphouse spaces taper: 4, 3, 2 in near towns (you set 5, 3, 2 for five players; see 32), 3, 2, 1 in middle ones, 2 in far cities.
- Four recipes in play each game, any mix.
- The power of leading a line is shown on the leader's token.
- The shifted line colours, and the painted Riga crest: castle gate and crossed keys.
- The name *Brew*, the subtitle, and the quill logo.
- As you load, you place a taphouse on its side. On its side it waits for a Ship; standing, it is open. Whoever fills the Ship does all the moving.
- A worker moves only to a space beside its own. One beer a visit to Brew. Two choices a turn, the action and one slot, except where a bonus is set off and at the Cellar.
- Bringing in a Ship gives its cargo; filling one gives 1★ and the chance to build.
- An office is now a **taphouse**: a place abroad where your beer is sold.
- One docked Ship a line. Owning a recipe is enough for the next step. A first player marker, the tankard.
- The Cellar is a track of things to do that ends on moving the pilot, printed on the player board.
- The boards and pieces say what they do in icons, with no rule text and nothing that is implied.
- Three small rules are gone: a far city counting as two taphouses, no two of the same building, and 2 grain when no recipe is left to take.
- No hand of buildings. **How** we build without one is mine, and is the first thing below.
- You leaned toward: line value set by buildings on the Wharf, recipes from building at home and from a full cellar ("what if", "maybe": being tried), less brewing, two-sided tiles, a timer for Ships, cargo, and the climb to Jopenbier.

## Start here: building without a hand

You asked for no hand to manage. This is my answer, tested over several hundred computer games but not agreed.

| # | Decision | Why | The other way | Where |
|---|---|---|---|---|
| A | The top building of each line's stack is face up. At Build you draw from a line **where you have a taphouse** | The choice sits on the board where everyone sees it, and a taphouse now leads to a building | Any line, taphouse or not | `raiseMoves` in `engine.js` |
| B | At Build you draw the top 2 buildings of one stack, raise 1 and put the other at the bottom. **Draw 2, take 1 is your ruling.** Mine: the face-up tile is one of the two, you must raise one of them, and filling a Ship now works the same way, with everything you leave going to the bottom | One rule for every draw. You always know half of what you will see | Both tiles hidden, so the face-up tile goes | `buildMoves` and `tidy` in `engine.js` |
| C | Filling a Ship lets you raise one of its line **at once, for its grain only**, with no taphouse needed. Better beer offers more to choose from | It keeps the reward for the last berth, with nothing left to hold | Free, or full price | same |
| D | If you raise nothing then, you keep nothing for later | A voucher would be a hand again | A token worth 1 hop off | same |
| E | Your starting building, one of two, already **stands on your first home site** | Everyone's cellar line differs from the first turn | Everyone starts with Age 2 only | `endTurn` in `engine.js` |
| F | The other home sites cost 2 grain 1 hop, then 3 and 2 | The free starting building took the cheap first site | | `siteCost` |

## Then these: I am least sure of them

| # | Decision | Why | The other way | Where |
|---|---|---|---|---|
| 1 | The first move of the game may be to any space | The worker comes on from off the board, and it lets players start apart | All start on one space | `BESIDE`, and `move` in `engine.js` |
| 2 | A Wharf building pays 3★ at once, a home one 1★ | When home paid more, almost nobody built on the Wharf and lines stayed worthless | 1, 2, 3★ by home site | `wharfPts`, `homePts` |
| 3 | The key to a far city is your prestige building. It needs no taphouse on a line, only its own goal | It is the hard-won one | Any building at home | `targets` in `engine.js` |
| 4 | A taphouse scores 1★ even with no building on its line | At nothing, players held back their beer and games ran a third longer | 0★ until someone builds | `officePts` |
| 5 | A part-full Ship pays 2 grain a cask; the beer is gone | Minor, as you asked | A small benefit printed on each Ship | `failGrain` |

## Rules I settled so the game is complete

| # | Decision | Why |
|---|---|---|
| G | One taphouse a row for each player, always in the lowest row with room | It keeps your 2nd and 3rd taphouse asking for older beer, and a full row pushes you up |
| H | A taphouse on its side fills its space until its Ship leaves | You can see on the board what is taken |
| I | When a recipe pile runs out, the next recipe waiting takes its place. One of the four is always a town beer, and one always a strong beer | The craft never stops, and neither step can be shut to you |
| 6 | **Any** building raised on home site 2 or 3 earns a recipe, prestige ones too, at Build or as you fill a Ship. The starting building does not | You pay for the site, so the site pays you. One thing to remember, and nothing to look up on the tile |
| 6b | On a Cellar visit, after your buildings and before the pilot, a full cellar lets you buy a recipe for 2 grain and 1 hop. Any cask counts, and so does every such visit | It keeps Brew to two choices and gives a reason to visit the Cellar. A cellar held full for several visits could buy each time, but the price keeps it rare: 2 to 5% of turns start a visit full |
| 6c | If neither face-up Ship can dock, both go under the deck and two more come out | Otherwise a quarter of Harbor visits had no face-up Ship to take |
| 6d | The Great cellar asks for a cask aged 3, not a strong recipe | A strong recipe now takes your last home site, or a full cellar: the building would have come too late |
| 6f | The Tavern is now the **Market hall** | A Tavern and a taphouse would blur. It trades a cask for grain and hops, which is what a market does |
| 6e | The Guild house at home gives 1 grain or 1 hop, no longer a recipe | A recipe every Cellar visit would have made the other two ways pointless. **The other way**: keep it as a place to buy one. It added a little with 2 players |
| 7 | Copies of each recipe: one fewer than the players, at least 2. | With 2 copies and 4 players someone could be shut out of town beers for good |
| 8 | The 3★ for a Wharf building is a token | Nothing on the Wharf shows who built what, and nobody should have to remember |
| 9 | One prestige building each, players + 1 on show, never refilled, paid at your next site's cost | A race, with no new price to learn |
| 10 | **Your ruling:** the Jopenbier is brewed, aged and loaded, its tile turns over onto a home site, pays on every Cellar visit, and becomes a feast tile when a building covers it. The tiles lie bonus side up and you choose one. **Mine:** it is loaded from age 4 | At 6 it came too late to pay out more than once. At 4 it fits a middle town's second row, and a patient brewer can still age it for a far city |
| 10b | Six bonuses: 3 grain, 2 hops, a die up 2, 2★, load 1 onto any Ship, a free Gruit | Each is a building's effect you already know, a little stronger |
| 10c | The bonus also works once as you load it | Without it the tile could be covered before it paid anything, and computer players seldom brewed it |
| 10d | With no empty home site you get the bonus once and the tile goes to the box | It gives a reason to hold a site back |
| 10e | A Jopenbier fills a Ship like a strong beer, and a Market hall may serve it | It is a cask like any other now, so two exceptions go |
| 10f | The feast tiles stay at 9, 6, 4 and 2 | With 13, 10, 8 and 6 the computer players brewed it in 17 of 24 seats, not 9. At 9 it is a plan, not a duty. Your table decides |
| 11 | The action always comes before the slot | One order to learn, and you can dock a Ship and load it in the same turn |
| 12 | Using the Cellar moves the pilot: 1 step, or 2 with 2 players | Brewing or docking sent far more Ships off early |
| 13 | A Ship docked on the pilot's own slot waits a full lap | So docking there is never pointless |
| 14 | Ships to end the game 7 / 10 / 13, port 2 / 3 / 3, no 3-berth Ships with 2 players | From the pacing tests |
| 15 | The starting buildings not kept are shuffled back in before the line stacks are made | With many players the leftovers were too few |
| 16 | Six Ships a line, each line with its own mix of cargo | 24 Ships of four kinds do not divide evenly |
| 17 | Buildings may cover every printed good | It cannot lock: cargo still pays and the pilot always frees the port |
| 18 | No limit on goods buildings at home | The old limit existed because the line ran every time you brewed |
| 19 | If two players reach 3 taphouses on one Ship, more taphouses leads, then the cask loaded first | A tie break that is visible on the Ship |
| 20 | A free Gruit needs a free die and a free cellar space | Otherwise there is nothing to put it on |

## Designs that are mine, all placeholders

- The twelve basic buildings, the five prestige buildings, the ten beers' costs and tricks, and the four line powers.

## Decisions in the app and the kit

| # | Decision | Why |
|---|---|---|
| 21 | The old game is frozen at `archive/v8/` and still plays | You asked for it to be archived. The setup screen links to it |
| 22 | Online tables stay on v8.2 for now | The online bridge drives the old engine's insides. An old table link opens the archived game |
| 23 | Four AI players: Apprentice, Trader, Guildmaster, Cellarmaster. The last two are MCTS | Four clear steps are easier to choose between than five |
| 24 | The MCTS players never peek at the Ship deck or under the stacks | Same information as you |
| 25 | Undo goes back to the start of your turn | |
| 26 | Send to Studio works, but the score categories are new | v9 scores different things, so averages do not mix with v8.2 |
| 27 | The Riga Ships still carry the painting of Bruges, and most buildings borrow older paintings | They wait for their own. The briefs are in `art/PROMPTS.md` |
| 28 | In the app the board fills the width; your own player board sits large below it, your rivals smaller beside it, and the log beside your recipes | You asked for the full width. Click a rival's board to see it large |
| 29 | The kit prints the board in one piece, 28 × 16 in, with fold lines, and each player board in two layers | It matches the size you chose. The layers make the wells for dice and tiles |
| 32 | The first row of a near town has 4 spaces, not 5 | With 4 players and one taphouse a row each, a fifth could never fill |
| 33 | An unclaimed line token waits on its far city | Everyone sees it is still free, and what it asks |
| 34 | Player aids are cut cards on the card sheet, 3.56 × 8.1 in | They print with the recipes, so nothing is left on letter paper |
| 35 | The 3 recipes not dealt wait in a pile in the order dealt, and anyone may see what comes next | Recipes read the same on both sides, so they cannot wait face down |
| 36 | The guided opening is for 2 players, five scripted turns each, with every move chosen for you. You can leave it at any step and play on | Long enough to use all four spaces, sail two Ships and build on both sides of a tile; short enough to finish the game after it |
| 37 | Explanations are off until asked for: click a piece, or turn on **?** in the bar | You said the text was making you unlearn the game. The other way: on for a first game |
| 38 | With the far city counting as one, its taphouse scores 5★ plus the line value **once**, not twice | "Counts as one" then means the same for leading, for the Guildhall and for scoring |
| 39 | The cost of a building on the Wharf is printed once, on the Build space, and no longer on every tile | It is the same for all of them |
| 30 | The rulebook says "space" where the old one said "station" | It is the word you use |
| 31 | The rulebook calls it about 15 turns each, 60 to 90 minutes | The turns are measured on computer players. The minutes are a guess |

## What the computer players show

*Clues, not verdicts: they do not play like people.* The figures are in `DESIGN.md` §10.
