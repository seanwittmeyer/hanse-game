// Brew, the merchant brewers of the Hanse — THE GUIDED OPENING. A dealt table and ten scripted turns, five for each of
// two players, that bring up each rule the first time it matters. The page plays them on the real engine, so a
// guided move is always a legal one; playtests/verify.js runs the whole script.
//   deal(E)     a new game with this opening's Ships, recipes and buildings on the table, every piece from the real set
//   STEPS       what to say and the one move to make; read: nothing to do but read; done: what to say once the turn is over,
//               with alt, another move worth weighing, or also, one more thing to know
//               why, at a recipe pick, what each recipe on offer is good for to this player now
//   after(s)    puts the building stacks in order once setup is over
// In the text [g2] is 2 grain and [h2] is 2 hops, drawn as icons by the page. Numbers come from rules-data.js.
(function(root){
'use strict';
const D=(typeof module!=='undefined'&&module.exports)?require('./rules-data.js'):root.MBD;
const {DIALS,LINES,BEERS,TILES,SLOTS,LN}=D;
const NAMES=['Greta','Hinrich'];
const PICKS=[['kiln','tavern'],['cold','weigh']];               // two starting buildings each; the first of each pair is kept
const PORT=['riga',0,2],SHOW=[['london',3,0],['bergen',3,0]],NEXT=[['riga',3,0],['novgorod',0,2]];   // line, grain, hops
const ROW=['duckstein','gose','broyhan','zerbster'],WAIT=['keut','mumme','bock'];
const PRES=['overseas','guildhall','great'];
const TOPS={london:['hopyard'],riga:['exchange','granary']};    // the last of each is the one face up

function deal(E,colors){
  const s=E.newGame({players:NAMES.map((name,i)=>({name,color:colors[i]})),seed:1350,first:0,brewTwo:true});
  const p=s.slots[DIALS.firstShip].ship,all=s.deck.concat(s.show,[{line:p.line,b:p.b,g:p.g,h:p.h}]);
  const take=([l,g,h])=>all.splice(all.findIndex(x=>x.line===l&&x.g===g&&x.h===h),1)[0];
  s.slots[DIALS.firstShip].ship=Object.assign(take(PORT),{ch:0,load:[]});
  s.show=SHOW.map(take);const nx=NEXT.map(take);s.deck=all.concat(nx.reverse());
  s.row=ROW.slice();s.wait=WAIT.slice();s.recs={};ROW.forEach(b=>s.recs[b]=DIALS.recipeCopies(2));
  s.prestige=PRES.slice();
  s.box=Object.keys(TILES).concat(Object.keys(TILES));PICKS.forEach(a=>a.forEach(k=>s.box.splice(s.box.indexOf(k),1)));
  s.q.forEach(t=>{t.opts=PICKS[t.p].slice();});
  s.learn={n:0};return s;
}
function after(s){
  if(s.phase!=='play'||s.learn.set)return;s.learn.set=1;
  for(const l in TOPS){const st=s.stacks[l],n=st.length;TOPS[l].forEach(k=>{const i=st.indexOf(k);if(i>=0)st.splice(i,1);});
    s.stacks[l]=st.slice(0,n-TOPS[l].length).concat(TOPS[l]);}
}

const B=BEERS,G=n=>'[g'+n+']',H=n=>'[h'+n+']',cost=(g,h)=>(g?G(g):'')+(g&&h?' ':'')+(h?H(h):''),beer=b=>cost(B[b].g,B[b].h);
const gs=DIALS.grainSlot,hs=DIALS.hopsSlot,W=DIALS.wharfCost,S2=DIALS.siteCost[1],price=n=>DIALS.hopPrice[n],steps=DIALS.pilotSteps[2];
const TURNS=[
 {p:0,head:'Setup',steps:[
  {read:'Begin',t:'You are a merchant brewer',x:D.STORY},
  {read:'Next',t:'Two young houses',x:'You play both: <b>Greta</b> in red, <b>Hinrich</b> in blue. Greta goes first, so the tankard, the <b>first player marker</b>, stays with her. The table is dealt, and you take five turns each. Then the game is yours to finish.'},
  {read:'Next',t:'Beer is the means, the trading house is the goal',x:'On the left is <b>the Wharf</b>, where you act. On the right are four trade lines out of Hamburg. Put beer on a Ship, and when that Ship is <b>full</b> it sails and opens your <b>office</b> in a town. Offices score, and score more as the Wharf fills with buildings of their line.'},
  {m:{k:'keep',t:'kiln'},t:'Greta keeps one building',x:'Each player starts with one building at home. It will work every time she uses the Cellar.',go:'Click the <b>Malt kiln</b>.'}]},
 {p:1,head:'Setup',steps:[
  {m:{k:'keep',t:'cold'},t:'Hinrich keeps one building',x:'Two houses, two different starts. The other building goes back in, and four stacks are laid out on the map.',go:'Click the <b>Cold cellar</b>.'}]},
 // ---- round 1
 {p:0,steps:[
  {m:{k:'move',to:'brew'},t:'A turn: move, act, use a slot',x:'Always in that order. <b>Move</b> to any space but the one you are on, do what it says, then use one of the two <b>slots</b> beside it.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gruit'},t:'The action: brew',x:'Greta knows two house beers. Gruit is the old kind, without hops: cheap at '+beer('gruit')+', but it won’t keep, so it opens only a first office in the nearest towns. One of her '+DIALS.dice+' dice becomes the cask, and shows its age.',go:'Brew a <b>Gruit</b>.'},
  {m:{k:'brew',b:'gruit'},t:'Two of the same',x:'One visit may brew two casks of the same beer. A Ship needs two casks, so the second won’t go to waste.',go:'Brew <b>another</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'The slot: load a cask',x:'A <b>Ship</b> for the Riga line is docked beside Brew. A slot gives <b>one</b> thing: its good, its building, or a load. Load now, and place an office <b>on its side</b> in a town: Rostock, first town on the line, takes beer aged '+D.AGES.near[0]+'.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'}],
  done:'Greta’s office lies on its side in Rostock. It opens when the Ship sails full, and one berth is still empty.',alt:'She could have taken '+G(gs)+' or hops from a slot instead, and kept both casks at home.'},
 {p:1,steps:[
  {m:{k:'move',to:'harbor'},t:'Hinrich brings in a Ship',x:'Greta’s worker never blocks him. He wants goods, and a Ship pays whoever brings it in.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'The Ship pays you to come',x:'Two Ships wait face up. A line may have only <b>one docked Ship</b>, and Riga has hers, but London and Bergen are free. He takes the cargo at once; anyone may load the berths.',go:'Take the <b>London</b> Ship, for '+G(3)+'.'},
  {m:{k:'dock',s:3},t:'Dock it on any slot',x:'Only players on the space beside a Ship can load it. The <b>pilot</b> also walks round the slots, and sends off any Ship it reaches, full or not. More on that soon.',go:'Dock at the glowing slot beside the <b>Cellar</b>.'},
  {m:{k:'hops',s:2},t:'Hops are what everyone wants',x:'They make a beer keep, so it can travel. Their price is the number of Ships docked: two now, so '+H(hs)+' cost '+G(price(2))+'. A busy port makes hops dear.',go:'Click the <b>hops</b> beside the Harbor.'}],
  done:'Hinrich has the goods for better beer, and there are two Ships to fill.',alt:'His other slot had '+G(gs)+' for nothing. Hops are the harder good to come by.'},
 // ---- round 2
 {p:0,steps:[
  {m:{k:'move',to:'cellar'},t:'The Cellar runs your home',x:'She can’t stay at Brew. The Cellar is a line on your own board, run from left to right: turn dice up, then each building at home, then move the <b>pilot</b>.',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Age, then your buildings',x:'Without hops, Gruit never ages past '+B.gruit.max+', so <b>Age '+DIALS.startAge+'</b> does nothing for her today. But her Malt kiln is next.',go:'<b>Run the cellar line</b>.'},
  {m:{k:'use',t:'kiln'},t:'Her own building works',x:'The Malt kiln brews a free Gruit on every visit.',go:'Use the <b>Malt kiln</b>.'},
  {m:{k:'load',s:3,c:0,t:'kampen'},t:'The pilot has moved',x:'It is the last step of the line, printed at the right end of her board, and each visit moves it '+steps+' slots. The small numbers beside the other Ships count the visits they have left. She has a cask, and a second line to start.',go:'Click the <b>London Ship</b>, then <b>Kampen</b>.'}],
  done:'Two Ships, one of Greta’s casks on each, one berth open on each. Whoever fills them helps her.',alt:'Loading the Riga Ship herself would fill it at once, but only from Brew, and she just left it.'},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Hinrich goes for the last berth',x:'The Riga Ship lies beside Brew. If he fills it, Greta’s office opens too, and so does his.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'hopped'},t:'The new beer: hopped, so it keeps',x:'Hopped costs '+beer('hopped')+' and can age to '+B.hopped.max+', where Gruit stays at '+B.gruit.max+'. Towns further out ask for older beer, and most beers that last are brewed with hops.',go:'Brew a <b>Hopped</b>.'},
  {m:{k:'skip'},t:'Keep the grain',x:'He could brew a second. But filling a Ship lets him raise a building at once, and that takes grain.',go:'<b>One is enough</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'Fill the Ship',x:'Rostock has '+D.SPOTS.near[0]+' spaces in its first row, one for each player.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'},
  {m:{k:'raise',t:'granary',at:7},t:'It sails! He filled it, so he may build',x:'Whoever fills a Ship does all the moving: Hinrich stands up both offices, gives the dice back and keeps the Ship for <b>'+DIALS.fillPts+'★</b>. He may also raise a Riga building, for its grain only. On the <b>wharf side</b> it scores '+DIALS.wharfPts+'★, and anyone may use it.',go:'Click the <b>Granary’s wharf side</b>, then the glowing slot beside <b>Brew</b>.'}],
  done:'A Riga building on the Wharf makes <b>every</b> office on the Riga line worth 1★ more. That is Hinrich’s, and Greta’s too.',alt:'At home the Granary would cost less, score '+DIALS.homePts+'★, work for him alone and earn him a <b>recipe</b>. This is the choice at the heart of the game.'},
 // ---- round 3
 {p:0,steps:[
  {m:{k:'move',to:'brew'},t:'Back to brew',x:'Her Riga office stands, but it asks nothing more of her. For the next one she needs beer that can age.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'hopped'},t:'Her best beer, for now',x:'Hopped costs '+beer('hopped')+', all she has. House beers reach age '+B.hopped.max+' at most. Better beer takes a recipe, and you learn one by <b>raising a building at home</b>.',go:'Brew a <b>Hopped</b>.'},
  {m:{k:'tile',s:7},t:'Use his building',x:'The Granary covers the good that was printed there. It gives '+G(3)+', free, to whoever stands beside it.',go:'Click the <b>Granary</b> beside Brew.'},
  {m:{k:'use',t:'granary'},t:'Take the grain',x:'Some buildings ask you to choose here. This one just pays.',go:'Gain '+G(3)+'.'}],
  done:'Hinrich built it, Greta used it first. He has the '+DIALS.wharfPts+'★.',alt:'The plain grain slot beside it gives '+G(gs)+'.'},
 {p:1,steps:[
  {m:{k:'move',to:'harbor'},t:'Hinrich needs goods',x:'No casks and no grain left. Cargo is the quick way back.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'Another Riga Ship',x:'The first one has sailed, so the line is free for another. He has an office there already, and likes to see it busy.',go:'Take the <b>Riga</b> Ship, for '+G(3)+'.'},
  {m:{k:'dock',s:1},t:'Keep it close',x:'Docked at the Harbor, it is there for the next player who comes for a Ship.',go:'Dock at the glowing slot beside the <b>Harbor</b>.'},
  {m:{k:'grain',s:1},t:'And the slot',x:'The Ship docked here does not cover the printed good. He may load <b>or</b> take the good, not both.',go:'Click the <b>grain</b>, for '+G(gs)+'.'}],
  done:'The port has room for '+DIALS.portRoom[2]+' Ships with two players. It is full again.',alt:'He could have bought hops, but at '+G(price(2))+' a time.'},
 // ---- round 4
 {p:0,steps:[
  {m:{k:'move',to:'cellar'},t:'Now ageing matters',x:'The <b>first</b> office in a near town takes young beer. Your second there, and every town further out, asks for older.',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Run the line again',x:'The same steps in the same order: age, the Malt kiln, and the pilot last.',go:'<b>Run the cellar line</b>.'},
  {m:{k:'up',c:1},t:'Turn the die up',x:'The die is the cask’s age. Hopped goes from 1 to '+B.hopped.max+', as far as it can: ready for a second office in a near town.',go:'Age the <b>Hopped</b>.'},
  {m:{k:'use',t:'kiln'},t:'And a free Gruit',x:'That fills her cellar: three casks at most. Had she <b>paid</b> for the last one at Brew, she could also have paid '+cost(...DIALS.cellarRecipe)+' for a recipe.',go:'Use the <b>Malt kiln</b>.'},
  {m:{k:'load',s:3,c:0,t:null},t:'Fill it herself',x:'Her Kampen office waits on this Ship. She can’t place a second one there until the first is open, so this Gruit just fills the last berth.',go:'Click the <b>London Ship</b>, then <b>No office</b> in the bar above.'},
  {m:{k:'raise',t:'hopyard',at:'home'},t:'Build at home, and learn',x:'Kampen opens, and she filled the Ship: '+DIALS.fillPts+'★ and a London building for its grain only. This time, take it <b>home</b>. It scores '+DIALS.homePts+'★, gives her a hop on every Cellar visit, and <b>earns a recipe</b>.',go:'Click the <b>Hop yard’s home side</b>.'},
  {m:{k:'learn',b:'duckstein'},t:'Her first recipe',x:'Each of your two empty home sites brings a recipe as you build on it. The first recipe has to be a <b>town beer</b>; owning one opens the strong beers, in black and gold, for the second. All three here can reach a middle town, so ask <b>what she can pay for soon</b>.',go:'Take <b>Duckstein</b>.',
   why:{duckstein:'Costs '+beer('duckstein')+'. She has the grain, and the next Ship at the Harbor carries hops. One step of ageing makes it ready for Danzig.',gose:'No hops, but she is a grain short, and her Hop yard gives hops. Good for a house rich in grain.',broyhan:'Takes '+H(B.broyhan.h)+' a cask, and she has none left. It starts older and ages another cask, so it suits a fuller cellar.'}}],
  done:'Greta’s Cellar visit is now worth three steps: age, a free Gruit, a hop. And she has a beer that can go further.',alt:'On the Wharf the Hop yard would score '+DIALS.wharfPts+'★ and lift her Kampen office, but it would teach her nothing.'},
 {p:1,steps:[
  {m:{k:'move',to:'build'},t:'Build without a Ship',x:'You need not fill a Ship to build. At Build you pay full price, and you need an open office on that building’s line.',go:'Click <b>Build</b>.'},
  {m:{k:'raise',t:'exchange',at:'home'},t:'He wants a recipe too',x:'Rostock opens the Riga stack to him. At home the Exchange costs '+cost(S2[0],S2[1])+', and swaps grain and hops for him on every Cellar visit.',go:'Click the <b>Exchange</b> beside Riga on the map, then <b>At home</b> in the bar above.'},
  {m:{k:'learn',b:'gose'},t:'Same offer, another answer',x:'Hinrich has grain and hardly any hops, and a grain slot is next. So ask <b>what he can brew the most of</b>.',go:'Take <b>Gose</b>.',
   why:{duckstein:'Quick and cheap, but every cask takes a hop. He has one, so one cask.',gose:'Costs '+beer('gose')+' and <b>no hops</b>, and gives him '+H(1)+' when he loads it. After the grain slot he can brew two at once.',broyhan:'Takes '+H(B.broyhan.h)+' a cask. He has one.'}},
  {m:{k:'grain',s:6},t:'The slot, as always',x:'The action comes first, then one slot.',go:'Click the <b>grain</b>, for '+G(gs)+'.'}],
  done:'Each has <b>one home site left</b>, with one more recipe. Fill it early and you brew better beer sooner. Wait, and you can save it for a strong beer, or a prestige building. The other way to a recipe is to fill your cellar at Brew and pay '+cost(...DIALS.cellarRecipe)+'.',also:'The crowned tiles above the board are <b>prestige</b> buildings: meet a goal, pay for a home site, score '+DIALS.prestigePts+'★, take a recipe and earn the key to the far cities.'},
 // ---- round 5
 {p:0,steps:[
  {m:{k:'move',to:'harbor'},t:'Greta goes further',x:'The Riga Ship is docked there, and her Hopped is old enough for more.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'First, the action',x:'There is room for one more Ship, on a line with none docked. This one carries hops, and she needs them for her Duckstein.',go:'Take the <b>Novgorod</b> Ship, for '+H(2)+'.'},
  {m:{k:'dock',s:7},t:'Away from the pilot',x:'It walks clockwise, and this slot is the last it will reach. A building there makes no difference.',go:'Dock at the glowing slot beside <b>Brew</b>.'},
  {m:{k:'load',s:1,c:0,t:'rostock'},t:'A second office in Rostock',x:'One office a row for each player, and the second row asks for age '+D.AGES.near[1]+'. Her Hopped is '+B.hopped.max+'. Danzig is open to her too, but asks for '+D.AGES.middle[0]+': a job for the Duckstein.',go:'Click the <b>Riga Ship</b>, then <b>Rostock</b>.'}],
  done:'If this Ship sails full, she has two offices on the Riga line. Three would lead it. But the pilot reaches it on the <b>next</b> Cellar visit.',also:'A Ship it sends off part full opens nothing: '+G(DIALS.failGrain)+' for each cask aboard, and the beer is gone.'},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Hinrich starts a new line',x:'The Novgorod Ship lies beside Brew, and he has a new recipe to try.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gose'},t:'The Gose pays off',x:'He has '+cost(5,1)+'. Enough for two Gose at '+beer('gose')+' each, but for only one Duckstein, and no Broyhan at all.',go:'Brew a <b>Gose</b>.'},
  {m:{k:'brew',b:'gose'},t:'And one for later',x:'It leaves him a cask for the next Ship. His hop is still there.',go:'Brew <b>another</b>.'},
  {m:{k:'load',s:7,t:'luebeck'},t:'Each beer has its trick',x:'Loading a Gose gives '+H(1)+'. Lübeck is a new town for him, the first on its line.',go:'Click the <b>Novgorod Ship</b>, then <b>Lübeck</b>.'}],
  done:'Two Ships, each one cask short. That is the guide done. End the turn, and the table is yours.'}
];
const END={t:'Two trading houses, and the game is yours',x:'It is Greta’s turn, and the Novgorod Ship lies beside Brew. In one visit she could brew her first Duckstein <b>and</b> load her Gruit to fill that Ship: '+DIALS.fillPts+'★, and Lübeck for both. But Hinrich’s next Cellar visit sends her Riga Ship away, one cask short. And who fills the last home site, with what? After '+DIALS.shipsEnd[2]+' Ships, finish the round. Most ★ wins.'};
// one flat list; each step knows its player and its turn, and the last of a turn carries what to say after it
const STEPS=[];let k=0;TURNS.forEach(T=>{if(!T.head)k++;T.steps.forEach((x,i)=>STEPS.push(Object.assign({p:T.p,head:T.head||'Turn '+k+' of '+(TURNS.length-2)},x,i===T.steps.length-1?{done:T.done,alt:T.alt,also:T.also}:{})));});
const fits=(m,want)=>Object.keys(want).every(q=>m[q]===want[q]);

const L={deal,after,STEPS,END,fits,NAMES};
if(typeof module!=='undefined'&&module.exports)module.exports=L;else root.MBL=L;
})(typeof self!=='undefined'?self:this);
