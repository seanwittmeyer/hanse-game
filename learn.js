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
const PORT=['riga',0,2],SHOW=[['london',0,2],['bergen',3,0]],NEXT=[['riga',3,0],['novgorod',0,2]];   // line, grain, hops
const ROW=['duckstein','gose','broyhan','zerbster'],WAIT=['keut','mumme','bock'];
const PRES=['overseas','guildhall','great'];
const TOPS={london:['hopyard'],riga:['granary','exchange','granary']};    // the last of each is the one face up

function deal(E,colors){
  const s=E.newGame({players:NAMES.map((name,i)=>({name,color:colors[i]})),seed:1350,first:0});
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
  {read:'Next',t:'Beer is the means, and the trading house is the goal',x:'On the left is <b>the Wharf</b>, where you act. On the right are four trade lines out of Hamburg. Put beer on a Ship, and when that Ship is <b>full</b> it sails and opens your <b>taphouse</b> in a town. Taphouses score, and score more as the Wharf fills with buildings of their line.'},
  {m:{k:'keep',t:'kiln'},t:'Greta keeps one building',x:'Each player starts with one building at home. It will work every time she uses the Cellar.',go:'Click the <b>Malt kiln</b>.'}]},
 {p:1,head:'Setup',steps:[
  {m:{k:'keep',t:'cold'},t:'Hinrich keeps one building',x:'The two houses now start differently. The other building goes back in, and four stacks are laid out on the map.',go:'Click the <b>Cold cellar</b>.'}]},
 // ---- round 1
 {p:0,steps:[
  {m:{k:'move',to:'harbor'},t:'Each turn you move, act and use a slot',x:'You always do it in that order. Her worker comes on from outside, so this once she may start on <b>any space</b>. She wants goods, and a Ship pays whoever brings it in.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'Her action is to bring in a Ship',x:'Two Ships wait face up. A line may have only <b>one docked Ship</b>, and Riga has hers, but London and Bergen are free. She takes the cargo at once; anyone may load the berths. Hops make a beer keep, so she wants those.',go:'Take the <b>London</b> Ship, for '+H(2)+'.'},
  {m:{k:'dock',s:3},t:'Dock it on any slot',x:'Only players on the space beside a Ship can load it. The <b>pilot</b> also walks round the slots, and sends off any Ship it reaches, full or not. More on that soon.',go:'Dock at the glowing slot beside the <b>Cellar</b>.'},
  {m:{k:'grain',s:1},t:'Then she uses one slot',x:'Each space has two <b>slots</b> beside it, and she may use one. It gives its good, its building if there is one, or a <b>load</b> onto the Ship docked there.',go:'Click the <b>grain</b> beside the Harbor, for '+G(gs)+'.'}],
  done:'Greta has the goods for hopped beer, and there are two Ships to fill.',alt:'The other slot sells '+H(hs)+'. Their price is the number of Ships docked. That is two now, so they cost '+G(price(2))+'. A busy port makes hops dear.'},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Hinrich brews',x:'A Ship for the Riga line is docked beside Brew, with two berths open. He wants to be first aboard.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gruit'},t:'Gruit is the old beer',x:'One visit brews <b>one</b> beer. Each house knows two. Gruit has no hops. It is cheap at '+beer('gruit')+', but it won’t keep, so it opens only a first taphouse in the nearest towns. One of his '+DIALS.dice+' dice becomes the cask, and shows its age.',go:'Brew a <b>Gruit</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'Load a cask, place a taphouse',x:'As he loads, he places a taphouse <b>on its side</b> in a town on the Ship’s line. Rostock, the first town, takes beer aged '+D.AGES.near[0]+'.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'}],
  done:'His taphouse lies on its side in Rostock. It opens when the Ship sails full, and one berth is still empty.',alt:'He could have used the hops or grain slot instead, and kept the cask in his cellar.'},
 // ---- round 2
 {p:0,steps:[
  {m:{k:'move',to:'brew'},t:'One step along the Wharf',x:'From now on a worker moves to a space <b>beside</b> its own, never across the corner. From the Harbor that is Brew or the Cellar. The Riga Ship lies at Brew. If she fills it, Hinrich’s taphouse opens too, and so does hers.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'hopped'},t:'Hopped beer keeps',x:'Hopped costs '+beer('hopped')+' and can reach age '+B.hopped.max+', while Gruit stays at '+B.gruit.max+'. Towns further out ask for older beer, and most beers that last are brewed with hops.',go:'Brew a <b>Hopped</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'Fill the Ship',x:'Rostock has '+D.SPOTS.near[0]+' spaces in its first row, one for each player.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'},
  {m:{k:'raise',t:'granary',at:7},t:'It sails! She filled it, so she may build',x:'Whoever fills a Ship does all the moving: Greta stands up both taphouses, gives the dice back and keeps the Ship for <b>'+DIALS.fillPts+'★</b>. She may also raise a Riga building without paying its hops. On the <b>wharf side</b> it scores '+DIALS.wharfPts+'★, and anyone may use it.',go:'Click the <b>Granary’s wharf side</b>, then the glowing slot beside <b>Brew</b>.'}],
  done:'A Riga building on the Wharf makes <b>every</b> taphouse on the Riga line worth 1★ more. That is Greta’s, and Hinrich’s too.',alt:'At home the Granary would cost less, score '+DIALS.homePts+'★, work for her alone and earn her a <b>recipe</b>. This is the choice at the heart of the game.'},
 {p:1,steps:[
  {m:{k:'move',to:'build'},t:'Build without a Ship',x:'From Brew he can step to the Harbor or to Build. At Build you pay full price, and you need an open taphouse on that building’s line. Greta just opened his.',go:'Click <b>Build</b>.'},
  {m:{k:'raise',t:'exchange',at:'home'},t:'Build at home, and learn',x:'Rostock opens the Riga stack to him. At home the Exchange costs '+cost(S2[0],S2[1])+', all he has. It scores '+DIALS.homePts+'★, swaps grain and hops for him on every Cellar visit, and <b>earns a recipe</b>.',go:'Click the <b>Exchange</b> beside Riga on the map, then <b>At home</b> in the bar above.'},
  {m:{k:'learn',b:'gose'},t:'His first recipe',x:'Each of your two empty home sites brings a recipe as you build on it. The first recipe has to be a <b>town beer</b>; owning one opens the strong beers, in black and gold. All three here can reach a middle town. Hinrich has nothing left and a grain slot is next, so ask <b>what he can brew on his next visit</b>.',go:'Take <b>Gose</b>.',
   why:{duckstein:'It is quick and cheap, but every cask takes a hop, and he has none.',gose:'It costs '+beer('gose')+' and <b>no hops</b>, which is just what the grain slot gives. It even brings him '+H(1)+' when he loads it.',broyhan:'It takes '+H(B.broyhan.h)+' a cask. It starts older and ages another cask, so it suits a fuller cellar.'}},
  {m:{k:'grain',s:6},t:'He finishes with a slot',x:'The action comes first, then one slot.',go:'Click the <b>grain</b>, for '+G(gs)+'.'}],
  done:'He has <b>one home site left</b>, with one more recipe. Fill it early and you brew better beer sooner. Wait, and you can save it for a strong beer, or a prestige building.',also:'The other way to a recipe is to fill all '+DIALS.cellar+' spaces of your cellar. Then each Cellar visit lets you pay '+cost(...DIALS.cellarRecipe)+' for one.'},
 // ---- round 3
 {p:0,steps:[
  {m:{k:'move',to:'harbor'},t:'Greta needs grain',x:'Her Granary took most of it. The Harbor is one step away, and cargo is the quick way back.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'Another Riga Ship',x:'The first one has sailed, so the line is free for another. She has a taphouse there already, and likes to see it busy.',go:'Take the <b>Riga</b> Ship, for '+G(3)+'.'},
  {m:{k:'dock',s:4},t:'Dock where you will be next',x:'She has a cask to fetch from her Malt kiln, so the Cellar is her next stop. With both Ships there, she can load either.',go:'Dock at the other slot beside the <b>Cellar</b>.'},
  {m:{k:'grain',s:1},t:'She takes a slot too',x:'Grain pays for beer and for buildings, and she means to build.',go:'Click the <b>grain</b>, for '+G(gs)+'.'}],
  done:'The port has room for '+DIALS.portRoom[2]+' Ships with two players. It is full.',alt:'At Build she could not have paid for anything yet.'},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Hinrich tries his recipe',x:'From Build he can step to Brew or the Cellar. His cellar is empty, so Brew it is.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gose'},t:'The Gose pays off',x:'He has '+G(2)+' and no hops. Gose is the one town beer he can pay for.',go:'Brew a <b>Gose</b>.'},
  {m:{k:'tile',s:7},t:'Use her building',x:'The Granary covers the good that was printed there. It gives '+G(3)+', free, to whoever stands beside it.',go:'Click the <b>Granary</b> beside Brew.'},
  {m:{k:'use',t:'granary'},t:'Take the grain',x:'Some buildings ask you to choose here. This one just pays.',go:'Gain '+G(3)+'.'}],
  done:'Greta built it, but Hinrich used it first. She keeps the '+DIALS.wharfPts+'★.',alt:'The plain grain slot beside it gives '+G(gs)+'.'},
 // ---- round 4
 {p:0,steps:[
  {m:{k:'move',to:'cellar'},t:'The Cellar runs your home',x:'Many things happen on this one space. You run the line on your own board from left to right. You turn dice up, use each building at home, and then move the <b>pilot</b>.',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Age, then your buildings',x:'She has no cask, so <b>Age '+DIALS.startAge+'</b> does nothing for her today. But her Malt kiln is next.',go:'<b>Run the cellar line</b>.'},
  {m:{k:'use',t:'kiln'},t:'Her own building works',x:'The Malt kiln brews a free Gruit on every visit.',go:'Use the <b>Malt kiln</b>.'},
  {m:{k:'load',s:3,c:0,t:'kampen'},t:'The pilot has moved',x:'It is the last step of the line, printed at the right end of her board, and each visit moves it '+steps+' slots. The small numbers beside the Ships count the visits they have left. She has a cask, and a second line to start.',go:'Click the <b>London Ship</b>, then <b>Kampen</b>.'}],
  done:'Her taphouse waits on its side in Kampen for one more cask, from anyone.',also:'If the pilot reaches a Ship that is part full, it leaves and opens nothing. Each cask aboard pays '+G(DIALS.failGrain)+', and the beer is gone.'},
 {p:1,steps:[
  {m:{k:'move',to:'harbor'},t:'On the way to the Cellar',x:'His Gose needs ageing, but the Cellar lies across the corner from Brew. He goes round by the Harbor. The port is full, so its action has nothing for him. Its slots do.',go:'Click <b>Harbor</b>.'},
  {m:{k:'hops',s:2},t:'Hops are what everyone wants',x:'Their price is the number of Ships docked. That is two now, so '+H(hs)+' cost '+G(price(2))+'. He will want them for his next beer.',go:'Click the <b>hops</b> beside the Harbor.'}],
  done:'He stands one step from the Cellar, where both Ships are.',alt:'By way of Build he would have come out in the same place, but nothing there was within his means.'},
 // ---- round 5
 {p:0,steps:[
  {m:{k:'move',to:'build'},t:'Greta builds for herself',x:'Her first building went to the Wharf. She has the goods for one of her own, and Rostock gives her the Riga stack.',go:'Click <b>Build</b>.'},
  {m:{k:'raise',t:'granary',at:'home'},t:'This time, at home',x:'The next Riga building is a second Granary. No two alike may stand on the Wharf, but one may go home, for '+cost(S2[0],S2[1])+'. There it gives only '+G(1)+' on each Cellar visit, but it is hers alone. It brings '+DIALS.homePts+'★ and a <b>recipe</b>.',go:'Click the <b>Granary</b> beside Riga on the map, then <b>At home</b> in the bar above.'},
  {m:{k:'learn',b:'duckstein'},t:'The same offer, but another answer',x:'Greta has '+cost(4,1)+'. Rostock is open, so Danzig is next, and it asks for age '+D.AGES.middle[0]+'. So ask <b>what gets there soonest</b>.',go:'Take <b>Duckstein</b>.',
   why:{duckstein:'She can pay for one now. It counts as 1 older when loaded, so <b>one step</b> of ageing makes it ready for Danzig, and her other step is free for another cask.',gose:'She can pay for it too, but it needs two steps: a whole visit for one cask.',broyhan:'It also needs only one step, but it takes '+H(B.broyhan.h)+' a cask, and she has one.'}},
  {m:{k:'grain',s:6},t:'She finishes with a slot',x:'You make two choices a turn, the action and then one slot.',go:'Click the <b>grain</b>, for '+G(gs)+'.'}],
  done:'She has '+cost(6,1)+', a recipe to try, and Brew one step away.',alt:'She could have put this one under its stack first, and turned up another.'},
 {p:1,steps:[
  {m:{k:'move',to:'cellar'},t:'Now ageing matters',x:'The <b>first</b> taphouse in a near town takes young beer. Your second there, and every town further out, asks for older.',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Run the line',x:'He ages his beer first, then uses his Cold cellar and his Exchange. The pilot moves last.',go:'<b>Run the cellar line</b>.'},
  {m:{k:'up',c:0},t:'Turn the die up',x:'The die is the cask’s age. Gose starts at '+B.gose.start+'.',go:'Age the <b>Gose</b>.'},
  {m:{k:'up',c:0},t:'Turn it once more',x:'Age '+B.gose.max+' is as far as a town beer goes, so his Cold cellar has nothing left to add.',go:'Age it to <b>'+B.gose.max+'</b>.'},
  {m:{k:'skip'},t:'Keep the hops',x:'The Exchange would swap '+H(2)+' for '+G(2)+'. Every step but the pilot is yours to skip.',go:'<b>Skip</b>.'},
  {m:{k:'load',s:4,c:0,t:'danzig'},t:'On to Danzig',x:'His Rostock taphouse opened the way, and Danzig asks for age '+D.AGES.middle[0]+'. As he loads it, the Gose also gives '+H(1)+'. Most beers have a trick like this.',go:'Click the <b>Riga Ship</b>, then <b>Danzig</b>.'}],
  done:'Both Ships are one cask short, and that is the end of the guide. End the turn, and the table is yours.',also:'The crowned tiles above the board are <b>prestige</b> buildings. Meet the goal on one and pay for a home site. It scores '+DIALS.prestigePts+'★, brings a recipe and opens the far cities to you.'}
];
const END={t:'Two trading houses, and the game is yours',x:'It is Greta’s turn, at Build, and both Ships lie beside the Cellar, one cask short. At Brew she could start her first Duckstein. At the Cellar her Malt kiln fills a berth at once: her own Kampen Ship, or the one that takes Hinrich to Danzig? Whoever loads the last cask keeps the Ship, for '+DIALS.fillPts+'★. And who fills the last home site, with what? After '+DIALS.shipsEnd[2]+' Ships, finish the round. The most ★ wins.'};
// one flat list; each step knows its player and its turn, and the last of a turn carries what to say after it
const STEPS=[];let k=0;TURNS.forEach(T=>{if(!T.head)k++;T.steps.forEach((x,i)=>STEPS.push(Object.assign({p:T.p,head:T.head||'Turn '+k+' of '+(TURNS.length-2)},x,i===T.steps.length-1?{done:T.done,alt:T.alt,also:T.also}:{})));});
const fits=(m,want)=>Object.keys(want).every(q=>m[q]===want[q]);

const L={deal,after,STEPS,END,fits,NAMES};
if(typeof module!=='undefined'&&module.exports)module.exports=L;else root.MBL=L;
})(typeof self!=='undefined'?self:this);
