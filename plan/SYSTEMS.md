# The systems, and what each one touches

*Read this before changing any rule, cost, count or tile. The game is one coupled system: find your change on the left, then check everything on the right. The values live in `rules-data.js`; the rules in `RULES.md`.*

## The loop

Goods (slots, cargo) → **Brew** → **Cellar** ages → **Load** (a slot) → a full Ship **sails** → **offices** open, a building is won → **Build** on the Wharf (line value for everyone, a slot effect) or at home (your cellar line) → better goods, ageing and loading. The Ship track is the clock.

## Change this, check that

| Change | Check |
|---|---|
| **Costs in grain and hops** (beer, sites, wharf) | goods in slots · Ship cargo · the hop price · Granary, Hop yard, Exchange, Chandlery, Guild house · the Riga and London powers · prestige buildings, which pay the same site costs |
| **The hop price** (Ships docked) | room in the port · Harbor · the charter and Shipyard · the pilot · every strong beer · sites 2 and 3 · Counting house · London |
| **Room in the port, pilot steps** | how long a Ship waits · part-full Ships · the hop price · who can load · an all-covered Wharf, where the pilot is what frees the port |
| **Ships that end the game** | the deck (5 players use up to 22 of 24) · line stacks · turns · whether Jopenbier can age in time · Ship track on the map |
| **Berths and cargo** | the share of solo Ships · goods income · the 2-player deck, which leaves out the 3-berth Ships |
| **The Cellar runs the line** | Age 2 · the order of home buildings · every home effect · the pilot · why anyone visits the Cellar |
| **Line value** | who builds on whose line · line stacks · town and far city points · what each slot stops printing · the AI's `officeWorth` |
| **Points for a building** | Wharf against home. If home pays as much, almost nobody builds on the Wharf and line value fades |
| **Office ages** | beer limits · Duckstein, Great cellar, Guildhall · the use of Age 2 and Cold cellar |
| **The recipe choice** | copies of each recipe · which beers are ready · Guild house · 5 players · first offices |
| **Prestige: goals, one each, count** | home sites · far cities, which need one · goods · filling Ships · Guildhall and leading a line |
| **A Ship that leaves part full** | dice coming home · offices on their side · recipes under casks · the Ship track · Keut and Gose, which already paid |
| **Brew two of the same** | trips to Brew · goods · dice and cellar room · game length. One switch: `brewTwo` |
| **A beer** | its tile, its recipe card, the aid, the rulebook table · its step · `STEPV` and `weight` in `ai.js` |
| **A basic building** | its line's stack · both sides · no two the same · the Wharf slot it covers · `tileMoves` and `useTile` in `engine.js` |

## Where each fact is stated

| Fact | Follows `rules-data.js` by itself | Must be edited by hand |
|---|---|---|
| Costs, counts, ages, points | `play.html` · `print.html` · `components.js` · `engine.js` · `ai.js` | `RULES.md` · `COMPONENTS.md` · `rulebook.html` · `playtests/verify.js` |
| A building's or beer's effect | the printed line on the face | `engine.js` (what it does) · `RULES.md` · `rulebook.html` · `ai.js` (its weight) |
| A word on a component | | `STYLE.md` first, then every surface |

## No way to lock the game

- Every printed good can be covered. Harbor cargo still pays, and if the port is full the Cellar moves the pilot until a Ship leaves.
- All 6 dice can be in casks. They come home when a Ship sails or leaves, when a Tavern serves, or at the feast.
- A cellar can fill with beer too young for any office you can still open (three Gruit, once every near town is past its first office). Load them only to fill berths, or serve them at a Tavern.
- The deck can run out. The charter still sails.
