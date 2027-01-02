# The decisions to review

*Every choice made to finish the playable build, so you can keep it, change it or strike it. Nothing here was hidden in the build: each line says where to change it. **You decided** lists what came from you, so it is clear what is not up for guessing.*

## You decided

- Brew only brews. The Cellar sits opposite and only runs your cellar line, which starts with Age 2.
- Grain and hops pay for buildings as well as beer. Buildings score. There are basic and prestige ones.
- Aging and increasing are different. Age points are spread over dice, up to ready. An increase works on any die, past ready too.
- A beer must be ready before it can be loaded, the Jopenbier too, at 6: *no one-off edge cases*. A building at home works only when you run your cellar line.
- The number of docked Ships sets the hop price.
- Only a full Ship takes casks to their towns. The die waits there until a Build opens the taphouse, at a price of the town's own, for a reward that depends on the town. No points for landing or for setting sail. Beer on a Ship that leaves part full gives a minor benefit.
- You choose the town, a closer one or a farther one that you can reach with the beer. A middle town adds 2★ to its taphouse, and a far city 4★.
- At Build, 2 grain buys a second Build. Since 2027-01-02 it opens a taphouse or raises a prestige building, and draws nothing.
- **Buildings set what a taphouse is worth** (2027-01-02, by card): a taphouse scores 0, 2 or 4★ by distance, and 2★ for each line building of its line on the Wharf. To buy a line building you need 2 open taphouses on its line.
- Each stack stays at 3 basic buildings over 3 line buildings, and an empty stack gives nothing. No race for the most taphouses yet: *we will consider that later*.
- Buildings come in three kinds. Basic ones belong to no line. Medium ones belong to a line, lie under the basic ones, may stand over one, and are what makes a taphouse score more. Prestige ones may stand over anything. Nothing is built over at home. Buildings give goods along with their benefit.
- Ships that sail full end the game: finish the round and play one more, with 5, 8 or 12 spaces on the track. Leading a line gives a power and 3★. Each line has its own first town.
- A hard-won building is the key to a far city. Nothing to collect or decide on a rival's turn, except the town for your own die as its Ship sails (2027-01-02).
- One board, 711 × 406 mm, six panels, in the painted coast look, with the ornate city panels and recipe cards.
- Up to 4 players. Taphouse spaces taper: 4, 3, 2 in near towns (you set 5, 3, 2 for five players; see 32), 3, 2, 1 in middle ones, 2 in far cities.
- Four recipes in play each game, any mix, dealt again if all are town beers or all strong.
- Each benefit of a building is optional, so the extra hop of a line building may be taken without its effect. The Zerbster's Gruit must be brewed if there is room.
- Undo works up to the moment when something hidden is shown.
- The die that was loaded first lands first, so the order of loading matters.
- The power of leading a line is shown on the leader's token.
- The shifted line colours, and the painted Riga crest: castle gate and crossed keys.
- The name *Brew*, the subtitle, and the quill logo.
- No taphouse lies on its side any more: you place the die in the town (your note, 2027-01-01). Whoever fills the Ship does all the moving.
- A worker moves to any space but the one it is on (2027-01-02; before, only to a space beside its own). One beer a visit to Brew. Two choices a turn, the action and one slot, except where a bonus is set off and at the Cellar.
- Bringing in a Ship gives its cargo.
- An office is now a **taphouse**: a place abroad where your beer is sold.
- Several Ships of one line may be docked. This is a test, to be reviewed: *players want to ship now*. Owning a recipe is enough for the next step. A first player marker, the tankard.
- The Cellar is a track of things to do that ends on moving the pilot, printed on the player board.
- The boards and pieces say what they do in icons, with no rule text and nothing that is implied.
- Three small rules are gone: a far city counting as two taphouses, no two of the same building, and 2 grain when no recipe is left to take.
- No hand of buildings. **How** we build without one is mine, and is the first thing below.
- You leaned toward: line value set by buildings on the Wharf, recipes from building at home and from a full cellar ("what if", "maybe": being tried), less brewing, two-sided tiles, a timer for Ships, cargo, and the climb to Jopenbier.

## Start here: the taphouse version

Your comments set the shape. These are the gaps I filled so that it could go live, with what tested best.

| # | Decision | Why | The other way | Where |
|---|---|---|---|---|
| T1 | 4 dice each, not 6 | With 6 nobody ever ran short, and running short is the puzzle | 5, or a 5th die to earn | `dice` |
| T2 | *You decided, 2027-01-02:* nobody names a town at loading. The die stays on its beer on the Ship, and as the Ship sails full the owners choose in loading order. If there is no choice, the game places the die | A choice made at loading wasn't kept by any component | | `landMoves`, `landDie` in `engine.js` |
| T2b | The Jopenbier’s own tile goes home as you load it, so any beer tile from the supply fills its berth | A berth has to show that it is taken | The die stays in the berth, with no town | `RULES.md` §3 |
| T3 | Each town has one price and one reward, printed on it: a building in eight towns, a recipe in Kampen, Lübeck and Danzig | Near is cheap, far is dear, and the lines become different roads | Prices from the die, or richer rewards far away | `cost`, `gift` in `TOWNS` |
| T4 | The reward building is free on the Wharf: draw 2 of that line's stack, raise 1 or neither. At home it costs the price of its site (you decided, 2027-01-02) | Paying twice for one thing made opening feel like a bill | At half price, or the top one only | `open` in `engine.js` |
| T5 | A die that never opened scores nothing | You said maybe 1 point a pip. In the test games it made players open fewer taphouses, at every player count | 1★ a pip | `score` |
| T6 | A town's building asks for no second taphouse, also when it is a line building | Your first taphouse on a line can still bring its first shield. Shown on the page you chose from | It asks for 2, as a bought one does | `needs`, `raiseMoves` in `engine.js` |
| T6b | The 2 taphouses are asked at home as well as on the Wharf | One rule for the tile, wherever it goes | Only on the Wharf | `needs` in `engine.js` |
| T7 | I print your medium building as a **line building**, and in text I name its line: *Riga granary*. The tile itself shows only the color and the shield (the designer, 2027-01-01) | The name says what it is for | Any name you like | `rules-data.js`, `STYLE.md` |
| T8 | A line building does what its basic one does, and gives 1 hop and 1★ more, for the same cost | Better without a new rule to learn. Hops are the scarcer good | New effects of their own | `lineHops`, `linePts` |
| T9 | Four stacks, one beside each far city: 3 generic basic buildings on top, that line's 3 line buildings beneath. An open taphouse on the line lets you draw there | It keeps your "medium under basic in each stack". To lift a line, you first have to trade on it | One shared stack of basic ones, open to all | `stackDeal` |
| T10 | A slot gives its good first, and then its building. Hops there still cost the hop price | This is how buildings give goods, for every slot alike, and it speeds up as the Wharf fills | Print goods on each building | `engine.js` |
| T11 | Prestige on the Wharf gives its power and the key to the far cities to **everyone**, and 5★ to its builder. At home both are yours alone | A reason for each side, as with other buildings | Power for the builder only | `has`, `farKey` in `engine.js` |
| T16 | An increase stops at 6 and works on dice in your cellar, not on one aboard a Ship or in a town. The Great cellar still starts a beer no older than its ready age | 6 is the highest face, and a die abroad has left your hands | Let the Great cellar go past ready | `topDie`, `startDie` in `engine.js` |
| T18 | You may draw buildings only if you can pay for one and have a place for the face-up one | Otherwise a draw is a free look at a stack | Let anyone draw and put both back | `RULES.md` §6 |
| T19 | A Jopenbier's bonus comes before a Ship that it fills sails | It is the order of things on the table: load, bonus, sail | After the Ship has sailed | `RULES.md` §3 |
| T17 | The berths fill from the bottom up | The order of loading has to show on the table, because the dice land in that order | Any berth, with a number on each | `RULES.md` §4 |
| T20 | A die that can land somewhere must land. You can't take it home instead | It is what *place their dice in loading order* says, and it makes loading a commitment. Before, you could load a cask only to fill a berth and get the die straight back | Let the owner take the die back | `landMoves` in `engine.js` |
| T21 | A die with no town in reach comes home, and you gain nothing | The simplest end. A Ship that sails full has paid everyone else, and filling your own Ship with two dice for one new town should not pay | 2 grain, as on a Ship that leaves part full | `landDie` in `engine.js` |
| T22 | A Duckstein's own die increases by 1 as you load it, instead of *counting as 1 older* | The town is now chosen later, so the extra age has to show on the die. It reaches the same towns as before | Keep the words, and remember the tile as the Ship sails | `beerAge` in `engine.js` |
| T23 | You choose the town, not the space: a die always takes the lowest row with room | It is the rule the rows already had, and it keeps the choice short | Any open space the die is old enough for | `nextRow` in `engine.js` |
| T12 | The charter counts on the Ship track. A Ship that leaves part full or empty goes under the stack | The stack never runs out, so the end needs no second rule. In 80 searched games none got stuck | A charter that doesn't count | `sailFull`, `sendOff` in `engine.js` |
| T13 | Whoever fills a Ship keeps it, for the Long quay's goal only. The charter doesn't count | You took the points off setting sail | A small good for the last cask | `engine.js` |
| T14 | Novgorod's power: draw 1 more building each time you draw | Its old power was about filling Ships | | `LINES` |
| T15 | Buying a recipe with a full cellar stays | You said it is a good thing | | |

## Building without a hand

You asked for no hand to manage. This is my answer, tested over several hundred computer games but not agreed.

| # | Decision | Why | The other way | Where |
|---|---|---|---|---|
| A | The top building of each stack is face up. At Build you draw from a line **where you have an open taphouse** | The choice sits on the board where everyone sees it, and a taphouse leads to a building | Any line, taphouse or not | `raiseMoves` in `engine.js` |
| B | At Build you draw the top 2 buildings of one stack, raise 1 and put the other at the bottom. **Draw 2, take 1 is your ruling.** Mine: the face-up tile is one of the two, and you must raise one of them | One rule for every draw | Both tiles hidden, so the face-up tile goes | `buildMoves` and `tidy` in `engine.js` |
| E | Your starting building, one of two from **eight kinds that work from the first Cellar visit**, already **stands on your first home site**. The Market hall, Racking house, Shipyard and Pilot house are left out | Everyone's cellar line differs from the first turn | Everyone starts with Age 2 only | `starters` in `rules-data.js` |
| E2 | **Yours:** 3 buildings start on the Wharf, drawn from a pool of starting buildings and placed by a die. Mine: the pool is the 8 of row E, less the ones the players keep, so the 3 are always different; a taken slot passes it clockwise; and a die on slot 3 may put one where the first Ship waits | One pool to set up, and every building in it helps early | 2 or 4; a pool of all 12 kinds | `wharfStart`, `starters` |
| F | The other home sites cost 2 grain 1 hop, then 3 and 2 | The free starting building took the cheap first site | | `siteCost` |

## Then these: I am least sure of them

| # | Decision | Why | The other way | Where |
|---|---|---|---|---|
| 1 | The first Ship waits at slot 3, beside the Cellar. **Yours:** everyone starts with a Gruit, and the slots count from Harbor. The workers start on Brew, which your question led to | With the Ship beside the Cellar, loading the shared Ship and bringing in one of your own are two different first turns | At Harbor, one space does both. At Build, it pulled fewer there | `firstShip`, `startSpace`, `startBeers` |
| 2 | A basic Wharf building pays 3★ at once, a home one 1★ | When home paid more, almost nobody built on the Wharf and lines stayed worthless | 1, 2, 3★ by home site | `wharfPts`, `homePts` |
| 3 | The key to a far city is a prestige building. It needs no taphouse on a line, only its own goal | It is the hard-won one | Any building at home | `targets` in `engine.js` |
| 5 | A part-full Ship pays 2 grain a cask; the beer is gone | Minor, as you asked | A small benefit printed on each Ship | `failGrain` |

## Rules I settled so the game is complete

| # | Decision | Why |
|---|---|---|
| G | One piece a row for each player, a taphouse or a die, always in the lowest row with room | It keeps your 2nd and 3rd taphouse asking for older beer, and a full row pushes you up |
| H | A die aboard a Ship holds no space on the map | Nothing on the board could show it. So a town can fill up while you wait, and the Ship that sails first takes the spaces |
| I | When a recipe pile runs out, the next recipe waiting takes its place. | The craft never stops |
| 6 | **Any** building raised on home site 2 or 3 earns a recipe, prestige ones too, paid for or given by a town. The starting building does not | You pay for the site, so the site pays you. One thing to remember, and nothing to look up on the tile |
| 6b | On a Cellar visit, after your buildings and before the pilot, a full cellar lets you buy a recipe for 2 grain and 1 hop. Any cask counts, and so does every such visit | It keeps Brew to two choices and gives a reason to visit the Cellar. A cellar held full for several visits could buy each time, but the price keeps it rare: 2 to 5% of turns start a visit full |
| 6d | The Great cellar asks for a cask aged 3, not a strong recipe | A strong recipe now takes your last home site, or a full cellar: the building would have come too late |
| 6f | The Tavern is now the **Market hall** | A Tavern and a taphouse would blur. It trades a cask for grain and hops, which is what a market does |
| 6e | The Guild house at home gives 1 grain or 1 hop, no longer a recipe | A recipe every Cellar visit would have made the other two ways pointless. **The other way**: keep it as a place to buy one. It added a little with 2 players |
| 7 | Copies of each recipe: one fewer than the players, at least 2. | With 2 copies and 4 players someone could be shut out of town beers for good |
| 8 | The 3★ for a Wharf building is a token | Nothing on the Wharf shows who built what, and nobody should have to remember |
| 9 | One prestige building each, players + 1 on show, never refilled, paid at your next site's cost | A race, with no new price to learn |
| 10 | **Your ruling:** the Jopenbier is brewed, aged and loaded, its tile turns over onto a home site, pays on every Cellar visit, and becomes a feast tile when a building covers it. The tiles lie bonus side up and you choose one. It is loaded at 6, when it is ready | |
| 10b | Six bonuses: 3 grain, 2 hops, a die increased by 2, 2★, load 1 onto any Ship, a free Gruit | Each is a building's effect you already know, a little stronger |
| 10c | The bonus also works once as you load it | Without it the tile could be covered before it paid anything, and computer players seldom brewed it |
| 10d | With no empty home site you get the bonus once and the tile goes to the box | It gives a reason to hold a site back |
| 10f | The feast tiles stay at 9, 6, 4 and 2 | With 13, 10, 8 and 6 the computer players brewed it in 17 of 24 seats, not 9. At 9 it is a plan, not a duty. Your table decides |
| 11 | The action always comes before the slot | One order to learn, and you can dock a Ship and load it in the same turn |
| 12 | Using the Cellar moves the pilot: 1 step, or 2 with 2 players | Brewing or docking sent far more Ships off early |
| 13 | A Ship docked on the pilot's own slot waits a full lap | So docking there is never pointless |
| 14 | The port holds 2 / 3 / 3 Ships, and there are no 3-berth Ships with 2 players | From the pacing tests |
| 16 | Six Ships a line, each line with its own mix of cargo | 24 Ships of four kinds do not divide evenly |
| 18 | No limit on goods buildings at home | The old limit existed because the line ran every time you brewed |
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
| 25 | Undo goes back to the start of your turn, or to the last draw in it. A draw is a hidden Ship, a refill of the face-up Ships, or a building seen for the first time | You ruled that undo stops at a draw |
| 26 | Every finished game with a person in it goes to Studio by itself. The score categories are new | v9 scores different things, so averages do not mix with v8.2 |
| 26b | An unfinished game goes when a new game replaces it or a new version leaves it behind, from round 3 on, with its log and no scores | Its log is worth reading, and half a score would pull the averages down |
| 27 | The Riga Ships still carry the painting of Bruges, and most buildings borrow older paintings | They wait for their own. The briefs are in `art/PROMPTS.md` |
| 28 | In the app the board fills the width; your own player board sits large below it, your rivals smaller beside it, and the log beside your recipes | You asked for the full width. Click a rival's board to see it large |
| 29 | The kit prints the board in one piece, 28 × 16 in, with fold lines, and each player board in two layers | It matches the size you chose. The layers make the wells for dice and tiles |
| 32 | The first row of a near town has 4 spaces, not 5 | With 4 players and one taphouse a row each, a fifth could never fill |
| 33 | An unclaimed line token waits on its far city | Everyone sees it is still free, and what it asks |
| 34 | Player aids are cut cards on the card sheet, 3.56 × 8.1 in | They print with the recipes, so nothing is left on letter paper |
| 35 | The 3 recipes not dealt wait in a pile in the order dealt, and anyone may see what comes next | Recipes read the same on both sides, so they cannot wait face down |
| 36 | The guided opening is for 2 players, five scripted turns each, with every move chosen for you. You can leave it at any step and play on | Long enough to use all four spaces, sail two Ships, open a taphouse each and build on both sides of a tile; short enough to finish the game after it |
| 37 | Explanations are off until asked for: click a piece, or turn on **?** in the bar | You said the text was making you unlearn the game. The other way: on for a first game |
| 38 | **Why?** lists what happened to you, up to 40 things back, and explains the one you click | Several things often happen in one turn, so the button can't know which one you mean. **The other way**: explain the newest at once |
| 39 | The cost of a building on the Wharf is printed once, on the Build space, and no longer on every tile | It is the same for all of them |
| 30 | The rulebook says "space" where the old one said "station" | It is the word you use |
| 31 | The rulebook calls it about 15 turns each, 60 to 90 minutes | The turns are measured on computer players. The minutes are a guess |

## What the computer players show

*Clues, not verdicts: they do not play like people.* The figures are in `DESIGN.md` §10.
