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
  {m:{k:'learn',b:'gose'},t:'It sails! Both offices open',x:'Whoever fills a Ship does all the moving: Hinrich stands up both offices and gives the dice back. <b>Your first office in a town earns a recipe</b>, and he takes his now. Greta’s die goes on her recipe cards, and waits there for her turn. His grain is about to go into a building, and he will want his hops for the one after. So ask <b>what he can spare</b>.',go:'Take <b>Gose</b>.',
   why:{duckstein:'Quick and cheap, but every cask takes a hop.',gose:'Costs '+beer('gose')+' and <b>no hops</b>, and gives him '+H(1)+' when he loads it. Grain is easy to gain, so he can brew two at once.',broyhan:'Takes '+H(B.broyhan.h)+' a cask, all he has. Then he couldn’t pay for his next building.'}},
  {m:{k:'raise',t:'granary',at:7},t:'He filled it, so he may build',x:'Hinrich keeps the Ship for <b>'+DIALS.fillPts+'★</b> and may raise a Riga building for its grain only. On the <b>wharf side</b> it scores '+DIALS.wharfPts+'★, and anyone may use it.',go:'Click the <b>Granary’s wharf side</b>, then the glowing slot beside <b>Brew</b>.'}],
  done:'A Riga building on the Wharf makes <b>every</b> office on the Riga line worth 1★ more. That is Hinrich’s, and Greta’s too.',alt:'At home the Granary would score '+DIALS.homePts+'★, cost less, and work for him alone. This is the choice at the heart of the game.'},
 // ---- round 3
 {p:0,steps:[
  {m:{k:'learn',b:'duckstein'},t:'First, the die on her cards',x:'A die on your recipe cards means a recipe is due. She takes the die back, and a recipe for it, <b>before her turn begins</b>. All three can reach a middle town, so ask <b>what she can pay for right now</b>.',go:'Take <b>Duckstein</b>.',
   why:{duckstein:'Costs '+beer('duckstein')+': exactly what she has. She can brew it <b>this turn</b>, and one visit to the Cellar makes it ready for Danzig.',gose:'She is a grain short. Good for a house with grain and no hops.',broyhan:'She is a hop short. It starts older and ages another cask, so it suits a cellar with more beer in it.'}},
  {m:{k:'move',to:'brew'},t:'Greta’s new beer',x:'She has '+cost(1,1)+', the price of the Duckstein she just learned. That is why she took it.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'duckstein'},t:'A town beer',x:'She couldn’t have paid for a Gose or a Broyhan. Duckstein counts as 1 older when you load it.',go:'Brew a <b>Duckstein</b>.'},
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
  {m:{k:'up',c:1},t:'Turn the die up',x:'The die is the cask’s age. Duckstein goes from 1 to '+B.duckstein.max+' and counts as 3: ready for a middle town after one visit.',go:'Age the <b>Duckstein</b>.'},
  {m:{k:'use',t:'kiln'},t:'And a free Gruit',x:'That fills her cellar: three casks at most.',go:'Use the <b>Malt kiln</b>.'},
  {m:{k:'load',s:3,c:0,t:null},t:'Fill it herself',x:'Her Kampen office waits on this Ship. She can’t place a second one there until the first is open, so this Gruit just fills the last berth.',go:'Click the <b>London Ship</b>, then <b>No office</b> in the bar above.'},
  {m:{k:'learn',b:'zerbster'},t:'Kampen opens, and a bigger plan',x:'A new town, so another recipe, and she filled the Ship herself, so she takes it at once. She owns a town recipe, so <b>strong beers</b>, in black and gold, are open to her now. This time ask <b>where she wants to end up</b>.',go:'Take <b>Zerbster</b>.',
   why:{gose:'Cheap, but it reaches no further than the Duckstein she has.',broyhan:'The quick pick: easier to pay for and older from the start. But it too stops at a middle town.',zerbster:'Costs '+beer('zerbster')+' and takes time. But it is old enough for a <b>far city</b>, and owning any strong recipe meets the goal of the <b>Great cellar</b>, a prestige building worth '+DIALS.prestigePts+'★.'}},
  {m:{k:'raise',t:'hopyard',at:'home'},t:'And she may build',x:'She filled a Ship: '+DIALS.fillPts+'★ and a London building. This time, take it <b>home</b>. It scores '+DIALS.homePts+'★, and gives her a hop on every Cellar visit, which her Zerbster needs.',go:'Click the <b>Hop yard’s home side</b>.'}],
  done:'Greta’s Cellar visit is now worth three steps: age, a free Gruit, a hop. She paid grain and no hops, because the Ship was full.',alt:'On the Wharf the Hop yard would score '+DIALS.wharfPts+'★ and lift her Kampen office, but Hinrich could use it.'},
 {p:1,steps:[
  {m:{k:'move',to:'build'},t:'Build without a Ship',x:'You need not fill a Ship to build. At Build you pay full price, and you need an open office on that building’s line.',go:'Click <b>Build</b>.'},
  {m:{k:'raise',t:'exchange',at:5},t:'Another for Riga',x:'Rostock opens the Riga stack to him. The wharf side costs '+cost(W[0],W[1])+'. That makes two Riga buildings, so each Riga office gains another 1★.',go:'Click the <b>Exchange</b> beside Riga on the map, then the glowing slot beside <b>Build</b>.'},
  {m:{k:'grain',s:6},t:'The slot, as always',x:'The action comes first, so he could even use the building he just raised.',go:'Click the <b>grain</b>, for '+G(gs)+'.'}],
  done:'Each Riga office is now worth 3★. Hinrich has one. So does Greta, and she can reach further.',also:'The crowned tiles above the board are <b>prestige</b> buildings: meet a goal, pay for a home site, score '+DIALS.prestigePts+'★ and earn the key to the far cities.'},
 // ---- round 5
 {p:0,steps:[
  {m:{k:'move',to:'harbor'},t:'Greta goes further',x:'The Riga Ship is docked there, and so is her chance at the next town.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'First, the action',x:'There is room for one more Ship, and this one carries the hops for her Zerbster: she needs '+H(B.zerbster.h)+'.',go:'Take the <b>Novgorod</b> Ship, for '+H(2)+'.'},
  {m:{k:'dock',s:7},t:'Away from the pilot',x:'It walks clockwise, and this slot is the last it will reach. A building there makes no difference.',go:'Dock at the glowing slot beside <b>Brew</b>.'},
  {m:{k:'load',s:1,c:0,t:'danzig'},t:'The next town along',x:'Rostock is open, so Danzig is in reach. It asks for age '+D.AGES.middle[0]+'. Her Duckstein is 2 and counts as 3.',go:'Click the <b>Riga Ship</b>, then <b>Danzig</b>.'}],
  done:'If this Ship sails full, Danzig is worth 3★ and earns her a recipe. That is the Duckstein paying off. But the pilot reaches it on the <b>next</b> Cellar visit.',also:'A Ship it sends off part full opens nothing: '+G(DIALS.failGrain)+' for each cask aboard, and the beer is gone.'},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Hinrich starts a new line',x:'The Novgorod Ship lies beside Brew, and he has a new recipe to try.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gose'},t:'The Gose pays off',x:'He has '+cost(4,1)+' left after his building. Enough for two Gose at '+beer('gose')+' each, but for only one Duckstein, and no Broyhan at all.',go:'Brew a <b>Gose</b>.'},
  {m:{k:'brew',b:'gose'},t:'And one for later',x:'It takes his last grain, and leaves him a cask for the next Ship. His hop is still there.',go:'Brew <b>another</b>.'},
  {m:{k:'load',s:7,t:'luebeck'},t:'Each beer has its trick',x:'Loading a Gose gives '+H(1)+'. Lübeck is a new town for him, so it earns a recipe if this Ship sails.',go:'Click the <b>Novgorod Ship</b>, then <b>Lübeck</b>.'}],
  done:'Two Ships, each one cask short. That is the guide done. End the turn, and the table is yours.'}
];
const END={t:'Two trading houses, and the game is yours',x:'It is Greta’s turn. She has '+H(2)+' of the '+H(B.zerbster.h)+' for a Zerbster, and the Hop yard would give the third. But <b>one Cellar visit sends her Danzig Ship away</b>, one cask short. Hinrich has a Gose ready: will he fill it for 2★ and a building, or let the pilot take it? After '+DIALS.shipsEnd[2]+' Ships, finish the round. Most ★ wins.'};
// one flat list; each step knows its player and its turn, and the last of a turn carries what to say after it
const STEPS=[];let k=0;TURNS.forEach(T=>{if(!T.head)k++;T.steps.forEach((x,i)=>STEPS.push(Object.assign({p:T.p,head:T.head||'Turn '+k+' of '+(TURNS.length-2)},x,i===T.steps.length-1?{done:T.done,alt:T.alt,also:T.also}:{})));});
const fits=(m,want)=>Object.keys(want).every(q=>m[q]===want[q]);

const L={deal,after,STEPS,END,fits,NAMES};
if(typeof module!=='undefined'&&module.exports)module.exports=L;else root.MBL=L;
})(typeof self!=='undefined'?self:this);
