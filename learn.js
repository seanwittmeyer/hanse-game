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
const {DIALS,TILES}=D;
const NAMES=['Greta','Hinrich'];
const PICKS=[['kiln','tavern'],['cold','weigh']];               // two starting buildings each; the first of each pair is kept
const PORT=['riga',0,2],SHOW=[['bergen',3,0],['london',0,2]],NEXT=[['novgorod',3,0],['riga',3,0]];   // line, grain, hops
const ROW=['duckstein','gose','broyhan','zerbster'],WAIT=['keut','mumme','bock'];
const PRES=['overseas','guildhall','great'];
const STACK={london:['chandlery2','tavern2','hopyard2','guild','weigh','hopyard'],bergen:['shipyard2','weigh2','pilothouse2','cold','shipyard','pilothouse'],
  riga:['exchange2','granary2','racking2','exchange','racking','granary'],novgorod:['cold2','guild2','kiln2','tavern','chandlery','kiln']};    // the whole stacks, bottom to top

function deal(E,colors){
  const s=E.newGame({players:NAMES.map((name,i)=>({name,color:colors[i]})),seed:1350,first:0});
  const all=E.ships(s);   // every Ship of a two-player game, shuffled
  const take=([l,g,h])=>all.splice(all.findIndex(x=>x.line===l&&x.g===g&&x.h===h),1)[0];
  s.slots[DIALS.firstShip].ship=Object.assign(take(PORT),{ch:0,load:[]});
  s.show=SHOW.map(take);const nx=NEXT.map(take);s.deck=all.concat(nx.reverse());
  s.row=ROW.slice();s.wait=WAIT.slice();s.recs={};ROW.forEach(b=>s.recs[b]=DIALS.recipeCopies(2));
  s.prestige=PRES.slice();
  {const b=Object.keys(TILES).filter(k=>!TILES[k].base);s.box=b.concat(b);}PICKS.forEach(a=>a.forEach(k=>s.box.splice(s.box.indexOf(k),1)));
  s.q.forEach(t=>{t.opts=PICKS[t.p].slice();});
  s.learn={n:0};return s;
}
function after(s){
  if(s.phase!=='play'||s.learn.set)return;s.learn.set=1;
  for(const l in STACK)s.stacks[l]=STACK[l].slice();
}

// a step is a title, at most one plain sentence on what the thing is, and what to click; the why is left for the players to find
const TURNS=[
 {p:0,head:'Setup',steps:[
  {read:'Begin',t:'You are a merchant brewer',x:D.STORY},
  {m:{k:'keep',t:'kiln'},t:'Greta’s first building',x:'You play both houses. Greta is red and Hinrich is blue.',go:'Click the <b>Malt kiln</b>.'}]},
 {p:1,head:'Setup',steps:[
  {m:{k:'keep',t:'cold'},t:'Hinrich’s first building',go:'Click the <b>Cold cellar</b>.'}]},
 // ---- round 1
 {p:0,steps:[
  {m:{k:'move',to:'brew'},t:'Move',x:'A turn is a move, an action and a slot.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gruit'},t:'Brew a beer',x:'The die is the cask and shows its age. A Gruit is ready at once.',go:'Click <b>Gruit</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'Load the cask',x:'You choose the town, and set your die on its ring.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Move',x:'Two houses may stand on one space.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gruit'},t:'Brew a beer',x:'You can load a beer only when it is ready, and a Gruit is ready at 1.',go:'Click <b>Gruit</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'Load the last berth',x:'A full Ship sails at once. Its dice go into the town and wait there.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'}]},
 // ---- round 2
 {p:0,steps:[
  {m:{k:'move',to:'harbor'},t:'Move',x:'You move to a space beside your own.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'Bring in a Ship',x:'You gain its cargo.',go:'Click the <b>Bergen</b> Ship.'},
  {m:{k:'dock',s:2},t:'Dock it',go:'Click the <b>hops</b> slot beside the Harbor.'},
  {m:{k:'grain',s:1},t:'Use a slot',go:'Click the <b>grain</b> beside the Harbor.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'harbor'},t:'Move',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:1},t:'Bring in a Ship',go:'Click the <b>London</b> Ship.'},
  {m:{k:'dock',s:3},t:'Dock it',go:'Click the glowing slot beside the <b>Cellar</b>.'},
  {m:{k:'grain',s:1},t:'Use a slot',go:'Click the <b>grain</b>.'}]},
 // ---- round 3
 {p:0,steps:[
  {m:{k:'move',to:'brew'},t:'Move',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gruit'},t:'Brew a beer',x:'You have four dice, and one is still in Rostock.',go:'Click <b>Gruit</b>.'},
  {m:{k:'grain',s:0},t:'Use a slot',go:'Click the <b>grain</b> beside Brew.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Move',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'hopped'},t:'Brew a beer',x:'A Hopped starts at 1 and is ready at 2, so it must age before you load it.',go:'Click <b>Hopped</b>.'},
  {m:{k:'grain',s:0},t:'Use a slot',go:'Click the <b>grain</b>.'}]},
 // ---- round 4
 {p:0,steps:[
  {m:{k:'move',to:'build'},t:'Move',go:'Click <b>Build</b>.'},
  {m:{k:'open',t:'rostock'},t:'Open a taphouse',x:'You pay the town’s price, and your die comes home.',go:'Click <b>Rostock</b>.'},
  {m:{k:'raise',t:'granary',at:6},t:'Take the town’s reward',x:'Rostock gives a building for free. On the Wharf, everyone may use it.',go:'Click the <b>Granary’s Wharf side</b>, then the <b>grain</b> slot beside Build.'},
  {m:{k:'again'},t:'Build a second time',x:'You may pay 2 grain to build once more.',go:'Click <b>Build again</b>.'},
  {m:{k:'draw',l:'riga'},t:'Draw 2 buildings',x:'You may draw from any line where your taphouse is open.',go:'Click the <b>stack</b> beside Riga.'},
  {m:{k:'raise',t:'exchange',at:'home'},t:'Take 1 of them',x:'The other one goes to the bottom of the stack.',go:'Click the <b>Exchange’s home side</b>.'},
  {m:{k:'learn',b:'duckstein'},t:'Take a recipe',x:'A building raised at home brings a recipe.',go:'Click <b>Duckstein</b>.'},
  {m:{k:'tile',s:6},t:'Use a building',x:'The slot still gives its grain, and then the building works too.',go:'Click the <b>Granary</b>.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'build'},t:'Move',go:'Click <b>Build</b>.'},
  {m:{k:'open',t:'rostock'},t:'Open your taphouse',go:'Click <b>Rostock</b>.'},
  {m:{k:'raise',t:'granary2',at:'home'},t:'Take the town’s reward',x:'On the Wharf, a line building makes its line’s taphouses worth more.',go:'Click the <b>Granary’s home side</b>.'},
  {m:{k:'learn',b:'gose'},t:'Take a recipe',go:'Click <b>Gose</b>.'},
  {m:{k:'tile',s:6},t:'Use a building',x:'Greta raised it, but anyone may use it.',go:'Click the <b>Granary</b> beside Build.'}]},
 // ---- round 5
 {p:0,steps:[
  {m:{k:'move',to:'cellar'},t:'Move',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Run your cellar line',x:'It runs from left to right on your own board.',go:'Click <b>Run the cellar line</b>.'},
  {m:{k:'use',t:'kiln'},t:'Use your first building',go:'Click the <b>Malt kiln</b>.'},
  {m:{k:'use',t:'exchange',to:'hops'},t:'Use your second building',go:'Click <b>2 grain for 2 hops</b>.'},
  {m:{k:'load',s:3,c:0,t:'kampen'},t:'Load a cask',x:'The pilot has moved. Any Ship it reaches must leave.',go:'Click the <b>London Ship</b>, then <b>Kampen</b>.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'cellar'},t:'Move',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Run your cellar line',go:'Click <b>Run the cellar line</b>.'},
  {m:{k:'up',c:0},t:'Age your beer',x:'One age point makes the Hopped ready, and none goes past ready.',go:'Click the <b>Hopped</b>.'},
  {m:{k:'up',c:0},t:'Use your Cold cellar',x:'At home it works in the cellar line, and it can take a die past ready.',go:'Click the <b>Hopped</b>.'},
  {m:{k:'use',t:'granary2'},t:'Use your home building',go:'Click the <b>Granary on your own board</b>.'},
  {m:{k:'load',s:3,c:0,t:'kampen'},t:'Load the last berth',x:'Two more dice land. Now each house has a taphouse to open in Kampen.',go:'Click the <b>London Ship</b>, then <b>Kampen</b>.'}]}
];
const END={t:"The game is yours",x:"When the Ship piece reaches the end of its track, finish the round and play one more. The most points wins."};
// one flat list; each step knows its player and its turn
const STEPS=[];let k=0;TURNS.forEach(T=>{if(!T.head)k++;T.steps.forEach((x,i)=>STEPS.push(Object.assign({p:T.p,head:T.head||'Turn '+k+' of '+(TURNS.length-2)},x)));});
const fits=(m,want)=>Object.keys(want).every(q=>m[q]===want[q]);

const L={deal,after,STEPS,END,fits,NAMES};
if(typeof module!=='undefined'&&module.exports)module.exports=L;else root.MBL=L;
})(typeof self!=='undefined'?self:this);
