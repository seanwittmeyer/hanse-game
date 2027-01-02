// referee.js — a second reading of RULES.md, written apart from engine.js. It plays whole games and, at every decision,
// works out from the table alone what the rules allow, what it costs and what it brings, and compares that with the engine.
// It also reads the tables printed in RULES.md and compares them with rules-data.js.
// Usage: node playtests/referee.js [games a player count] [players]        (seconds; run it after any change to a rule)
'use strict';
const fs=require('fs'),path=require('path'),E=require('../engine.js'),A=require('../ai.js'),{D}=E,{DIALS,TILES,PRESTIGE,BEERS,LINES,TOWNS,JOPEN,LN}=D;
const J=JSON.stringify,N=+process.argv[2]||12,wrong={};let checks=0,bad=0;
const miss=(w,x)=>{bad++;(wrong[w]=wrong[w]||[]).push(x);},same=(w,a,b,x)=>{checks++;if(J(a)!==J(b))miss(w,(x||'')+' rules '+J(a)+' engine '+J(b));};

// ---- the tables of RULES.md against the data ----
const md=fs.readFileSync(path.join(__dirname,'../RULES.md'),'utf8').split('\n').filter(l=>/^\|/.test(l)).map(l=>l.split('|').slice(1,-1).map(x=>x.trim()));
const line=(k,i)=>md.filter(r=>r[0]===k)[i||0]||[],num=x=>+(/\d+/.exec(x)||[0])[0];
const good=(t,w)=>+((new RegExp('(\\d+) '+w).exec(t))||[0,0])[1];
for(const [k,f] of [['Spaces on the Ship track: Ships that sail full before the end',n=>DIALS.track[n]],['Ships the port can hold',n=>DIALS.portRoom[n]],['Pilot steps for each Cellar visit',n=>DIALS.pilotSteps[n]],['Prestige buildings on show',DIALS.prestigeDeal],['Copies of each recipe to learn',DIALS.recipeCopies]])
  same('setup table',line(k).slice(1).map(Number),[2,3,4].map(f),k);
for(const b in BEERS){const B=BEERS[b],r=line(B.nm);same('beer table',[r[1]==='masterpiece'?'master':r[1]].concat(r.slice(2,6).map(Number)),[B.step,B.g,B.h,B.start,B.max],B.nm);}
for(const t in TOWNS){const T=TOWNS[t],r=md.find(r=>r[0]===T.nm&&/^a /.test(r[2]||''))||[];same('town table',[good(r[1],'grain'),good(r[1],'hop'),(r[2]||'').slice(2)],[T.cost[0],T.cost[1],T.gift],T.nm);}
for(const l of LN){const r=md.find(r=>r[0]===LINES[l].nm&&r.length===4)||[];same('map',r.slice(1).filter(x=>x!=='none'),LINES[l].towns.map(t=>TOWNS[t].nm),l);}
for(const [k,nm] of [['near','Near town'],['middle','Middle town'],['far','Far city']]){const r=line(nm).slice(1).filter(Boolean);same('rows',r.map(num),D.SPOTS[k],nm);same('rows',r.map(x=>+/age (\d)/.exec(x)[1]),D.AGES[k],nm);}
for(const k in TILES)if(!TILES[k].base){const r=line(TILES[k].nm);same('buildings',r[1],LINES[TILES[k+'2'].line].nm,k);}
for(const k in PRESTIGE)same('prestige table',line(PRESTIGE[k].nm).length,3,k);
same('final score',['Each open taphouse in a near town','Each open taphouse in a middle town','An open taphouse in a far city','Each line you lead','Your prestige building'].map(k=>num(line(k)[1])),[DIALS.officePts,DIALS.midPts,DIALS.farPts,DIALS.leadPts,DIALS.prestigePts]);

// ---- the table as a player sees it ----
const fullShip=x=>x.load.length>=x.b,ports=s=>s.slots.filter(x=>x.ship).map(x=>x.ship),aboard=(s,p)=>[].concat(...ports(s).map(h=>h.load)).filter(l=>l.p===p.id);
const freeDice=(s,p)=>4-p.cellar.length-aboard(s,p).length-p.land.length,space=(s,p)=>p.cellar.length<3&&freeDice(s,p)>0;
const power=(s,p,k)=>p.line.includes(k)||s.slots.some(x=>x.tile===k),anyKey=(s,p)=>Object.keys(PRESTIGE).some(k=>power(s,p,k));
const price=(s,p)=>power(s,p,'counting')?1:Math.max(1,Math.min(3,Math.max(1,ports(s).length))-(s.tokens.london===p.id?1:0));
const step=(p,k)=>p.recipes.some(b=>BEERS[b].step===k);
// every piece in a town: whose it is and the row it stands in. Then the dice on its ring, in the order they were loaded, whatever Ship
// they sail with: each holds the lowest row where its owner has nothing and a space is left by those before it
const placed=(s,t)=>[].concat(...s.players.map(q=>D.SPOTS[TOWNS[t].kind].map((c,r)=>(q.rows[t]||0)>>r&1?{p:q.id,r}:0).filter(Boolean).concat(q.land.filter(a=>a.t===t).map(a=>({p:q.id,r:a.w})))));
const queue=(s,t)=>[].concat(...ports(s).map(h=>h.load.filter(l=>l.t===t))).sort((a,b)=>a.o-b.o);
function hold(s,t){const at=placed(s,t),cap=D.SPOTS[TOWNS[t].kind];return queue(s,t).map(l=>{const r=cap.findIndex((c,r)=>!at.some(x=>x.p===l.p&&x.r===r)&&at.filter(x=>x.r===r).length<c),o={p:l.p,r,o:l.o};at.push(o);return o;});}
const standing=(s,t)=>placed(s,t).concat(hold(s,t));
function townAge(s,p,t){const T=TOWNS[t],all=standing(s,t),open=p.off[t]||0;   // the age a cask needs for this town now, or 0
  if(!open&&all.some(x=>x.p===p.id))return 0;
  if(T.kind==='far'&&open)return 0;
  for(let r=0;r<D.SPOTS[T.kind].length;r++){if(all.some(x=>x.p===p.id&&x.r===r)||all.filter(x=>x.r===r).length>=D.SPOTS[T.kind][r])continue;
    return Math.max(1,D.AGES[T.kind][r]-(open&&power(s,p,'guildhall')?1:0));}
  return 0;}
function reach(s,p,l){const ts=LINES[l].towns;return ts.filter((t,i)=>{const T=TOWNS[t];
    if(T.kind==='far'){if(!anyKey(s,p))return false;const near=p.off[ts[0]]>0;if(i===2&&power(s,p,'overseas')&&near)return true;}
    return ts.slice(0,i).every(x=>p.off[x]>0);}).map(t=>[t,townAge(s,p,t)]).filter(x=>x[1]);}
const mayLoad=c=>c.d>=BEERS[c.b].max;
function loads(s,p,slots){const o=[];for(const i of slots){const h=s.slots[i].ship;if(!h||fullShip(h))continue;
    p.cellar.forEach(c=>{if(!mayLoad(c))return;const a=c.d+(c.b==='duckstein'?1:0);o.push('load '+i+' '+c.b+c.d+' none');reach(s,p,h.line).forEach(([t,x])=>{if(a>=x)o.push('load '+i+' '+c.b+c.d+' '+t);});});}
  return o;}
const ALL8=[0,1,2,3,4,5,6,7],BESIDE={brew:[0,7],harbor:[1,2],cellar:[3,4],build:[5,6]},GRAIN=[0,1,4,6],STEPS={brew:['harbor','build'],harbor:['brew','cellar'],build:['brew','cellar'],cellar:['harbor','build']};
const berth=s=>ports(s).length<{2:2,3:3,4:3}[s.np];
const charter=s=>berth(s)&&!ports(s).some(h=>h.ch)?LN.map(l=>'ship '+l):[];
const SITE=[[0,0],[2,1],[3,2]],can=(p,g,h)=>p.grain>=g&&p.hops>=h;
const rank=k=>PRESTIGE[k]?3:TILES[k].base?2:1;
function raises(s,p,k,won){const o=[],c=SITE[p.line.length];if(c&&(won||can(p,c[0],c[1])))o.push('raise '+k+' home');
  if(won||can(p,3,1))for(const i of ALL8){const on=s.slots[i].tile;if(!on||rank(on)<rank(k))o.push('raise '+k+' '+i);}return o;}
const onLine=(p,l)=>LINES[l].towns.reduce((n,t)=>n+(p.off[t]||0),0);
const GOAL={guildhall:(s,p)=>LN.some(l=>onLine(p,l)>=4),counting:(s,p)=>LN.every(l=>onLine(p,l)>0),great:(s,p)=>p.cellar.some(c=>c.d>=3),overseas:(s,p)=>['bruges','danzig','visby'].some(t=>p.off[t]),quay:(s,p)=>p.filled>=3};
const raisedOne=p=>p.halls>0;
function build(s,p){const o=[...new Set(p.land.filter(a=>can(p,...TOWNS[a.t].cost)).map(a=>'open '+a.t))];
  LN.forEach(l=>{const st=s.stacks[l];if(st.length&&onLine(p,l)&&raises(s,p,st[st.length-1]).length)o.push('draw '+l);});
  if(!raisedOne(p))s.prestige.forEach(k=>{if(GOAL[k](s,p))o.push(...raises(s,p,k));});return o;}
const ups=(p,top,not)=>p.cellar.map((c,i)=>i!==not&&c.d<(top||BEERS[c.b].max)?'up '+c.b+c.d:'').filter(Boolean);
function building(s,p,k,home){switch(TILES[k].base||k){
    case 'hopyard':case 'granary':case 'pilothouse':return ['use'];
    case 'guild':return home?['use grain','use hops']:['use'];
    case 'chandlery':return p.grain>=1?['use']:[];
    case 'tavern':return p.cellar.map(c=>'use '+c.b+c.d);
    case 'weigh':return loads(s,p,ALL8);
    case 'shipyard':return charter(s);
    case 'exchange':return (p.grain>=2?['use hops']:[]).concat(p.hops>=2?['use grain']:[]);
    case 'racking':{const o=[];p.cellar.forEach((a,i)=>p.cellar.forEach((b,j)=>{if(i!==j&&a.d>1&&b.d<6)o.push('use '+a.b+a.d+' '+b.b+b.d);}));return o;}
    case 'kiln':return space(s,p)?['use']:[];
    case 'cold':return ups(p,6);}}
// a building's benefits are separate: a line building's hop alone, too. The three that only give goods are taken whole
const PURE=['hopyard','granary','guild'],benefits=(s,p,k,home)=>building(s,p,k,home).concat(TILES[k].base&&!PURE.includes(TILES[k].base)?['hop']:[]);
const teach=(s,p)=>s.row.filter(b=>s.recs[b]>0&&!p.recipes.includes(b)&&(BEERS[b].step==='town'||step(p,'town'))).map(b=>'learn '+b);
// what the rules allow at this decision
function allowed(s){const t=E.top(s),p=s.players[t.p],skip=o=>o.concat('skip');
  switch(t.k){
    case 'pick':return t.opts.map(k=>'keep '+k);
    case 'move':return (p.at?STEPS[p.at]:['brew','harbor','build','cellar']).map(x=>'move '+x);
    case 'act':switch(p.at){
      case 'brew':{const o=[];if(space(s,p)){p.recipes.forEach(b=>{if(can(p,BEERS[b].g,BEERS[b].h))o.push('brew '+b);});if(step(p,'strong')&&!p.jop&&can(p,3,3))s.jopen.forEach(j=>o.push('brew jopenbier '+j));}return skip(o);}
      case 'harbor':{let o=[];if(berth(s)){s.show.forEach((x,i)=>o.push('ship '+i));if(s.deck.length)o.push('ship deck');o=o.concat(charter(s));}return skip(o);}
      case 'build':return skip(build(s,p));
      case 'cellar':return ['cellar','skip'];}
    case 'slot':{const o=[];BESIDE[p.at].forEach(i=>{const x=s.slots[i],g=GRAIN.includes(i),buy=p.grain>=price(s,p);
        if(x.tile&&TILES[x.tile]){if(g||buy||benefits(s,p,x.tile,false).length)o.push('tile '+i);}else if(g)o.push('grain '+i);else if(buy)o.push('hops '+i);});return skip(o.concat(loads(s,p,BESIDE[p.at])));}
    case 'line':return skip(benefits(s,p,t.b,true));
    case 'tileA':{const o=benefits(s,p,t.b,false);return PURE.includes(TILES[t.b].base||t.b)?o:skip(o);}
    case 'age':return skip(ups(p,0));
    case 'other':return skip(ups(p,6,t.c));
    case 'jopen':return skip(t.j==='age'?ups(p,6):t.j==='load'?loads(s,p,ALL8):space(s,p)?['brew gruit']:[]);
    case 'also':return skip(p.grain>=price(s,p)?['hops']:[]);
    case 'dock':return ALL8.filter(i=>!s.slots[i].ship).map(i=>'dock '+i);
    case 'good':return ['good grain','good hops'];
    case 'buy':return skip(p.cellar.length===3&&can(p,2,1)?teach(s,p):[]);
    case 'recipe':return teach(s,p);
    case 'more':return skip(loads(s,p,[t.s]));
    case 'again':return ['again','skip'];
    case 'build':return build(s,p);
    case 'take':{const o=[].concat(...[...new Set(s.stacks[t.line].slice(-t.n))].map(k=>raises(s,p,k,t.free)));return t.free?skip(o):o;}
    }
  return ['?'+t.k];}
// the same move, in the referee's words
function name(s,m){const t=E.top(s),p=s.players[t.p],c=i=>p.cellar[i].b+p.cellar[i].d;
  switch(m.k){
    case 'keep':return 'keep '+m.t;case 'move':return 'move '+m.to;case 'brew':return 'brew '+m.b+(m.j?' '+m.j:'');case 'ship':return 'ship '+m.src;case 'dock':return 'dock '+m.s;
    case 'load':return 'load '+m.s+' '+c(m.c)+' '+(m.t||'none');case 'up':return 'up '+c(m.c);case 'learn':return 'learn '+m.b;case 'open':return 'open '+m.t;case 'draw':return 'draw '+m.l;
    case 'raise':return 'raise '+m.t+' '+m.at;case 'grain':case 'tile':return m.k+' '+m.s;case 'hops':return t.k==='also'?'hops':'hops '+m.s;case 'good':return 'good '+m.g;
    case 'use':{const k=TILES[m.t].base||m.t;return 'use'+(k==='tavern'?' '+c(m.c):k==='racking'?' '+c(m.c)+' '+c(m.to):m.to?' '+m.to:'');}}
  return m.k;}
// ---- what each move pays and brings to the one who makes it, until the next decision: grain, hops ----
// the steps that run by themselves are added from the log, each checked against its own printed number
const AUTO={cargo:1,slot:1,bergen:1,keut:[2,0],gose:[0,1],quay:[3,0],early:[2,0],trade:[0,1],jopen:1};
function bill(s,m){const t=E.top(s),p=s.players[t.p];
  switch(m.k){
    case 'brew':return m.free?[0,0]:[-BEERS[m.b].g,-BEERS[m.b].h];
    case 'hops':return [-price(s,p),2];
    case 'grain':return [2+(s.tokens.riga===p.id?1:0),0];
    case 'tile':return GRAIN.includes(m.s)?[2+(s.tokens.riga===p.id?1:0),0]:[0,0];
    case 'good':return m.g==='grain'?[1,0]:[0,1];
    case 'again':return [-2,0];
    case 'open':return TOWNS[m.t].cost.map(x=>-x);
    case 'learn':return t.k==='buy'?[-2,-1]:[0,0];
    case 'raise':return t.free?[0,0]:(m.at==='home'?SITE[p.line.length]:[3,1]).map(x=>-x);
    case 'ship':{const c=m.src==='deck'?s.deck[s.deck.length-1]:typeof m.src==='number'?s.show[m.src]:{g:0,h:0};return [c.g,c.h];}
    case 'load':{const b=p.cellar[m.c].b;return b==='keut'?[2,0]:b==='gose'?[0,1]:[0,0];}
    case 'use':{const A=m.side==='A';switch(TILES[m.t].base||m.t){case 'hopyard':return [0,A?2:1];case 'granary':return [A?3:1,0];case 'guild':return A?[1,1]:m.to==='grain'?[1,0]:[0,1];case 'chandlery':return [-1,2];
      case 'tavern':return A?[2,2]:[1,1];case 'exchange':return m.to==='hops'?[-2,2]:[2,-2];}return [0,0];}}
  return [0,0];}
// the goods that came from steps nobody chose, read from the log but checked number by number
function byItself(s,m,ev,p){const o=[0,0];let first=m.k==='grain'||m.k==='tile'||m.k==='ship'||m.k==='good'||m.k==='use'||m.k==='load';
  ev.forEach(e=>{if(e.k!=='gain'||e.p!==p.id)return;
    if(e.why==='quay'||e.why==='early'||e.why==='trade'||e.why==='jopen'){if(Array.isArray(AUTO[e.why])&&J(AUTO[e.why])!==J([e.g,e.h]))miss('a step by itself',e.why+' gave '+e.g+' '+e.h);if(e.why==='jopen'&&J([e.g,e.h])!=='[3,0]'&&J([e.g,e.h])!=='[0,2]')miss('a step by itself','Jopenbier');o[0]+=e.g;o[1]+=e.h;}});
  return o;}

// a full Ship: its dice land in the order they were loaded, each in the space it held; the dice of other Ships stay where they are.
// was: the table with the last cask already aboard, so that every ring is complete
function landed(was,now,sail,ev,load){const go=load.filter(l=>l.t),got=ev.filter(e=>e.k==='land').slice(0,go.length);
  same('the die loaded first lands first',go.map(l=>[l.p,l.t]),got.map(e=>[e.p,e.t]),sail.line);
  for(const t of new Set(go.map(l=>l.t))){const h=hold(was,t),mine=h.filter(x=>go.some(l=>l.o===x.o));
    mine.forEach(x=>{checks++;if(!now.players[x.p].land.some(a=>a.t===t&&a.w===x.r)&&!((now.players[x.p].rows[t]||0)>>x.r&1))miss('the row a die lands in',t+' row '+(x.r+1));});
    same('the dice of other Ships keep their spaces',h.filter(x=>!mine.includes(x)).map(x=>[x.p,x.r]),hold(now,t).map(x=>[x.p,x.r]),t);}}

// ---- what must hold on any table ----
function table(s){for(const p of s.players){same('four dice',p.cellar.length+aboard(s,p).length+p.land.length+E.dice(p),4);same('dice aboard',aboard(s,p).length,p.aboard);checks++;if(p.cellar.length>3||p.grain<0||p.hops<0||E.dice(p)<0)miss('a player board',J(p));
    const r=E.score(s,p.id),v=l=>s.slots.filter(x=>x.tile&&TILES[x.tile]&&TILES[x.tile].base&&TILES[x.tile].line===l).length;let x=0;for(const t in TOWNS)x+=(p.off[t]||0)*({near:1,middle:3,far:5}[TOWNS[t].kind]+v(TOWNS[t].line));for(const l of LN)if(s.tokens[l]===p.id)x+=3;
    p.line.forEach(k=>{x+=PRESTIGE[k]?5:TILES[k].base?2:1;});same('the score',x+(s.ref?s.ref[p.id]:0)+p.feast,r.total);}
  same('two Ships of a line are told apart',new Set(ports(s).map(h=>h.line+(h.disc||0))).size,ports(s).length);checks++;if(ports(s).some(h=>h.disc>2))miss('Ship discs','a third color');
  if(!s.over)same('room in the port',ports(s).length<=DIALS.portRoom[s.np],true);
  for(const t in TOWNS)D.SPOTS[TOWNS[t].kind].forEach((c,r)=>{const x=standing(s,t).filter(y=>y.r===r);checks++;if(!r)same('the space a die on the ring holds',hold(s,t).map(y=>y.r),queue(s,t).map(l=>l.w),t);if(x.length>c||new Set(x.map(y=>y.p)).size!==x.length)miss('spaces in a town',t+' row '+(r+1));});
  const ships=s.q.filter(t=>t.k==='dock'&&!t.ship.ch).length+s.deck.length+s.show.length+ports(s).filter(h=>!h.ch).length+s.players.reduce((n,p)=>n+p.filled,0);same('no Ship lost',ships,s.np===2?12:24);}

const seats=(n,ai)=>Array.from({length:n},(_,i)=>({name:'P'+i,ai}));
const seen={},p0=s=>s.players[E.top(s).p];let games=0,moves=0,unfinished=0;
for(const np of process.argv[3]?[+process.argv[3]]:[2,3,4])for(let g=0;g<N;g++){const ai=g%3===1?'trader':g%3===2?'apprentice':null,s=E.newGame({players:seats(np),seed:4000+g*7+np}),R={rng:g*991+np};s.ref=s.players.map(()=>0);same('recipes of both kinds',new Set(s.row.map(b=>BEERS[b].step)).size,2);
  // one game in four starts late: near towns open, goods and recipes in hand, so that far cities, prestige, strong beers and the Jopenbier come up often
  if(g%4===3)s.players.forEach(p=>{p.grain=p.hops=25;p.recipes=p.recipes.concat(s.row);for(const t of ['kampen','ribe','rostock','luebeck']){p.off[t]=1;p.rows[t]=1;}});let n=0;games++;
  while(!s.over&&n++<5000){const o=E.legal(s),t=E.top(s),rules=[...new Set(allowed(s))].sort(),eng=[...new Set(o.map(m=>name(s,m)))].sort();
    same('what is allowed: '+(t.k==='act'?s.players[t.p].at:t.k),rules,eng,np+'p game '+g+' move '+n);
    if(s.phase==='play')same('only the one whose turn it is decides',t.p,s.turn);
    let m=ai&&n%4?A.decide(s,ai):o[E.rnd(R)*o.length|0];
    const kind=t.k==='act'?p0(s).at:t.k;seen[kind]=(seen[kind]||0)+1;const p=s.players[t.p],was=[p.grain,p.hops],b=bill(s,m),x=(m.k==='raise'&&m.at!=='home')?(PRESTIGE[m.t]?5:TILES[m.t].base?4:3):0,w=name(s,m);s.ev=[];const over=m.k==='skip'||m.k==='move';
    const towns=E.clone(s);if(m.k==='load')towns.slots[m.s].ship.load.push({p:t.p,t:m.t,b:p.cellar[m.c].b,d:p.cellar[m.c].d,w:-1,o:1e9});
    E.apply(s,m);moves++;s.ev.forEach((e,i)=>{if(e.k==='sail')landed(towns,s,e,s.ev.slice(i+1),towns.slots[e.s].ship.load);});s.ref[t.p]+=x;const q=byItself(s,m,s.ev,p);
    // goods a follow-up gave at once, because it held no choice
    s.ev.forEach((e,i)=>{if(e.k==='use'&&e.side==='A'&&(m.k==='tile'||t.k==='also')){const k=TILES[e.t].base||e.t,y={hopyard:[0,2],granary:[3,0],guild:[1,1]}[k];if(y){q[0]+=y[0];q[1]+=y[1];}}});
    same('goods: '+m.k,[was[0]+b[0]+q[0],was[1]+b[1]+q[1]],[p.grain,p.hops],w+' at '+t.k);
    if(s.phase!=='setup')table(s);}
  if(!s.over)unfinished++;
  else{same('the track is full at the end',s.full>=DIALS.track[np],true,np+'p round '+s.round);same('equal turns',new Set(s.players.map(p=>p.turns)).size,1);}}
for(const w in wrong)console.log('  DIFFERS '+w+' · '+wrong[w].length+' times · '+wrong[w][0].slice(0,420));
if(unfinished>games/4)miss('games end',unfinished+' of '+games+' did not');
console.log(games+' games ('+unfinished+' not played to the end), '+moves+' moves, '+checks+' checks: '+(bad?bad+' differ':'the engine and the rules agree'));console.log('decisions compared: '+Object.keys(seen).map(k=>k+' '+seen[k]).join(' · '));process.exit(bad?1:0);
