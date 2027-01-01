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

// a step is a title, at most one plain sentence on what the thing is, and what to click; the why is left for the players to find
const TURNS=[
 {p:0,head:'Setup',steps:[
  {read:'Begin',t:'You are a merchant brewer',x:D.STORY},
  {m:{k:'keep',t:'kiln'},t:'Greta’s first building',x:'You play both houses. Greta is red and Hinrich is blue.',go:'Click the <b>Malt kiln</b>.'}]},
 {p:1,head:'Setup',steps:[
  {m:{k:'keep',t:'cold'},t:'Hinrich’s first building',go:'Click the <b>Cold cellar</b>.'}]},
 // ---- round 1
 {p:0,steps:[
  {m:{k:'move',to:'harbor'},t:'Move',x:'A turn is a move, an action and a slot.',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'Bring in a Ship',x:'You gain its cargo.',go:'Click the <b>London</b> Ship.'},
  {m:{k:'dock',s:3},t:'Dock it',go:'Click the glowing slot beside the <b>Cellar</b>.'},
  {m:{k:'grain',s:1},t:'Use a slot',go:'Click the <b>grain</b> beside the Harbor.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Move',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gruit'},t:'Brew a beer',x:'The die is the cask, and it shows the beer’s age.',go:'Click <b>Gruit</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'Load the cask',x:'A taphouse on its side is waiting for its Ship to sail.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'}]},
 // ---- round 2
 {p:0,steps:[
  {m:{k:'move',to:'brew'},t:'Move',x:'You move to a space beside your own.',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'hopped'},t:'Brew a beer',go:'Click <b>Hopped</b>.'},
  {m:{k:'load',s:0,t:'rostock'},t:'Load the last berth',x:'A full Ship sails, and its taphouses stand up.',go:'Click the <b>Ship</b>, then <b>Rostock</b>.'},
  {m:{k:'raise',t:'granary',at:7},t:'Raise a building',x:'Only the player who loads the last cask may do this.',go:'Click the <b>Granary’s Wharf side</b>, then the glowing slot beside <b>Brew</b>.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'build'},t:'Move',go:'Click <b>Build</b>.'},
  {m:{k:'draw',l:'riga'},t:'Draw 2 buildings',x:'You may draw from any line where you have a taphouse.',go:'Click the <b>stack</b> beside Riga.'},
  {m:{k:'raise',t:'exchange',at:'home'},t:'Take 1 of them',x:'The other one goes to the bottom of the stack.',go:'Click the <b>Exchange’s home side</b>.'},
  {m:{k:'learn',b:'gose'},t:'Take a recipe',x:'A building raised at home brings a recipe.',go:'Click <b>Gose</b>.'},
  {m:{k:'grain',s:6},t:'Use a slot',go:'Click the <b>grain</b>.'}]},
 // ---- round 3
 {p:0,steps:[
  {m:{k:'move',to:'harbor'},t:'Move',go:'Click <b>Harbor</b>.'},
  {m:{k:'ship',src:0},t:'Bring in a Ship',go:'Click the <b>Riga</b> Ship.'},
  {m:{k:'dock',s:4},t:'Dock it',go:'Click the other slot beside the <b>Cellar</b>.'},
  {m:{k:'grain',s:1},t:'Use a slot',go:'Click the <b>grain</b>.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'brew'},t:'Move',go:'Click <b>Brew</b>.'},
  {m:{k:'brew',b:'gose'},t:'Brew a beer',go:'Click <b>Gose</b>.'},
  {m:{k:'tile',s:7},t:'Use a building',x:'Anyone may use a building on the Wharf.',go:'Click the <b>Granary</b> beside Brew.'},
  {m:{k:'use',t:'granary'},t:'Take the grain',go:'Click <b>Gain 3 grain</b>.'}]},
 // ---- round 4
 {p:0,steps:[
  {m:{k:'move',to:'cellar'},t:'Move',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Run your cellar line',x:'It runs from left to right on your own board.',go:'Click <b>Run the cellar line</b>.'},
  {m:{k:'use',t:'kiln'},t:'Use your home building',go:'Click the <b>Malt kiln</b>.'},
  {m:{k:'load',s:3,c:0,t:'kampen'},t:'Load the cask',x:'The pilot has moved. Any Ship it reaches must leave.',go:'Click the <b>London Ship</b>, then <b>Kampen</b>.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'harbor'},t:'Move',go:'Click <b>Harbor</b>.'},
  {m:{k:'hops',s:2},t:'Buy hops',go:'Click the <b>hops</b> beside the Harbor.'}]},
 // ---- round 5
 {p:0,steps:[
  {m:{k:'move',to:'build'},t:'Move',go:'Click <b>Build</b>.'},
  {m:{k:'draw',l:'riga'},t:'Draw 2 buildings',go:'Click the <b>stack</b> beside Riga.'},
  {m:{k:'raise',t:'granary',at:'home'},t:'Take 1 of them',go:'Click the <b>Granary’s home side</b>.'},
  {m:{k:'learn',b:'duckstein'},t:'Take a recipe',go:'Click <b>Duckstein</b>.'},
  {m:{k:'grain',s:6},t:'Use a slot',go:'Click the <b>grain</b>.'}]},
 {p:1,steps:[
  {m:{k:'move',to:'cellar'},t:'Move',go:'Click <b>Cellar</b>.'},
  {m:{k:'cellar'},t:'Run your cellar line',go:'Click <b>Run the cellar line</b>.'},
  {m:{k:'up',c:0},t:'Age your beer',go:'Click the <b>Gose</b>.'},
  {m:{k:'up',c:0},t:'Age it again',go:'Click the <b>Gose</b>.'},
  {m:{k:'skip'},t:'The Exchange',x:'You may skip a building.',go:'Click <b>Skip</b>.'},
  {m:{k:'load',s:4,c:0,t:'danzig'},t:'Load the cask',go:'Click the <b>Riga Ship</b>, then <b>Danzig</b>.'}]}
];
const END={t:'The game is yours',x:'The game ends after '+DIALS.shipsEnd[2]+' Ships. The most points wins.'};
// one flat list; each step knows its player and its turn
const STEPS=[];let k=0;TURNS.forEach(T=>{if(!T.head)k++;T.steps.forEach((x,i)=>STEPS.push(Object.assign({p:T.p,head:T.head||'Turn '+k+' of '+(TURNS.length-2)},x)));});
const fits=(m,want)=>Object.keys(want).every(q=>m[q]===want[q]);

const L={deal,after,STEPS,END,fits,NAMES};
if(typeof module!=='undefined'&&module.exports)module.exports=L;else root.MBL=L;
})(typeof self!=='undefined'?self:this);
