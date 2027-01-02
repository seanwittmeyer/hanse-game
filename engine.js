// Brew, the merchant brewers of the Hanse — THE ENGINE. The whole game as plain data and three functions:
//   legal(s)      every move the player to decide may make now
//   apply(s, m)   makes that move, then runs on to the next decision
//   score(s, p)   a player's points, by where they come from
// The log line {k:'pass'} marks a step that held nothing this player could do, with the table as it was: why.js says what stood in the way.
// The log line {k:'reveal'} marks a move that turned up something hidden from every player: the page lets nobody undo past it.
// Every log line and every step still to come carries `by`, the log line that caused it, back to the move of the worker: because.js puts that in words.
// No page, no clock and no hidden state: play.html, the AI and the test harness all drive this file.
// The facts (costs, counts, tiles, beers) live in rules-data.js.
(function(root){
'use strict';
const D=(typeof module!=='undefined'&&module.exports)?require('./rules-data.js'):root.MBD;
const {DIALS,LINES,TOWNS,AGES,SPOTS,BEERS,JOPEN,TILES,PRESTIGE,SHIPS,SPACES,SLOTS,LN,BN}=D;
const TN=Object.keys(TOWNS),LEARN=BN.filter(b=>BEERS[b].step==='town'||BEERS[b].step==='strong');

const isLine=k=>!!(TILES[k]&&TILES[k].base);

// ---- chance: one number in the state, so a saved game replays the same ----
function rnd(s){let a=s.rng=(s.rng+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;}
function shuffle(s,a){for(let i=a.length-1;i>0;i--){const j=rnd(s)*(i+1)|0;const x=a[i];a[i]=a[j];a[j]=x;}return a;}

// ---- setup ----
// every Ship of the game, shuffled; with 2 players, the two-berth Ships only
function ships(s){const o=[];LN.forEach((l,li)=>SHIPS.forEach(([b,g,h,c])=>{if(s.np===2&&b>2)return;for(let i=0;i<c[li];i++)o.push({line:l,b,g,h});}));return shuffle(s,o);}
// opts: {players:[{name,color,ai}], seed}
function newGame(opts){
  const n=opts.players.length;
  const s={np:n,rng:(opts.seed==null?Math.random()*4294967296:opts.seed)|0,round:1,first:0,turn:0,phase:'setup',ending:false,over:false,
    slots:SLOTS.map(()=>({tile:null,ship:null})),deck:[],show:[],stacks:{},pilot:0,sailed:0,full:0,lastRound:0,charterOut:false,sail:null,
    tokens:{},row:[],recs:{},wait:[],feast:DIALS.feast.slice(),prestige:[],jopen:[],q:[],ev:[],
    players:opts.players.map((p,i)=>({id:i,name:p.name,color:p.color,ai:p.ai||null,grain:DIALS.startGrain,hops:DIALS.startHops,
      at:DIALS.startSpace,cellar:DIALS.startBeers.map(b=>({b,d:BEERS[b].start})),line:[],recipes:DIALS.startRecipes.slice(),off:{},rows:{},aboard:0,land:[],pub:[],halls:0,filled:0,jop:null,jopAt:null,feast:0,pts:{build:0},turns:0}))};
  s.deck=ships(s);
  // two starting buildings each, all of different kinds; the Wharf draws from the ones nobody kept, and the stacks are made after that
  const basic=Object.keys(TILES).filter(k=>!TILES[k].base),all=basic.concat(basic),deal=[],own=shuffle(s,DIALS.starters.slice());
  s.first=s.turn=opts.first==null?rnd(s)*n|0:opts.first;
  for(let i=0;i<n;i++){const a=own.splice(0,DIALS.startPick);a.forEach(k=>all.splice(all.indexOf(k),1));deal.push(a);}
  LN.forEach(l=>s.stacks[l]=[]);s.box=all;
  do{s.wait=shuffle(s,LEARN.slice());s.row=s.wait.splice(0,DIALS.recipeRow);}while(new Set(s.row.map(b=>BEERS[b].step)).size<2);   // all of one kind: deal them again
  s.row.forEach(b=>s.recs[b]=DIALS.recipeCopies(n));
  s.prestige=shuffle(s,Object.keys(PRESTIGE)).slice(0,DIALS.prestigeDeal(n));
  s.jopen=shuffle(s,Object.keys(JOPEN)).slice(0,DIALS.jopenShow(n));
  const c=s.deck.pop();s.slots[DIALS.firstShip].ship={line:c.line,b:c.b,g:c.g,h:c.h,ch:0,load:[]};s.pilot=DIALS.firstPilot;
  while(s.show.length<DIALS.show)s.show.push(s.deck.pop());
  for(let i=n-1;i>=0;i--){const j=(s.first+i)%n;s.q.push({k:'pick',p:j,opts:deal[j]});}
  settle(s);return s;
}

// ---- a fast copy, for undo and for the AI's look ahead ----
const aboard=a=>a.map(l=>({p:l.p,b:l.b,d:l.d}));
function clone(s){
  const o={np:s.np,rng:s.rng,round:s.round,first:s.first,turn:s.turn,phase:s.phase,ending:s.ending,over:s.over,
    slots:s.slots.map(x=>({tile:x.tile,ship:x.ship?{line:x.ship.line,b:x.ship.b,g:x.ship.g,h:x.ship.h,ch:x.ship.ch,load:aboard(x.ship.load)}:null})),
    box:s.box.slice(),deck:s.deck.slice(),show:s.show.slice(),stacks:{},pilot:s.pilot,sailed:s.sailed,full:s.full,lastRound:s.lastRound,charterOut:s.charterOut,sail:s.sail?Object.assign({},s.sail,{load:aboard(s.sail.load)}):null,
    tokens:Object.assign({},s.tokens),row:s.row.slice(),recs:Object.assign({},s.recs),wait:s.wait.slice(),feast:s.feast.slice(),prestige:s.prestige.slice(),jopen:s.jopen.slice(),
    q:s.q.map(t=>t.opts?Object.assign({},t,{opts:t.opts.slice()}):Object.assign({},t)),ev:null,
    players:s.players.map(p=>({id:p.id,name:p.name,color:p.color,ai:p.ai,grain:p.grain,hops:p.hops,at:p.at,cellar:p.cellar.map(c=>({b:c.b,d:c.d})),
      line:p.line.slice(),recipes:p.recipes.slice(),off:Object.assign({},p.off),rows:Object.assign({},p.rows),aboard:p.aboard,land:p.land.map(a=>({t:a.t,w:a.w,d:a.d})),pub:p.pub.slice(),halls:p.halls,filled:p.filled,
      jop:p.jop,jopAt:p.jopAt,feast:p.feast,pts:{build:p.pts.build},turns:p.turns}))};
  for(const l of LN)o.stacks[l]=s.stacks[l].slice();
  return o;
}
// hidden from every player: the order of the Ship deck below its top Ship, whose back shows its line, and of the building stacks
// below the face-up tile (and below the tiles a player is choosing from). The line buildings show on their backs
function reshuffle(s,seed){s.rng=seed|0;const d=s.deck,back=d.length?d[d.length-1].line:null;shuffle(s,d);
  if(back){let i=d.length-1;while(d[i].line!==back)i--;const x=d[i];d[i]=d[d.length-1];d[d.length-1]=x;}const t=top(s);
  const up=LN.map(l=>s.stacks[l].splice(Math.max(0,s.stacks[l].length-Math.max(1,t&&t.k==='take'&&t.line===l?t.n:1))));
  const a=shuffle(s,[].concat(...LN.map(l=>s.stacks[l].filter(k=>!isLine(k)))));   // a basic one may lie in any stack
  LN.forEach((l,x)=>{const st=s.stacks[l],b=shuffle(s,st.filter(isLine));for(let i=0;i<st.length;i++)st[i]=(isLine(st[i])?b:a).pop();st.push.apply(st,up[x]);});
  return s;}

// ---- reading the table ----
// the log line that what happens now comes from. It is set afresh for each step, and only while a log is kept (the AI looks ahead without one)
let cause=null;
const say=(s,e)=>{if(s.ev){if(cause)e.by=cause;s.ev.push(e);}};
const from=(s,e)=>{say(s,e);if(s.ev)cause=e;};   // a log line that causes what comes after it
const then=(s,...ts)=>{for(const t of ts){if(s.ev&&cause)t.by=cause;s.q.push(t);}};
const docked=s=>{let n=0;for(const x of s.slots)if(x.ship)n++;return n;};
const has=(p,k)=>p.line.includes(k)||p.pub.includes(k);   // a power at home, or one that stands on the wharf for everyone
const prestiges=p=>p.halls;                               // the prestige buildings this player raised
const farKey=p=>p.pub.length>0||p.line.some(k=>PRESTIGE[k]);
const dice=p=>DIALS.dice-p.cellar.length-p.aboard-p.land.length;
const room=p=>p.cellar.length<DIALS.cellar&&dice(p)>0;
const leads=(s,p,l)=>s.tokens[l]===p.id;
function hopPrice(s,p){if(has(p,'counting'))return 1;const c=DIALS.hopPrice[Math.min(DIALS.hopPrice.length-1,docked(s))];return Math.max(1,c-(leads(s,p,'london')?1:0));}
function lineCount(p,l){let n=0;for(const t of LINES[l].towns)n+=p.off[t]||0;return n;}
const pieces=p=>{let n=0;for(const t in p.off)n+=p.off[t];return n;};
// what every open taphouse on a line scores beyond its town: the line's buildings on the wharf set it
function lineValue(s,l){let n=0;for(const x of s.slots)if(x.tile&&TILES[x.tile]&&TILES[x.tile].line===l)n++;return n*DIALS.shieldPts;}
const knows=(p,step)=>p.recipes.some(b=>BEERS[b].step===step);
// is this player's craft ready for it: a town recipe opens the strong ones, a strong recipe the masterpiece
const crafts=(p,b)=>{const st=BEERS[b].step;return st==='strong'?knows(p,'town'):st==='master'?knows(p,'strong'):true;};
// what the die of a cask will show once it is aboard: loading a Duckstein increases it by 1
const beerAge=(b,d)=>Math.min(DIALS.topDie,d+(b==='duckstein'?1:0));
function brewable(p,b){const B=BEERS[b];
  if(!crafts(p,b)||(B.step==='master'?p.jop:!p.recipes.includes(b)))return false;
  return p.grain>=B.g&&p.hops>=B.h;}
const startDie=(p,b)=>Math.min(BEERS[b].max,BEERS[b].start+(has(p,'great')?1:0));
function lying(s,pid,t){let n=0;for(const a of s.players[pid].land)if(a.t===t)n++;return n;}   // dice of theirs that wait in the town
// the row of spaces a player's next taphouse in town t takes: the lowest where they have none and one is free; -1 if none is
function nextRow(s,p,t){
  const cap=SPOTS[TOWNS[t].kind],used=cap.map(()=>0);let mine=p.rows[t]||0;
  for(const q of s.players){const m=q.rows[t]||0;for(let r=0;r<cap.length;r++)if(m>>r&1)used[r]++;}
  for(const q of s.players)for(const a of q.land)if(a.t===t){used[a.w]++;if(q===p)mine|=1<<a.w;}
  for(let r=0;r<cap.length;r++)if(!(mine>>r&1)&&used[r]<cap[r])return r;
  return -1;}
// the towns on a line where a die of this player could land now: [town, the age it asks]
function targets(s,p,l){
  const out=[],ts=LINES[l].towns;
  if(pieces(p)+p.land.length>=DIALS.offices)return out;
  const key=farKey(p),far=ts[ts.length-1];
  for(let i=0;i<ts.length;i++){const t=ts[i],T=TOWNS[t],st=p.off[t]||0,ly=lying(s,p.id,t);
    if(T.kind==='far'&&!key)break;
    if(st||!ly){const r=nextRow(s,p,t);if(r>=0&&!(T.kind==='far'&&st+ly))out.push([t,Math.max(1,AGES[T.kind][r]-(st&&has(p,'guildhall')?1:0))]);}
    if(!st){if(key&&T.kind==='middle'&&has(p,'overseas')&&!p.off[far]&&!lying(s,p.id,far)&&nextRow(s,p,far)>=0)out.push([far,AGES.far[0]]);break;}
  }
  return out;
}
function met(p,k){switch(k){
  case 'guildhall':return LN.some(l=>lineCount(p,l)>=4);
  case 'counting':return LN.every(l=>lineCount(p,l)>0);
  case 'great':return p.cellar.some(c=>c.d>=3);
  case 'overseas':return TN.some(t=>TOWNS[t].kind==='middle'&&p.off[t]);
  case 'quay':return p.filled>=3;}}
// what a building costs: at the next home site, or on the wharf. One that a town gives is free on the wharf only
const FREE=[0,0];
const costOf=(p,home,free)=>{const c=home?DIALS.siteCost[p.line.length]:DIALS.wharfCost;return c&&(free&&!home?FREE:c);};
const pays=(p,c)=>!!c&&p.grain>=c[0]&&p.hops>=c[1];
const canHome=p=>pays(p,costOf(p,true));
const faceUp=(s,l)=>s.stacks[l][s.stacks[l].length-1];
// a line building that is bought asks for taphouses on its line; one that a town gives does not
const needs=(p,t)=>isLine(t)&&lineCount(p,TILES[t].line)<DIALS.lineNeed;
// the places one building could be raised now
function raiseMoves(s,p,t,free){const o=[];if(!free&&needs(p,t))return o;if(canHome(p))o.push({k:'raise',t,at:'home'});
  if(pays(p,costOf(p,false,free)))for(const i of wharfSlots(s,t))o.push({k:'raise',t,at:i});return o;}
// the slots building t may stand on: an empty one; a line building also over a basic one, a prestige building over either
function wharfSlots(s,t){const out=[],r=rank(t);for(let i=0;i<8;i++){const x=s.slots[i].tile;if(!x||rank(x)<r)out.push(i);}return out;}
const rank=t=>PRESTIGE[t]?3:isLine(t)?2:1;
// what a taphouse costs to open, where a die waits for it
const canOpen=(p,t)=>pays(p,TOWNS[t].cost);

// ---- the moves behind each printed action ----
function brewMoves(s,p){const o=[];if(!room(p))return o;for(const b of BN)if((p.recipes.includes(b)||b==='jopenbier')&&brewable(p,b)){if(b==='jopenbier')for(const j of s.jopen)o.push({k:'brew',b,j});else o.push({k:'brew',b});}return o;}
// a cask can be loaded only once its beer is ready
const ready=c=>c.d>=BEERS[c.b].max;
function loadMoves(s,p,only){
  const o=[];
  for(let i=0;i<8;i++){if(only!=null&&i!==only)continue;const h=s.slots[i].ship;if(!h||h.load.length>=h.b)continue;
    const seen={};p.cellar.forEach((c,ci)=>{if(!ready(c)||seen[c.b+c.d])return;seen[c.b+c.d]=1;o.push({k:'load',s:i,c:ci});});}
  return o;
}
// a full Ship has sailed: the towns where the owner of a die aboard may set it. With none in reach they take it back (t: null)
function landMoves(s,p,i){const l=s.sail.load[i],o=targets(s,p,s.sail.line).filter(x=>l.d>=x[1]).map(x=>({k:'land',t:x[0]}));return o.length?o:[{k:'land',t:null}];}
function shipMoves(s){const o=[];if(docked(s)>=DIALS.portRoom[s.np])return o;
  s.show.forEach((x,i)=>{if(x)o.push({k:'ship',src:i});});if(s.deck.length)o.push({k:'ship',src:'deck'});
  return o.concat(charterMoves(s));}
function charterMoves(s){if(s.charterOut||docked(s)>=DIALS.portRoom[s.np])return [];return LN.map(l=>({k:'ship',src:l}));}
// aging stops at the beer's ready age; an increase takes any die up to 6
const agesTo=c=>BEERS[c.b].max;
function upMoves(p,aging,not){const o=[],seen={};p.cellar.forEach((c,i)=>{if(i===not||c.d>=(aging?agesTo(c):DIALS.topDie)||seen[c.b+c.d])return;seen[c.b+c.d]=1;o.push({k:'up',c:i});});return o;}
function tileMoves(s,p,t,side){
  const mk=(x)=>Object.assign({k:'use',t,side},x);
  switch(TILES[t].base||t){
    case 'hopyard':case 'granary':return [mk({})];
    case 'guild':return side==='A'?[mk({})]:[mk({to:'grain'}),mk({to:'hops'})];
    case 'chandlery':return p.grain>0?[mk({})]:[];
    case 'tavern':{const seen={},o=[];p.cellar.forEach((c,i)=>{if(seen[c.b+c.d])return;seen[c.b+c.d]=1;o.push(mk({c:i}));});return o;}
    case 'weigh':return loadMoves(s,p,null);
    case 'pilothouse':return [mk({})];
    case 'shipyard':return charterMoves(s);
    case 'exchange':{const o=[];if(p.grain>=2)o.push(mk({to:'hops'}));if(p.hops>=2)o.push(mk({to:'grain'}));return o;}
    case 'racking':{const o=[],seen={};p.cellar.forEach((a,i)=>{if(a.d<2)return;p.cellar.forEach((c,j)=>{const q=a.b+a.d+c.b+c.d;if(i!==j&&c.d<DIALS.topDie&&!seen[q]){seen[q]=1;o.push(mk({c:i,to:j}));}});});return o;}
    case 'kiln':return room(p)?[mk({})]:[];
    case 'cold':return upMoves(p);
  }
  return [];
}
// a building's benefits are separate: the extra hop of a line building may be taken without its effect. Where the effect only gives goods there is nothing to choose
function useMoves(s,p,t,side){const o=tileMoves(s,p,t,side);return isLine(t)&&!PLAIN.includes(TILES[t].base)?o.concat({k:'hop'}):o;}
// second: the Build that 2 grain buys, which opens a taphouse or raises a prestige building and draws nothing
function buildMoves(s,p,second){
  const o=[],seen={};
  for(const a of p.land)if(!seen[a.t]&&canOpen(p,a.t)){seen[a.t]=1;o.push({k:'open',t:a.t});}   // a die that waits in a town
  if(!second)for(const l of LN)if(s.stacks[l].length&&lineCount(p,l)>0&&raiseMoves(s,p,faceUp(s,l)).length)o.push({k:'draw',l});   // draw from a line you have a taphouse on, if you can pay for what you take
  if(prestiges(p)<DIALS.prestigeEach)s.prestige.forEach(t=>{if(met(p,t))o.push.apply(o,raiseMoves(s,p,t));});
  return o;
}
function slotMoves(s,p){
  const o=[];SLOTS.forEach((sl,i)=>{if(sl.sp!==p.at)return;const x=s.slots[i];
    if(x.tile&&TILES[x.tile]&&(sl.good==='grain'||p.grain>=hopPrice(s,p)||useMoves(s,p,x.tile,'A').length))o.push({k:'tile',s:i});
    else if(sl.good==='grain')o.push({k:'grain',s:i});
    else if(p.grain>=hopPrice(s,p))o.push({k:'hops',s:i});
    if(x.ship)o.push.apply(o,loadMoves(s,p,i));});
  return o;
}
const SKIP={k:'skip'},PLAIN=['hopyard','granary','guild'];   // on the Wharf these three only give goods, so there is nothing to choose
// the task on top of the pile: who decides, and what they may do
const top=s=>s.q[s.q.length-1];
function actor(s){const t=top(s);return s.over||!t?-1:t.p;}
function legal(s){
  const t=top(s);if(!t||s.over)return [];const p=s.players[t.p];
  switch(t.k){
    case 'pick':return t.opts.map(x=>({k:'keep',t:x}));
    case 'move':return SPACES.filter(x=>x!==p.at).map(x=>({k:'move',to:x}));
    case 'act':{let o;
      if(p.at==='brew')o=brewMoves(s,p);else if(p.at==='harbor')o=shipMoves(s);else if(p.at==='build')o=buildMoves(s,p);else o=[{k:'cellar'}];
      return o.concat(SKIP);}
    case 'slot':return slotMoves(s,p).concat(SKIP);
    case 'line':{const b=t.b;return useMoves(s,p,b,'B').concat(SKIP);}
    case 'jopen':{const o=t.j==='age'?upMoves(p):t.j==='load'?loadMoves(s,p,null):t.j==='gruit'&&room(p)?[{k:'brew',b:'gruit',free:1}]:[];return o.length?o.concat(SKIP):o;}
    case 'also':return (p.grain>=hopPrice(s,p)?[{k:'hops'}]:[]).concat(SKIP);   // the hops of a slot with a building on it
    case 'tileA':{const o=useMoves(s,p,t.b,'A');return o.length&&!PLAIN.includes(TILES[t.b].base||t.b)?o.concat(SKIP):o;}
    case 'age':{const o=upMoves(p,true);return o.length?o.concat(SKIP):o;}
    case 'other':{const o=upMoves(p,false,t.c);return o.length?o.concat(SKIP):o;}
    case 'dock':{const o=[];for(let i=0;i<8;i++)if(!s.slots[i].ship)o.push({k:'dock',s:i});return o;}
    case 'good':return [{k:'good',g:'grain'},{k:'good',g:'hops'}];
    case 'buy':return (p.cellar.length===DIALS.cellar&&pays(p,DIALS.cellarRecipe)?learnable(s,p).map(b=>({k:'learn',b})):[]).concat(SKIP);
    case 'recipe':return learnable(s,p).map(b=>({k:'learn',b}));
    case 'land':return landMoves(s,p,t.i);
    case 'more':{const o=s.slots[t.s].ship?loadMoves(s,p,t.s):[];return o.length?o.concat(SKIP):o;}
    case 'again':{if(p.grain<DIALS.againCost)return [];p.grain-=DIALS.againCost;const o=buildMoves(s,p,true).length;p.grain+=DIALS.againCost;return o?[{k:'again'},SKIP]:[];}
    case 'build':return buildMoves(s,p,true);
    case 'take':{const st=s.stacks[t.line],o=[];new Set(st.slice(st.length-t.n).reverse()).forEach(x=>o.push.apply(o,raiseMoves(s,p,x,t.free)));return t.free&&o.length?o.concat(SKIP):o;}
  }
  return [];
}
const learnable=(s,p)=>s.row.filter(b=>s.recs[b]>0&&!p.recipes.includes(b)&&crafts(p,b));

// one recipe leaves its pile; an empty pile makes way for the next one waiting
function takeRecipe(s,b){if(--s.recs[b]>0||!s.wait.length)return;const n=s.wait.shift();s.row[s.row.indexOf(b)]=n;delete s.recs[b];s.recs[n]=DIALS.recipeCopies(s.np);say(s,{k:'pile',b,n});}
// the buildings drawn and not raised go to the bottom of the stack
function tidy(s,t,raised){const st=s.stacks[t.line];if(st.length>t.n)say(s,{k:'reveal'});const seen=st.splice(st.length-t.n);if(raised)seen.splice(seen.lastIndexOf(raised),1);st.unshift.apply(st,seen);}

// ---- what a move does ----
function doBrew(s,p,b,free){const B=BEERS[b];if(!free){p.grain-=B.g;p.hops-=B.h;}
  p.cellar.push({b,d:startDie(p,b)});
  from(s,{k:'brew',p:p.id,b,free:!!free});}
function gain(s,p,g,h,why,t){p.grain+=g;p.hops+=h;const e={k:'gain',p:p.id,g,h,why};if(t)e.t=t;say(s,e);}
function increase(s,p,i,n,aging){const c=p.cellar[i],a=c.d;c.d=Math.min(aging?agesTo(c):DIALS.topDie,a+n);say(s,{k:aging?'age':'up',p:p.id,b:c.b,a,d:c.d});}
function doLoad(s,p,m){
  const h=s.slots[m.s].ship,c=p.cellar.splice(m.c,1)[0],d=beerAge(c.b,c.d);p.aboard++;
  h.load.push({p:p.id,b:c.b,d});
  from(s,{k:'load',p:p.id,b:c.b,d,line:h.line,s:m.s});
  const pid=p.id;then(s,{k:'full',p:pid,s:m.s});
  if(c.b==='jopenbier'){then(s,{k:'jopen',p:pid,j:p.jop});if(p.line.length<DIALS.siteCost.length){p.jopAt=p.jop;say(s,{k:'flip',p:pid,j:p.jop});}}
  if(c.b==='mumme')then(s,{k:'more',p:pid,s:m.s});
  if(c.b==='keut')gain(s,p,2,0,'keut');
  if(c.b==='gose')gain(s,p,0,1,'gose');
  if(c.b==='zerbster'&&room(p))doBrew(s,p,'gruit',true);
}
function putBack(s,i){const h=s.slots[i].ship;s.slots[i].ship=null;if(h.ch)s.charterOut=false;return h;}
// a full Ship leaves its slot. Its dice land one by one, the one loaded first going first, and each owner chooses for their own die
function sailFull(s,i){
  const h=s.sail=putBack(s,i),by=h.load[h.load.length-1].p;h.by=by;h.at=0;h.s=i;
  from(s,{k:'sail',line:h.line,p:by,s:i});
  then(s,{k:'sailed',p:by});for(let j=h.load.length-1;j>=0;j--)then(s,{k:'land',p:h.load[j].p,i:j});
}
function landDie(s,p,i,t,was,only){const l=s.sail.load[i];p.aboard--;s.sail.at=i+1;
  if(t){p.land.push({t,w:nextRow(s,p,t),d:l.d});say(s,{k:'land',p:p.id,t,d:l.d,s:s.sail.s,i,only});}else say(s,{k:'back',p:p.id,d:l.d,s:s.sail.s,i,was});}
// every die is ashore: the filler keeps the Ship, and the Ship piece moves
function sailed(s){const h=s.sail,f=s.players[h.by];s.sail=null;s.sailed++;s.full++;
  if(!h.ch)f.filled++;   // the charter goes back beside the board
  if(has(f,'quay'))gain(s,f,3,0,'quay');
  if(s.full>=DIALS.track[s.np]&&!s.ending){s.ending=true;s.lastRound=s.round+1;say(s,{k:'ending',p:f.id});}   // the track is full: this round, and one more
}
function sendOff(s,i){                                   // the pilot reaches a Ship that is not full
  const h=putBack(s,i);if(!h.ch)s.deck.unshift({line:h.line,b:h.b,g:h.g,h:h.h});   // under the stack
  if(!h.load.length){say(s,{k:'empty',line:h.line});return;}
  s.sailed++;const c=cause;from(s,{k:'early',line:h.line,n:h.load.length,b:h.b});
  for(const l of h.load){const p=s.players[l.p];p.aboard--;gain(s,p,DIALS.failGrain,0,'early');}cause=c;
}
function movePilot(s,n){for(let k=0;k<n;k++){s.pilot=(s.pilot+1)%8;if(s.slots[s.pilot].ship)sendOff(s,s.pilot);}}
function takeShip(s,p,src){
  let c;if(s.deck.length&&(src==='deck'||typeof src==='number'))say(s,{k:'reveal'});
  if(typeof src==='number'){c=s.show[src];if(s.deck.length)s.show[src]=s.deck.pop();else s.show.splice(src,1);}
  else if(src==='deck')c=s.deck.pop();
  else {c={line:src,b:DIALS.charterBerths,g:0,h:0,ch:1};s.charterOut=true;}
  from(s,{k:'ship',p:p.id,line:c.line,b:c.b,ch:c.ch||0,src});
  then(s,{k:'dock',p:p.id,ship:{line:c.line,b:c.b,g:c.g,h:c.h,ch:c.ch||0}});
  if(c.g||c.h)gain(s,p,c.g,c.h,'cargo');
  if(leads(s,p,'bergen'))then(s,{k:'good',p:p.id});
}
function useTile(s,p,m){
  const A=m.side==='A';
  from(s,{k:'use',p:p.id,t:m.t,side:m.side});
  const k=TILES[m.t].base||m.t;
  switch(k){
    case 'hopyard':gain(s,p,0,A?2:1);break;
    case 'granary':gain(s,p,A?3:1,0);break;
    case 'guild':if(A)gain(s,p,1,1);else gain(s,p,m.to==='grain'?1:0,m.to==='hops'?1:0);break;
    case 'chandlery':p.grain--;gain(s,p,0,2);break;
    case 'tavern':{const c=p.cellar.splice(m.c,1)[0];say(s,{k:'serve',p:p.id,b:c.b});gain(s,p,A?2:1,A?2:1);break;}
    case 'pilothouse':movePilot(s,1);break;
    case 'exchange':if(m.to==='hops'){p.grain-=2;p.hops+=2;}else{p.hops-=2;p.grain+=2;}break;
    case 'racking':p.cellar[m.c].d--;increase(s,p,m.to,2);break;
    case 'kiln':doBrew(s,p,'gruit',true);break;
  }
}
// the top buildings of a stack, to raise one: paid for, or as a town's gift, which is free on the wharf
function drawFrom(s,p,l,free){const n=Math.min(DIALS.buildDraw+(leads(s,p,'novgorod')?1:0),s.stacks[l].length);if(!n){say(s,{k:'nostack',p:p.id,line:l});return;}from(s,{k:'draw',p:p.id,line:l,n,free});if(n>1)say(s,{k:'reveal'});then(s,{k:'take',p:p.id,line:l,n,free});}
// once you have built, you may pay to build again
function second(s,t){if(t.k==='act')then(s,{k:'again',p:t.p});}
function apply(s,m){
  const t=s.q.pop(),p=s.players[t.p];cause=t.by||null;
  if((t.k==='tileA'||t.k==='line')&&m.k!=='skip'){if(m.k!=='use')from(s,{k:'use',p:p.id,t:t.b,side:t.k==='line'?'B':'A'});if(isLine(t.b))gain(s,p,0,DIALS.lineHops,'trade',t.b);}   // with its effect or without it, a line building gives its hop
  switch(m.k){
    case 'skip':if(t.k==='take')tidy(s,t);break;
    case 'keep':{const o=t.opts.find(x=>x!==m.t);s.box.push(o);   // the other goes back in the box
      p.line.push(m.t);p.pts.build+=DIALS.homePts;say(s,{k:'start',p:p.id,t:m.t});break;}
    case 'move':p.at=m.to;from(s,{k:'move',p:p.id,to:m.to});then(s,{k:'slot',p:p.id},{k:'act',p:p.id});break;
    case 'brew':if(m.j){p.jop=m.j;s.jopen.splice(s.jopen.indexOf(m.j),1);}doBrew(s,p,m.b,m.free);
      if(m.b==='broyhan')then(s,{k:'other',p:p.id,c:p.cellar.length-1});break;
    case 'ship':takeShip(s,p,m.src);break;
    case 'dock':s.slots[m.s].ship=Object.assign({},t.ship,{load:[]});break;
    case 'good':gain(s,p,m.g==='grain'?1:0,m.g==='hops'?1:0,'bergen');break;
    case 'cellar':{from(s,{k:'cellar',p:p.id});then(s,{k:'pilot',p:p.id},{k:'buy',p:p.id});   // the last two steps: a full cellar may buy a recipe, then the pilot moves
      then(s,{k:'homeJopen',p:p.id});   // a Jopenbier tile lies on the first empty site, so it comes after the buildings
      for(let i=p.line.length-1;i>=0;i--)if(TILES[p.line[i]])then(s,{k:'line',p:p.id,b:p.line[i]});
      then(s,{k:'age',p:p.id,n:DIALS.startAge});break;}
    case 'up':increase(s,p,m.c,t.k==='jopen'?2:1,t.k==='age');if(t.k==='age'&&t.n>1)then(s,{k:'age',p:p.id,n:t.n-1});break;
    case 'raise':{
      const c=costOf(p,m.at==='home',t.free),up={k:'raise',p:p.id,t:m.t,at:m.at,c,free:!!t.free},by=cause;p.grain-=c[0];p.hops-=c[1];if(m.at==='home')up.n=p.line.length;else if(s.slots[m.at].tile)up.over=s.slots[m.at].tile;if(!t.n)second(s,t);if(s.ev){if(by)up.by=by;cause=up;}
      if(PRESTIGE[m.t]){s.prestige.splice(s.prestige.indexOf(m.t),1);p.halls++;if(m.at!=='home')for(const q of s.players)q.pub.push(m.t);}
      else{tidy(s,t,m.t);p.pts.build+=(m.at==='home'?DIALS.homePts:DIALS.wharfPts)+(isLine(m.t)?DIALS.linePts:0);}
      if(m.at==='home'){p.line.push(m.t);if(p.jopAt){const v=s.feast.shift()||0;p.jopAt=null;p.feast+=v;say(s,{k:'feast',p:p.id,v});}then(s,{k:'recipe',p:p.id,t:m.t});}else s.slots[m.at].tile=m.t;   // a building raised at home brings a recipe
      cause=by;say(s,up);break;}
    case 'draw':second(s,t);drawFrom(s,p,m.l,0);break;
    case 'again':p.grain-=DIALS.againCost;from(s,{k:'again',p:p.id});then(s,{k:'build',p:p.id});break;
    case 'open':{const i=p.land.findIndex(a=>a.t===m.t),a=p.land.splice(i,1)[0],T=TOWNS[m.t],l=T.line;
      p.grain-=T.cost[0];p.hops-=T.cost[1];p.off[a.t]=(p.off[a.t]||0)+1;p.rows[a.t]=(p.rows[a.t]||0)|1<<a.w;from(s,{k:'office',p:p.id,t:a.t,n:p.off[a.t]});
      const n=lineCount(p,l),w=s.tokens[l];if(w===undefined?n>=DIALS.leadAt:(w!==p.id&&n>lineCount(s.players[w],l))){s.tokens[l]=p.id;say(s,{k:'lead',p:p.id,line:l,from:w});}
      second(s,t);if(T.gift==='recipe')then(s,{k:'recipe',p:p.id,t:a.t});else drawFrom(s,p,l,1);break;}
    case 'grain':gain(s,p,DIALS.grainSlot+(leads(s,p,'riga')?1:0),0,'slot');break;
    case 'hops':{const c=hopPrice(s,p),n=docked(s);p.grain-=c;p.hops+=DIALS.hopsSlot;say(s,{k:'buy',p:p.id,c,n,fix:has(p,'counting')});break;}
    case 'tile':then(s,{k:'tileA',p:p.id,b:s.slots[m.s].tile});   // the building, after the goods it stands beside
      if(SLOTS[m.s].good==='grain')gain(s,p,DIALS.grainSlot+(leads(s,p,'riga')?1:0),0,'slot');else then(s,{k:'also',p:p.id});break;
    case 'load':doLoad(s,p,m);break;
    case 'land':landDie(s,p,t.i,m.t,t.was,!!t.only);break;
    case 'learn':{const c=t.k==='buy'?DIALS.cellarRecipe:null;if(c){p.grain-=c[0];p.hops-=c[1];}takeRecipe(s,m.b);p.recipes.push(m.b);say(s,{k:'learn',p:p.id,b:m.b,t:t.t,c,only:!!t.only});break;}
    case 'use':useTile(s,p,m);break;
    case 'hop':break;
  }
  settle(s);return s;
}
// run on until someone has a real decision
function settle(s){
  for(let guard=0;guard<500&&!s.over;guard++){
    const t=top(s);cause=t&&t.by||null;
    if(!t){endTurn(s);continue;}
    if(t.k==='full'){s.q.pop();const h=s.slots[t.s].ship;if(h&&h.load.length>=h.b)sailFull(s,t.s);continue;}
    if(t.k==='sailed'){s.q.pop();sailed(s);continue;}
    if(t.k==='homeJopen'){s.q.pop();const j=s.players[t.p].jopAt;if(j)then(s,{k:'jopen',p:t.p,j});continue;}   // asked when the line gets there: a Weigh house on the way may have loaded it
    if(t.k==='pilot'){s.q.pop();movePilot(s,DIALS.pilotSteps[s.np]);continue;}
    if(t.k==='jopen'&&(t.j==='grain'||t.j==='hops'||t.j==='star')){s.q.pop();const p=s.players[t.p];if(t.j==='star'){p.feast+=DIALS.jopenPts;say(s,{k:'jopstar',p:p.id});}else gain(s,p,t.j==='grain'?3:0,t.j==='hops'?2:0,'jopen');continue;}
    const o=legal(s);
    if(t.k==='recipe'&&!o.length){s.q.pop();say(s,{k:'norecipe',p:t.p});continue;}
    if(!o.length||(o.length===1&&o[0].k==='skip')){if(s.ev)say(s,{k:'pass',p:t.p,step:t.k,was:clone(s)});s.q.pop();if(t.k==='take')tidy(s,t);continue;}
    if(o.length===1&&(t.k==='recipe'||t.k==='land'||(t.k==='tileA'&&PLAIN.includes(TILES[t.b].base||t.b)))){if(s.ev){t.only=1;if(t.k==='land'&&!o[0].t)t.was=clone(s);}apply(s,o[0]);return;}
    return;
  }
}
function endTurn(s){
  if(s.phase==='setup'){   // some of the starting buildings nobody kept go on the Wharf, each where a die says, and belong to nobody. The other basic buildings are dealt into one stack a trade line, over that line's own buildings, the top one face up
    {const pool=shuffle(s,DIALS.starters.filter(k=>!s.players.some(p=>p.line.includes(k))));
      for(let i=0;i<DIALS.wharfStart;i++){const t=pool.pop(),d=1+(rnd(s)*DIALS.wharfDie|0);let n=d;s.box.splice(s.box.indexOf(t),1);while(s.slots[n].tile)n=n%DIALS.wharfDie+1;s.slots[n].tile=t;say(s,{k:'found',t,d,n});}
      const b=shuffle(s,s.box);for(const l of LN)s.stacks[l]=b.splice(0,DIALS.stackDeal);}
    for(const l of LN)s.stacks[l].unshift.apply(s.stacks[l],shuffle(s,Object.keys(TILES).filter(k=>isLine(k)&&TILES[k].line===l)));
    s.box=[];s.phase='play';s.turn=s.first;say(s,{k:'begin'});}
  else{s.players[s.turn].turns++;s.turn=(s.turn+1)%s.np;
    if(s.turn===s.first){if(s.ending&&s.round>=s.lastRound){s.over=true;s.phase='over';say(s,{k:'over'});return;}s.round++;}}
  then(s,{k:'move',p:s.turn});
}

// ---- scoring ----
function score(s,pid){
  const p=s.players[pid],r={offices:0,lines:0,leads:0,build:p.pts.build,prestige:DIALS.prestigePts*prestiges(p),feast:p.feast,total:0};
  for(const l of LN){for(const t of LINES[l].towns)r.offices+=(p.off[t]||0)*townPts(t);
    r.lines+=lineCount(p,l)*lineValue(s,l);if(s.tokens[l]===pid)r.leads+=DIALS.leadPts;}
  r.total=r.offices+r.lines+r.leads+r.build+r.prestige+r.feast;return r;
}
// what a town scores by itself: more the further it lies
const townPts=t=>DIALS[{near:'officePts',middle:'midPts',far:'farPts'}[TOWNS[t].kind]];
// best first: points, then offices, then goods; still level is shared
function ranking(s){return s.players.map(p=>({id:p.id,total:score(s,p.id).total,off:pieces(p),goods:p.grain+p.hops})).sort((a,b)=>b.total-a.total||b.off-a.off||b.goods-a.goods);}

// what move m costs the player to decide, [grain, hops], as apply() will take it. null: a move that never has a price; [0,0]: one that has, and is free now
function price(s,m){const t=top(s),p=s.players[t.p];
  switch(m.k){
    case 'brew':return m.free?FREE:[BEERS[m.b].g,BEERS[m.b].h];
    case 'open':return TOWNS[m.t].cost;
    case 'raise':return costOf(p,m.at==='home',t.free);
    case 'again':return [DIALS.againCost,0];
    case 'hops':return [hopPrice(s,p),0];
    case 'learn':return t.k==='buy'?DIALS.cellarRecipe:FREE;
    case 'use':{const b=TILES[m.t].base||m.t;return b==='chandlery'?[1,0]:b==='exchange'?(m.to==='hops'?[2,0]:[0,2]):b==='kiln'?FREE:null;}
  }
  return null;}

// how many Cellar visits until the pilot reaches each slot
const pilotNext=(s,i)=>Math.ceil((((i-s.pilot+8)%8)||8)/DIALS.pilotSteps[s.np]);

const E={D,newGame,ships,clone,reshuffle,legal,apply,actor,top,score,ranking,docked,hopPrice,lineCount,lineValue,needs,targets,pieces,met,has,room,leads,
  brewable,crafts,startDie,beerAge,ready,lying,wharfSlots,tileMoves,LEARN,TN,rnd,canHome,costOf,faceUp,nextRow,prestiges,learnable,price,pilotNext,isLine,dice,canOpen,farKey,townPts};
if(typeof module!=='undefined'&&module.exports)module.exports=E;else root.MBE=E;
})(typeof self!=='undefined'?self:this);
