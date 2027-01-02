// Brew, the merchant brewers of the Hanse — THE MOTION. Every piece that changes place travels there, in the order of the rules.
// play.html calls before() ahead of a move and after() once the new table is drawn. The table is always right at once:
// this file only lays a copy of each piece over it, on its way from the old place to the new one, and hides the piece there
// until the copy arrives. So a click never has to wait: the next move ends every journey that is still under way.
// boards.js names the pieces and places (data-mv); nothing here knows a rule or changes the game.
//   w0 a worker · dock3 plot3 pl3 a slot's Ship, its building, its pilot place · sp-visby-0-1 the piece of player 1 in the first row of Visby
//   nship npr nrec njo the notches · stk- a building stack · ab3-0 the cask on the first berth of the Ship at slot 3, docked or sailing · held a Ship not yet docked · p0… the pieces on the player board of seat 0
(function(root){
'use strict';
const E=root.MBE,D=root.MBD,g=root.GEOM,STAGE=root.BRD.STAGE,{DIALS,SLOTS,PRESTIGE}=D,PACE={human:1,slow:.8,normal:1.35};
const $=q=>document.querySelector(q),live=k=>$('#stage [data-mv="'+k+'"],#houses [data-mv="'+k+'"]');
const calm=root.matchMedia?matchMedia('(prefers-reduced-motion:reduce)'):{};
let page=null,glass=null,running=[],timers=[],undo=[],endsAt=0,rate=1;
(function(){const s=document.createElement('style');s.textContent='.mvlay{left:0;top:0;width:100%;pointer-events:none;overflow:clip}.mvlay>.mv{position:absolute;left:0;top:0;width:0;height:0;opacity:0;will-change:transform}'
  +'.mvlay>.mv>div{position:absolute}body.moving :is(#choice,#over){visibility:hidden}';document.head.appendChild(s);})();
function layers(){if(!page){const mk=st=>{const d=document.createElement('div');d.className='mvlay';d.style.cssText=st;d.setAttribute('aria-hidden','true');document.body.appendChild(d);return d;};
    page=mk('position:absolute;z-index:35');glass=mk('position:fixed;height:100%;z-index:60');}   // pieces on the table pass under the bar; goods fly over it
  page.style.height='0';page.style.height=document.documentElement.scrollHeight+'px';}

// ---- where a piece lies: its middle on the page, its scale, its turn, and a copy of its face
function face(el){const t=el.querySelector(':scope>.turn');return t?t.firstElementChild:/\b(pc\d?|pl|aboard)\b/.test(el.className)?el.firstElementChild||el:el;}
function look(el){const f=face(el),n=f.cloneNode(true);n.removeAttribute('data-mv');n.removeAttribute('onclick');
  const w=f.offsetWidth,h=f.offsetHeight;n.style.cssText+=';position:absolute;left:0;top:0;margin:0;transform:none;width:'+w+'px;height:'+h+'px';
  return {n,w,h,c:el.closest('.pb4')?'pb4':'mb mbo'};}
function spot(el){const r=el.getBoundingClientRect(),m=/^(dock|plot|ab)(\d)/.exec(el.dataset.mv||''),turn=m&&(m[1]!=='ab'||el.closest('.turn'))?g.slots[m[2]].turn:0,side=turn&&m[1]==='ab';
  return {x:r.left+r.width/2+scrollX,y:r.top+r.height/2+scrollY,k:(side?r.height:r.width)/(el.offsetWidth||1),r:turn};}
// a point of the board, in inches, on the page
function onBoard(x,y,z){const e=$('#stage>.mbstage'),r=e.getBoundingClientRect(),k=r.width/e.offsetWidth;return {x:r.left+scrollX+(x+STAGE.x)*96*k,y:r.top+scrollY+(y+STAGE.y)*96*k,k:k*(z||1),r:0};}
// berth i of a Ship that lies at a, or the seat of the die on it
function berth(h,i,a,die){const x=(die?-.785:0)*96*a.k,y=(h.b-i-2)*96*a.k,t=(a.r||0)*Math.PI/180;return {x:a.x+x*Math.cos(t)-y*Math.sin(t),y:a.y+x*Math.sin(t)+y*Math.cos(t),k:a.k,r:a.r||0};}
const at=k=>{const el=live(k);return el?Object.assign(spot(el),{el}):null;};
// a place out of sight counts as the nearest edge of the window, so a piece is always seen to come or go
function inView(p){const b=$('#bar').getBoundingClientRect().bottom;return Object.assign({},p,{x:Math.max(-12,Math.min(innerWidth+12,p.x-scrollX)),y:Math.max(b-20,Math.min(innerHeight+16,p.y-scrollY))});}

// ---- one journey
const tf=(p,z)=>'translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px) rotate('+(p.r||0)+'deg) scale('+((p.k||1)*(z||1)).toFixed(4)+')';
const later=(f,t)=>timers.push(setTimeout(f,t/rate));
const until=t=>{endsAt=Math.max(endsAt,performance.now()+t/rate);};
function ghost(L,o){const d=document.createElement('div'),put=(l)=>{const i=document.createElement('div');i.style.cssText='left:'+-l.w/2+'px;top:'+-l.h/2+'px;width:'+l.w+'px;height:'+l.h+'px';i.appendChild(l.n.cloneNode(true));d.appendChild(i);return i;};
  d.className='mv '+(L.c||'');d.style.cssText='width:0;height:0;position:absolute';put(L);if(o.look2)put(o.look2).style.opacity=0;
  (o.glass?glass:page).appendChild(d);return d;}
function run(el,frames,t,ms,wait){running.push(el.animate(frames,{delay:t/rate,duration:Math.max(1,ms/rate),fill:wait?'backwards':'none'}));until(t+ms);}
function hide(el,t){if(el)run(el,[{opacity:0},{opacity:0}],0,t);}
function gone(el,t){if(el)running.push(el.animate([{opacity:0},{opacity:0}],{delay:t/rate,duration:6e4}));}   // from t on, until the move is over
const trip=(a,b)=>Math.min(820,420+Math.hypot(a.x-b.x,a.y-b.y)*.35);
// fly a copy from a to b, leaving at t; returns when it lands. o: wait (it lies at a until it leaves) · hide (what stays hidden at b until then) ·
// look2 (the other side: it turns over on the way) · fade · ms · glass (over the bar) · lift
function fly(L,a,b,t,o){o=o||{};if(!L||!a||!b)return t;const ms=o.ms||trip(a,b),d=ghost(L,o),far=Math.hypot(a.x-b.x,a.y-b.y),
    mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2-(o.lift==null?Math.min(70,far*.14):o.lift),k:((a.k||1)+(b.k||1))/2,r:((a.r||0)+(b.r||0))/2};
  run(d,[{transform:tf(a),opacity:1,easing:'cubic-bezier(.5,0,.8,.6)'},{transform:tf(mid,1.12),opacity:1,easing:'cubic-bezier(.2,.4,.4,1)'},{transform:tf(b),opacity:o.fade?0:1}],t,ms,o.wait);
  if(o.look2){const [x,y]=d.children,S=(el,f)=>run(el,f,t,ms,1);S(x,[{transform:'scaleX(1)',opacity:1},{transform:'scaleX(0)',opacity:1,offset:.5},{transform:'scaleX(0)',opacity:0,offset:.51},{transform:'scaleX(0)',opacity:0}]);
    S(y,[{transform:'scaleX(0)',opacity:0},{transform:'scaleX(0)',opacity:0,offset:.49},{transform:'scaleX(0)',opacity:1,offset:.5},{transform:'scaleX(1)',opacity:1}]);y.style.opacity=1;}
  hide(o.hide,t+ms);return t+ms;}

// ---- goods: one at a time. The pile outside the game is the bar, where a player's goods are counted
const GOOD={grain:0,hops:1},icon=n=>{const i=new Image();i.src='art/icons/'+n+'.png';i.alt='';i.style.cssText='width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 3px #0009)';return {n:i,w:30,h:30};};
['grain','hops'].forEach(icon);
const chip=n=>{const el=document.querySelectorAll('#barres .chip')[GOOD[n]],r=el.getBoundingClientRect();return {x:r.left+12,y:r.top+r.height/2,k:.7};};
let held={};   // what each count shows while goods are on their way
function counts(was){held={};was.players.forEach((p,i)=>{const shown=barId()===i,n=S_().players[i];for(const k in GOOD)if(p[k]!==n[k]||was.paid[i][k]){
    const b=live('p'+i+k),c=shown&&document.querySelectorAll('#barres .chip')[GOOD[k]].querySelector('b');held[i+k]={v:p[k],els:[b,c].filter(Boolean)};
    held[i+k].els.forEach(el=>{const end=el.textContent;undo.push(()=>{if(el.isConnected)el.textContent=end;});});show(i+k,0);}});}
function show(k,d){const h=held[k];if(!h)return;h.v+=d;h.els.forEach(el=>{el.textContent=h.v;});}
let barId=()=>-1,S_=()=>null,shipFace=()=>'';
function shipLook(h){const d=document.createElement('div');d.innerHTML=shipFace(h);return {n:d.firstElementChild,w:240,h:288,c:'mb mbo'};}
function pay(p,k,n,t,was){const a=was.at['p'+p+k];if(!a||n<=0)return t;const from=Object.assign(inView(a),{k:1});let e=t;
  for(let i=0;i<n;i++){const s=t+i*150;e=fly(icon(k),from,chip(k),s,{glass:1});later(()=>show(p+k,-1),e);}
  return t+(n-1)*150+330;}
function take(p,k,n,from,t){const b=at('p'+p+k);if(!b||n<=0)return t;let e=t;const a=Object.assign({},from||Object.assign(chip(k),{x:chip(k).x+scrollX,y:chip(k).y+scrollY}),{r:0,k:1}),to=Object.assign({},b,{k:.8});
  for(let i=0;i<n;i++){e=fly(icon(k),a,to,t+i*150,{glass:0});later(()=>show(p+k,1),e);}
  return t+(n-1)*150+330;}
// a die counts on the spot, a pip at a time
function pips(el,from,to,t){if(!el)return t;const a=spot(el),L=look(el),n=Math.abs(to-from),d=ghost(L,{}),txt=d.querySelector('.die4')||d.firstChild,f=[{transform:tf(a),opacity:1}];txt.textContent=from;
  for(let i=1;i<=n;i++)f.push({transform:tf(a,1.75),opacity:1,offset:(i-.5)/n},{transform:tf(a,i===n?1:1.15),opacity:1,offset:i/n});
  for(let i=1;i<=n;i++)later(()=>{txt.textContent=from+i*Math.sign(to-from);},t+(i-.5)*340);
  run(d,f,t,n*340,1);hide(el,t+n*340);return t+n*340;}

// ==== the two calls
function stop(){const had=running.length;running.forEach(a=>{try{a.cancel();}catch(e){}});running=[];timers.forEach(clearTimeout);timers=[];undo.forEach(f=>f());undo=[];endsAt=0;
  if(page){page.textContent='';page.style.height='0';glass.textContent='';}document.body.classList.remove('moving');return had;}
function before(speed){stop();const s=S_();
  if(!s||s.phase!=='play'||calm.matches||document.hidden||speed==='instant'||!document.body.animate)return null;
  rate=PACE[speed||'human']||1;const o={s:E.clone(s),at:{},players:s.players.map(p=>({grain:p.grain,hops:p.hops})),task:E.top(s)};
  document.querySelectorAll('#stage [data-mv],#houses [data-mv]').forEach(el=>{const L=el.offsetWidth?look(el):null;if(L)o.at[el.dataset.mv]=Object.assign(spot(el),{L});});
  return o;}
function after(was,m,ev){if(!was)return;try{layers();story(was,m,ev||[]);}catch(e){stop();if(root.console)console.warn('motion: '+e.message);return;}
  const ms=left();if(!ms)return;document.body.classList.add('moving');timers.push(setTimeout(stop,ms+30));}
const left=()=>Math.max(0,endsAt-performance.now());

// what happened, told in order: what was paid, then each event of the move
function story(was,m,ev){
  const now=S_(),A=was.at,me=was.task?was.task.p:now.turn,P=now.players[me],old=was.s.players[me],moved={};
  const from=k=>A[k],face1=k=>A[k]&&A[k].L,home=(k)=>'p'+me+k;
  const go=(k0,k1,t,o)=>{const a=A[k0],b=at(k1);if(!a||!b)return t;moved[k1]=1;o=o||{};return fly(o.look||a.L,a,b,t,Object.assign({hide:b.el,wait:1},o));};
  const dieHome=(p,a,L,t,i)=>{const n=E.dice(now.players[p])-1-(i||0),b=at('p'+p+'die'+n);return b&&a?fly(L,a,b,t,{hide:b.el,wait:1}):t;};
  const dieOf=el=>el&&(el.matches('.die4')?el:el.querySelector('.die4'));
  // what each player paid: what they had, and gained, less what they have
  const got=now.players.map(()=>({grain:0,hops:0}));
  ev.forEach(e=>{if(e.k==='gain'){got[e.p].grain+=e.g;got[e.p].hops+=e.h;}if(e.k==='buy')got[e.p].hops+=DIALS.hopsSlot;});
  was.paid=now.players.map((p,i)=>{const o={};for(const k in GOOD)o[k]=was.players[i][k]+got[i][k]-p[k];return o;});
  counts(was);
  let t=0,src=null,done={};
  for(const k in GOOD)if(was.paid[me][k]>0)t=pay(me,k,was.paid[me][k],t,was);
  const slotOf=good=>A['plot'+SLOTS.findIndex(x=>x.sp===P.at&&x.good===good)];
  const swap=()=>{for(const k in GOOD)if(was.paid[me][k]<0)t=take(me,k,-was.paid[me][k],src,t);};   // an exchange gives without an event
  const raised=e=>{const wharf=e.at!=='home',to=wharf?'plot'+e.at:home('site'+(P.line.length-1)),pr=PRESTIGE[e.t]&&was.s.prestige.indexOf(e.t),key=pr!=null&&pr>=0?'npr'+pr:'stk-'+(was.task.line||''),b=live(to);
    if(!b||!A[key])return;const mine=pr!=null&&pr>=0||E.faceUp(was.s,was.task.line)===e.t;
    t=go(key,to,t,wharf||!mine?{look:look(b)}:{look2:look(b)});};
  // the pilot walks slot by slot; a Ship it reaches leaves for the bottom of the stack, and its casks pay their owners
  const pilot=()=>{if(done.pilot)return;done.pilot=1;const n=(now.pilot-was.s.pilot+8)%8;if(!n)return;
    const end=live('pl'+now.pilot),L=face1('pl'+was.s.pilot);let a=A['pl'+was.s.pilot];const d=ghost(L,{}),f=[{transform:tf(a),opacity:1}],stops=[];let T=0;
    for(let i=1;i<=n;i++){const s=(was.s.pilot+i)%8,b=at('pl'+s),h=was.s.slots[s].ship;stops.push([T,T+430,a,b,s,h]);T+=430+(h&&!now.slots[s].ship?750:60);a=b;}
    for(const [x,y,p,q] of stops)f.push({transform:tf(p),opacity:1,offset:x/T},{transform:tf({x:(p.x+q.x)/2,y:(p.y+q.y)/2,k:p.k},1.25),opacity:1,offset:(x+y)/2/T},{transform:tf(q),opacity:1,offset:y/T});
    f.push({transform:tf(a),opacity:1,offset:1});f.splice(1,1);
    run(d,f,t,T,1);hide(end.querySelector('.pilot'),t+T);
    const back={};
    for(const [,y,,,s,h] of stops)if(h&&!now.slots[s].ship){const a=A['dock'+s],b=at(h.ch?'nship3':'nship0')||Object.assign({},A.nship0||a,{k:a.k*.3});
      fly(shipLook(Object.assign({},h,{at:9})),a,Object.assign({},b,{r:0}),t+y+(h.load.length?350:60),{wait:1,fade:1,ms:800});
      h.load.forEach((l,i)=>{take(l.p,'grain',DIALS.failGrain,a,t+y+i*180);const c=dieLook(l.p,l.d);back[l.p]=(back[l.p]||0)+1;dieHome(l.p,berth(h,i,a,1),c,t+y+i*180,back[l.p]-1);});}
    t+=T;};
  const dieLook=(p,d)=>{const q=Object.values(A).find(x=>x.L.n.classList&&x.L.n.classList.contains('die4'));const n=document.createElement('div');n.className='die4';n.textContent=d;n.style.cssText='background:'+now.players[p].color;return {n,w:45,h:45,c:'mb'};};
  // a full Ship rises from its slot and waits, large, over the Wharf while its dice leave one by one, the one loaded first going first; then it sails out along its line
  let trip=null;const up=()=>{const a=g.spaces.brew,b=g.spaces.cellar;return onBoard((a[0]+b[0]+b[2])/2,a[1]+2.25,1.5);};
  const embark=(h,load,a,first)=>{const L=shipLook(Object.assign({},h,{load,at:null})),d=ghost(L,{}),on=[...d.querySelectorAll('.aboard')],die=i=>on[i]&&on[i].querySelector('.die4');
    for(let i=0;i<first;i++)if(die(i))die(i).style.visibility='hidden';
    trip={h,d,on,die,f:[[0,a,1]],at:a,landed:{}};return trip;};
  const sailTo=(b,ms)=>{trip.f.push([t,trip.at,1],[t+ms,b,1]);trip.at=b;t+=ms;};
  const leave=()=>{if(!trip||now.sail||trip.gone)return;trip.gone=1;t+=150;trip.f.push([t,trip.at,1]);
    const pts=[onBoard(g.hamburg[0],g.hamburg[1],.5)];for(const q of g.routes[trip.h.line]){const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',q);const n=e.getTotalLength();for(let i=1;i<=4;i++){const c=e.getPointAtLength(n*i/4);pts.push(onBoard(c.x,c.y,.5));}}
    pts.forEach((c,i)=>trip.f.push([t+620+i*95,c,i>pts.length-3?i>pts.length-2?0:.7:1]));
    const k=at('track'),o=A.track;if(k&&o&&Math.abs(k.x-o.x)>4){moved.track=1;fly(o.L,o,k,t+500,{hide:k.el,wait:1,ms:520});}
    t+=700;};
  const finish=()=>{if(!trip)return;const E=Math.max(t,trip.f[trip.f.length-1][0]);if(!trip.gone)trip.f.push([E,trip.at,1]);
    run(trip.d,trip.f.map(([x,c,o])=>({transform:tf(c),opacity:o,offset:Math.min(1,x/E),easing:'ease-in-out'})),0,E,1);
    if(now.sail){hide($('.sailing .hull'),E);hide($('.sailing .calls'),E);if(!was.s.sail)run($('.sailing .shade'),[{opacity:0},{opacity:1}],0,500,1);}};
  const ashore=e=>{if(!trip&&was.s.sail)embark(was.s.sail,was.s.sail.load,up(),was.s.sail.at);if(!trip)return;
    const from=berth(trip.h,e.i,trip.at,1),L=dieLook(e.p,e.d),real=trip.die(e.i),n=trip.landed[e.p+e.k]=(trip.landed[e.p+e.k]||0)+1;gone(real,t);let to;
    if(e.k==='land'){const w=now.players[e.p].land[was.s.players[e.p].land.length+n-1],b=w&&at('sp-'+w.t+'-'+w.w+'-'+e.p);if(b){moved['sp-'+w.t+'-'+w.w+'-'+e.p]=1;to=b;}}
    else to=at('p'+e.p+'die'+(E.dice(now.players[e.p])-n));
    if(to)t=Math.max(t+450,fly(L,from,to,t,{hide:to.el,ms:780})-180);};
  const board=e=>{const a=A[home('cask'+m.c)],h=was.s.slots[e.s].ship,i=h.load.length,b=at('ab'+e.s+'-'+i),dock=A['dock'+e.s];if(!a||!dock)return;
    if(b&&!now.sail){t=fly(e.b==='jopenbier'?look(b.el):a.L,a,b,t,{hide:b.el,wait:1});return;}
    const x=embark(h,h.load.concat({p:e.p,b:e.b,d:e.d}),dock,0),L=x.on[i].firstElementChild.cloneNode(true);
    t=fly({n:L,w:230.4,h:96,c:'mb mbo'},a,berth(h,i,dock),t,{wait:1});hide(x.on[i],t);};
  if(m.k==='dock')t=go('held','dock'+m.s,t);
  for(const e of ev){if(!['sail','land','back','load'].includes(e.k)&&trip&&trip.up)leave();switch(e.k){
    case 'move':{const a=A['w'+e.p]||Object.assign({},A['p'+e.p+'grain']),b=at('w'+e.p);if(b){moved['w'+e.p]=1;t=fly(look(b.el),Object.assign({},a,{k:b.k}),b,t,{hide:b.el,wait:!!A['w'+e.p],ms:620});}break;}
    case 'ship':{const i=e.src==='deck'?0:typeof e.src==='number'?e.src+1:3,h=live('held');src=A['nship'+i];
      if(h){const e0=go('nship'+i,'held',t,i?{}:{look2:look(h)});
        if(i===1||i===2){const b=at('nship'+i);if(b&&was.s.deck.length)fly(face1('nship0'),A.nship0,b,t+260,{look2:look(b.el),hide:b.el});}
        src=at('held');t=e0;}break;}
    case 'load':board(e);break;
    case 'flip':{const a=A[home('cask'+m.c)],b=at(home('jt'));if(a&&b)t=fly(look(b.el),Object.assign({},a),b,t,{hide:b.el});break;}
    case 'sail':{const h=was.s.slots[e.s].ship;if(!trip&&h&&A['dock'+e.s])embark(h,h.load,A['dock'+e.s],0);if(trip){trip.up=1;sailTo(up(),620);}break;}
    case 'land':case 'back':ashore(e);if(trip)trip.up=1;break;
    case 'brew':{const i=P.cellar.length-1,b=at(home('cask'+i)),j=was.s.jopen.findIndex(x=>!now.jopen.includes(x)),a=e.b==='jopenbier'?A['njo'+j]:A[home('rec-'+e.b)];if(!b)break;
      const die=dieOf(b.el),L=look(b.el),x=L.n.querySelector('.die4');if(x)x.style.visibility='hidden';
      const e1=a?fly(L,a,b,t,{hide:b.el,ms:520}):t;moved[home('cask'+i)]=1;
      if(die){const s=A[home('die'+E.dice(P))]||A[home('die0')],q=spot(die);if(s){t=fly(look(die),s,q,e1-120,{ms:460});hide(die,t);}else t=e1;}break;}
    case 'up':case 'age':if(done.up)break;done.up=1;old.cellar.forEach((c,i)=>{const n=P.cellar[i];if(n&&n.b===c.b&&n.d!==c.d){const el=live(home('cask'+i));t=pips(dieOf(el),c.d,n.d,t);}});break;
    case 'use':{const i=e.side==='A'?was.s.slots.findIndex(x=>x.tile===e.t):-1;src=i>=0?A['plot'+i]:A[home('site'+old.line.indexOf(e.t))]||null;swap();break;}
    case 'serve':{const a=A[home('cask'+m.c)];if(a){fly(a.L,a,src||a,t,{fade:1,wait:1});t=dieHome(me,a,dieLook(me,1),t+200);}break;}
    case 'gain':{if(e.why==='early'){pilot();break;}
      const a=e.why==='slot'?slotOf('grain'):e.why==='quay'?null:src;
      if(e.g)t=take(e.p,'grain',e.g,a,t);if(e.h)t=take(e.p,'hops',e.h,a,t);break;}
    case 'buy':t=take(e.p,'hops',DIALS.hopsSlot,slotOf('hops'),t);break;
    case 'early':case 'empty':pilot();break;
    case 'raise':raised(e);if(done.feast){const v='feast'+done.feast,b=at('p'+e.p+'star');if(A[v]&&b)t=fly(A[v].L,A[v],Object.assign({},b,{k:.3}),t,{wait:1});}break;
    case 'feast':done.feast=e.v;break;
    case 'jopstar':{const b=at('p'+e.p+'star'),a=A['p'+e.p+'jt'];if(a&&b){const s=icon('star-'+DIALS.jopenPts);t=fly(s,Object.assign({},a,{k:1.4}),Object.assign({},b,{k:.8}),t);}break;}
    case 'learn':{const i=was.s.row.indexOf(e.b);t=go('nrec'+i,'p'+e.p+'rec-'+e.b,t);break;}
    case 'office':{const a=old.land.find(x=>x.t===e.t),k='sp-'+e.t+'-'+a.w+'-'+e.p,left=Math.min(11,DIALS.offices-E.pieces(old)-1);
      dieHome(e.p,A[k],face1(k),t);t=go('p'+e.p+'of'+left,k,t+260,{wait:0});break;}
    case 'lead':{const b=at('lead-'+e.line),a=e.from==null?A['tok-'+e.line]:A['lead-'+e.line];if(a&&b)t=fly(e.from==null?look(b.el):a.L,Object.assign({},a,{k:b.k*1.6}),b,t,{hide:b.el});break;}
  }}
  if(trip&&trip.up)leave();finish();pilot();
  // what only made room slides along: a worker beside another, a piece in its row, the casks after one that left
  const left1=old.cellar.length>P.cellar.length||m.k==='load'?m.c:-1;
  P.cellar.forEach((c,i)=>{const k=home('cask'+i),a=left1>=0&&i>=left1?A[home('cask'+(i+1))]:null,b=at(k);if(a&&b&&!moved[k]&&Math.abs(a.k-b.k)<.01)fly(look(b.el),a,b,0,{hide:b.el,wait:1,lift:0,ms:380});});
  for(const k in A)if(/^(w\d|sp-|track)/.test(k)&&!moved[k]){const b=at(k);if(b&&Math.hypot(b.x-A[k].x,b.y-A[k].y)>4&&Math.abs(b.k-A[k].k)<.01)fly(A[k].L,A[k],b,0,{hide:b.el,wait:1,lift:0,ms:380});}
}
root.MOVING={before,after,stop,left,bind(state,bar,ship){S_=state;barId=bar;shipFace=ship;}};
})(window);
