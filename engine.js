// Merchant Brewer of the Hanse — THE ENGINE. The whole game as plain data and three functions:
//   legal(s)      every move the player to decide may make now
//   apply(s, m)   makes that move, then runs on to the next decision
//   score(s, p)   a player's points, by where they come from
// No page, no clock and no hidden state: play.html, the AI and the test harness all drive this file.
// The facts (costs, counts, tiles, beers) live in rules-data.js.
(function(root){
'use strict';
const D=(typeof module!=='undefined'&&module.exports)?require('./rules-data.js'):root.MBD;
const {DIALS,LINES,TOWNS,AGES,BEERS,TILES,PRESTIGE,SHIPS,SPACES,SLOTS,LN,BN}=D;
const TN=Object.keys(TOWNS),LEARN=BN.filter(b=>BEERS[b].step==='town'||BEERS[b].step==='strong');

// ---- chance: one number in the state, so a saved game replays the same ----
function rnd(s){let a=s.rng=(s.rng+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;}
function shuffle(s,a){for(let i=a.length-1;i>0;i--){const j=rnd(s)*(i+1)|0;const x=a[i];a[i]=a[j];a[j]=x;}return a;}

// ---- setup ----
// opts: {players:[{name,color,ai}], seed, brewTwo}
function newGame(opts){
  const n=opts.players.length;
  const s={np:n,rng:(opts.seed==null?Math.random()*4294967296:opts.seed)|0,round:1,first:0,turn:0,phase:'setup',ending:false,over:false,
    brewTwo:!!(opts.brewTwo==null?DIALS.brewTwo:opts.brewTwo),
    slots:SLOTS.map(()=>({tile:null,ship:null})),deck:[],show:[],stacks:{},pilot:0,sailed:0,charterOut:false,
    tokens:{},recs:{},feast:DIALS.feast.slice(),prestige:[],q:[],ev:[],
    players:opts.players.map((p,i)=>({id:i,name:p.name,color:p.color,ai:p.ai||null,grain:DIALS.startGrain,hops:DIALS.startHops,
      at:null,cellar:[],line:[],hand:[],recipes:DIALS.startRecipes.slice(),brewed:[],off:{},aboard:0,filled:0,jop:0,feast:0,pts:{ships:0,build:0},turns:0}))};
  LN.forEach((l,li)=>SHIPS.forEach(([b,g,h,c])=>{if(n===2&&b>2)return;for(let i=0;i<c[li];i++)s.deck.push({line:l,b,g,h});}));   // 2 players: the two-berth Ships only
  shuffle(s,s.deck);
  // the starting buildings come off the shuffled set first; what is left makes one stack a trade line
  const all=shuffle(s,Object.keys(TILES).concat(Object.keys(TILES))),deal=[];
  s.first=s.turn=opts.first==null?rnd(s)*n|0:opts.first;
  for(let i=0;i<n;i++){const a=[];while(a.length<DIALS.startPick){let j=all.length-1;while(j>0&&a.includes(all[j]))j--;a.push(all.splice(j,1)[0]);}deal.push(a);}
  LN.forEach(l=>s.stacks[l]=[]);for(const k of all){const st=s.stacks[TILES[k].line];if(st.length<DIALS.stackDeal)st.push(k);}
  LEARN.forEach(b=>s.recs[b]=DIALS.recipeCopies(n));
  s.prestige=shuffle(s,Object.keys(PRESTIGE)).slice(0,DIALS.prestigeDeal(n));
  const c=s.deck.pop();s.slots[DIALS.firstShip].ship={line:c.line,b:c.b,g:c.g,h:c.h,ch:0,load:[]};s.pilot=DIALS.firstPilot;
  while(s.show.length<DIALS.show)s.show.push(s.deck.pop());
  for(let i=n-1;i>=0;i--){const j=(s.first+i)%n;s.q.push({k:'pick',p:j,opts:deal[j]});}
  settle(s);return s;
}

// ---- a fast copy, for undo and for the AI's look ahead ----
function clone(s){
  const o={np:s.np,rng:s.rng,round:s.round,first:s.first,turn:s.turn,phase:s.phase,ending:s.ending,over:s.over,brewTwo:s.brewTwo,
    slots:s.slots.map(x=>({tile:x.tile,ship:x.ship?{line:x.ship.line,b:x.ship.b,g:x.ship.g,h:x.ship.h,ch:x.ship.ch,load:x.ship.load.map(l=>({p:l.p,b:l.b,d:l.d,t:l.t,r:l.r}))}:null})),
    deck:s.deck.slice(),show:s.show.slice(),stacks:{},pilot:s.pilot,sailed:s.sailed,charterOut:s.charterOut,
    tokens:Object.assign({},s.tokens),recs:Object.assign({},s.recs),feast:s.feast.slice(),prestige:s.prestige.slice(),
    q:s.q.map(t=>t.opts?Object.assign({},t,{opts:t.opts.slice()}):Object.assign({},t)),ev:null,
    players:s.players.map(p=>({id:p.id,name:p.name,color:p.color,ai:p.ai,grain:p.grain,hops:p.hops,at:p.at,cellar:p.cellar.map(c=>({b:c.b,d:c.d})),
      line:p.line.slice(),hand:p.hand.slice(),recipes:p.recipes.slice(),brewed:p.brewed.slice(),off:Object.assign({},p.off),aboard:p.aboard,filled:p.filled,
      jop:p.jop,feast:p.feast,pts:{ships:p.pts.ships,build:p.pts.build},turns:p.turns}))};
  for(const l of LN)o.stacks[l]=s.stacks[l].slice();
  return o;
}
// hidden from every player: the order of the ship deck and of the building stacks
function reshuffle(s,seed){s.rng=seed|0;shuffle(s,s.deck);for(const l of LN)shuffle(s,s.stacks[l]);return s;}

// ---- reading the table ----
const say=(s,e)=>{if(s.ev)s.ev.push(e);};
const docked=s=>{let n=0;for(const x of s.slots)if(x.ship)n++;return n;};
const has=(p,k)=>p.line.includes(k);
const prestiges=p=>{let n=0;for(const k of p.line)if(PRESTIGE[k])n++;return n;};
const room=p=>p.cellar.length<DIALS.cellar&&p.cellar.length+p.aboard<DIALS.dice;
const leads=(s,p,l)=>s.tokens[l]===p.id;
function hopPrice(s,p){if(has(p,'counting'))return 1;const c=DIALS.hopPrice[Math.min(DIALS.hopPrice.length-1,docked(s))];return Math.max(1,c-(leads(s,p,'london')?1:0));}
function lineCount(p,l){let n=0;for(const t of LINES[l].towns)n+=(p.off[t]||0)*(TOWNS[t].kind==='far'?DIALS.farCounts:1);return n;}
const pieces=p=>{let n=0;for(const t in p.off)n+=p.off[t];return n;};
function lineValue(s,l){let n=0;for(const x of s.slots)if(x.tile&&TILES[x.tile].line===l)n++;return n;}
const strongBrewed=p=>p.brewed.some(b=>BEERS[b].step==='strong');
const townBrewed=p=>p.brewed.some(b=>BEERS[b].step==='town');
const crafts=(p,b)=>BEERS[b].step==='strong'?townBrewed(p):true;   // is this player's craft ready to learn it
const beerAge=(b,d)=>d+(b==='duckstein'?1:0);
function brewable(p,b){const B=BEERS[b];
  if(B.step==='master'){if(p.jop||!strongBrewed(p))return false;}
  else if(!p.recipes.includes(b)||!crafts(p,b))return false;
  return p.grain>=B.g&&p.hops>=B.h;}
const startDie=(p,b)=>Math.min(BEERS[b].max,BEERS[b].start+(has(p,'great')?1:0));
function lying(s,pid,t){let n=0;for(const x of s.slots)if(x.ship)for(const l of x.ship.load)if(l.p===pid&&l.t===t)n++;return n;}
// the offices a player could open on a line now: [town, the age it asks]
function targets(s,p,l){
  const out=[],ts=LINES[l].towns;let laid=0;for(const x of s.slots)if(x.ship)for(const a of x.ship.load)if(a.p===p.id&&a.t)laid++;
  if(pieces(p)+laid>=DIALS.offices)return out;
  const key=prestiges(p)>0,far=ts[ts.length-1];
  for(let i=0;i<ts.length;i++){const t=ts[i],T=TOWNS[t],ages=AGES[T.kind],st=p.off[t]||0,ly=lying(s,p.id,t);
    if(T.kind==='far'&&!key)break;
    if(st+ly<ages.length&&(st||!ly))out.push([t,Math.max(1,ages[st+ly]-(st+ly>0&&has(p,'guildhall')?1:0))]);
    if(!st){if(key&&T.kind==='middle'&&has(p,'overseas')&&!p.off[far]&&!lying(s,p.id,far))out.push([far,AGES.far[0]]);break;}
  }
  return out;
}
function met(p,k){switch(k){
  case 'guildhall':return LN.some(l=>lineCount(p,l)>=4);
  case 'counting':return LN.every(l=>lineCount(p,l)>0);
  case 'great':return strongBrewed(p);
  case 'overseas':return TN.some(t=>TOWNS[t].kind==='middle'&&p.off[t]);
  case 'quay':return p.filled>=3;}}
const canHome=(p,t)=>{const c=DIALS.siteCost[p.line.length];return !!c&&p.grain>=c[0]&&p.hops>=c[1]&&!p.line.includes(t);};
function wharfSlots(s,t){if(s.slots.some(x=>x.tile===t))return [];
  const out=[];for(let i=0;i<8;i++)if(!s.slots[i].tile)out.push(i);return out;}

// ---- the moves behind each printed action ----
function brewMoves(p){const o=[];if(!room(p))return o;for(const b of BN)if((p.recipes.includes(b)||b==='jopenbier')&&brewable(p,b))o.push({k:'brew',b});return o;}
function loadMoves(s,p,only){
  const o=[];
  for(let i=0;i<8;i++){if(only!=null&&i!==only)continue;const h=s.slots[i].ship;if(!h||h.load.length>=h.b)continue;
    const tg=targets(s,p,h.line);const seen={};
    p.cellar.forEach((c,ci)=>{if(c.b==='jopenbier'||seen[c.b+c.d])return;seen[c.b+c.d]=1;
      for(const [t,a] of tg)if(beerAge(c.b,c.d)>=a)o.push({k:'load',s:i,c:ci,t});
      o.push({k:'load',s:i,c:ci,t:null});});}
  return o;
}
function shipMoves(s){const o=[];if(docked(s)>=DIALS.portRoom[s.np])return o;
  s.show.forEach((x,i)=>{if(x)o.push({k:'ship',src:i});});if(s.deck.length)o.push({k:'ship',src:'deck'});
  return o.concat(charterMoves(s));}
function charterMoves(s){if(s.charterOut||docked(s)>=DIALS.portRoom[s.np])return [];return LN.map(l=>({k:'ship',src:l}));}
function upMoves(p,not){const o=[],seen={};p.cellar.forEach((c,i)=>{if(i===not||c.d>=BEERS[c.b].max||seen[c.b+c.d])return;seen[c.b+c.d]=1;o.push({k:'up',c:i});});return o;}
function tileMoves(s,p,t,side){
  const mk=(x)=>Object.assign({k:'use',t,side},x);
  switch(t){
    case 'hopyard':case 'granary':return [mk({})];
    case 'guild':return side==='A'?[mk({})]:p.grain>=DIALS.guildFee?learnable(s,p).map(b=>mk({b})):[];
    case 'chandlery':return p.grain>0?[mk({})]:[];
    case 'tavern':{const seen={},o=[];p.cellar.forEach((c,i)=>{if(c.b==='jopenbier'||seen[c.b+c.d])return;seen[c.b+c.d]=1;o.push(mk({c:i}));});return o;}
    case 'weigh':return loadMoves(s,p,null);
    case 'pilothouse':return [mk({})];
    case 'shipyard':return charterMoves(s);
    case 'exchange':{const o=[];if(p.grain>=2)o.push(mk({to:'hops'}));if(p.hops>=2)o.push(mk({to:'grain'}));return o;}
    case 'racking':{const o=[],seen={};p.cellar.forEach((a,i)=>{if(a.d<2)return;p.cellar.forEach((c,j)=>{const q=a.b+a.d+c.b+c.d;if(i!==j&&c.d<BEERS[c.b].max&&!seen[q]){seen[q]=1;o.push(mk({c:i,to:j}));}});});return o;}
    case 'kiln':return room(p)?[mk({})]:[];
    case 'cold':return upMoves(p);
  }
  return [];
}
function buildMoves(s,p){
  const o=[],seen={};
  p.hand.forEach(t=>{if(seen[t])return;seen[t]=1;
    if(canHome(p,t))o.push({k:'raise',t,at:'home'});
    if(p.grain>=DIALS.wharfCost[0]&&p.hops>=DIALS.wharfCost[1])for(const i of wharfSlots(s,t))o.push({k:'raise',t,at:i});});
  if(prestiges(p)<DIALS.prestigeEach)s.prestige.forEach(t=>{if(met(p,t)&&canHome(p,t))o.push({k:'raise',t,at:'home'});});
  if(p.cellar.some(c=>c.b==='jopenbier'&&c.d>=BEERS.jopenbier.max))o.push({k:'feast'});
  return o;
}
function slotMoves(s,p){
  const o=[];SLOTS.forEach((sl,i)=>{if(sl.sp!==p.at)return;const x=s.slots[i];
    if(x.tile){if(tileMoves(s,p,x.tile,'A').length)o.push({k:'tile',s:i});}
    else if(sl.good==='grain')o.push({k:'grain',s:i});
    else if(p.grain>=hopPrice(s,p))o.push({k:'hops',s:i});
    if(x.ship)o.push.apply(o,loadMoves(s,p,i));});
  return o;
}
const SKIP={k:'skip'};
// the task on top of the pile: who decides, and what they may do
const top=s=>s.q[s.q.length-1];
function actor(s){const t=top(s);return s.over||!t?-1:t.p;}
function legal(s){
  const t=top(s);if(!t||s.over)return [];const p=s.players[t.p];
  switch(t.k){
    case 'pick':return t.opts.map(x=>({k:'keep',t:x}));
    case 'move':return SPACES.filter(x=>x!==p.at).map(x=>({k:'move',to:x}));
    case 'act':{let o;
      if(p.at==='brew')o=brewMoves(p);else if(p.at==='harbor')o=shipMoves(s);else if(p.at==='build')o=buildMoves(s,p);else o=[{k:'cellar'}];
      return o.concat(SKIP);}
    case 'again':return room(p)&&brewable(p,t.b)?[{k:'brew',b:t.b},SKIP]:[];
    case 'slot':return slotMoves(s,p).concat(SKIP);
    case 'line':{const b=t.b;return tileMoves(s,p,b,'B').concat(SKIP);}
    case 'tileA':return tileMoves(s,p,t.b,'A');
    case 'age':{const o=upMoves(p);return o.length?o.concat(SKIP):o;}
    case 'other':{const o=upMoves(p,t.c);return o.length?o.concat(SKIP):o;}
    case 'dock':{const o=[];for(let i=0;i<8;i++)if(!s.slots[i].ship)o.push({k:'dock',s:i});return o;}
    case 'good':return [{k:'good',g:'grain'},{k:'good',g:'hops'}];
    case 'recipe':return learnable(s,p).map(b=>({k:'learn',b}));
    case 'more':{const o=s.slots[t.s].ship?loadMoves(s,p,t.s):[];return o.length?o.concat(SKIP):o;}
    case 'win':{const seen={};return t.opts.filter(x=>!seen[x]&&(seen[x]=1)).map(x=>({k:'keep',t:x}));}
  }
  return [];
}
const learnable=(s,p)=>LEARN.filter(b=>s.recs[b]>0&&!p.recipes.includes(b)&&crafts(p,b)&&!saved(s,p,b));
function saved(s,p,b){for(const x of s.slots)if(x.ship)for(const l of x.ship.load)if(l.p===p.id&&l.r===b)return true;return false;}

// ---- what a move does ----
function doBrew(s,p,b,free){const B=BEERS[b];if(!free){p.grain-=B.g;p.hops-=B.h;}
  p.cellar.push({b,d:startDie(p,b)});if(b==='jopenbier')p.jop=1;if(!p.brewed.includes(b))p.brewed.push(b);
  say(s,{k:'brew',p:p.id,b,free:!!free});}
function gain(s,p,g,h,why){p.grain+=g;p.hops+=h;say(s,{k:'gain',p:p.id,g,h,why});}
function turnUp(s,p,i,n){const c=p.cellar[i];const a=c.d;c.d=Math.min(BEERS[c.b].max,c.d+n);say(s,{k:'up',p:p.id,b:c.b,a,d:c.d});}
function doLoad(s,p,m){
  const h=s.slots[m.s].ship,c=p.cellar.splice(m.c,1)[0];p.aboard++;
  h.load.push({p:p.id,b:c.b,d:c.d,t:m.t||null,r:null});
  say(s,{k:'load',p:p.id,b:c.b,d:c.d,line:h.line,t:m.t||null,s:m.s});
  const pid=p.id;s.q.push({k:'full',p:pid,s:m.s});
  if(c.b==='mumme')s.q.push({k:'more',p:pid,s:m.s});
  if(m.t&&!p.off[m.t]&&!learnable(s,p).length)gain(s,p,DIALS.recipeNone,0,'norecipe');
  else if(m.t&&!p.off[m.t])s.q.push({k:'recipe',p:pid,s:m.s,i:h.load.length-1});
  if(c.b==='keut')gain(s,p,2,0,'keut');
  if(c.b==='gose')gain(s,p,0,1,'gose');
  if(c.b==='zerbster'&&room(p))doBrew(s,p,'gruit',true);
}
function putBack(s,i){const h=s.slots[i].ship;s.slots[i].ship=null;if(h.ch)s.charterOut=false;return h;}
function sailFull(s,i){
  const h=putBack(s,i),by=h.load[h.load.length-1],f=s.players[by.p];s.sailed++;
  say(s,{k:'sail',line:h.line,p:f.id,s:i});
  for(const l of h.load){const p=s.players[l.p];p.aboard--;
    if(l.t){p.off[l.t]=(p.off[l.t]||0)+1;say(s,{k:'office',p:p.id,t:l.t,n:p.off[l.t]});}
    if(l.r){p.recipes.push(l.r);say(s,{k:'learn',p:p.id,b:l.r});}}
  for(const l of h.load){const n=lineCount(s.players[l.p],h.line),w=s.tokens[h.line];
    if(w===undefined?n>=DIALS.leadAt:(w!==l.p&&n>lineCount(s.players[w],h.line))){s.tokens[h.line]=l.p;say(s,{k:'lead',p:l.p,line:h.line,from:w});}}
  f.filled++;f.pts.ships+=DIALS.fillPts;
  if(has(f,'quay'))gain(s,f,3,0,'quay');
  const st=s.stacks[h.line],n=Math.min(st.length,DIALS.search[BEERS[by.b].step]+(leads(s,f,'novgorod')?1:0));
  if(n)s.q.push({k:'win',p:f.id,line:h.line,opts:st.splice(st.length-n,n).reverse()});
  if(s.sailed>=DIALS.shipsEnd[s.np]&&!s.ending){s.ending=true;say(s,{k:'ending'});}
}
function sendOff(s,i){                                   // the pilot reaches a Ship that is not full
  const h=putBack(s,i);
  if(!h.load.length){if(!h.ch)s.deck.unshift({line:h.line,b:h.b,g:h.g,h:h.h});say(s,{k:'empty',line:h.line});return;}
  s.sailed++;say(s,{k:'early',line:h.line,n:h.load.length,b:h.b});
  for(const l of h.load){const p=s.players[l.p];p.aboard--;if(l.r)s.recs[l.r]++;gain(s,p,DIALS.failGrain,0,'early');}
  if(s.sailed>=DIALS.shipsEnd[s.np]&&!s.ending){s.ending=true;say(s,{k:'ending'});}
}
function movePilot(s,n){for(let k=0;k<n;k++){s.pilot=(s.pilot+1)%8;if(s.slots[s.pilot].ship)sendOff(s,s.pilot);}}
function takeShip(s,p,src){
  let c;
  if(typeof src==='number'){c=s.show[src];if(s.deck.length)s.show[src]=s.deck.pop();else s.show.splice(src,1);}
  else if(src==='deck')c=s.deck.pop();
  else {c={line:src,b:DIALS.charterBerths,g:0,h:0,ch:1};s.charterOut=true;}
  say(s,{k:'ship',p:p.id,line:c.line,b:c.b,ch:c.ch||0,src});
  s.q.push({k:'dock',p:p.id,ship:{line:c.line,b:c.b,g:c.g,h:c.h,ch:c.ch||0}});
  if(c.g||c.h)gain(s,p,c.g,c.h,'cargo');
  if(leads(s,p,'bergen'))s.q.push({k:'good',p:p.id});
}
function useTile(s,p,m){
  const A=m.side==='A';
  say(s,{k:'use',p:p.id,t:m.t,side:m.side});
  switch(m.t){
    case 'hopyard':gain(s,p,0,A?2:1);break;
    case 'granary':gain(s,p,A?3:1,0);break;
    case 'guild':if(A)gain(s,p,1,1);else{p.grain-=DIALS.guildFee;s.recs[m.b]--;p.recipes.push(m.b);say(s,{k:'learn',p:p.id,b:m.b});}break;
    case 'chandlery':p.grain--;gain(s,p,0,2);break;
    case 'tavern':{const c=p.cellar.splice(m.c,1)[0];say(s,{k:'serve',p:p.id,b:c.b});gain(s,p,A?2:1,A?2:1);break;}
    case 'pilothouse':movePilot(s,1);break;
    case 'exchange':if(m.to==='hops'){p.grain-=2;p.hops+=2;}else{p.hops-=2;p.grain+=2;}break;
    case 'racking':p.cellar[m.c].d--;turnUp(s,p,m.to,2);break;
    case 'kiln':doBrew(s,p,'gruit',true);break;
  }
}
function apply(s,m){
  const t=s.q.pop(),p=s.players[t.p];
  switch(m.k){
    case 'skip':break;
    case 'keep':
      if(t.k==='pick')p.hand.push(m.t);
      else{p.hand.push(m.t);const rest=t.opts.slice();rest.splice(rest.indexOf(m.t),1);s.stacks[t.line].unshift.apply(s.stacks[t.line],rest);}
      say(s,{k:'tile',p:p.id,t:m.t,first:t.k==='pick'});break;
    case 'move':p.at=m.to;say(s,{k:'move',p:p.id,to:m.to});s.q.push({k:'slot',p:p.id},{k:'act',p:p.id});break;
    case 'brew':doBrew(s,p,m.b);
      if(t.k==='act'&&s.brewTwo&&m.b!=='jopenbier')s.q.push({k:'again',p:p.id,b:m.b});
      if(m.b==='broyhan')s.q.push({k:'other',p:p.id,c:p.cellar.length-1});break;
    case 'ship':takeShip(s,p,m.src);break;
    case 'dock':s.slots[m.s].ship=Object.assign({},t.ship,{load:[]});say(s,{k:'dock',p:p.id,s:m.s,line:t.ship.line});break;
    case 'good':gain(s,p,m.g==='grain'?1:0,m.g==='hops'?1:0,'bergen');break;
    case 'cellar':{say(s,{k:'cellar',p:p.id});s.q.push({k:'pilot',p:p.id});
      for(let i=p.line.length-1;i>=0;i--)if(TILES[p.line[i]])s.q.push({k:'line',p:p.id,b:p.line[i]});
      s.q.push({k:'age',p:p.id,n:DIALS.startAge});break;}
    case 'up':turnUp(s,p,m.c,1);if(t.k==='age'&&t.n>1)s.q.push({k:'age',p:p.id,n:t.n-1});break;
    case 'raise':{
      if(m.at==='home'){const c=DIALS.siteCost[p.line.length];p.grain-=c[0];p.hops-=c[1];p.line.push(m.t);
        if(PRESTIGE[m.t])s.prestige.splice(s.prestige.indexOf(m.t),1);else p.pts.build+=DIALS.homePts;}
      else{p.grain-=DIALS.wharfCost[0];p.hops-=DIALS.wharfCost[1];s.slots[m.at].tile=m.t;p.pts.build+=DIALS.wharfPts;}
      const h=p.hand.indexOf(m.t);if(h>=0&&TILES[m.t])p.hand.splice(h,1);
      say(s,{k:'raise',p:p.id,t:m.t,at:m.at});break;}
    case 'feast':{const i=p.cellar.findIndex(c=>c.b==='jopenbier');p.cellar.splice(i,1);const v=s.feast.shift()||0;p.feast+=v;say(s,{k:'feast',p:p.id,v});break;}
    case 'grain':gain(s,p,DIALS.grainSlot+(leads(s,p,'riga')?1:0),0,'slot');break;
    case 'hops':{const c=hopPrice(s,p);p.grain-=c;p.hops+=DIALS.hopsSlot;say(s,{k:'buy',p:p.id,c});break;}
    case 'tile':s.q.push({k:'tileA',p:p.id,b:s.slots[m.s].tile});break;
    case 'load':doLoad(s,p,m);break;
    case 'learn':{s.recs[m.b]--;const h=s.slots[t.s].ship;h.load[t.i].r=m.b;say(s,{k:'save',p:p.id,b:m.b});break;}
    case 'use':useTile(s,p,m);break;
  }
  settle(s);return s;
}
// run on until someone has a real decision
function settle(s){
  for(let guard=0;guard<500&&!s.over;guard++){
    const t=top(s);
    if(!t){endTurn(s);continue;}
    if(t.k==='full'){s.q.pop();const h=s.slots[t.s].ship;if(h&&h.load.length>=h.b)sailFull(s,t.s);continue;}
    if(t.k==='pilot'){s.q.pop();movePilot(s,DIALS.pilotSteps[s.np]);continue;}
    const o=legal(s);
    if(!o.length||(o.length===1&&o[0].k==='skip')){s.q.pop();continue;}
    if(o.length===1&&(t.k==='win'||t.k==='recipe')){apply1(s,o[0]);continue;}
    return;
  }
}
function apply1(s,m){const t=s.q.pop(),p=s.players[t.p];
  if(m.k==='learn'){s.recs[m.b]--;s.slots[t.s].ship.load[t.i].r=m.b;say(s,{k:'save',p:p.id,b:m.b});}
  else{p.hand.push(m.t);const rest=t.opts.slice();rest.splice(rest.indexOf(m.t),1);s.stacks[t.line].unshift.apply(s.stacks[t.line],rest);say(s,{k:'tile',p:p.id,t:m.t});}}
function endTurn(s){
  if(s.phase==='setup'){s.phase='play';s.turn=s.first;say(s,{k:'begin'});}
  else{s.players[s.turn].turns++;s.turn=(s.turn+1)%s.np;
    if(s.turn===s.first){if(s.ending||s.round>=DIALS.maxRound){s.over=true;s.phase='over';say(s,{k:'over'});return;}s.round++;}}
  s.q.push({k:'move',p:s.turn});
}

// ---- scoring ----
function score(s,pid){
  const p=s.players[pid],r={offices:0,lines:0,leads:0,ships:p.pts.ships,build:p.pts.build,prestige:DIALS.prestigePts*prestiges(p),feast:p.feast,total:0};
  for(const l of LN){const v=lineValue(s,l);let n=0;for(const t of LINES[l].towns){const k=p.off[t]||0;if(!k)continue;r.offices+=TOWNS[t].kind==='far'?DIALS.farPts:k*DIALS.officePts;}
    n=lineCount(p,l);r.lines+=n*v;if(s.tokens[l]===pid)r.leads+=DIALS.leadPts;}
  r.total=r.offices+r.lines+r.leads+r.ships+r.build+r.prestige+r.feast;return r;
}
// best first: points, then offices, then goods; still level is shared
function ranking(s){return s.players.map(p=>({id:p.id,total:score(s,p.id).total,off:pieces(p),goods:p.grain+p.hops})).sort((a,b)=>b.total-a.total||b.off-a.off||b.goods-a.goods);}

// how many Cellar visits until the pilot reaches each slot
const pilotNext=(s,i)=>Math.ceil((((i-s.pilot+8)%8)||8)/DIALS.pilotSteps[s.np]);

const E={D,newGame,clone,reshuffle,legal,apply,actor,top,score,ranking,docked,hopPrice,lineCount,lineValue,targets,pieces,met,has,room,leads,
  brewable,crafts,startDie,beerAge,lying,wharfSlots,tileMoves,LEARN,TN,rnd,canHome,prestiges,learnable,saved,pilotNext};
if(typeof module!=='undefined'&&module.exports)module.exports=E;else root.MBE=E;
})(typeof self!=='undefined'?self:this);
