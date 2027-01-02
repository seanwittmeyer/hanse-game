// Brew, the merchant brewers of the Hanse — THE AI. Four players of rising strength, all driving engine.js:
//   apprentice    plays by feel: the move weights below, loosely
//   trader        looks through its whole turn and keeps the best position it can see
//   guildmaster   Monte Carlo tree search, about a second a decision
//   cellarmaster  the same search with more time
// The search never peeks: before every playout it reshuffles what no player can see (the Ship deck, and
// the building stacks below the face-up tile). In the page it runs in a worker, so the table stays live while it thinks.
(function(root){
'use strict';
const inNode=typeof module!=='undefined'&&module.exports;
const E=inNode?require('./engine.js'):root.MBE;
const D=E.D,{DIALS,LINES,TOWNS,BEERS,TILES,PRESTIGE,LN}=D;
const TIERS={apprentice:{nm:'Apprentice',d:'plays by feel'},trader:{nm:'Trader',d:'plans its whole turn'},
  guildmaster:{nm:'Guildmaster',d:'Monte Carlo search, about 3 seconds a turn',ms:1000},cellarmaster:{nm:'Cellarmaster',d:'Monte Carlo search, about 7 seconds a turn',ms:2500}};

const STEPV={house:0,town:1,strong:2,master:3};
const left=s=>s.ending?(s.round<s.lastRound?.1:0):1-s.full/DIALS.track[s.np];   // how much of the game is still to come
// what a taphouse in town t is worth to player p
function officeWorth(s,p,t,ff){const T=TOWNS[t],l=T.line,v=E.lineValue(s,l),f=ff==null?left(s):ff;
  let x=E.townPts(t)+v+.25*f*DIALS.shieldPts*s.stacks[l].filter(E.isLine).length;   // the line buildings still to come may lift it
  if(!p.off[t]&&T.kind!=='far')x+=1.3*f+.2;                         // a new town: the way on, and its line's buildings
  const n=E.lineCount(p,l),h=s.tokens[l];
  if(h===undefined)x+=n>=2?3:n*.5;else if(h!==p.id){const g=E.lineCount(s.players[h],l)-n;x+=g===0?3:g===1?1:0;}else x+=.4;
  x+=.5*f;return x;}
// the Ships with casks aboard: those in port, and one that is sailing
function afloat(s){const o=s.sail?[s.sail]:[];for(const x of s.slots)if(x.ship&&x.ship.load.length)o.push(x.ship);return o;}
// what a die showing d would bring player p from Ship h, after the dice they already have aboard it or another Ship of its line
function berthWorth(s,p,h,d){let n=0;for(const H of afloat(s))if(H.line===h.line)for(const l of H.load)if(l.p===p.id)n++;
  const w=E.targets(s,p,h.line).filter(x=>d>=x[1]).map(x=>officeWorth(s,p,x[0])).sort((a,b)=>b-a);return w[n]||0;}
// a position's worth to one player: the points it has and the ones it is close to
// `see` scales what a player looks at beyond the points on the table: goods, casks, Ships, craft (recipes, home, the Jopenbier), plan (prestige, far cities)
const ALL={goods:1,casks:1,ships:1,craft:1,plan:1};
function value(s,pid,ff,see){
  const p=s.players[pid],f=ff==null?left(s):ff,S=see||ALL;let v=E.score(s,pid).total;
  if(s.over)return v;
  const g=Math.min(p.grain,7),h=Math.min(p.hops,6);
  v+=S.goods*((g*.22+h*.3)*(.25+f)+Math.min(3,Math.max(0,p.grain-7))*.04);
  let dead=0;const tg=[];if(S.casks||S.ships)for(const l of LN)for(const [t,a] of E.targets(s,p,l))tg.push([a,officeWorth(s,p,t,f)+(TOWNS[t].kind==='far'?4*(S.plan-1):0),l]);
  // a cask aboard is worth the best town it could land in now, by the chance that its Ship fills
  if(S.ships)for(const H of afloat(s)){const need=H.b-H.load.length,pr=need===0?1:need===1?.72:.5;
    for(let i=H.at||0;i<H.load.length;i++){const l=H.load[i];if(l.p!==pid)continue;let w=0,bi=-1;tg.forEach((x,j)=>{if(x[2]===H.line&&l.d>=x[0]&&x[1]>w){w=x[1];bi=j;}});
      if(bi>=0)tg.splice(bi,1);v+=S.ships*w*pr+.5;}}
  if(S.casks)for(const c of p.cellar){const B=BEERS[c.b];
    if(c.b==='jopenbier')v+=S.craft*((p.line.length<DIALS.siteCost.length?(s.feast[0]||0)*.7:0)+2)*(.3+.7*Math.min(1,c.d/B.max))*(f>.15||E.ready(c)?1:.25);
    // a cask is worth the best taphouse it can open now, or once it has aged; one that can open none only fills a berth
    let w=0;const now=E.beerAge(c.b,c.d),max=E.beerAge(c.b,B.max),wait=Math.max(0,B.max-c.d);let bi=-1;for(let i=0;i<tg.length;i++){const a=tg[i][0],x=tg[i][1],y=a>Math.max(now,max)?0:wait?x*(.48-.06*wait):x*.5;if(y>w){w=y;bi=i;}}
    if(bi>=0)tg.splice(bi,1);   // one taphouse, one cask
    if(!w)dead++;else v+=S.casks*(.25+w+.1*c.d)*(.35+.65*Math.min(1,f*2.5));}
  if(dead)v+=dead===1?.1:-.9*(dead-1)*(p.cellar.length>=DIALS.cellar?1:.4);   // beer that opens nothing clogs the cellar
  // a die that waits in a town is worth the taphouse it can become, less when little time is left to open it
  for(const a of p.land)v+=S.ships*Math.max(0,officeWorth(s,p,a.t,f)+1.5)*(f>.15?.72:E.canOpen(p,a.t)?.4:.2);
  for(const b of p.recipes)v+=S.craft*STEPV[BEERS[b].step]*.45*f;
  if(E.crafts(p,'bock'))v+=S.craft*1.6*f;                           // middle towns are in reach, then far cities and the masterpiece
  if(p.jopAt)v+=S.craft*((s.feast[0]||0)*(f>.1?.85:.35)+2*f);
  if(E.crafts(p,'jopenbier'))v+=S.craft*(p.jop?1.2:2)*f;
  for(const t of p.line)v+=(PRESTIGE[t]?2.6*S.plan:1.9*S.craft)*f;
  return v;}
// the margin over the best rival, which is what a player wants
function margins(s,scale,see){const v=s.players.map(p=>value(s,p.id,null,see));return v.map((x,i)=>{let b=-1e9;for(let j=0;j<v.length;j++)if(j!==i&&v[j]>b)b=v[j];
  const m=(x-b);return 1/(1+Math.exp(-m/scale));});}

// ---- the feel: a quick weight for one move, used by the playouts and to order the tree ----
function weight(s,p,m,t){
  const f=left(s);
  switch(m.k){
    case 'skip':return t.k==='take'?.1:t.k==='again'?.8:t.k==='act'||t.k==='slot'?.03:t.k==='line'?.15:.12;
    case 'move':switch(m.to){
      case 'brew':{if(!E.room(p))return .05;
        if(p.grain<1)return .08;if(p.cellar.length>1&&p.cellar.every(c=>c.d>=BEERS[c.b].max))return .4;const w=p.cellar.length===0?5:p.cellar.length===1?3:1.4;return w*(p.hops>0?1:.6)*(f<.1?.3:1);}
      case 'harbor':{const n=E.docked(s);if(n>=DIALS.portRoom[s.np])return .5;return (n===0?4:n===1?2.2:1)+(p.grain+p.hops<3?1.5:0);}
      case 'build':{let op=0;for(const a of p.land)if(E.canOpen(p,a.t))op=Math.max(op,3+officeWorth(s,p,a.t)*.8);if(op)return op+(E.dice(p)<1?4:0)+(p.jopAt?3:0);let can=0,on=0;for(const l of LN){const t=E.faceUp(s,l);if(!t||E.needs(p,t)||!E.lineCount(p,l))continue;on=1;
          if(E.canHome(p)||(p.grain>=DIALS.wharfCost[0]&&p.hops>=DIALS.wharfCost[1]&&E.wharfSlots(s,t).length))can=1;}
        for(const t of s.prestige)if(!E.prestiges(p)&&E.met(p,t)&&E.canHome(p))can=2;
        return can&&p.jopAt&&E.canHome(p)?8:can===2?6:can?3.2:on?.4:.1;}
      case 'cellar':{let up=0;for(const c of p.cellar)up+=Math.max(0,Math.min(2,BEERS[c.b].max-c.d));return Math.min(2,up)*1.6+p.line.length*.8+.1;}}return 1;
    case 'brew':{const B=BEERS[m.b];if(m.b==='gruit'&&E.TN.every(t=>TOWNS[t].kind!=='near'||p.off[t]))return .15;return {house:m.b==='gruit'?.6:1.5,town:3.2,strong:4.5,master:f>.35?6:.4}[B.step]*1.2;}
    case 'load':{const h=s.slots[m.s].ship,last=h.load.length===h.b-1,c=p.cellar[m.c],x=berthWorth(s,p,h,E.beerAge(c.b,c.d));if(!x&&!last)return c.b==='jopenbier'?5:.08;
      return Math.max(.05,(x?1.5+x*1.1-Math.max(0,c.d-3)*.1:.25)+(c.b==='jopenbier'?5:0)+(last?x?4:1.6:0));}
    case 'land':return m.t?1.5+officeWorth(s,p,m.t)*1.1:1;
    case 'ship':{if(m.src==='deck')return .5;if(typeof m.src==='string')return .3+lineWish(s,p,m.src)*.5;const x=s.show[m.src];return 1+(x.g*.22+x.h*.35)+lineWish(s,p,x.line)-(x.b>2?.3:0);}
    case 'dock':{const d=(m.s-s.pilot+8)%8;const sp=D.SLOTS[m.s].sp;return (d===0?1:.3+d*.16)*(sp===p.at?.6:1);}
    case 'raise':if(p.jopAt&&m.at==='home')return 5+(s.feast[0]||0);if(PRESTIGE[m.t])return m.at==='home'?6:1.5;{const ov=m.at==='home'?null:s.slots[m.at].tile,gain=l=>l?lift(s,p,l):0;return m.at==='home'?2.6*f+.4:Math.max(.1,1.2+(E.isLine(m.t)?1:0)+gain(TILES[m.t].line)-(ov&&TILES[ov]?gain(TILES[ov].line):0));}
    case 'open':return 3+officeWorth(s,p,m.t);
    case 'again':return 1.5;
    case 'draw':return (p.jopAt&&E.canHome(p)?4:0)+Math.max(E.canHome(p)?2.6*f+.4:0,E.wharfSlots(s,E.faceUp(s,m.l)).length?1.2+(E.isLine(E.faceUp(s,m.l))?1+lift(s,p,m.l):0):0,.1);
    case 'grain':return p.grain<3?2:p.grain<6?1:.3;
    case 'hops':return p.hops<2?2.2:p.hops<4?1:.2;
    case 'tile':return 1.3;
    case 'cellar':return 3;
    case 'up':{const c=p.cellar[m.c],B=BEERS[c.b];return 1+c.d*.35+(B.max-c.d>0?.4:0)+(B.max-c.d===1?1:0)+(c.b==='jopenbier'?2:0);}
    case 'use':{const k=TILES[m.t].base||m.t;return k==='tavern'?.15:k==='exchange'?(m.to==='hops'?(p.hops<2&&p.grain>3?1.5:.1):(p.grain<1?1:.05)):k==='racking'?(p.cellar[m.c].d>p.cellar[m.to].d?.1:.6):2;}
    case 'hop':return p.hops<4?.5:.2;
    case 'learn':return BEERS[m.b].step==='strong'?3:1.5;
    case 'keep':return {granary:1.3,cold:1.3,kiln:1.2,hopyard:1.2}[m.t]||1;
    case 'good':return m.g==='hops'?1.4:1;
  }
  return 1;}
function lineWish(s,p,l){const tg=E.targets(s,p,l);let b=0;for(const [t,a] of tg)for(const c of p.cellar)if(E.ready(c)&&E.beerAge(c.b,c.d)>=a)b=Math.max(b,officeWorth(s,p,t));return b*.35+(tg.length?.2:0);}
// what one more line building on the Wharf is worth to player p, against the rival it helps most
const lift=(s,p,l)=>DIALS.shieldPts*(E.lineCount(p,l)*.9-rivalGain(s,p,l));
function rivalGain(s,p,l){let m=0;for(const q of s.players)if(q!==p)m=Math.max(m,E.lineCount(q,l));return m*.5;}
function pick(s,o,sharp){const t=E.top(s),p=s.players[t.p];let sum=0;const w=o.map(m=>{let x=weight(s,p,m,t);if(sharp!==1)x=Math.pow(x,sharp);sum+=x;return x;});
  let r=Math.random()*sum;for(let i=0;i<o.length;i++){r-=w[i];if(r<=0)return o[i];}return o[o.length-1];}

// ---- the whole turn, looked through ----
function planTurn(s,noise){
  const me=E.actor(s),base=E.legal(s),f=left(s);if(base.length===1)return base[0];
  let best=null,bv=-1e9,n=0;const cap=E.top(s).k==='move'?900:2600;
  const mine=x=>!x.over&&E.actor(x)===me&&E.top(x).k!=='move';
  const go=(x,first)=>{
    if(!mine(x)){const v=worth(x,me,f)+(noise?Math.random()*noise:0);if(v>bv){bv=v;best=first;}return;}
    for(const m of E.legal(x)){if(++n>cap)return;const y=E.clone(x);hide(y);E.apply(y,m);go(y,first);}};
  const z=E.clone(s);E.reshuffle(z,(Math.random()*4294967296)|0);   // it plans on a guess at what is hidden
  for(const m of base){n=0;const y=E.clone(z);hide(y);E.apply(y,m);go(y,m);}
  return best||base[0];}
// worth is read at the pace the turn began with, so sending a Ship off never looks like lost time
function worth(x,me,f){const v=x.players.map(p=>value(x,p.id,x.over?0:f));let b=-1e9;for(let j=0;j<v.length;j++)if(j!==me&&v[j]>b)b=v[j];return v[me]-.35*b;}
function hide(s){s.rng=(Math.random()*4294967296)|0;}

// ---- Monte Carlo tree search ----
// Each node is a decision; each playout reshuffles the hidden parts, walks the tree by results and move
// weights, adds one node, plays on by feel for a few rounds, then reads every player's margin.
const key=m=>m.k+'|'+(m.b||m.t||'')+'|'+(m.s!=null?m.s:'')+'|'+(m.c!=null?m.c:'')+'|'+(m.to!=null?m.to:'')+'|'+(m.at!=null?m.at:'')+'|'+(m.src!=null?m.src:'')+'|'+(m.g||m.j||'')+'|'+(m.side||'')+'|'+(m.l||'')+'|'+(m.p!=null?m.p:'');
function newTree(s,o){return {s,me:E.actor(s),root:{n:0,kids:new Map()},n:0,o:Object.assign({c:.3,depth:3,scale:5,sharp:1.3},o||{})};}
function playout(T){
  const x=E.clone(T.s);E.reshuffle(x,(Math.random()*4294967296)|0);
  let node=T.root;const path=[];
  for(;;){
    if(x.over)break;
    const o=E.legal(x),t=E.top(x),p=x.players[t.p];
    if(o.length===1){E.apply(x,o[0]);continue;}
    let sum=0;const w=o.map(m=>{const v=Math.sqrt(weight(x,p,m,t));sum+=v;return v;});
    let bi=0,bs=-1e9;const sq=Math.sqrt(node.n+1);
    for(let i=0;i<o.length;i++){const k=node.kids.get(key(o[i]));const q=k&&k.n?k.v/k.n:(node.q==null?.5:node.q-.05);
      const u=q+T.o.c*(w[i]/sum)*sq/(1+(k?k.n:0));if(u>bs){bs=u;bi=i;}}
    const kk=key(o[bi]);let kid=node.kids.get(kk);const fresh=!kid;
    if(fresh){kid={n:0,v:0,q:null,kids:new Map(),m:o[bi]};node.kids.set(kk,kid);}
    path.push([node,kid,t.p]);E.apply(x,o[bi]);node=kid;
    if(fresh)break;
  }
  const stop=x.round+T.o.depth;let guard=0;
  while(!x.over&&x.round<stop&&++guard<900){const o=E.legal(x);E.apply(x,o.length===1?o[0]:pick(x,o,T.o.sharp));}
  let r=margins(x,T.o.scale,T.o.see);
  if(x.over){const k=E.ranking(x)[0].id;r=r.map((v,i)=>.5*v+(i===k?.5:0));}
  for(const [nd,kd,pl] of path){if(nd===T.root)nd.n++;kd.v+=r[pl];kd.n++;nd.q=nd.q==null?r[pl]:nd.q+(r[pl]-nd.q)/nd.n;}
  T.n++;}
function bestOf(T){let b=null;const L=new Set(E.legal(T.s).map(key));T.root.kids.forEach((k,kk)=>{if(L.has(kk)&&(!b||k.n>b.n))b=k;});return b?b.m:E.legal(T.s)[0];}
function search(s,ms,o){const T=newTree(s,o),end=Date.now()+ms,cap=(o&&o.iters)||1e9;do{playout(T);}while(T.n<cap&&Date.now()<end);return {m:bestOf(T),n:T.n};}

// the same tree carried from one decision to the next: `H` holds it, and `step` follows every move that is really made
function searchOn(H,s,o){if(!H.T||H.T.me==null)H.T=newTree(s,o);H.T.s=s;const o2=E.legal(s);for(let i=0;i<o.iters;i++)playout(H.T);
  let b=null;const L=new Set(o2.map(key));H.T.root.kids.forEach((k,kk)=>{if(L.has(kk)&&(!b||k.n>b.n))b=k;});return b.m;}
function step(H,m){if(!H.T)return;const k=H.T.root.kids.get(key(m));if(k)H.T.root=k;else H.T=null;}
// THE LADDER, for the harness: five searching players. Each one thinks longer than the one below and also looks at more of the table
const LADDER=[
  {nm:'Peddler',d:'counts only the points already on the table',iters:120,depth:2,see:{goods:0,casks:0,ships:0,craft:0,plan:0}},
  {nm:'Brewer',d:'also values goods and the beer in the cellar',iters:240,see:{goods:1,casks:1,ships:0,craft:0,plan:0}},
  {nm:'Shipper',d:'also values casks aboard and who will fill the Ship',iters:480,see:{goods:1,casks:1,ships:1,craft:0,plan:0}},
  {nm:'Merchant',d:'also values recipes, home buildings and the Jopenbier',iters:960,see:{goods:1,casks:1,ships:1,craft:1,plan:1}},
  {nm:'Alderman',d:'the same, and plans for prestige buildings and far cities',iters:1920,depth:4,see:{goods:1,casks:1,ships:1,craft:1,plan:1.8}}];

// the move a tier makes now, all at once (the harness and the worker use this)
function decide(s,tier,o){
  const l=E.legal(s);if(l.length===1)return l[0];
  if(tier==='apprentice')return pick(s,l,1.1);
  if(tier==='trader')return planTurn(s,.4);
  const T=TIERS[tier]||TIERS.guildmaster;return search(s,(o&&o.ms)||share(s,l,T.ms),o).m;}
// most of a turn's time goes to its big choices
function share(s,l,ms){const k=E.top(s).k;return k==='move'?ms:k==='act'||k==='slot'?ms*.7:ms*.35;}
// the page's fallback where a worker cannot start: the same search, a slice at a time
function think(s,tier,done,mul){
  const l=E.legal(s),T=TIERS[tier];if(!T.ms||l.length===1){done(decide(s,tier));return function(){};}
  const tr=newTree(s),end=Date.now()+share(s,l,T.ms)*(mul||1);let stop=false;
  (function slice(){if(stop)return;const e=Math.min(end,Date.now()+30);while(Date.now()<e)playout(tr);if(Date.now()<end)setTimeout(slice,0);else done(bestOf(tr));})();
  return function(){stop=true;};}
const AI={TIERS,LADDER,searchOn,step,decide,search,think,value,planTurn,weight,share};
if(inNode)module.exports=AI;else root.MBAI=AI;
// inside a worker: a state comes in, a move goes out
if(typeof WorkerGlobalScope!=='undefined'&&root instanceof WorkerGlobalScope)
  root.onmessage=function(e){const d=e.data;const m=decide(d.s,d.tier,d.ms?{ms:d.ms}:null);root.postMessage({id:d.id,m});};
})(typeof self!=='undefined'?self:this);
