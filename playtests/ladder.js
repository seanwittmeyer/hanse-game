// ladder.js — the five searching players of the ladder (LADDER in ai.js) against each other, one line of JSON a game.
// Usage: node playtests/ladder.js <level 1-5 | mix> <games> <shard> <shards>
// Games are split evenly over 2, 3 and 4 players. A level seats only itself; in a mix the seats take turns so that every level meets every other.
// Read the lines with: cat <files> | node playtests/ladder.js read
'use strict';
const E=require('../engine.js'),AI=require('../ai.js'),{LN,TOWNS,TILES}=E.D;
if(process.argv[2]==='read')return read();
const lv=process.argv[2],N=+process.argv[3],sh=+process.argv[4]||0,of=+process.argv[5]||1;
for(let g=sh;g<N;g+=of){
  const n=2+g%3,k=Math.floor(g/3),seats=Array.from({length:n},(_,i)=>lv==='mix'?mix(n,k)[i]:+lv);
  const s=E.newGame({seed:(lv==='mix'?9:+lv)*10000+g,players:seats.map(l=>({name:'L'+l,ai:'x'}))}),H=seats.map(()=>({})),opt=[];
  let idle=0;const t0=Date.now(),late=[];
  let k9=0;while(!s.over&&++k9<9000){const l=E.legal(s);let m=l[0];const t=E.top(s);
    if(l.length>1){opt.push(l.length);if((E.D.DIALS.track[n]-s.full)*3<=E.D.DIALS.track[n])late.push(l.length);m=AI.searchOn(H[t.p],s,AI.LADDER[seats[t.p]-1]);}
    if(t.k==='act'&&m.k==='skip')idle++;
    H.forEach(h=>{if(h.T)AI.step(h,m);});E.apply(s,m);}
  const r=E.ranking(s),P=s.players.map(p=>({l:seats[p.id],c:E.score(s,p.id),win:r[0].id===p.id,first:p.id===s.first,off:E.pieces(p),far:Object.keys(p.off).filter(t=>TOWNS[t].kind==='far').length,mid:Object.keys(p.off).filter(t=>TOWNS[t].kind==='middle').length,
    open:0,again:0,home:p.line.length-1,prest:E.prestiges(p),jop:p.jop||null,rec:p.recipes.slice(2),v:{},brew:{},feast:0,wharf:0,fill:0,ship:0}));
  for(const e of s.ev){const q=P[e.p];if(!q)continue;if(e.k==='move')q.v[e.to]=(q.v[e.to]||0)+1;if(e.k==='brew')q.brew[e.b]=(q.brew[e.b]||0)+1;if(e.k==='feast')q.feast++;if(e.k==='office')q.open++;if(e.k==='again')q.again++;if(e.k==='land')q.land=(q.land||0)+1;if(e.k==='raise'&&TILES[e.t]&&e.at!=='home')q.wharf++;if(e.k==='ship')q.ship++;if(e.k==='sail')q.fill++;}
  const c=k=>s.ev.filter(e=>e.k===k).length;
  console.log(JSON.stringify({lv,n,g,rounds:s.round,full:c('sail'),part:c('early'),empty:c('empty'),idle,opt:avg(opt),late:avg(late),dry:LN.filter(x=>!s.stacks[x].length).length,sec:Math.round((Date.now()-t0)/1000),P}));}
// the line-ups of a mixed game: each level sits equally often, and the order turns
function mix(n,k){const o=[];for(let i=0;i<n;i++)o.push(1+(k+i*(1+Math.floor(k/5)%4))%5);const r=k%n;return o.slice(r).concat(o.slice(0,r));}
function avg(a){return a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):0;}
function read(){
  const G=require('fs').readFileSync(0,'utf8').trim().split('\n').map(x=>JSON.parse(x)),by={},pct=(a,b)=>b?Math.round(100*a/b)+'%':'-';
  const line=(nm,g)=>{const P=g.flatMap(x=>x.P.map(p=>Object.assign({n:x.n},p))),m=f=>avg(P.map(f)),br=b=>m(p=>p.brew[b]||0);
    console.log(nm+': '+g.length+' games · rounds '+avg(g.map(x=>x.rounds))+' · points '+m(p=>p.c.total)+' (winner '+avg(P.filter(p=>p.win).map(p=>p.c.total))+') · first seat '+pct(P.filter(p=>p.win&&p.first).length,g.length)
     +'\n   ships full '+avg(g.map(x=>x.full))+' part '+avg(g.map(x=>x.part))+' empty '+avg(g.map(x=>x.empty))+' · stacks out '+avg(g.map(x=>x.dry))+' · action skipped a game '+avg(g.map(x=>x.idle))+' · options '+avg(g.map(x=>x.opt))+', late '+avg(g.map(x=>x.late))
     +'\n   a player: taphouses '+m(p=>p.off)+' middle '+m(p=>p.mid)+' far '+m(p=>p.far)+' · wharf '+m(p=>p.wharf)+' home '+m(p=>p.home)+' prestige '+m(p=>p.prest)+' · recipes '+m(p=>p.rec.length)+' · Jopenbier '+m(p=>p.jop?1:0)+' feast '+m(p=>p.feast)+' · dice landed '+m(p=>p.land||0)+' built again '+m(p=>p.again)
     +'\n   points: '+Object.keys(P[0].c).map(k=>k+' '+m(p=>p.c[k])).join(' · ')
     +'\n   visits: '+['brew','harbor','build','cellar'].map(k=>k+' '+pct(P.reduce((a,p)=>a+(p.v[k]||0),0),P.reduce((a,p)=>a+Object.values(p.v).reduce((x,y)=>x+y,0),0))).join(' · ')
     +'\n   brews: '+E.D.BN.map(b=>b+' '+br(b)).join(' · '));};
  for(const x of G)(by[x.lv]=by[x.lv]||[]).push(x);
  for(const l in by){line(l==='mix'?'MIX':'LEVEL '+l+' '+AI.LADDER[l-1].nm,by[l]);for(const n of [2,3,4]){const q=by[l].filter(x=>x.n===n);if(q.length)line('  '+n+' players',q);}}
  if(by.mix){console.log('THE LADDER, in mixed games (1.00 = a fair share of wins)');for(let l=1;l<6;l++){const q=by.mix.flatMap(x=>x.P.map(p=>Object.assign({n:x.n},p))).filter(p=>p.l===l),e=q.reduce((a,p)=>a+1/p.n,0);
    console.log('  '+l+' '+AI.LADDER[l-1].nm+': seats '+q.length+' · wins '+q.filter(p=>p.win).length+' · of a fair share '+(q.filter(p=>p.win).length/e).toFixed(2)+' · points '+avg(q.map(p=>p.c.total)));}}
}
