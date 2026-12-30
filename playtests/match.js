// match.js — AI seats against each other on engine.js, seats rotated, with what the games looked like.
// Usage: node playtests/match.js <games> <tier,tier,...>     e.g. match.js 12 cellarmaster,trader,trader
// Env: MS=<search ms per big choice> · ITERS=<cap> · SEED=<n> · BREWTWO=0
'use strict';
const E=require('../engine.js'),AI=require('../ai.js'),{LN,TOWNS,TILES,DIALS}=E.D;
const N=+process.argv[2]||6,seats=(process.argv[3]||'trader,trader,trader').split(','),n=seats.length;
const o={};if(process.env.MS)o.ms=+process.env.MS;if(process.env.ITERS)o.iters=+process.env.ITERS;
const agg={games:0,rounds:0,by:{},vis:{brew:0,harbor:0,build:0,cellar:0},idle:0,turns:0,full:0,early:0,empty:0,home:0,wharf:0,prest:0,far:0,off:0,leads:0,feast:0,beers:{},first:0,parts:{},stuck:0,uses:{},dry:0,jam:0,builds:0,under:0,won:0,took:0};
for(let g=0;g<N;g++){
  const rot=seats.map((_,i)=>seats[(i+g)%n]);
  const s=E.newGame({seed:(+process.env.SEED||1)*1000+g,players:rot.map(t=>({name:t,ai:t})),brewTwo:process.env.BREWTWO!=='0'});
  let k=0;const dry={};
  while(!s.over){const t=E.top(s),l=E.legal(s);const m=l.length===1?l[0]:AI.decide(s,s.players[t.p].ai,o);if(m.k==='skip'&&t.k==='act')agg.idle++;if(t.k==='win'){agg.won++;if(m.k==='raise')agg.took++;}
    if(t.k==='move'&&LN.some(x=>s.stacks[x].length&&E.lineCount(s.players[t.p],x))){agg.builds++;const q=s.players[t.p];if(LN.every(x=>{const f=E.faceUp(s,x);return !f||!E.lineCount(q,x)||(!E.wharfSlots(s,f).length&&(q.line.includes(f)||q.line.length>=DIALS.siteCost.length));}))agg.jam++;}
    E.apply(s,m);if(s.phase==='play')for(const x of LN)if(!s.stacks[x].length)dry[x]=1;if(++k>9000){agg.stuck++;break;}}
  if(s.round>=DIALS.maxRound)agg.stuck++;
  for(const e of s.ev){if(e.k==='move')agg.vis[e.to]++,agg.turns++;if(e.k==='sail')agg.full++;if(e.k==='early')agg.early++;if(e.k==='empty')agg.empty++;
    if(e.k==='raise'){if(!TILES[e.t])agg.prest++;else if(e.at==='home')agg.home++;else agg.wharf++;}if(e.k==='brew'&&!e.free)agg.beers[e.b]=(agg.beers[e.b]||0)+1;if(e.k==='feast')agg.feast++;if(e.k==='use')agg.uses[e.t+e.side]=(agg.uses[e.t+e.side]||0)+1;}
  const r=E.ranking(s);agg.games++;agg.rounds+=s.round;if(r[0].id===0)agg.first++;
  s.players.forEach(p=>{const b=agg.by[p.ai]=agg.by[p.ai]||{seats:0,wins:0,pts:0};b.seats++;const c=E.score(s,p.id);b.pts+=c.total;if(r[0].id===p.id)b.wins++;
    for(const x in c)agg.parts[x]=(agg.parts[x]||0)+c[x];agg.off+=E.pieces(p);for(const t in p.off)if(TOWNS[t].kind==='far')agg.far++;});
  agg.dry+=Object.keys(dry).length;for(const e of s.ev)if(e.k==='under')agg.under++;
  agg.leads+=Object.keys(s.tokens).length;
}
const P=agg.games*n,f=(x,d)=>(x/d).toFixed(2);
console.log(seats.join(' ')+' · '+agg.games+' games · rounds '+f(agg.rounds,agg.games)+' · unfinished '+agg.stuck);
for(const t in agg.by){const b=agg.by[t];console.log('  '+t+': wins '+b.wins+'/'+b.seats+' ('+Math.round(100*b.wins/b.seats)+'%, a fair share is '+Math.round(100/n)+'%) · points '+f(b.pts,b.seats));}
console.log('  points a player: '+Object.keys(agg.parts).map(x=>x+' '+f(agg.parts[x],P)).join(' · '));
console.log('  visits: '+Object.keys(agg.vis).map(x=>x+' '+Math.round(100*agg.vis[x]/agg.turns)+'%').join(' · ')+' · action skipped '+Math.round(100*agg.idle/agg.turns)+'% · first seat wins '+Math.round(100*agg.first/agg.games)+'%');
console.log('  a game: full '+f(agg.full,agg.games)+' · part full '+f(agg.early,agg.games)+' · empty '+f(agg.empty,agg.games)+' · a player: offices '+f(agg.off,P)+' far '+f(agg.far,P)+' home '+f(agg.home,P)+' wharf '+f(agg.wharf,P)+' prestige '+f(agg.prest,P)+' feast '+f(agg.feast,P));
console.log('  stacks run out a game '+f(agg.dry,agg.games)+' of 4 · turns with every face-up building blocked '+Math.round(100*agg.jam/Math.max(1,agg.builds))+'% · turned under '+f(agg.under,agg.games)+' a game · Ships filled that raised '+Math.round(100*agg.took/Math.max(1,agg.won))+'%');
console.log('  brews a player: '+Object.keys(agg.beers).map(b=>b+' '+f(agg.beers[b],P)).join(' · '));
console.log('  tiles used: '+Object.keys(agg.uses).map(b=>b+' '+agg.uses[b]).join(' · '));
