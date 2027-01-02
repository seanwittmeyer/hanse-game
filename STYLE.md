# Brew: Term Registry & Style

**This file is rank 1.** Every word printed on a component comes from this registry; the
house style guide (§G) governs sentence shape. Rules: `RULES.md`. Code identifiers are not
player-facing and keep their names; only printed and rendered copy is governed here. The
v8 registry is `archive/v8/STYLE.md`; older ones are in `archive/records/STYLE-pre-v8.md`.

## §1. Nouns

| Term | Definition | Icon | Plural · caps | Banned |
|---|---|---|---|---|
| the title | ***Brew***, subtitle *The Merchant Brewers of the Hanse* | | | ~~Merchant Brewer of the Hanse~~, ~~Brewhouses of the Hanse~~ |
| the board | the one main board: the Wharf on the left, the trade map on the right | | · no | |
| player | you, the person at a seat | | players · no | house |
| the Wharf | the shared core: 4 spaces ringed by 8 slots | wharf | · yes | |
| space | one of the 4 action spaces (Brew · Harbor · Build · Cellar); each prints one action | station-* · build | spaces · no | station, cell |
| slot | one of the 8 places around the Wharf, two beside each space: a printed good to gain or to buy, a building, a docked Ship | | slots · no | |
| Hamburg | the home port, where the Wharf stands | | · yes | |
| the trade map | the right half of the board: Hamburg and the four lines | | · no | sea board |
| line | one of the four trade lines: London · Bergen · Riga · Novgorod | kontor-* | lines · no | lane, route |
| town | a place on a line where taphouses open; **near** is the first, **middle** the second | | towns · no | port |
| far city | the end of a line | kontor-* | far cities · no | Kontor, destination |
| taphouse | your piece in a town, **open** once you have paid for it at Build. It never lies on its side. Only an open one scores, leads and lets you go further | `taphouse` | taphouses · no | office, shop (one letter from Ship), floor, post, branch |
| row | the taphouse spaces of a town that ask the same age; one taphouse a row for each player | die-N | rows · no | tier |
| waiting die | your die in a town, from the moment its Ship sails full until you open the taphouse there | die-N | waiting dice · no | landed cask |
| price · reward | what a town asks when you open a taphouse there, and what it gives: a building of its line or a recipe | | · no | fee, bonus |
| taphouse space | one house-shaped place in a row; a waiting die fills it too | | taphouse spaces · no | slot |
| line value | what each open taphouse on a line scores from the Wharf: 2★ for each line building of that line there | | · no | multiplier |
| line token | the token of the player who leads a line, 3★ and a power | presence | line tokens · no | majority |
| player board | 3 cellar spaces and the cellar line, in two layers | | · no | mat |
| starting building | one of the 8 basic buildings dealt at setup: one stands on your first home site, and 3 that nobody kept stand on the Wharf | building | · no | hand |
| the cellar | the 3 spaces where your casks age | cask | · no | vessel, tray |
| the cellar line | Age 2, your home buildings, then the pilot: run left to right at the Cellar | `station-cellar` | · no | engine, tableau |
| home site | one of the 3 places for buildings in your cellar line; raising one on the 2nd or 3rd earns a recipe | | home sites · no | seat |
| cask | a brewed beer: a die on a beer tile | cask | casks · no | |
| age | the number on a cask's die | die-N | · no | quality |
| house beer · town beer · strong beer | the three steps of the craft | | beers · no | export, Q1 |
| Jopenbier | the masterpiece, one a player | | · yes | |
| Jopenbier tile | its beer tile, one of six: the beer on the front, its bonus on the back. "Turn over" moves it home | | · yes | reward, token |
| trick | what a beer does as you brew or load it | | tricks · no | bonus, perk |
| recipe | the card that lets you brew a beer; four are in play, each a **pile** of copies | recipe | recipes · no | licence |
| Ship | a shared tile bound for one line, with 2 or 3 berths | ship | Ships · yes | hull, boat |
| berth | one cask space on a Ship | | berths · no | |
| cargo | the goods you take when you bring in a Ship | goods | · no | |
| the charter | the one Ship that sails any line: 2 berths, no cargo | | · no | wild Ship |
| the port | all docked Ships together | | · no | harbor (lower case) |
| the hop price | the number of Ships docked now, at least 1, at most 3 grain | `grain-q` | · no | market |
| first player marker | the tankard that stays all game with the player who goes first | `first-player` | · no | start token |
| the pilot | the pawn that walks the slots and sends Ships away; its icon with an arrow means *the pilot steps* | `pilot` · `move-pilot` | · no | timer |
| the Ship stack | the face-down Ships; one that leaves before it is full goes back under it | | · no | deck |
| the Ship track | the spaces on the jetty, where the **Ship piece** counts the Ships that sail full; its end brings the last round and one more. The cog with an arrow means *move it one space forward* | `ship-piece` · `move-ship` | · no | round track |
| basic building | a two-sided tile that belongs to no line: wharf side, home side | building | basic buildings · no | Venture, Work |
| line building | the better twin of a basic building, in one line's colour and with its shield: 1 hop and 1★ more, and on the Wharf it lifts its line. To buy one you need 2 open taphouses on its line, which its Wharf side shows under the cost; a town’s reward asks for none. It lies under the basic ones in its stack and may stand over one on the Wharf. It prints the same name as its basic twin; the colour and the shield say the line. Where a text has to tell the two apart, it names the line: *Riga granary* | building | line buildings · no | medium, brick, level 2 |
| prestige building | a one-sided tile with a goal and a power, 5★; at home for its owner, on the Wharf for everyone | hall | prestige buildings · no | level 2 |
| stack | the buildings beside a far city, 3 basic ones over that line's 3 line buildings, the top one **face up** | | stacks · no | hand, deck |
| feast tile | what a building raised over a Jopenbier tile earns: 9 · 6 · 4 · 2★ | | feast tiles · no | |
| goods | grain and hops together | goods, grain, hops | · no | resources, money |
| ★ | the scoring unit, the glyph on every surface | star, star-N | | VP, stars (text) |

The names of the beers, towns, basic buildings and prestige buildings are the ones in `RULES.md` §3, §4 and §6. Building names take one capital: *Weigh house*.

## §2. Verbs (locked: no synonyms in printed copy)

| Verb | Means | Banned |
|---|---|---|
| **move** | take your worker to **any other** space; the pilot moves too | walk |
| **gain / pay** | goods in and out: *Gain 2 grain*, *pay 1 grain: 2 hops* | source, collect, spend |
| **swap** | goods for goods, at the Exchange | trade |
| **brew** | pay a beer's cost and set a die on its tile. Prints **Brew** | make |
| **age** | spread age points across your dice, none past ready. Prints **Age 2**. Not the same as **increase**, which prints **+1** or **+2** | mature |
| **run** | work through your cellar line, left to right | activate |
| **bring in** | take a Ship at the Harbor and dock it | commission, buy a ship |
| **dock** | stand a Ship at a slot; several Ships of a line may be docked | place (for Ships) |
| **load** | put a ready beer's tile, with its die, on the lowest free berth. Prints **Load 1** | embark |
| **land** | as its Ship sails full, a die goes from the Ship into a town its owner chooses and waits there: a die over a town square (`land-die`) | deliver, arrive |
| **open** | at Build: pay the town's price, take the die back, stand the taphouse up, take the reward: a hand setting a house down (`open-taphouse`) | convert |
| **build a second time** | pay 2 grain after a Build to open another taphouse or raise a prestige building. It draws no buildings | extra action |
| **sail** | a full Ship goes, and every die aboard lands | depart, deliver |
| **leave** | the pilot reaches a Ship, which goes without opening anything: a lantern aboard a boat (`sent-off`) | fail, sink |
| **raise** | put up a building, at Build or as a town's reward, which is free on the Wharf only. A home site always asks its printed price. The space prints **Build** | construct, win |
| **draw 2, take 1** | draw the top 2 buildings of a stack, raise one, put the other at the bottom: one bright tile over a faded one (`draw-building`) | cycle, refresh, search |
| **fill** | load the last berth | complete |
| **lead** | hold a line's token | dominate |
| **learn** | take a recipe: free for a building raised on home site 2 or 3 or as a town's reward, or for 2 grain 1 hop on a Cellar visit with every cellar space filled. You need to **own** a town recipe for a strong beer | buy |
| **serve** | use up a cask at a Market hall | sell |

**Dice.** An effect on any die **increases** or **decreases** it: *Increase one die by 1*. The designer's distinction: *increase* is for any die and can pass ready; *age* spreads age points across your dice, up to ready. A face-down piece is **revealed**.

**Triggers:** *As you brew it* · *As you load it* · *each time*. Banned in player copy: *whenever*.

**Retired terms, never printed again:** station · Market · Brewhouse · Commission · the must · post · post tile · segment · Kontor (as a building or door) · the quality count · quality die · personal supply · starter post · the warm Gruit · the Bruges Road · cart · the yard · the hall · shelf · specialist · contract · Public Work · the tide · private building · the Flip · the Flight · the dividend · prize · majority pair · hand · win (a building) · Cog · Hulk · wild Ship · and every term retired before v9 (`archive/v8/STYLE.md` §2).

**Arrows.** A small gold ▸ is *then*, or *for that you get*: the steps of the cellar line, a cost and what it earns. A double arrow on a tile is *swap, either way*.

**Every building reads the same way.** The name is top left, after its shield if it has one. What it asks is top right: its cost, with the 2 taphouses of a line building under it, or a prestige building's goal. What it does is bottom left. What it
earns is bottom right, in a frame. A line building takes its line's colour and shield; a basic one takes neither. The gradient stays light enough to see the painting behind the icons.

**Faces in icons.** A building, beer, Ship or token prints its name and icons, and nothing that a common rule already says. The order is: what sets it off, or what
you pay, an arrow, what you get. What sets it off is left out where nothing else could. The lines are `a`, `b`, `goal` and `show` in `rules-data.js`.
**One line under the icons, on buildings only.** Each side of a building says in one short, whole sentence what its icons do (`SAYS` in `rules-data.js`), to teach the icons. It fits on one line
beside the reward frame: 38 characters at most. It adds no rule that the icons leave out.

| Sign | Says |
|---|---|
| the kettle · the crane · Harbor's Ship · the sail | as you brew · as you load · as you bring in a Ship · as you fill a Ship |
| a wooden house | a taphouse: the piece itself. With a number, you need that many on the line |
| 1 · 2 · 3 in the corner of a Ship's berths | the order in which the berths fill, from the bottom up |
| a cask & Ship's sail, in the last berth | this cask fills the Ship, and it sails |
| the market stall | open a taphouse |
| a tapped cask and a tankard | serve a cask |
| a book with a quill and a plus | learn a recipe; the plain book is the recipe itself |
| a roast chicken and a beer | take the best feast tile left |
| a wooden worker with an arrow | move your worker |
| a number on an icon's corner | you gain that much, you pay that much, or you need that many. What is left of a gold arrow is paid. Never a loose number beside an icon |
| a dark pill that says *Pay*, in the app | what you pay when you press that button, always the full price. A pale pill that says *Free* means that this costs something at other times and nothing now. A button without a pill costs no goods |
| a number with a plus or a minus on the corner | it changes another gain, a cost or a die |
| the basket | grain or hops, as you choose |
| four houses on one rail · on four coloured rails | four taphouses on one line · one on every line |
| a house on the middle of three stops · an arc over it | a taphouse in a middle town · skip the middle town |
| the cup | a prestige building, and nothing else. A feast is the chicken and the beer |
| one shield in four stripes | any line |
| a green check beside the number on a cask | the age at which the beer is ready |
| a question mark on an icon's corner | the amount varies |
| an icon in a line of the app's text | the trimmed copy in `art/ui/` (`art/tools/trim.py` makes it), so the drawing fills its height; its middle on the middle of the capitals, one size with or without a number; it never makes the line, pill or button taller |
| a mug with a *Gruit* banner | a Gruit that you brew without paying (`gruit`) |
| a signpost with two boards | use the building in one of the space's two slots, this way or that way (`use-building`). The building alone is only the piece |
| a trade line's shield on a building | it is a line building: on the Wharf it is worth 2★ to every open taphouse on its line. The reward frame prints only the builder's own points |
| a grain on a cream square | a grain slot |
| a grain with a question mark, an arrow, 2 hops | buy 2 hops at the hop price: on every hops slot, and at the head of the hop price panel, which shows the price now |
| a slash · a double arrow on a tile | or · swap, either way |
| a small player figure | the number of players it is for |

**Type.** Pirata One is for titles only: beers on recipe cards, towns, the four spaces. Everything else on a board or a piece is Iowan Old Style, the font of the app and the print kit. Where a computer does not have it, Palatino and then Georgia stand in.

## §3. Canonical orders (every surface, no exceptions)

| Category | Master order |
|---|---|
| Goods | Grain · Hops |
| Spaces | Brew · Harbor · Build · Cellar (reading the 2×2) |
| Lines | London · Bergen · Riga · Novgorod |
| Beers | Gruit · Hopped · Broyhan · Keut · Gose · Duckstein · Zerbster · Mumme · Bock · Jopenbier |
| Basic buildings | by line, then as in `RULES.md` §6 |
| Prestige buildings | Guildhall · Counting house · Great cellar · Overseas hall · Long quay |
| A turn | Move · action · slot |
| Scoring | taphouses (near, middle, far) · line tokens · Wharf buildings · home buildings · prestige · feast |

## §4. The golden rule, and the laws that ride with it

1. **Rules never live in the components** — not the tiles, not the boards, not the app
   interface. Players learn rules from the rulebook and the player aid. **Component copy =
   name + trigger + effect**, nothing else: no lore, no history, no "how this fits". Boards
   carry data and slots, never paragraphs. The app explains a piece only when the
   player asks, one piece at a time: *You need · You pay · You get*, in short whole sentences. It
   never repeats a rule common to all such pieces, and gives no reasons, advice or consequences.
   A prompt says what to do now and nothing else; when
   a reward asks for a choice, it names what earned it. **Why?** in the bar says what caused one thing that happened, and only when asked.
2. **One action, one term.** An action has ONE printed name wherever it appears: the space
   face, a beer's trick, a building's line, the aid, the app. A count rides the name (*Gain 2
   grain · Age 2 · Load 1*); a verb with no count is one of the thing (*Brew · Build*). A new face never prints a second name for a standing action.
3. **Nothing prints in all caps.** An action name is Title Case wherever it names the action;
   a state is sentence case (*empty · waiting · open*); emphasis is **bold**, never capitals; a heading may set small caps by CSS, never
   `text-transform: uppercase`. The same casing on every surface: the rules master, the
   rulebook, the aid, the faces, the app's prompts, buttons and log.
4. **Icons carry the load.** The same icon for the same verb on every surface (`components.js`
   `ICON_ART`; the files in `art/ICONS.md`); a printed face never carries text an icon can say;
   goods numerals ride the goods colours (gold grain / green hops); cost before effect.
5. **A rule with no printed home yet lives in `RULES.md` only.** An in-development system
   stays out of `rulebook.html` until it leaves development.
6. **The rulebook and the components are snapshots:** no version tags, no history, no rulings.

## §5. Deferred copy passes

- Em-dash purge + passive-voice pass over `RULES.md` prose (§G §7 / §9).
- Title-case audit of card titles and type lines.
- "pips" vs "face" kept as two concepts (the number showing vs the side up).

---

# §G. The house style guide (the designer's standard — governs sentence shape)

**Three sources of truth, ranked:** 1. the registry above · 2. this guide · 3. `RULES.md`.
Card text never introduces a rule the rulebook does not contain. The rulebook never uses a
word the registry does not define.

Applied in this repo: §1 first principles (component text is interface; one term, one
meaning; costs before effects; icons carry load; every word costs) · §4 templating (clause
order **[Timing] [Condition] [Cost] [Effect] [Limit] [Duration]**; one effect per line; ":"
after trigger/cost; the trigger-word table; the verb lexicon; "you may" = optional, bare
imperative = mandatory) · §5 numbers (numerals always; number before icon; en-dash ranges;
true minus) · §6 canonical order + the mirror rule · §7 punctuation (serial comma; no em
dashes or semicolons in player copy; bold = registry terms, italic = flavor/reminder) · §13
banned constructions · §14 change control (term freeze before art lock; the seven proofing
passes).

For the complete general standard (localization, accessibility, component caps, QA matrix),
see the designer's style-guide document of 2026-08-02 — adopt-by-reference; any conflict
resolves in the order above.
