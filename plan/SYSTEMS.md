# The systems, and what each one touches

*Read this before changing any rule, cost, count or tile. The game is one coupled system: find your change on the left, then check everything on the right. The values live in `rules-data.js`; the rules in `RULES.md`.*

## The loop

A turn is one step along the Wharf, the space's action, and one slot. The Cellar, where the whole home line runs, is the one space that does more.

Goods (slots, cargo) → **Brew** → **Cellar** ages → **Load** (a slot) → a full Ship **sails** → **taphouses** open, and whoever filled it may raise a building at once → **Build** draws 2 buildings from a line you have a taphouse on and raises 1, on the Wharf (line value for everyone, a slot effect) or at home (your cellar line, and a **recipe**; a full cellar can buy another there) → better goods, ageing and loading. The Ship track is the clock.

## Change this, check that

| Change | Check |
|---|---|
| **Costs in grain and hops** (beer, sites, wharf) | goods in slots · Ship cargo · the hop price · Granary, Hop yard, Exchange, Chandlery, Guild house · the Riga and London powers · prestige buildings, which pay the same site costs · the site costs printed on the player boards · a building raised by filling a Ship, grain only |
| **The hop price** (Ships docked) | room in the port · Harbor · the charter and Shipyard · the pilot · every strong beer · sites 2 and 3 · Counting house · London |
| **One docked Ship a line** | which taphouse on its side belongs to which Ship · Harbor choices, and the rule for when neither face-up Ship can dock · the charter and Shipyard · room in the port |
| **Room in the port, pilot steps** | how long a Ship waits · part-full Ships · the hop price · who can load · an all-covered Wharf, where the pilot is what frees the port |
| **Ships that end the game** | the deck (4 players use about 19 of 24) · line stacks · turns · whether Jopenbier can age in time · the track's three starts and one End, printed on the board |
| **Berths and cargo** | the share of solo Ships · goods income · the 2-player deck, which leaves out the 3-berth Ships |
| **The Cellar runs the line** | Age 2 · the order of home buildings · every home effect · the pilot, its printed last step · why anyone visits the Cellar |
| **Line value** | who builds on whose line · line stacks · town and far city points · what each slot stops printing · the AI's `officeWorth` |
| **No buildings in hand** | the stack of each line, its top tile face up · drawing 2 and taking 1 at Build, and 1, 2 or 3 when you fill a Ship · the rest going to the bottom · standing taphouses, which open a line to you · who fills a Ship and with what beer · Novgorod's power · home sites, one of which is filled from the start · how fast stacks run out, above all with 4 players |
| **Points for a building** | Wharf against home, where a recipe comes with it. If home pays as much, almost nobody builds on the Wharf and line value fades |
| **Taphouse rows and ages** | how many spaces a row has · taphouses on their side, which fill a space · a full town closing the rest of its line · beer limits · Duckstein, Great cellar, Guildhall · the use of Age 2 and Cold cellar |
| **Where recipes come from**: home sites 2 and 3, and a full cellar for 2 grain 1 hop | the cost of the sites · why anyone builds on the Wharf · prestige buildings, which take a site and bring a recipe too · a Jopenbier tile lying on the next site · how often a cellar is full, free Gruit too · its place in the cellar line, after the buildings and before the pilot · the price printed above the last cask · four piles of seven, one always strong · copies of each · the next pile when one runs out · which beers are ready · the Great cellar's goal · 4 players |
| **Prestige: goals, one each, count** | home sites · far cities, which need one · goods · filling Ships · Guildhall and leading a line |
| **What filling a Ship gives** | who will open a Ship · turn order with 2 players · part-full Ships · game length · the last berth printed on the Ship card · the charter tokens, which stand in for a charter that goes back · the Long quay, which counts both |
| **A Ship that leaves part full** | dice coming home · taphouses on their side · the Ship track · Keut and Gose, which already paid |
| **One beer a visit to Brew** | trips to Brew · goods · dice and cellar room · how often a cellar is full · game length |
| **Moving only to a space beside yours** | which two spaces follow each one, `BESIDE` · turns where neither has a useful action: a full port, nothing to build · where a Ship is docked, since its loader must stand there next · Brew to the Cellar, two turns · the guided opening |
| **Two choices a turn** | any effect that adds a decision outside the Cellar · a slot with a building and a Ship, which gives one of them · bonuses, the only extras: beer tricks, a filled Ship, a recipe for building at home |
| **The player aid** | one set of words, `AID` in `rules-data.js`, drawn by `play.html` and `print.html`. It restates any rule about docking, building, loading, leading, Ships leaving and the score |
| **The Jopenbier** | the tiles on show, one more than the players · the age it is loaded at, and time enough to reach it · filling a Ship with it, which draws 3 · its place in the cellar line, after the buildings · the next home site, which a building then covers: sites, their costs, recipes, prestige · the feast tiles · each bonus beside the building that does the same (Granary, Hop yard, Cold cellar, Weigh house, Malt kiln) · `JOPEN` in `rules-data.js` |
| **A beer** | its tile, its recipe card, the rulebook table · its step · `STEPV` and `weight` in `ai.js` |
| **A basic building** | its line's stack · both sides · the Wharf slot it covers · `tileMoves` and `useTile` in `engine.js` |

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

- Every printed good can be covered. Harbor cargo still pays, and if the port is full the Cellar moves the pilot until a Ship leaves.
- All 6 dice can be in casks. They come home when a Ship sails or leaves, when a Market hall serves, and a Jopenbier's die comes home with its Ship like any other.
- A cellar can fill with beer too young for any taphouse you can still open (three Gruit, once every near town is past its first taphouse). Load them only to fill berths, or serve them at a Market hall.
- The deck can run out. The charter still sails.
