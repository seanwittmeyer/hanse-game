// verify.js — the rule battery: every rule of RULES.md that the engine keeps, asserted on a set table.
// Usage: node playtests/verify.js        (seconds; run it after any change to rules-data.js or engine.js)
'use strict';
const E=require('../engine.js'),{D}=E,{DIALS,LINES,TOWNS,TILES,BEERS,LN,SLOTS}=D;
let ok=0,bad=0,cur='';
const group=n=>{cur=n;console.log('· '+n);};
const t=(n,c)=>{if(c)ok++;else{bad++;console.log('  FAIL '+cur+': '+n);}};
const seats=n=>Array.from({length:n},(_,i)=>({name:'P'+i}));
// a table past setup, player 0 to move, port emptied unless kept
function table(n,o){o=o||{};const s=E.newGame({players:seats(n),seed:o.seed||7,first:0});while(E.top(s).k==='pick')E.apply(s,E.legal(s)[0]);
  s.players.forEach(p=>{p.line=[];p.pts.build=0;});   // the starting building off again, so a test sets its own line
  if(!o.row){s.row=E.LEARN.slice();s.wait=[];s.row.forEach(b=>s.recs[b]=DIALS.recipeCopies(n));}   // every recipe out, unless the test is about the row
  if(!o.keep)s.slots.forEach(x=>x.ship=null);s.ev=[];return s;}
const go=(s,m)=>{const l=E.legal(s),k=JSON.stringify,f=l.find(x=>Object.keys(m).every(q=>k(x[q])===k(m[q])));if(!f)throw Error(cur+': no move '+k(m)+' in '+k(l).slice(0,400));return E.apply(s,f);};
const can=(s,m)=>E.legal(s).some(x=>Object.keys(m).every(q=>JSON.stringify(x[q])===JSON.stringify(m[q])));
const ship=(line,b,load)=>({line,b,g:0,h:0,ch:0,load:load||[]});
const done=s=>{const p=E.top(s).p;while(!s.over&&E.top(s)&&!(E.top(s).k==='move'&&E.top(s).p!==p)){if(E.top(s).k==='move')break;go(s,can(s,{k:'skip'})?{k:'skip'}:E.legal(s)[0]);}return s;};
const rich=(s,i)=>{s.players[i||0].grain=20;s.players[i||0].hops=20;return s.players[i||0];};

group('setup');
for(const n of [2,3,4]){const s=E.newGame({players:seats(n),seed:n});
  t(n+'p port, pilot, face up',E.docked(s)===1&&!!s.slots[0].ship&&s.pilot===4&&s.show.length===2);
  t(n+'p ships',s.deck.length+3===(n===2?12:24)&&(n>2||s.deck.every(x=>x.b===2)));
  t(n+'p prestige and recipes',s.prestige.length===Math.min(5,n+1)&&E.LEARN.every(b=>s.row.includes(b)?s.recs[b]===Math.max(2,n-1):s.wait.includes(b))&&s.row.length===4&&s.wait.length===3&&s.row.some(b=>BEERS[b].step==='town'));
  t(n+'p players',s.players.every(p=>p.grain===3&&p.hops===1&&p.recipes.join()==='gruit,hopped'&&!p.line.length));
  t(n+'p two different tiles to pick from',s.q.every(q=>q.opts.length===2&&q.opts[0]!==q.opts[1]));
  const kept=[];while(E.top(s).k==='pick'){const i=E.top(s).p,k=E.legal(s)[0].t;kept.push(k);E.apply(s,{k:'keep',t:k});t(n+'p it starts built at home, 1 point',s.players[i].line.join()===k&&s.players[i].pts.build===1&&s.players[i].grain===3);}
  t(n+'p stacks',LN.every(l=>s.stacks[l].length===Math.min(4,6-kept.filter(k=>TILES[k].line===l).length)&&s.stacks[l].every(k=>TILES[k].line===l))&&!s.box.length);}
{const c={};D.SHIPS.forEach(([b,g,h,k])=>k.forEach((x,i)=>c[LN[i]]=(c[LN[i]]||0)+x));t('six Ships a line',LN.every(l=>c[l]===6));}

group('a turn');
{const s=table(3);t('any space first',E.legal(s).length===4);go(s,{k:'move',to:'harbor'});t('the action comes first',can(s,{k:'ship'}));go(s,{k:'skip'});
  t('then its two slots',can(s,{k:'grain',s:1})&&can(s,{k:'hops',s:2})&&E.legal(s).length===3);go(s,{k:'grain'});t('one slot, then the next player',s.turn===1&&s.players[0].grain===5);
  go(s,{k:'move',to:'harbor'});t('rivals may share a space',s.players[1].at==='harbor');done(s);go(s,{k:'move',to:'brew'});done(s);t('never stay',E.legal(s).length===2&&!can(s,{to:'harbor'}));}

group('hop price');
{const s=table(4),p=s.players[0];[1,1,2,3,3].forEach((c,n)=>{s.slots.forEach((x,i)=>x.ship=i<n?ship('london',2):null);t(n+' docked costs '+c,E.hopPrice(s,p)===c);});
  s.tokens.london=0;t('London: 1 less',E.hopPrice(s,p)===2);s.slots.forEach(x=>x.ship=null);t('never below 1',E.hopPrice(s,p)===1);
  s.tokens={};p.line.push('counting');for(let i=0;i<4;i++)s.slots[i].ship=ship('riga',2);t('Counting house: always 1',E.hopPrice(s,p)===1);}

group('brew');
{let s=table(3),p=rich(s);go(s,{k:'move',to:'brew'});go(s,{k:'brew',b:'hopped'});t('pays and starts at 1',p.grain===19&&p.hops===19&&p.cellar[0].d===1);
  t('one beer a visit',E.top(s).k==='slot'&&p.cellar.length===1);
  s=table(3);p=rich(s);t('a strong recipe needs a town recipe owned, nothing brewed',!E.learnable(s,p).includes('bock'));p.recipes.push('broyhan');t('then it is on offer',E.learnable(s,p).includes('bock'));
  t('Jopenbier needs a strong recipe',!E.brewable(p,'jopenbier'));p.recipes.push('bock');t('then one, with no strong beer brewed',E.brewable(p,'bock')&&E.brewable(p,'jopenbier'));p.jop='grain';t('one only',!E.brewable(p,'jopenbier'));
  p.cellar=[{b:'gruit',d:1},{b:'hopped',d:1}];go(s,{k:'move',to:'brew'});go(s,{k:'brew',b:'broyhan'});t('Broyhan turns another die',E.top(s).k==='other'&&E.legal(s).every(m=>m.k==='skip'||m.c!==2)&&p.cellar[2].d===2);
  s=table(3);p=rich(s);p.aboard=5;p.cellar=[{b:'gruit',d:1}];t('six dice in all',!E.room(p));
  s=table(3);p=rich(s);p.line.push('great');t('Great cellar: 1 older, to the limit',E.startDie(p,'hopped')===2&&E.startDie(p,'gruit')===1);}

group('one docked Ship a line');
{const at=(show,deck,n)=>{const s=table(n||3);s.slots[0].ship=ship('london',2);s.show=show.map(l=>ship(l,2));s.deck=deck.map(l=>ship(l,2));go(s,{k:'move',to:'harbor'});return s;};
  let s=at(['london','riga'],['bergen']);t('not the docked line, face up',!can(s,{k:'ship',src:0})&&can(s,{k:'ship',src:1}));t('nor the charter for it',!can(s,{k:'ship',src:'london'})&&can(s,{k:'ship',src:'riga'}));t('the deck, if its back shows a free line',can(s,{k:'ship',src:'deck'}));
  s=at(['riga','bergen'],['london']);t('nor off the deck',!can(s,{k:'ship',src:'deck'}));
  s=at(['london','london'],['riga','bergen','london','london']);t('neither can dock: both go under, until one can',s.show.map(x=>x.line).join()==='bergen,riga'&&s.deck.length===4&&s.deck.every(x=>x.line==='london'));
  s=at(['london','london'],['london']);t('none left: the charter still comes',s.show.length===2&&E.legal(s).filter(m=>m.k==='ship').length===3);
  s=table(3);s.slots[0].ship=ship('london',2);s.q=[{k:'tileA',p:0,b:'shipyard'}];t('the Shipyard too',!can(s,{src:'london'})&&can(s,{src:'riga'}));}

group('harbor');
{let s=table(2),p=s.players[0];const c=s.show[0];go(s,{k:'move',to:'harbor'});go(s,{k:'ship',src:0});t('cargo is yours',p.grain===3+c.g&&p.hops===1+c.h);t('refilled',s.show.length===2);
  t('any slot without a Ship',E.legal(s).length===8);go(s,{k:'dock',s:2});t('load it the same turn',s.slots[2].ship.line===c.line&&E.top(s).k==='slot');
  s=table(2);s.slots[0].ship=ship('london',2);s.slots[1].ship=ship('riga',2);go(s,{k:'move',to:'harbor'});t('a full port takes none',E.top(s).k==='slot');
  s=table(3);go(s,{k:'move',to:'harbor'});t('the charter names its line',LN.every(l=>can(s,{k:'ship',src:l})));go(s,{k:'ship',src:'riga'});go(s,{k:'dock',s:3});t('two berths, no cargo',s.slots[3].ship.b===2&&s.players[0].grain===3&&s.charterOut);
  s=table(3);p=s.players[0];s.tokens.bergen=0;go(s,{k:'move',to:'harbor'});go(s,{k:'ship',src:'riga'});t('Bergen: 1 more good',E.top(s).k==='good');}

group('build');
{const S0=s=>{s.stacks={london:['tavern','hopyard'],bergen:['weigh'],riga:['granary','exchange'],novgorod:[]};};
  let s=table(3),p=rich(s);S0(s);go(s,{k:'move',to:'build'});t('no taphouse, no building',E.top(s).k==='slot');
  s=table(3);p=rich(s);S0(s);p.off.kampen=1;go(s,{k:'move',to:'build'});t('draw from your own lines only',E.legal(s).filter(m=>m.k==='draw').map(m=>m.l).join()==='london'&&!can(s,{k:'raise'}));
  go(s,{k:'draw',l:'london'});t('draw 2, take 1, and one must be taken',can(s,{k:'raise',t:'hopyard'})&&can(s,{k:'raise',t:'tavern'})&&!can(s,{k:'skip'}));
  go(s,{k:'raise',t:'hopyard',at:3});t('wharf 3 grain 1 hop, 3 points',p.grain===17&&p.hops===19&&p.pts.build===3&&s.slots[3].tile==='hopyard');t('the next one is turned up',E.faceUp(s,'london')==='tavern');
  t('its line is worth 1 more',E.lineValue(s,'london')===1);t('a second one may stand there too',E.wharfSlots(s).length===7);
  s=table(3);p=rich(s);S0(s);p.off.ribe=p.off.rostock=1;s.stacks.riga=['granary','racking','exchange'];go(s,{k:'move',to:'build'});t('a line with no taphouse or no stack gives none',!can(s,{k:'draw',l:'london'})&&!can(s,{k:'draw',l:'novgorod'}));
  {const x=E.clone(s);go(x,{k:'draw',l:'bergen'});t('a stack of one: draw the one',[...new Set(E.legal(x).map(m=>m.t))].join()==='weigh');}
  go(s,{k:'draw',l:'riga'});go(s,{k:'raise',t:'racking',at:3});t('the other goes to the bottom',s.stacks.riga.join()==='exchange,granary');
  s=table(3);p=s.players[0];S0(s);p.off.kampen=1;p.line=['cold'];p.grain=2;p.hops=0;go(s,{k:'move',to:'build'});t('nothing to pay with: no draw',E.top(s).k==='slot');
  s=table(3);p=rich(s);p.off={kampen:1,rostock:1,luebeck:1};const g=[[0,0],[2,1],[3,2]];['cold','kiln','granary'].forEach((k,i)=>{const a=p.grain,b=p.hops;s.stacks[TILES[k].line]=[k];s.q=[{k:'act',p:0}];p.at='build';go(s,{k:'draw',l:TILES[k].line});go(s,{k:'raise',t:k,at:'home'});if(E.top(s).k==='recipe')go(s,{k:'learn'});t('site '+(i+1),a-p.grain===g[i][0]&&b-p.hops===g[i][1]);});
  t('1 point each, three sites',p.pts.build===3&&!E.canHome(p));
  s=table(3);p=rich(s);s.prestige=['overseas','quay'];p.at='build';s.q=[{k:'act',p:0}];t('goal first',!can(s,{t:'overseas'}));p.off.bruges=1;t('then it can rise',can(s,{t:'overseas'}));go(s,{t:'overseas'});p.filled=3;s.q=[{k:'act',p:0}];t('one each',!can(s,{t:'quay'})&&E.score(s,0).prestige===5);
  s=table(3);p=s.players[0];t('one more Jopenbier tile than players',s.jopen.length===4&&new Set(s.jopen).size===4);
  p.recipes.push('bock');p.at='brew';p.grain=9;p.hops=9;p.cellar=[];s.q=[{k:'act',p:0}];s.jopen=['grain','age','load','star'];t('choose any tile on show',E.legal(s).filter(m=>m.b==='jopenbier').length===4);
  go(s,{k:'brew',j:'grain'});t('the tile is yours',p.jop==='grain'&&!s.jopen.includes('grain')&&s.jopen.length===3&&p.jopAt===null);}

group('prestige goals');
{const s=table(3),p=s.players[0];t('none met at the start',D.PRESTIGE&&Object.keys(D.PRESTIGE).every(k=>!E.met(p,k)));p.off={ribe:2,bergen:1};t('Guildhall: a far city is one taphouse',!E.met(p,'guildhall'));p.off.ribe=3;t('Guildhall: 4 on a line',E.met(p,'guildhall'));
  p.off={ribe:1,kampen:1,rostock:1,luebeck:1};t('Counting house',E.met(p,'counting'));p.recipes.push('mumme');t('Great cellar not by a recipe',!E.met(p,'great'));p.cellar=[{b:'keut',d:2}];t('nor by a younger cask',!E.met(p,'great'));p.cellar=[{b:'keut',d:3}];t('Great cellar: a cask aged 3',E.met(p,'great'));p.filled=3;t('Long quay',E.met(p,'quay'));}

group('cellar and pilot');
{let s=table(3),p=s.players[0];p.cellar=[{b:'bock',d:3},{b:'hopped',d:1}];p.line=['cold','granary'];go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});go(s,{k:'up',c:1});t('never past the limit',!can(s,{k:'up',c:1}));go(s,{k:'up',c:0});
  t('left to right',E.top(s).b==='cold');go(s,{k:'up',c:0});t('Cold cellar +1',p.cellar[0].d===5);const g=p.grain;go(s,{k:'use'});t('Granary at home 1',p.grain===g+1);t('then the pilot steps',s.pilot===5);
  s=table(2);go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});done(s);t('2 players: two steps',s.pilot===6);}

group('slots');
{let s=table(3),p=s.players[0];s.slots[4].tile='granary';go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});t('a building covers the good',!can(s,{k:'grain'})&&can(s,{k:'tile',s:4}));go(s,{k:'tile',s:4});go(s,{k:'use'});t('free for all',p.grain===6);
  s=table(3);p=s.players[0];s.tokens.riga=0;go(s,{k:'move',to:'harbor'});go(s,{k:'skip'});go(s,{k:'grain'});t('Riga: 1 more grain',p.grain===6);}

group('where a taphouse may go');
{const s=table(3),p=s.players[0],T=l=>E.targets(s,p,l).map(x=>x.join(':')).join(' ');
  const put=(q,t,n)=>{q.off[t]=n;q.rows[t]=(1<<n)-1;};
  t('first town at 1',T('london')==='kampen:1');put(p,'kampen',1);t('one more, or the next town',T('london')==='kampen:2 bruges:3');put(p,'bruges',1);t('far city needs prestige',T('london')==='kampen:2 bruges:4');
  p.line.push('quay');t('then at 5',T('london')==='kampen:2 bruges:4 london:5');put(p,'london',1);t('far city one each',T('london')==='kampen:2 bruges:4');put(p,'kampen',3);t('three a town',T('london')==='bruges:4');
  p.off={};p.rows={};s.slots[0].ship=ship('riga',2,[{p:0,b:'gruit',d:1,t:'rostock',w:0}]);t('a laid first taphouse waits',T('riga')==='');put(p,'rostock',1);s.slots[0].ship.load[0].w=1;t('a laid one fills its row',T('riga')==='rostock:3 danzig:3');
  p.off={};p.rows={};put(p,'ribe',1);p.line=['overseas'];t('Bergen has no middle town',T('bergen')==='ribe:2 bergen:5');p.off={};p.rows={};put(p,'kampen',1);t('Overseas hall skips the middle',T('london').includes('london:5'));
  p.line=['guildhall'];t('Guildhall: later taphouses 1 younger',T('london')==='kampen:1 bruges:3');}
{const s=table(4),[a,b,c,d]=s.players,T=(p,l)=>E.targets(s,p,l).map(x=>x.join(':')).join(' '),fill=(q,t,m)=>{q.rows[t]=m;q.off[t]=[0,1,1,2,1,2,2,3][m];};
  s.players.forEach(q=>fill(q,'kampen',1));t('four spaces in a near town’s first row',T(a,'london')==='kampen:2 bruges:3');
  fill(b,'kampen',3);fill(c,'kampen',3);fill(d,'kampen',3);t('its second row holds 3, then the third asks 3',T(a,'london')==='kampen:3 bruges:3');fill(b,'kampen',7);fill(c,'kampen',7);t('a full town takes no more',T(a,'london')==='bruges:3');
  fill(b,'bruges',1);fill(c,'bruges',1);fill(d,'bruges',1);t('a full row sends a first taphouse to the next',T(a,'london')==='bruges:4');s.slots[0].ship=ship('london',2,[{p:3,b:'bock',d:5,t:'bruges',w:1}]);fill(b,'bruges',3);t('laid taphouses fill their space',T(a,'london')==='bruges:5');
  a.line=['quay'];fill(a,'bruges',4);fill(b,'london',1);t('two spaces in a far city',T(a,'london')==='london:5');fill(c,'london',1);t('then none',T(a,'london')==='');}

group('loading and sailing');
{let s=table(3),p=s.players[0];s.slots[1].ship=ship('bergen',2);p.cellar=[{b:'hopped',d:1}];go(s,{k:'move',to:'harbor'});go(s,{k:'skip'});t('a taphouse or just the berth',can(s,{k:'load',t:'ribe'})&&can(s,{k:'load',t:null}));go(s,{k:'load',t:'ribe'});
  t('loading gives no recipe yet',E.top(s).k==='move'&&E.actor(s)===1&&p.recipes.length===2&&!p.off.ribe);
  const q=s.players[1];q.cellar=[{b:'gose',d:1}];s.stacks.bergen=['weigh','pilothouse','shipyard'];q.grain=9;go(s,{k:'move',to:'harbor'});go(s,{k:'skip'});go(s,{k:'load',t:null});
  t('full: sails at once',!s.slots[1].ship&&s.sailed===1&&p.off.ribe===1&&p.aboard===0&&!q.off.ribe);
  t('a rival’s first taphouse earns no recipe and asks nothing of them',s.turn===1&&E.actor(s)===1&&p.recipes.length===2);t('1 point for filling',q.pts.ships===1&&q.filled===1);t('Gose gave 1 hop',q.hops===2);
  t('a town beer looks at 2',E.top(s).k==='win'&&[...new Set(E.legal(s).filter(m=>m.t).map(m=>m.t))].join()==='shipyard,pilothouse');
  t('no taphouse needed, grain only',!E.lineCount(q,'bergen'));const hp=q.hops,gr=q.grain;go(s,{k:'raise',t:'pilothouse',at:3});t('raised at once: 3 grain, no hop',q.grain===gr-3&&q.hops===hp&&s.slots[3].tile==='pilothouse'&&q.pts.build===3);t('the other goes to the bottom',s.stacks.bergen.join()==='shipyard,weigh');}
{const win=(m,st,n)=>{const s=table(3),p=s.players[0];p.grain=9;s.stacks.riga=st;p.at='harbor';s.q=[{k:'slot',p:0},{k:'win',p:0,line:'riga',n}];go(s,m);return s;};
  t('the face-up one raised: the next turns up',win({k:'raise',t:'granary',at:'home'},['racking','exchange','granary'],1).stacks.riga.join()==='racking,exchange');
  t('raised after drawing 3',win({k:'raise',t:'granary',at:1},['kiln','racking','exchange','granary'],3).stacks.riga.join()==='racking,exchange,kiln');
  t('raise nothing: all go to the bottom',win({k:'skip'},['kiln','racking','exchange','granary'],3).stacks.riga.join()==='racking,exchange,granary,kiln');}
{const at=(line,f)=>{const s=table(3),p=rich(s);p.line=line.slice();p.off={kampen:1,rostock:1,luebeck:1};s.stacks={london:['hopyard'],bergen:[],riga:['granary','exchange'],novgorod:['kiln']};f&&f(s,p);p.at='build';s.q=[{k:'slot',p:0},{k:'act',p:0}];return [s,p];};
  let [s,p]=at(['cold']);go(s,{k:'draw',l:'london'});go(s,{k:'raise',t:'hopyard',at:'home'});t('home site 2 earns a recipe, a town beer first',E.top(s).k==='recipe'&&E.legal(s).length===4&&E.legal(s).every(m=>BEERS[m.b].step==='town'));go(s,{k:'learn',b:'keut'});t('then the slot',p.recipes.includes('keut')&&s.recs.keut===1&&E.top(s).k==='slot');
  s.q=[{k:'slot',p:0},{k:'act',p:0}];go(s,{k:'draw',l:'novgorod'});go(s,{k:'raise',t:'kiln',at:'home'});t('home site 3 earns another, strong now too',E.legal(s).some(m=>m.b==='bock')&&!can(s,{k:'learn',b:'keut'}));go(s,{k:'learn',b:'bock'});t('two in all: no site is left',p.line.length===3&&!E.canHome(p));
  [s,p]=at(['cold']);go(s,{k:'draw',l:'london'});go(s,{k:'raise',t:'hopyard',at:3});t('the Wharf earns none',E.top(s).k==='slot'&&p.recipes.length===2);
  [s,p]=at(['cold'],(s,p)=>{s.prestige=['quay'];p.filled=3;});go(s,{k:'raise',t:'quay'});t('a prestige building does',E.top(s).k==='recipe');
  [s,p]=at(['cold'],s=>s.row.forEach(b=>s.recs[b]=0));const g=p.grain;go(s,{k:'draw',l:'london'});go(s,{k:'raise',t:'hopyard',at:'home'});t('none to take, nothing happens',p.grain===g-2&&E.top(s).k==='slot');
  s=table(3);p=s.players[0];p.line=['cold'];p.grain=9;s.stacks.riga=['granary'];p.at='harbor';s.q=[{k:'slot',p:0},{k:'win',p:0,line:'riga',n:1}];go(s,{k:'raise',t:'granary',at:'home'});t('so does filling a Ship, for grain only',E.top(s).k==='recipe'&&p.hops===1);
  s=table(3,{row:1});p=rich(s);p.line=['cold'];const b=s.row.find(x=>BEERS[x].step==='town'),n=s.wait[0];s.recs[b]=1;s.q=[{k:'slot',p:0},{k:'recipe',p:0,t:'cold'}];p.at='build';go(s,{k:'learn',b});t('an empty pile makes way for the next recipe',!s.row.includes(b)&&s.row.includes(n)&&s.recs[n]===2&&s.wait.length===2);
  // a full cellar at the Cellar
  const cel=(c,f)=>{const s=table(3,{row:1}),p=rich(s);p.at='harbor';p.cellar=c;p.line=['granary'];f&&f(s,p);s.q=[{k:'move',p:0}];go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});return [s,p];},G=()=>({b:'gruit',d:1});
  [s,p]=cel([G(),G(),G()]);t('the buildings come first',E.top(s).k==='line');go(s,{k:'use'});t('then a full cellar may buy a recipe',E.top(s).k==='buy'&&can(s,{k:'skip'})&&s.pilot===4);{const g=p.grain,h=p.hops;go(s,{k:'learn'});t('for 2 grain 1 hop, then the pilot',p.grain===g-2&&p.hops===h-1&&p.recipes.length===3&&s.pilot===5&&E.top(s).k==='slot');}
  [s,p]=cel([G(),G()]);go(s,{k:'use'});t('not while a space is free',E.top(s).k==='slot');
  [s,p]=cel([G(),G()],(s,p)=>{p.line=['kiln'];});go(s,{k:'use'});t('a free Gruit counts',p.cellar.length===3&&E.top(s).k==='buy');
  [s,p]=cel([G(),G(),G()],(s,p)=>{p.grain=0;p.hops=0;});go(s,{k:'use'});t('not without the goods',E.top(s).k==='slot');
  {const s=table(3,{row:1}),p=rich(s);p.at='brew';p.cellar=[G(),G()];s.q=[{k:'slot',p:0},{k:'act',p:0}];go(s,{k:'brew',b:'gruit'});t('and never at Brew',E.top(s).k==='slot');}
  {const s=table(3),p=s.players[0];t('the first move: any space',E.legal(s).length===4);for(const [a,b] of [['brew','harbor build'],['harbor','brew cellar'],['build','brew cellar'],['cellar','harbor build']]){p.at=a;t('from '+a+', only '+b,E.legal(s).map(m=>m.to).join(' ')===b);}}
  let ok1=0;for(let i=0;i<200;i++){const z=E.newGame({players:seats(2),seed:i});if(['town','strong'].every(k=>z.row.some(x=>BEERS[x].step===k))&&new Set(z.row.concat(z.wait)).size===7)ok1++;}t('always a town and a strong beer in play',ok1===200);}
{let s=table(3),p=s.players[0];s.slots[1].ship=ship('riga',3);p.cellar=[{b:'mumme',d:1},{b:'keut',d:1},{b:'zerbster',d:1}];p.off.rostock=1;p.at='harbor';s.q=[{k:'slot',p:0}];go(s,{k:'load',c:0,t:null});t('Mumme: 1 more',E.top(s).k==='more');go(s,{k:'load',c:1,t:null});t('Zerbster brews a Gruit',p.cellar.some(c=>c.b==='gruit'));
  s=table(3);p=s.players[0];p.cellar=[{b:'duckstein',d:2}];p.off.rostock=1;s.slots[1].ship=ship('riga',2);p.at='harbor';s.q=[{k:'slot',p:0}];t('Duckstein counts 1 older',can(s,{k:'load',t:'danzig'}));
  p.cellar=[{b:'jopenbier',d:3}];t('a Jopenbier waits for age 4',!can(s,{k:'load'}));
  s=table(3);p=s.players[0];p.recipes=E.LEARN.concat(['gruit','hopped']);p.cellar=[{b:'gruit',d:1}];s.slots[1].ship=ship('riga',2);p.at='harbor';s.q=[{k:'slot',p:0}];go(s,{k:'load',t:'rostock'});t('nor any grain for a missing one as you load',p.grain===3);}

group('the Jopenbier');
{const set=(j,f)=>{const s=table(3),p=rich(s);p.jop=j;p.cellar=[{b:'jopenbier',d:4},{b:'gose',d:1}];p.line=['granary'];s.slots[1].ship=ship('riga',3);p.at='harbor';if(f)f(s,p);s.q=[{k:'slot',p:0}];return [s,p];};
  let [s,p]=set('grain');let g=p.grain;go(s,{k:'load',c:0,t:'rostock'});t('loading it gives its bonus and turns the tile over',p.grain===g+3&&p.jopAt==='grain'&&p.line.length===1);
  s.q=[{k:'act',p:0}];p.at='cellar';g=p.grain;go(s,{k:'cellar'});go(s,{k:'skip'});t('the buildings first',E.top(s).k==='line');go(s,{k:'use'});t('then the tile pays again',p.grain===g+4&&p.jopAt==='grain');
  p.off.riga=1;p.at='build';s.q=[{k:'act',p:0}];go(s,{k:'draw',l:'riga'});go(s,{k:'raise',at:'home'});t('a building covers it for the best feast tile',p.jopAt===null&&p.feast===DIALS.feast[0]&&s.feast.length===3&&p.line.length===2);
  [s,p]=set('hops');let h=p.hops;go(s,{k:'load',c:0,t:null});t('2 hops, with no taphouse too',p.hops===h+2);
  [s,p]=set('star');go(s,{k:'load',c:0,t:null});t('2 points',p.feast===2&&E.score(s,0).feast===2);
  [s,p]=set('age');go(s,{k:'load',c:0,t:null});go(s,{k:'up',c:0});t('one die up 2',p.cellar[0].d===3);
  [s,p]=set('load');go(s,{k:'load',c:0,t:null});t('load one more',E.top(s).k==='jopen');go(s,{k:'load',c:0,t:'rostock'});t('on any Ship',s.slots[1].ship.load.length===2&&E.top(s).k==='move');
  [s,p]=set('gruit');g=p.grain;go(s,{k:'load',c:0,t:null});go(s,{k:'brew',b:'gruit'});t('a free Gruit',p.grain===g&&p.cellar.some(c=>c.b==='gruit'));
  [s,p]=set('grain',(s,p)=>{p.line=['granary','cold','kiln'];});g=p.grain;go(s,{k:'load',c:0,t:null});t('no empty site: the bonus once, no tile',p.grain===g+3&&p.jopAt===null);
  [s,p]=set('grain',(s,p)=>{s.slots[1].ship=ship('riga',1);s.stacks.riga=['cold','kiln','exchange'];});go(s,{k:'load',c:0,t:'rostock'});t('it fills a Ship like a strong beer',E.top(s).k==='win'&&E.top(s).n===3);go(s,{k:'raise',at:'home'});t('and may be covered at once',p.feast===DIALS.feast[0]);}

group('the pilot reaches a Ship');
{let s=table(3),p=s.players[0];s.recs.keut=1;p.aboard=1;s.slots[5].ship=ship('riga',2,[{p:0,b:'gruit',d:1,t:'rostock',w:0}]);go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});
  t('2 grain a cask, no taphouse',p.grain===5&&!p.off.rostock&&p.aboard===0);t('and no recipe',p.recipes.length===2&&s.recs.keut===1);t('counts on the track',s.sailed===1&&!p.pts.ships);
  s=table(3);s.slots[5].ship=ship('riga',2);const d=s.deck.length;go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});t('an empty one does not, and goes under the deck',s.sailed===0&&s.deck.length===d+1&&s.deck[0].line==='riga');
  s=table(3);s.slots[4].ship=ship('riga',2);go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});t('safe at the pilot’s own slot',!!s.slots[4].ship);}

group('leading a line');
{const sail=(s,a)=>{s.slots[1].ship=ship('riga',2,[{p:a,b:'gruit',d:1,t:'rostock'}]);s.players[a].aboard=1;s.players[2].cellar=[{b:'gruit',d:1}];s.players[2].at='harbor';s.q=[{k:'slot',p:2}];go(s,{k:'load',t:null});};
  const s=table(3);s.players[0].off={rostock:2};sail(s,0);t('first to 3',s.tokens.riga===0&&E.score(s,0).leads===3);s.players[1].off={rostock:2};sail(s,1);t('a tie changes nothing',s.tokens.riga===0);s.players[1].off={rostock:2,danzig:1};sail(s,1);t('more takes it',s.tokens.riga===1);}

group('building effects');
{const use=(k,f,m)=>{const s=table(3),p=s.players[0];p.grain=5;p.hops=5;f&&f(s,p);s.q=[{k:'tileA',p:0,b:k}];go(s,m||{k:'use'});return [s,p];};
  const is=(k,g,h,f,m)=>{const [,p]=use(k,f,m);t(k+' '+g+' '+h,p.grain===5+g&&p.hops===5+h);};
  is('hopyard',0,2);is('chandlery',-1,2);is('granary',3,0);is('guild',1,1);is('exchange',-2,2,null,{to:'hops'});is('exchange',2,-2,null,{to:'grain'});is('tavern',2,2,(s,p)=>p.cellar=[{b:'gruit',d:1}]);
  let [s,p]=use('kiln');t('Malt kiln',p.cellar[0].b==='gruit'&&p.grain===5);[s,p]=use('pilothouse');t('Pilot house',s.pilot===5);
  [s,p]=use('racking',(s,p)=>p.cellar=[{b:'bock',d:3},{b:'keut',d:1}],{c:0,to:1});t('Racking house',p.cellar[0].d===2&&p.cellar[1].d===3);
  [s,p]=use('weigh',(s,p)=>{p.cellar=[{b:'gruit',d:1}];s.slots[6].ship=ship('riga',2);},{t:'rostock'});t('Weigh house: any Ship',s.slots[6].ship.load.length===1);
  [s,p]=use('shipyard',null,{src:'riga'});t('Shipyard',s.charterOut&&E.top(s).k==='dock');
  s=table(3);p=s.players[0];p.grain=5;s.q=[{k:'line',p:0,b:'guild'}];go(s,{k:'use',to:'hops'});t('Guild house at home',p.grain===5&&p.hops===2&&p.recipes.length===2);}

group('end and score');
{const s=table(3);s.sailed=9;s.players[0].aboard=1;s.slots[1].ship=ship('riga',2,[{p:0,b:'gruit',d:1,t:null}]);s.players[0].cellar=[{b:'gruit',d:1}];s.players[0].at='harbor';s.q=[{k:'slot',p:0}];s.stacks.riga=[];go(s,{k:'load',t:null});
  t('the 10th Ship',s.ending&&!s.over);for(let i=0;i<40&&!s.over;i++)go(s,E.legal(s).find(m=>m.k==='skip')||E.legal(s)[0]);t('equal turns',s.over&&s.players[1].turns===s.players[2].turns&&s.players[0].turns===s.players[1].turns);
  const z=table(3),p=z.players[0];p.off={kampen:2,bruges:1,london:1,ribe:1};z.slots[0].tile='hopyard';z.slots[1].tile='tavern';const r=E.score(z,0);t('taphouses '+r.offices+' and lines '+r.lines,r.offices===9&&r.lines===8&&r.total===17);
  z.players[1].off={ribe:19};z.players[1].grain=0;t('ties go to more taphouses',E.ranking(z)[0].id===1);}

group('the guided opening');
{const L=require('../learn.js'),s=L.deal(E,['#000','#111']);let broke='';const took=[];
  L.STEPS.forEach((x,i)=>{if(x.read||broke)return;const o=E.legal(s).filter(m=>L.fits(m,x.m));if(x.m.k==='learn'){took.push(BEERS[x.m.b].g+'/'+BEERS[x.m.b].h+' of '+E.top(s).p+' '+s.players[x.p].grain+'/'+s.players[x.p].hops);}
    if(o.length!==1||E.actor(s)!==x.p){broke='step '+i+', '+x.t;return;}E.apply(s,o[0]);L.after(s);});
  t('every step is one legal move'+(broke&&': '+broke),!broke);
  t('a step says one short thing',L.STEPS.every(x=>x.read||(x.x||'').replace(/<[^>]*>/g,'').length<=80));
  t('the recipes taken can be paid for: '+took.join(', '),took.join()==='2/0 of 1 0/0,1/1 of 0 4/1');
  const [a,b]=s.players,n={};s.slots.forEach(x=>{if(x.tile)n[x.tile]=(n[x.tile]||0)+1;});LN.forEach(l=>s.stacks[l].forEach(k=>n[k]=(n[k]||0)+1));a.line.concat(b.line).forEach(k=>n[k]=(n[k]||0)+1);
  t('no building more than twice',Object.values(n).every(v=>v<=2));t('12 Ships in all',s.deck.length+s.show.length+E.docked(s)+s.sailed===12);
  const S3=s.slots[3].ship,S4=s.slots[4].ship;
  t('it ends as its words say',E.actor(s)===0&&E.top(s).k==='move'&&s.sailed===1&&a.at==='build'&&S3.line==='london'&&S3.b-S3.load.length===1&&S3.load[0].t==='kampen'&&S4.line==='riga'&&S4.b-S4.load.length===1&&S4.load[0].t==='danzig'&&E.brewable(a,'duckstein')&&a.line.join()==='kiln,granary'&&b.line.join()==='cold,exchange'&&a.recipes.join()==='gruit,hopped,duckstein'&&b.recipes.join()==='gruit,hopped,gose');}

group('the icon glossary');
{const fs=require('fs'),path=require('path'),at=f=>path.join(__dirname,'..',f),I=require('../icons.js'),by={};I.ALL.forEach(i=>by[i.id]=i);
  const files=fs.readdirSync(at('art/icons')).filter(f=>/\.png$/.test(f)).map(f=>f.slice(0,-4)),extra=I.ALL.filter(i=>!i.drawn&&!files.includes(i.id)).map(i=>i.id),gone=files.filter(f=>!by[f]||by[f].drawn);
  t('every icon file is in icons.js'+(gone.length?': '+gone:''),!gone.length);t('and every line has its file'+(extra.length?': '+extra:''),!extra.length);t('no label twice',Object.keys(by).length===I.ALL.length);
  const map=new Function('return '+fs.readFileSync(at('components.js'),'utf8').match(/const ICON_ART=(\{[^}]*\})/)[1])(),miss=[];
  const called=(f,re)=>[...fs.readFileSync(at(f),'utf8').matchAll(re)].map(m=>m[1]);
  const need=(k,ids)=>new Set(ids).forEach(i=>{if(!by[i]||!by[i].on.includes(k))miss.push(I.PAGES[k]+' '+i);}),file=n=>map[n]||'line-'+n;
  need('a',called('play.html',/(?:LU|stp|row)\('([a-z0-9-]+[a-z0-9])'/g).map(file));
  need('p',called('print.html',/LU\('([a-z0-9-]+[a-z0-9])'/g).filter(n=>!['image','download','folder-down'].includes(n)).map(file));
  need('r',called('rulebook.html',/art\/icons\/([a-z0-9-]+)\.png/g));
  t('every icon a page calls says so'+(miss.length?': '+miss.join(', '):''),!miss.length);
  const A=require('../actions.js'),acts=A.BASIC.reduce((o,g)=>o.concat(g.of),[]).concat(A.COMPLEX),ids=acts.map(a=>a.id),lost=[],pic=w=>{if(!by[w])lost.push(w);};
  A.ITEMS.forEach(i=>pic(i[0]));A.CHECK.forEach(g=>g.of.forEach(f=>f[0].forEach(pic)));
  acts.forEach(a=>{if(a.icon)pic(a.icon);[a.show].concat((a.steps||[]).map(x=>x[0])).filter(Boolean).forEach(l=>l.split(' ').forEach(w=>/^([+−\d].*|>|<>|\/)$/.test(w)||pic(w)));
    (a.steps||[]).forEach(x=>(x[1].match(/\{(\w+)\}/g)||[]).forEach(r=>ids.includes(r.slice(1,-1))||lost.push(r)));});
  t('the actions name only icons and actions that exist'+(lost.length?': '+lost:''),!lost.length&&new Set(ids).size===ids.length);}

group('whole games, random moves');
{let n=0,ended=0,inv=0,rival=0;for(const np of [2,3,4])for(let g=0;g<15;g++){const s=E.newGame({players:seats(np),seed:900+g});s.ev=null;let k=0;const R={rng:g*77+np};
    while(!s.over&&k++<6000){const l=E.legal(s);if(!l.length)break;if(s.phase==='play'&&E.actor(s)!==s.turn)rival++;E.apply(s,l[E.rnd(R)*l.length|0]);
      if(new Set(s.slots.filter(x=>x.ship).map(x=>x.ship.line)).size!==E.docked(s))inv++;if(s.players.some(p=>new Set(p.recipes).size!==p.recipes.length))inv++;
      for(const p of s.players){let ab=0;s.slots.forEach(x=>x.ship&&x.ship.load.forEach(c=>{if(c.p===p.id)ab++;}));if(ab!==p.aboard||p.cellar.length>3||ab+p.cellar.length>6||p.grain<0||p.hops<0||p.cellar.some(c=>c.d<1||c.d>BEERS[c.b].max))inv++;}
      if(E.docked(s)>DIALS.portRoom[np])inv++;if(s.row.length!==4||LN.some(l=>s.stacks[l].some(k=>TILES[k].line!==l)))inv++;for(const t in D.TOWNS)D.SPOTS[D.TOWNS[t].kind].forEach((cap,r)=>{let c=0;s.players.forEach(p=>{if((p.rows[t]||0)>>r&1)c++;});s.slots.forEach(x=>x.ship&&x.ship.load.forEach(l=>{if(l.t===t&&l.w===r)c++;}));if(c>cap)inv++;});
      for(const b of s.row){let c=s.recs[b];s.players.forEach(p=>{if(p.recipes.includes(b))c++;});if(c>DIALS.recipeCopies(np)||c<1)inv++;}}
    n++;if(s.over)ended++;}
  t(ended+' of '+n+' ended',ended===n);t('nobody ever decides on a rival’s turn',rival===0);t('dice, goods, port, lines and recipe counts hold ('+inv+' broken)',inv===0);}
console.log('\n'+(bad?bad+' FAILED, ':'')+ok+' passed');process.exit(bad?1:0);
