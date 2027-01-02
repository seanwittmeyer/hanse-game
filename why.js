// Brew, the merchant brewers of the Hanse — WHY NOT. engine.js says what a player may do; this says what they may not do now, and the
// one thing that stands in the way, in a short sentence. The page shows both, so no action ever goes missing without a reason.
//   list(s)       the blocked actions of the decision on the table: {k, and what it is about, why}
//   space(s, x)   why the action of Wharf space x would hold nothing for the player to move, or ''
//   raise(s, p, t, at)  what keeps building t from being bought for that place, 'home' or 'wharf', or ''
//   use(s, p, t)  why the effect of building t can't be used now, or ''
// playtests/verify.js checks it against engine.js: every action is either legal or listed here, and never both.
(function(root){
'use strict';
const inNode=typeof module!=='undefined'&&module.exports,E=inNode?require('./engine.js'):root.MBE,D=E.D;
const {DIALS,LINES,TOWNS,BEERS,TILES,PRESTIGE,SLOTS,LN}=D;
const both=(a,b)=>[a,b].filter(Boolean).join(' and ');
// what is missing from a price: [grain, hops]
const short=(p,c)=>{const g=c[0]-p.grain,h=c[1]-p.hops;return g>0||h>0?'You need '+both(g>0&&g+' more grain',h>0&&h+' more '+(h===1?'hop':'hops'))+'.':'';};
const room=p=>p.cellar.length>=DIALS.cellar?'Your cellar is full.':E.dice(p)<1?'You have no free die.':'';
const port=s=>E.docked(s)>=DIALS.portRoom[s.np]?'The port is full.':'';
const charter=s=>port(s)||(s.charterOut?'It is already in port.':'');
const craft=(p,b)=>E.crafts(p,b)?'':BEERS[b].step==='strong'?'You need a town beer recipe first.':'You need a strong beer recipe first.';
function beer(p,b){return (b==='jopenbier'?craft(p,b)||(p.jop?'You may brew it only once.':''):p.recipes.includes(b)?'':'You need its recipe.')||room(p)||short(p,[BEERS[b].g,BEERS[b].h]);}
// why none of a player's casks can be loaded
function cask(p){const c=p.cellar;if(!c.length)return 'You have no cask to load.';if(c.some(E.ready))return '';
  return c.every(x=>x.b===c[0].b)?'Your '+BEERS[c[0].b].nm+' is not ready until '+BEERS[c[0].b].max+'.':'None of your casks is ready yet.';}
const load=(s,p)=>E.docked(s)?cask(p):'No Ship is docked.';
// what keeps a building from being bought: too few taphouses on its line, no place for it, or the goods for the nearest one
function raise(s,p,t,at){if(E.needs(p,t))return 'You need '+DIALS.lineNeed+' open taphouses on this line.';
  const o=[at!=='wharf'&&E.costOf(p,true),at!=='home'&&E.wharfSlots(s,t).length&&E.costOf(p,false)].filter(Boolean);
  if(!o.length)return at==='home'?'Your home sites are full.':at==='wharf'?'No slot has room for it.':'There is no place left for it.';
  const gap=c=>Math.max(0,c[0]-p.grain)+Math.max(0,c[1]-p.hops);return short(p,o.sort((a,b)=>gap(a)-gap(b))[0]);}
const NEED={guildhall:'You need 4 taphouses on one line.',counting:'You need a taphouse on all 4 lines.',great:'You need a cask aged 3.',overseas:'You need a taphouse in a middle town.',quay:'You have to fill 3 Ships first.'};
const prestige=(s,p,t)=>E.prestiges(p)>=DIALS.prestigeEach?'You may raise only one in the game.':!E.met(p,t)?NEED[t]:raise(s,p,t);
const draw=(s,p,l)=>!E.lineCount(p,l)?'You need an open taphouse on this line.':!s.stacks[l].length?'This stack is empty.':raise(s,p,E.faceUp(s,l));
function use(s,p,t){if(!TILES[t]||E.tileMoves(s,p,t,'A').length)return '';
  switch(TILES[t].base||t){case 'chandlery':return 'You need 1 grain.';case 'tavern':return 'You have no cask to serve.';case 'weigh':return load(s,p);case 'shipyard':return charter(s);
    case 'exchange':return 'You need 2 grain or 2 hops.';case 'racking':return p.cellar.length<2?'You need 2 casks.':'You have no die to decrease.';case 'kiln':return room(p);case 'cold':return 'You have no die to increase.';}
  return '';}
const teach=(s,p,b)=>p.recipes.includes(b)?'You already have it.':s.recs[b]>0?craft(p,b):'No copy of it is left.';
// a town of the sailing Ship's line that is out of reach for a die showing d
function town(s,p,l,t,d){const ts=LINES[l].towns,i=ts.indexOf(t),T=TOWNS[t],a=E.targets(s,p,l).find(x=>x[0]===t);
  if(a)return d>=a[1]?'':'It asks for a die of '+a[1]+'.';
  if(T.kind==='far'&&p.off[t])return 'You have a taphouse here.';
  if(E.lying(s,p.id,t))return 'Your die still waits here.';
  const miss=ts.slice(0,i).find(x=>!p.off[x]&&!(TOWNS[x].kind==='middle'&&E.has(p,'overseas')));if(miss)return 'You need a taphouse in '+TOWNS[miss].nm+' first.';
  if(T.kind==='far'&&!E.farKey(p))return 'You need a prestige building.';
  return 'No space is left for you.';}

function builds(s,p,second){const o=[],seen={},off=LN.filter(l=>!E.lineCount(p,l));
  for(const a of p.land)if(!seen[a.t]){seen[a.t]=1;const w=short(p,TOWNS[a.t].cost);if(w)o.push({k:'open',t:a.t,why:w});}
  if(!p.land.length)o.push({k:'open',why:'You have no die waiting in a town.'});
  if(second)o.push({k:'draw',ls:LN,why:'A second Build draws no buildings.'});
  else for(const l of LN)if(!off.includes(l)){const w=draw(s,p,l);if(w)o.push({k:'draw',ls:[l],why:w});}
  if(!second&&off.length)o.push({k:'draw',ls:off,why:off.length===1?'You need an open taphouse on this line.':off.length===LN.length?'You need an open taphouse first.':'You need an open taphouse on these lines.'});
  for(const t of s.prestige){const w=prestige(s,p,t);if(w)o.push({k:'raise',t,why:w});}
  return o;}
function list(s){
  const t=E.top(s);if(!t||s.over)return [];const p=s.players[t.p],o=[],no=(x,why)=>{if(why)o.push(Object.assign(x,{why}));};
  switch(t.k){
    case 'move':if(p.at)no({k:'move',to:p.at},'You are here now.');break;
    case 'act':
      if(p.at==='brew')for(const b of new Set(p.recipes.concat(p.jop?[]:['jopenbier'],s.row)))no({k:'brew',b},beer(p,b));
      else if(p.at==='harbor'){const w=port(s);s.show.forEach((x,i)=>no({k:'ship',src:i},w));if(s.deck.length)no({k:'ship',src:'deck'},w);no({k:'ship',src:'charter'},charter(s));}
      else if(p.at==='build')return builds(s,p);
      break;
    case 'build':return builds(s,p,true);
    case 'slot':{let ship=0;
      SLOTS.forEach((sl,i)=>{if(sl.sp!==p.at)return;const x=s.slots[i],buy=sl.good==='hops'?short(p,[E.hopPrice(s,p),0]):'';
        if(x.tile&&TILES[x.tile]){if(buy&&!TILES[x.tile].base)no({k:'tile',s:i},use(s,p,x.tile)&&buy);}else no({k:'hops',s:i},buy);
        if(x.ship){ship=1;no({k:'load',s:i},cask(p));}});
      if(!ship)no({k:'load'},'No Ship is docked at these slots.');break;}
    case 'line':case 'tileA':no({k:'use',t:t.b},use(s,p,t.b));break;
    case 'also':no({k:'hops'},short(p,[E.hopPrice(s,p),0]));break;
    case 'age':if(!p.cellar.some(c=>!E.ready(c)))no({k:'age'},p.cellar.length?'Your beer is ready.':'You have no beer to age.');else p.cellar.forEach((c,i)=>{if(E.ready(c))no({k:'up',c:i},'It is ready.');});break;
    case 'other':if(!p.cellar.some((c,i)=>i!==t.c&&c.d<DIALS.topDie))no({k:'other'},'You have no other die to increase.');break;
    case 'jopen':no({k:'jopen',j:t.j},t.j==='age'?p.cellar.some(c=>c.d<DIALS.topDie)?'':'You have no die to increase.':t.j==='load'?load(s,p):t.j==='gruit'?room(p):'');break;
    case 'more':if(s.slots[t.s].ship)no({k:'load',s:t.s},s.slots[t.s].ship.load.length>=s.slots[t.s].ship.b?'The Ship is full.':cask(p));break;
    case 'again':no({k:'again'},short(p,[DIALS.againCost,0])||(E.legal(s).length?'':'There is nothing more you can build.'));break;
    case 'buy':{const w=p.cellar.length<DIALS.cellar?'You need '+DIALS.cellar+' casks in your cellar.':short(p,DIALS.cellarRecipe)||(E.learnable(s,p).length?'':'No recipe on show is open to you.');
      if(w)no({k:'buy'},w);else s.row.forEach(b=>no({k:'learn',b},teach(s,p,b)));break;}
    case 'recipe':s.row.forEach(b=>no({k:'learn',b},teach(s,p,b)));break;
    case 'take':if(!t.free)new Set(s.stacks[t.line].slice(-t.n)).forEach(x=>{for(const at of ['home','wharf'])no({k:'raise',t:x,at},raise(s,p,x,at));});
      else new Set(s.stacks[t.line].slice(-t.n)).forEach(x=>{const c=E.costOf(p,true);no({k:'raise',t:x,at:'home'},c?short(p,c):'Your home sites are full.');if(!E.wharfSlots(s,x).length)no({k:'raise',t:x,at:'wharf'},'No slot has room for it.');});break;
    case 'land':{const l=s.sail.load[t.i];LINES[s.sail.line].towns.forEach(x=>no({k:'land',t:x},town(s,p,s.sail.line,x,l.d)));break;}
  }
  return o;}
function space(s,x){const t=E.top(s),p=s.players[t.p],was=p.at;if(t.k!=='move'||x==='cellar')return '';
  p.at=x;s.q.push({k:'act',p:t.p});const none=E.legal(s).length<2,w=!none?'':x==='harbor'?port(s):x==='brew'?room(p)||'You can’t pay for a beer.':'You have nothing to build.';s.q.pop();p.at=was;return w;}
const W={list,space,use,raise};
if(inNode)module.exports=W;else root.MBW=W;
})(typeof self!=='undefined'?self:this);
