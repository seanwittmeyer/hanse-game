// Brew, the merchant brewers of the Hanse — THE FACTS. Every number, cost and printed line of the game, in one
// place: the engine, the AI, the pages and the card faces all read this file. Change a value here and
// every surface follows; plan/SYSTEMS.md says what else each value touches.
(function(root){
'use strict';
const DIALS={
  // --- each player ---
  dice:4,                    // casks a player can have at once: in the cellar, aboard Ships and waiting in towns
  cellar:3,                  // cask spaces in the cellar
  offices:15,                // taphouse pieces
  startGrain:3,startHops:1,
  startRecipes:['gruit','hopped'],
  startAge:2,                // the age points every cellar line starts with: spread over dice, none past its beer's ready age (max)
  topDie:6,                  // an increase works on any die in the cellar, ready or not, up to this
  startPick:2,               // building tiles dealt to each player; one is built on the first home site, free
  // --- the wharf ---
  grainSlot:2,               // grain taken at a grain slot
  hopsSlot:2,                // hops bought at a hops slot
  hopPrice:[1,1,2,3,3],      // grain, by the number of Ships docked now (0, 1, 2, 3, 4)
  // --- ships ---
  track:{2:5,3:8,4:12},     // Ships that sail full before the end; then finish the round and play one more
  portRoom:{2:2,3:3,4:3},
  pilotSteps:{2:2,3:1,4:1},
  show:2,                    // Ships face up
  failGrain:2,               // the minor benefit: grain for each cask on a Ship that left part full
  charterBerths:2,firstShip:0,firstPilot:4,
  // --- buildings ---
  siteCost:[[0,0],[2,1],[3,2]],   // grain, hops: the three home sites, left to right; the first holds the starting building
  wharfCost:[3,1],
  againCost:2,               // grain, to build a second time on one visit
  homePts:1,wharfPts:3,prestigePts:5,
  prestigeEach:1,            // prestige buildings a player may own
  stackDeal:3,               // basic buildings dealt to each trade line's stack; its line buildings lie under them
  buildDraw:2,               // buildings drawn from a stack, to take 1
  lineHops:1,linePts:1,    // what a line building gives beyond the basic one
  prestigeDeal:n=>Math.min(5,n+1),
  // --- taphouses ---
  officePts:1,midPts:3,farPts:5,
  leadAt:3,leadPts:3,
  recipeRow:4,               // recipes in play at a time, any mix; an empty pile is replaced by the next one waiting
  cellarRecipe:[2,1],        // grain, hops: a recipe, bought on a Cellar visit while every cellar space is filled
  recipeCopies:n=>Math.max(2,n-1),
  feast:[9,6,4,2],          // what a building raised over a Jopenbier tile earns, best first
  jopenAge:4,                // the age a Jopenbier must reach to be loaded
  jopenPts:2,                // points from the tile that gives points
  jopenShow:n=>n+1           // Jopenbier tiles laid out, bonus side up
};
const LINES={
  london:{nm:'London',c:'#b39259',towns:['kampen','bruges','london'],show:'hops grain-minus1',power:'Hops cost you 1 grain less, never below 1',icon:'hops'},
  bergen:{nm:'Bergen',c:'#3f8074',towns:['ribe','bergen'],show:'station-harbor > goods-plus1',power:'Take 1 more good when you bring in a Ship',icon:'goods'},
  riga:{nm:'Riga',c:'#97567f',towns:['rostock','danzig','riga'],show:'slot > grain-plus1',power:'Take 1 more grain at a grain slot',icon:'grain'},
  novgorod:{nm:'Novgorod',c:'#a8502e',towns:['luebeck','visby','novgorod'],show:'draw-building +1',power:'Draw 1 more building',icon:'building'}
};
// cost: grain and hops to open a taphouse there · gift: what opening one brings, a building of the line or a recipe
const TOWNS={
  kampen:{nm:'Kampen',kind:'near',cost:[1,1],gift:'recipe'},ribe:{nm:'Ribe',kind:'near',cost:[2,0],gift:'building'},
  rostock:{nm:'Rostock',kind:'near',cost:[3,0],gift:'building'},luebeck:{nm:'Lübeck',kind:'near',cost:[0,1],gift:'recipe'},
  bruges:{nm:'Bruges',kind:'middle',cost:[2,2],gift:'building'},danzig:{nm:'Danzig',kind:'middle',cost:[4,0],gift:'recipe'},visby:{nm:'Visby',kind:'middle',cost:[3,1],gift:'building'},
  london:{nm:'London',kind:'far',cost:[3,3],gift:'building'},bergen:{nm:'Bergen',kind:'far',cost:[5,1],gift:'building'},
  riga:{nm:'Riga',kind:'far',cost:[6,0],gift:'building'},novgorod:{nm:'Novgorod',kind:'far',cost:[4,2],gift:'building'}
};
const AGES={near:[1,2,3],middle:[3,4,5],far:[5]};   // the age each row of taphouse spaces asks
const SPOTS={near:[4,3,2],middle:[3,2,1],far:[2]};  // how many taphouses each row holds, one a player
// step: house (from the start) · town (learned) · strong (learned, after a town beer) · master (after a strong beer)
const BEERS={
  gruit:    {nm:'Gruit',step:'house',g:1,h:0,start:1,max:1},
  hopped:   {nm:'Hopped',step:'house',g:1,h:1,start:1,max:2},
  broyhan:  {nm:'Broyhan',step:'town',g:1,h:2,start:2,max:3,on:'brew',tk:'another die +1',show:'station-brew > die-plus1'},
  keut:     {nm:'Keut',step:'town',g:2,h:1,start:1,max:3,on:'load',tk:'Gain 2 grain',show:'bonus-load > grain-2'},
  gose:     {nm:'Gose',step:'town',g:2,h:0,start:1,max:3,on:'load',tk:'Gain 1 hop',show:'bonus-load > hops-1'},
  duckstein:{nm:'Duckstein',step:'town',g:1,h:1,start:1,max:2,on:'load',tk:'counts 1 older',show:'bonus-load > die-plus1'},
  zerbster: {nm:'Zerbster',step:'strong',g:0,h:3,start:1,max:5,on:'load',tk:'Brew a free Gruit',show:'bonus-load > gruit'},
  mumme:    {nm:'Mumme',step:'strong',g:1,h:3,start:1,max:5,on:'load',tk:'Load 1 more here',show:'bonus-load > bonus-load'},
  bock:     {nm:'Bock',step:'strong',g:2,h:3,start:3,max:5},
  jopenbier:{nm:'Jopenbier',step:'master',g:3,h:3,start:1,max:6,on:'load',tk:'its bonus, now and on each Cellar visit'}
};
// the Jopenbier tiles: each has its own bonus, given as it is loaded, and again on every Cellar visit while the tile lies on a home site
const JOPEN={
  grain:{nm:'Gain 3 grain',show:'grain-3'},
  hops: {nm:'Gain 2 hops',show:'hops-2'},
  age:  {nm:'one die +2',show:'die-plus2'},
  star: {nm:'Score 2 points',show:'star-2'},
  load: {nm:'Load 1 on any Ship',show:'bonus-load kontor'},
  gruit:{nm:'Brew a free Gruit',show:'station-brew > gruit'}
};
// the basic buildings belong to no line; `line` here is the line of the line building made from each one below. One tile, two sides: A stands on the wharf for everyone, B joins your own cellar line.
// shows: what the face prints, in icons. > is the arrow, what sets it off or costs on its left; b where the home side differs
const TILES={
  hopyard:   {nm:'Hop yard',line:'london',A:'Gain 2 hops',B:'Gain 1 hop',a:'hops-2',b:'hops-1'},
  chandlery: {nm:'Chandlery',line:'london',A:'pay 1 grain: 2 hops',B:'pay 1 grain: 2 hops',a:'grain-1 > hops-2'},
  tavern:    {nm:'Market hall',line:'london',A:'serve a cask: 2 grain, 2 hops',B:'serve a cask: 1 grain, 1 hop',a:'serve > grain-2 hops-2',b:'serve > grain-1 hops-1'},
  weigh:     {nm:'Weigh house',line:'bergen',A:'Load 1 on any Ship',B:'Load 1 on any Ship',a:'bonus-load kontor'},
  pilothouse:{nm:'Pilot house',line:'bergen',A:'the pilot moves 1',B:'the pilot moves 1',a:'move-pilot'},
  shipyard:  {nm:'Shipyard',line:'bergen',A:'dock the charter',B:'dock the charter',a:'ship kontor'},
  granary:   {nm:'Granary',line:'riga',A:'Gain 3 grain',B:'Gain 1 grain',a:'grain-3',b:'grain-1'},
  exchange:  {nm:'Exchange',line:'riga',A:'swap 2 grain and 2 hops',B:'swap 2 grain and 2 hops',a:'grain-2 <> hops-2'},
  racking:   {nm:'Racking house',line:'riga',A:'one die −1, another +2',B:'one die −1, another +2',a:'die-minus1 die-plus2'},
  kiln:      {nm:'Malt kiln',line:'novgorod',A:'Brew a free Gruit',B:'Brew a free Gruit',a:'station-brew > gruit'},
  cold:      {nm:'Cold cellar',line:'novgorod',A:'one die +1',B:'one die +1',a:'die-plus1'},
  guild:     {nm:'Guild house',line:'novgorod',A:'Gain 1 grain and 1 hop',B:'Gain 1 grain or 1 hop',a:'grain-1 hops-1',b:'goods-1'}
};
// the line buildings: one of each basic building, with a hop and a point more. Only these belong to a trade line and lift its taphouses; on the wharf one may stand over a basic building
for(const k of Object.keys(TILES)){const t=TILES[k],b=x=>x&&x+' hops-'+DIALS.lineHops;
  TILES[k+'2']=Object.assign({},t,{base:k,nm:LINES[t.line].nm+' '+t.nm.toLowerCase(),A:t.A+', and 1 hop',B:t.B+', and 1 hop',a:b(t.a),b:b(t.b)});delete t.line;}
// the one line printed under each building's icons: [basic on the wharf, basic at home, line on the wharf, line at home]
const SAYS={
  hopyard:['Gain 2 hops.','Gain 1 hop.','Gain 3 hops in total.','Gain 2 hops in total.'],
  chandlery:['Pay 1 grain to gain 2 hops.','Pay 1 grain to gain 2 hops.','Pay 1 grain for 2 hops. Gain 1 hop.','Pay 1 grain for 2 hops. Gain 1 hop.'],
  tavern:['Serve a cask for 2 grain and 2 hops.','Serve a cask for 1 grain and 1 hop.','Serve a cask for goods. Gain 1 hop.','Serve a cask for goods. Gain 1 hop.'],
  weigh:['Load a cask on any Ship.','Load a cask on any Ship.','Load a cask on any Ship. Gain 1 hop.','Load a cask on any Ship. Gain 1 hop.'],
  pilothouse:['Move the pilot 1 slot.','Move the pilot 1 slot.','Move the pilot 1 slot. Gain 1 hop.','Move the pilot 1 slot. Gain 1 hop.'],
  shipyard:['Dock the charter for any free line.','Dock the charter for any free line.','Dock the charter. Gain 1 hop.','Dock the charter. Gain 1 hop.'],
  granary:['Gain 3 grain.','Gain 1 grain.','Gain 3 grain and 1 hop.','Gain 1 grain and 1 hop.'],
  exchange:['Swap 2 grain and 2 hops, either way.','Swap 2 grain and 2 hops, either way.','Swap 2 grain and 2 hops. Gain 1 hop.','Swap 2 grain and 2 hops. Gain 1 hop.'],
  racking:['Decrease one die, increase another.','Decrease one die, increase another.','Change two dice. Gain 1 hop.','Change two dice. Gain 1 hop.'],
  kiln:['Brew a free Gruit.','Brew a free Gruit.','Brew a free Gruit. Gain 1 hop.','Brew a free Gruit. Gain 1 hop.'],
  cold:['Increase one die by 1.','Increase one die by 1.','Increase one die by 1. Gain 1 hop.','Increase one die by 1. Gain 1 hop.'],
  guild:['Gain 1 grain and 1 hop.','Gain 1 grain or 1 hop.','Gain 1 grain and 2 hops.','Gain 1 grain or hop, and 1 more hop.'],
  guildhall:'Later taphouses in a town ask 1 less.',
  counting:'2 hops always cost you 1 grain.',
  great:'Your beers start 1 older.',
  overseas:'Skip a middle town to its far city.',
  quay:'Gain 3 grain when you fill a Ship.'
};
const PRESTIGE={
  guildhall:{nm:'Guildhall',need:'4 taphouses on one line',power:'later taphouses in a town ask 1 less',goal:'house-line',show:'taphouse taphouse > die-minus1'},
  counting: {nm:'Counting house',need:'a taphouse on all 4 lines',power:'hops always cost you 1 grain',goal:'house-lines',show:'grain-1 > hops-2'},
  great:    {nm:'Great cellar',need:'a cask aged 3',power:'your beers start 1 older',goal:'cask die-3',show:'station-brew > die-plus1'},
  overseas: {nm:'Overseas hall',need:'a taphouse in a middle town',power:'skip a middle town to its far city',goal:'house-middle',show:'house-skip'},
  quay:     {nm:'Long quay',need:'3 Ships filled',power:'Gain 3 grain when you fill a Ship',goal:'sail-3',show:'sail > grain-3'}
};
// berths, grain, hops, copies on each trade line (London · Bergen · Riga · Novgorod): six a line, 24 in all
const SHIPS=[[2,3,0,[2,2,1,1]],[2,0,2,[1,1,2,2]],[3,5,0,[1,1,2,2]],[3,0,3,[2,2,1,1]]];
// the four spaces and the eight slots, clockwise from the top left: which space a slot flanks, what it prints
const SPACES=['brew','harbor','build','cellar'];
// the 2 by 2 of the Wharf: a worker steps to a space beside its own, never to the one across the corner
const BESIDE={brew:['harbor','build'],harbor:['brew','cellar'],build:['brew','cellar'],cellar:['harbor','build']};
const SPACE_NM={brew:'Brew',harbor:'Harbor',build:'Build',cellar:'Cellar'};
const SLOTS=[{sp:'brew',good:'grain'},{sp:'harbor',good:'grain'},{sp:'harbor',good:'hops'},{sp:'cellar',good:'hops'},
  {sp:'cellar',good:'grain'},{sp:'build',good:'hops'},{sp:'build',good:'grain'},{sp:'brew',good:'hops'}];
// what an open slot prints, in icons like the buildings: grain is a gain, hops are bought. The ? is the hop price, which the panel in the corner of the board shows
const SLOT_SHOW={grain:'grain-'+DIALS.grainSlot,hops:'grain-q > hops-'+DIALS.hopsSlot};
// how every game opens: who you are, what you build, how you win
const STORY='Hamburg, about 1350. You are a <b>merchant brewer</b>, and <b>hops</b> have changed your trade: the old gruit beer spoils close to home, but hopped beer keeps, and towns across the sea are asking for it. Send it out on Ships you share with your rivals, and open taphouses from London to Novgorod. In Hamburg, raise the buildings that make those taphouses worth more. When enough Ships have sailed full, the greatest trading house, with the most points, wins.';
// the player aid, for the app and the printed card: [icon, action, conditions, cost, benefit]. An empty cell stays empty; what every row shares is said once in `notes`; what a piece prints is left out
const AID={turn:'On your turn, move your worker to a space beside its own. Take the action there, and then use one of its two slots.',
 cols:['Conditions','Cost','Benefit'],
 parts:[
  ['On your space',[
   ['ship','Bring in a Ship','Each line may have one Ship docked. The port holds '+DIALS.portRoom[3]+' Ships, or '+DIALS.portRoom[2]+' with two players.','','Take its cargo and dock it.'],
   ['taphouse','Open a taphouse','Your die waits in the town.','Pay the town’s price.','Take your die back, place a taphouse there and take the town’s reward.'],
   ['building-2','Build on the Wharf','You have an open taphouse on the line of that stack.','Pay the cost on the Build space.','Score its points. A line building also makes every taphouse on its line worth 1 point more.'],
   ['hammer','Build at home','You have an open taphouse on the line of that stack.','Pay the cost on the home site.','Learn a recipe. The building works each time you visit the Cellar.'],
   ['crown','Build prestige','You have met its goal. You may raise only one.','Pay for the Wharf or for the home site.','At home, its power is yours and you learn a recipe. On the Wharf, everyone has its power. Whoever has one can reach far cities.'],
   ['hammer','Build a second time','You have just built.','Pay '+DIALS.againCost+' more grain.','Open another taphouse or raise another building.'],
   ['cellar','Visit the Cellar','','','Work through your board from left to right.'],
   ['learn','Learn at the Cellar','You have '+DIALS.cellar+' casks.','Pay the cost above the third cask.','Learn a recipe.']]],
  ['On one of its two slots',[
   ['building-2','Use the building','','','Gain the grain or buy the hops of the slot, and then use the building, whoever raised it.'],
   ['package-plus','Load a cask','The beer is ready, and as old as the row asks.','','Put its tile on the Ship. Set the die on the ring of the next town on that line, or of a town where you already have a taphouse.']]],
  ['Your Jopenbier',[
   ['beer','Brew it','You have a strong beer recipe. You may brew only one.','','Choose one of the Jopenbier tiles on show.'],
   ['quality-6','Load it','It has reached age '+DIALS.jopenAge+'.','','Use its bonus. Then turn its tile over onto your next empty home site, where the bonus works each time you visit the Cellar.'],
   ['feast','Build over its tile','','','Take the best feast tile left.']]],
  ['When a Ship leaves',[
   ['sail','It is full','','','Each die on a ring moves into its town, in the lowest row that is free to its owner, and waits there. If two want the same space, whoever filled the Ship chooses which goes first.'],
   ['sent-off','The pilot sent it off','','You lose your casks aboard.','Take '+DIALS.failGrain+' grain for each one.']]],
  ['At the end',[
   ['taphouse','Each open taphouse','','','Score '+DIALS.officePts+' point in a near town, '+DIALS.midPts+' in a middle town or '+DIALS.farPts+' in a far city, and 1 more for each line building of its line on the Wharf.'],
   ['star','You lead a line','You were the first with '+DIALS.leadAt+' open taphouses there, or you passed the leader.','','Score '+DIALS.leadPts+' points. The token’s power is yours while you hold it.']]]],
 notes:[
  'To raise a building, draw the top '+DIALS.buildDraw+' of one stack, raise 1 and put the other at the bottom. A building that a town gives you costs nothing.',
  'A line building may stand over a basic one on the Wharf. A prestige building may stand over either. Nothing is built over at home.',
  'Age points go on any dice in your cellar, but none past its ready age. An increase works on any die there, past ready too, up to '+DIALS.topDie+'.',
  'You have '+DIALS.dice+' dice. A die is busy in your cellar, aboard a Ship or in a town until you open its taphouse.',
  'You may have one taphouse or die in each row of a town. Take the lowest row that is free to you.',
  'You must know a town beer before you learn a strong one.',
  'Keep each Ship that you fill, and put any other Ship that leaves under the stack. When the Ship piece reaches the end of its track, finish the round and play one more. More open taphouses break a tie.']};
const D={STORY,AID,DIALS,LINES,TOWNS,AGES,SPOTS,BEERS,JOPEN,TILES,SAYS,PRESTIGE,SHIPS,SPACES,BESIDE,SPACE_NM,SLOTS,SLOT_SHOW,
  LN:Object.keys(LINES),BN:Object.keys(BEERS),lineOf:{}};
D.LN.forEach(l=>LINES[l].towns.forEach(t=>{D.lineOf[t]=l;TOWNS[t].line=l;TOWNS[t].i=LINES[l].towns.indexOf(t);}));
if(typeof module!=='undefined'&&module.exports)module.exports=D;else root.MBD=D;
})(typeof self!=='undefined'?self:this);
