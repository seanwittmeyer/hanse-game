# The systems, and what each one touches

*Read this before changing any rule, cost, count or tile. The game is one coupled system: find your change on the left, then check everything on the right. The values live in `rules-data.js`; the rules in `RULES.md`.*

## The loop

A turn is a move to another space of the Wharf, the space's action, and one slot. The Cellar, where the whole home line runs, is the one space that does more.

Goods (slots, cargo) → **Brew** → **Cellar** ages → **Load** (a slot), which names the town → a full Ship **sails** and its dice **land** → at **Build** you **open** a taphouse: the town's price, the die back, and a building or a recipe → or you draw 2 buildings from a stack your taphouse reaches and raise 1, on the Wharf (a slot effect for everyone, line value from a line building) or at home (your cellar line, and a **recipe**) → better goods, ageing and loading. Dice are the brake: 4, and each one abroad waits for a Build. Ships that sail full are the clock.

## Change this, check that

| Change | Check |
|---|---|
| **The start**: a Gruit in every cellar, workers on Brew, the first Ship at slot 3, the pilot at slot 4, a pool of 8 starting buildings, one for each player and 3 of the rest on the Wharf | the first move, which should be a choice · who gets the berths of the first Ship · free dice and cellar spaces · Gruit tiles enough for all · slots left to build on, and basic buildings left for the stacks (24, less 1 a player, less 3, less 12) · the starting building, which works on a first Cellar visit · the guided opening |
| **Costs in grain and hops** (beer, sites, wharf) | goods in slots · Ship cargo · the hop price · Granary, Hop yard, Exchange, Chandlery, Guild house · the Riga and London powers · the town prices · prestige buildings, which pay the same costs · the site costs printed on the player boards |
| **Town prices and rewards** | the price printed on the town · goods in slots and cargo · which lines give recipes and which give buildings · the building, free on the Wharf and for the site's price at home, and the recipe it may bring there · who opens what first · the guided opening |
| **The number of dice** | how soon a player runs short · dice waiting abroad · the second Build for 2 grain · free Gruit · the wells on the player board · casks in the cellar |
| **A second Build** | what it may do: a taphouse or a prestige building, never a draw, so nobody takes from a stack twice except through a town's reward · its price · dice home at once · two taphouses in one turn · the length of a turn |
| **The hop price** (Ships docked) | room in the port · Harbor · the charter and Shipyard · the pilot · every strong beer · sites 2 and 3 · Counting house · London |
| **Where a die lands, chosen as its Ship sails** | the order of the berths, which is the order of landing · the spaces left, which nobody holds while at sea · the owner choosing in a rival's turn, the only time anyone does · a die with no town, which comes home · the computer players, who guess the town when they load · the sail mode in `play.html` and `boards.js` · the guided opening |
| **Several docked Ships of a line** | who races to sail first, since the first Ship takes the spaces · the charter and Shipyard · room in the port |
| **Room in the port, pilot steps** | how long a Ship waits · part-full Ships · the hop price · who can load · an all-covered Wharf, where the pilot is what frees the port |
| **The Ship track** | its spaces by number of players · the charter counts, Ships sent off early don't and go under the stack · the last round and one more, so equal turns · turns · whether Jopenbier can age in time · the last dice, which need a Build before the end |
| **Berths and cargo** | the share of solo Ships · goods income · the 2-player Ships, which leaves out the 3-berth Ships |
| **The Cellar runs the line** | Age 2 · the order of home buildings · every home effect · the pilot, its printed last step · why anyone visits the Cellar |
| **Line value** | only line buildings give it, 3 a line, 2★ each to every open taphouse there · a near taphouse scores nothing without it · the 2 taphouses a buyer needs, and a town's reward, which asks for none · where they lie in the stacks · who builds on whose line · town and far city points · the AI's `officeWorth` |
| **The stacks, and no buildings in hand** | 3 basic buildings over the line's 3 line buildings, the top one face up · drawing 2 and raising 1 · the other going to the bottom · open taphouses, which open a stack to you · Novgorod's power · home sites, one of which is filled from the start · how fast stacks run out |
| **Building over** | a line building over a basic one, a prestige one over anything, nothing at home · the builder's token, which stays · line value lost under a prestige building · a full Wharf, which stays open to better buildings |
| **A slot gives its good and its building** | goods as the Wharf fills · hops, which still cost · the Riga power, at every grain slot · Granary and Hop yard |
| **Points for a building** | Wharf against home, where a recipe comes with it. If home pays as much, almost nobody builds on the Wharf and line value fades |
| **Taphouse rows and ages** | how many spaces a row has · waiting dice, which fill a space; a die aboard a Ship holds none · a full town closing the rest of its line · ready ages, which stop aging but not an increase, and which a beer must reach before it is loaded · Duckstein, Great cellar, Guildhall · the use of Age 2 and of everything that increases a die |
| **Where recipes come from**: home sites 2 and 3, three towns, and a full cellar for 2 grain 1 hop | the cost of the sites · why anyone builds on the Wharf · prestige buildings, which take a site and bring a recipe too · a Jopenbier tile lying on the next site · how often a cellar is full, free Gruit too · its place in the cellar line, after the buildings and before the pilot · the price printed above the last cask · four piles of seven, one always strong · copies of each · the next pile when one runs out · which beers are ready · the Great cellar's goal · 4 players |
| **Prestige: goals, one each, count** | home sites · far cities, which need one · on the Wharf its power and the key are everyone's, its points the builder's · goods · filling Ships · Guildhall and leading a line |
| **What filling a Ship gives** | nothing but the landing, and a step to the Long quay · who will open a Ship · turn order with 2 players · part-full Ships · game length |
| **A Ship that leaves part full** | dice coming home from the Ship · the Ship goes under the stack and the track stands still · Keut and Gose, which already paid |
| **One beer a visit to Brew** | trips to Brew · goods · dice and cellar room · how often a cellar is full · game length |
| **Moving to any space but your own** | going back and forth between two spaces · how often Brew is visited · turns where no other space has a useful action: a full port, nothing to build · where a Ship is docked, since its loader must stand there · the guided opening |
| **What a player gains, pays or loses, and from what** | `because.js`, which says why it happened · a new event in `engine.js` needs its reason there, and a step put on the pile goes through `then`, so that it keeps its cause |
| **What a player may do, and when** | `why.js`, which says why each action is not possible · the battery compares it with `legal` |
| **Two choices a turn** | any effect that adds a decision outside the Cellar · a slot with a building and a Ship, which gives one of them · the good and the building of one slot · bonuses, the only extras: beer tricks, a town's reward, a recipe for building at home, a second Build for 2 grain |
| **The player aid** | one set of words, `AID` in `rules-data.js`, drawn by `play.html` and `print.html`. It restates any rule about docking, building, loading, leading, Ships leaving and the score |
| **The Jopenbier** | the tiles on show, one more than the players · the age at which it is ready, and time enough to reach it · its place in the cellar line, after the buildings · the next home site, which a building then covers: sites, their costs, recipes, prestige · the feast tiles · each bonus beside the building that does the same (Granary, Hop yard, Cold cellar, Weigh house, Malt kiln) · `JOPEN` in `rules-data.js` |
| **A beer** | its tile, its recipe card, the rulebook table · its step · `STEPV` and `weight` in `ai.js` |
| **A basic building** | both sides · the line building made from it, and that line's stack · `tileMoves` and `useTile` in `engine.js` |

## Where each fact is stated

| Fact | Follows `rules-data.js` by itself | Must be edited by hand |
|---|---|---|
| Costs, counts, ages, points | `play.html` · `print.html` · `components.js` · `boards.js` · `engine.js` · `ai.js` | `RULES.md` · `COMPONENTS.md` · `rulebook.html` · `playtests/verify.js` |
| A building's or beer's effect | the printed line on the face | `engine.js` (what it does) · `RULES.md` · `rulebook.html` · `ai.js` (its weight) |
| Where a thing lies on the board | `boards.js` · `play.html` · `print.html`, all from `geom.js` | the painting in `art/board/`. Moving a town, a route, the Wharf or a beam means painting it again |
| The first turns of a 2-player game, as told in the guided opening | the numbers in its words | `learn.js`: any rule it teaches, any cost its script pays. The battery fails if a scripted move is no longer legal |
| The opening story | the New Game screen · the guided opening | `RULES.md` · `rulebook.html` · `index.html`, shorter |
| A word on a component | | `STYLE.md` first, then every surface |

## No way to lock the game

- A slot never loses its good. If the port is full the Cellar moves the pilot until a Ship leaves.
- All 4 dice can be busy. One comes home when a taphouse opens, when a Ship leaves part full or a cask without a town sails, and when a Market hall serves. A waiting die can always be opened: the grain slots pay any price in time.
- A cellar can fill with beer that is not ready, or too young for any taphouse you can still open (three Gruit, once every near town is past its first taphouse). Age it until it is ready and load it to fill a berth, or serve it at a Market hall.
- The Ship stack never runs out: a Ship that leaves part full or empty goes back under it. A game has no limit of rounds.
