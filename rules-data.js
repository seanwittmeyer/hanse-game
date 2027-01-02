// Brew, the merchant brewers of the Hanse — THE FACTS. Every number, cost and printed line of the game, in one
// place: the engine, the AI, the pages and the card faces all read this file. Change a value here and
// every surface follows; plan/SYSTEMS.md says what else each value touches.
(function(root){
'use strict';
// the build: its name on the homepage and in the log, and the key its saved games go under. A change to the rules gets a new one
const VERSION={n:'v10.14',nm:'Familiar Faces',key:'hanse-v1014a',was:'hanse-v1013a'};   // was: the games of this earlier build go on under these rules
const DIALS={
  // --- each player ---
  dice:4,                    // casks a player can have at once: in the cellar, aboard Ships and waiting in towns
  cellar:3,                  // cask spaces in the cellar
  offices:15,                // taphouse pieces
  startGrain:3,startHops:1,
  startRecipes:['gruit','hopped'],
  startBeers:['gruit'],      // brewed before the game begins: each is a die on its tile in the cellar, at the beer's start age
  startSpace:'brew',         // where every worker stands as the game begins, so the first move is to one of the other three
  startAge:2,                // the age points every cellar line starts with: spread over dice, none past its beer's ready age (max)
  topDie:6,                  // an increase works on any die in the cellar, ready or not, up to this
  startPick:2,               // building tiles dealt to each player, from one of each in starters; one is built on the first home site, free
  starters:['hopyard','chandlery','weigh','granary','exchange','kiln','cold','guild'],   // the pool of starting buildings, one tile of each: the players keep one each, and the Wharf draws from the rest
  wharfStart:3,wharfDie:6,   // starting buildings drawn from the rest of that pool to stand on the Wharf, each at the slot a die shows; a taken slot passes it clockwise, and after this number comes 1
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
  charterBerths:2,firstShip:3,firstPilot:4,
  // --- buildings ---
  siteCost:[[0,0],[2,1],[3,2]],   // grain, hops: the three home sites, left to right; the first holds the starting building
  wharfCost:[3,1],
  againCost:2,               // grain, to build a second time on one visit: a taphouse or a prestige building, never a draw
  homePts:1,wharfPts:3,prestigePts:5,
  prestigeEach:1,            // prestige buildings a player may own
  stackDeal:3,               // basic buildings dealt to each trade line's stack; its line buildings lie under them
  buildDraw:2,               // buildings drawn from a stack, to take 1
  lineHops:1,linePts:1,      // what a line building gives beyond the basic one
  lineNeed:2,                // open taphouses on its line to buy a line building; the one a town gives asks for none
  shieldPts:2,               // what each line building on the Wharf adds to every open taphouse on its line
  prestigeDeal:n=>Math.min(5,n+1),
  // --- taphouses ---
  officePts:0,midPts:2,farPts:4,   // what a taphouse scores by itself
  leadAt:3,leadPts:3,
  recipeRow:4,               // recipes in play at a time, any mix; an empty pile is replaced by the next one waiting
  cellarRecipe:[2,1],        // grain, hops: a recipe, bought on a Cellar visit while every cellar space is filled
  recipeCopies:n=>Math.max(2,n-1),
  feast:[9,6,4,2],          // what a building raised over a Jopenbier tile earns, best first
  jopenPts:2,                // points from the tile that gives points
  jopenShow:n=>n+1           // Jopenbier tiles laid out, bonus side up
};
const LINES={
  london:{nm:'London',c:'#b39259',towns:['kampen','bruges','london'],show:'hops grain-minus1',power:'Hops cost you 1 grain less, never below 1',icon:'hops'},
  bergen:{nm:'Bergen',c:'#3f8074',towns:['ribe','bergen'],show:'station-harbor > goods-plus1',power:'Take 1 more good when you bring in a Ship',icon:'goods'},
  riga:{nm:'Riga',c:'#97567f',towns:['rostock','danzig','riga'],show:'slot > grain-plus1',power:'Take 1 more grain at a grain slot',icon:'grain'},
  novgorod:{nm:'Novgorod',c:'#a8502e',towns:['luebeck','visby','novgorod'],show:'draw-building +1',power:'Draw 1 more building each time you draw',icon:'building'}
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
  duckstein:{nm:'Duckstein',step:'town',g:1,h:1,start:1,max:2,on:'load',tk:'Increase its die by 1',show:'bonus-load > die-plus1'},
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
// the line buildings: one of each basic building, with a hop and a point more. Only these belong to a trade line and lift its taphouses, and only they ask for taphouses there; on the wharf one may stand over a basic building
for(const k of Object.keys(TILES)){const t=TILES[k],b=x=>x&&x+' hops-'+DIALS.lineHops;
  TILES[k+'2']=Object.assign({},t,{base:k,nm:LINES[t.line].nm+' '+t.nm.toLowerCase(),A:t.A+', and 1 hop',B:t.B+', and 1 hop',a:b(t.a),b:b(t.b)});delete t.line;}
// the one line printed under each building's icons: [basic on the wharf, basic at home, line on the wharf, line at home]
const SAYS={
  hopyard:['Gain 2 hops.','Gain 1 hop.','Gain 3 hops in total.','Gain 2 hops in total.'],
  chandlery:['Pay 1 grain to gain 2 hops.','Pay 1 grain to gain 2 hops.','Pay 1 grain for 2 hops. Gain 1 hop.','Pay 1 grain for 2 hops. Gain 1 hop.'],
  tavern:['Serve a cask for 2 grain and 2 hops.','Serve a cask for 1 grain and 1 hop.','Serve a cask for goods. Gain 1 hop.','Serve a cask for goods. Gain 1 hop.'],
  weigh:['Load a cask on any Ship.','Load a cask on any Ship.','Load a cask on any Ship. Gain 1 hop.','Load a cask on any Ship. Gain 1 hop.'],
  pilothouse:['Move the pilot 1 slot.','Move the pilot 1 slot.','Move the pilot 1 slot. Gain 1 hop.','Move the pilot 1 slot. Gain 1 hop.'],
  shipyard:['Dock the charter for any line.','Dock the charter for any line.','Dock the charter. Gain 1 hop.','Dock the charter. Gain 1 hop.'],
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
// the four spaces and the eight slots, clockwise from the top left: which space a slot flanks, what it prints. SLOT_NO is the number on the board: Harbor 1 and 2, Cellar 3 and 4, Build 5 and 6, Brew 7 and 8
const SPACES=['brew','harbor','build','cellar'];
const SPACE_NM={brew:'Brew',harbor:'Harbor',build:'Build',cellar:'Cellar'};
const SLOTS=[{sp:'brew',good:'grain'},{sp:'harbor',good:'grain'},{sp:'harbor',good:'hops'},{sp:'cellar',good:'hops'},
  {sp:'cellar',good:'grain'},{sp:'build',good:'hops'},{sp:'build',good:'grain'},{sp:'brew',good:'hops'}];
const SLOT_NO=i=>i||8;
// what an open slot prints, in icons like the buildings: grain is a gain, hops are bought. The ? is the hop price, which the panel in the corner of the board shows
const SLOT_SHOW={grain:'grain-'+DIALS.grainSlot,hops:'grain-q > hops-'+DIALS.hopsSlot};
// how every game opens: who you are, what you build, how you win
const STORY='Hamburg, about 1350. You are a <b>merchant brewer</b>, and <b>hops</b> have changed your trade: the old gruit beer spoils close to home, but hopped beer keeps, and towns across the sea are asking for it. Send it out on Ships you share with your rivals, and open taphouses from London to Novgorod. In Hamburg, raise the buildings that make those taphouses worth more. When enough Ships have sailed full, the greatest trading house, with the most points, wins.';
// the player aid, for the app and the printed card. A section has a title, an icon and one or more of: steps [lead, rest] · path [icon, name] with a note ·
// rows [icon, name, line] · table. `box` is the frame of things easily forgotten, and `key` the icons, which only the printed back carries. What a piece prints in words or numbers is left out
const AID=(()=>{const d=DIALS,st=n=>n+'★';return {
 front:[
  {t:'Your Turn',ic:'list-ordered',steps:[
    ['Move your worker','to any space but the one it is on.'],
    ['Take the action','of that space, if you want to.'],
    ['Use one slot','of the two beside that space, or neither.']]},
  {t:'The Cask',ic:'dices',path:[['flask-conical','Brew'],['hourglass','Age'],['check','Ready'],['package-plus','Load'],['land-die','Land'],['store','Open']],
    note:['You have '+d.dice+' dice.','A die that lands in a town comes home when you open a taphouse there.']},
  {t:'The Four Spaces',ic:'anchor',rows:[
    ['flask-conical','Brew','Pay the cost of a beer whose recipe you have. You need a free die and a free cellar space.'],
    ['ship','Harbor','Take a Ship with its cargo and dock it at a slot without one. The port holds '+d.portRoom[3]+', or '+d.portRoom[2]+' with two players.'],
    ['hammer','Build','Do one of the three things below. Then you may pay '+d.againCost+' grain to open a taphouse or to raise a prestige building.'],
    ['cellar','Cellar','Work along your cellar line from left to right. Only the pilot’s step is required. If you have '+d.cellar+' casks, you may also pay for a recipe.']]},
  {t:'At One of the Two Slots',ic:'use-building',rows:[
    ['building-2','Goods and building','You may gain the grain or buy the hops, and then use the building there, whoever raised it.'],
    ['package-plus','Or load a cask','Put a ready beer, with its die, on the lowest free berth of the Ship there. You choose its town when the Ship sails.']]},
  {t:'At Build',ic:'hammer',rows:[
    ['store','Open a taphouse','Pay the price of a town where your die waits. Swap it for a taphouse and take the reward.'],
    ['building-2','Raise a building','Draw '+d.buildDraw+' on a line where you have an open taphouse, and pay for 1. One with a shield asks for '+d.lineNeed+' taphouses on its line. A town’s reward asks for none and is free on the Wharf, not at home. On the Wharf, it serves everyone. At home, it works on each Cellar visit and brings you a recipe.'],
    ['crown','Raise a prestige building','Meet its goal and pay as for any building. You may raise only one. To reach a far city, you need your own at home or any on the Wharf.']]},
  {t:'When a Ship Leaves',ic:'sail',rows:[
    ['sail','A full Ship sails at once','The dice land in the order they were loaded. You choose the town for your own: the next town along, or one where you have an open taphouse. The die must be as old as the row asks. If no town is possible, take it back.'],
    ['sent-off','The pilot reaches a Ship','No die lands. Take back your dice and gain '+d.failGrain+' grain for each cask you had aboard.']]}],
 back:[
  {t:'The Trade Lines',ic:'kontor',table:{cols:['Line','What its leader gains'],rows:Object.keys(LINES).map(l=>['kontor-'+l,LINES[l].nm,LINES[l].power+'.'])},
    note:['To lead a line,','be the first with '+d.leadAt+' open taphouses there, or have more than its leader. It scores '+st(d.leadPts)+'.']},
  {t:'Your Jopenbier',ic:'quality-6',rows:[
    ['flask-conical','Brew it once','You need a strong beer recipe. Choose one of the Jopenbier tiles on show.'],
    ['package-plus','Load it at '+BEERS.jopenbier.max,'Use the bonus on its tile at once. Then turn the tile over onto your next empty home site, and use the bonus again on each Cellar visit.'],
    ['feast','Build over its tile','Raise a building on that site and take the best feast tile left.']]},
  {t:'End and Score',ic:'star',rows:[
    ['ship-piece','Ship track full','Finish the round and play one more.'],
    ['taphouse','Open taphouses','Each scores '+st(d.shieldPts)+' for every line building of its line on the Wharf. It scores '+st(d.midPts)+' more in a middle town, or '+st(d.farPts)+' more in a far city.'],
    ['building-2','Buildings','They score '+st(d.wharfPts)+' on the Wharf or '+st(d.homePts)+' at home, and '+st(d.linePts)+' more with a line’s shield. Prestige ones score '+st(d.prestigePts)+'.'],
    ['feast','Feast tile and Jopenbier ★','They score as printed.']],
    note:['A tie','goes to the most open taphouses, then the most goods.']}],
 box:['In each town, take the lowest row that has a free space and no die or taphouse of yours.',
  'Age points stop at ready. An increase can go on to '+d.topDie+'.',
  'On the Wharf, a line building may cover a basic one, and a prestige building may cover either.',
  'Learn a town beer before you learn a strong one.'],
 key:{t:'The Icons',ic:'scroll-text',rows:[
  ['grain-2','A number','Gain 2, or pay 2 before an arrow.'],
  ['grain-q','Hop price','1 grain for each docked Ship, at least 1.'],
  ['goods-1','Goods','Grain or hops.'],
  ['quality-3','Ready at 3','This beer is ready at age 3.'],
  ['age-2','Age 2','Spread 2 age points over your dice.'],
  ['die-plus1','Increase','Increase a die by 1.'],
  ['gruit','Free Gruit','Brew a Gruit and pay nothing.'],
  ['serve','Serve','Give up a cask and take its die back.'],
  ['draw-building','Draw','Take 1. The rest go under the stack.'],
  ['kontor','Any line','Any of the four lines.']]}};})();
const D={VERSION,STORY,AID,DIALS,LINES,TOWNS,AGES,SPOTS,BEERS,JOPEN,TILES,SAYS,PRESTIGE,SHIPS,SPACES,SPACE_NM,SLOTS,SLOT_NO,SLOT_SHOW,
  LN:Object.keys(LINES),BN:Object.keys(BEERS),lineOf:{}};
D.LN.forEach(l=>LINES[l].towns.forEach(t=>{D.lineOf[t]=l;TOWNS[t].line=l;TOWNS[t].i=LINES[l].towns.indexOf(t);}));
if(typeof module!=='undefined'&&module.exports)module.exports=D;else root.MBD=D;
})(typeof self!=='undefined'?self:this);
