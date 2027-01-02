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
  s.players.forEach(p=>{p.line=[];p.pts.build=0;p.cellar=[];p.at=null;});   // the starting building, the Gruit and the worker off again, so a test sets its own table
  if(!o.row){s.row=E.LEARN.slice();s.wait=[];s.row.forEach(b=>s.recs[b]=DIALS.recipeCopies(n));}   // every recipe out, unless the test is about the row
  s.slots.forEach(x=>x.tile=null);if(!o.keep)s.slots.forEach(x=>x.ship=null);s.ev=[];return s;}
const go=(s,m)=>{const l=E.legal(s),k=JSON.stringify,f=l.find(x=>Object.keys(m).every(q=>k(x[q])===k(m[q])));if(!f)throw Error(cur+': no move '+k(m)+' in '+k(l).slice(0,400));return E.apply(s,f);};
const can=(s,m)=>E.legal(s).some(x=>Object.keys(m).every(q=>JSON.stringify(x[q])===JSON.stringify(m[q])));
const ship=(line,b,load)=>({line,b,g:0,h:0,ch:0,load:load||[]});
const done=s=>{const p=E.top(s).p;while(!s.over&&E.top(s)&&!(E.top(s).k==='move'&&E.top(s).p!==p)){if(E.top(s).k==='move')break;go(s,can(s,{k:'skip'})?{k:'skip'}:E.legal(s)[0]);}return s;};
const rich=(s,i)=>{s.players[i||0].grain=20;s.players[i||0].hops=20;return s.players[i||0];};

group('setup');
for(const n of [2,3,4]){const s=E.newGame({players:seats(n),seed:n});
  t(n+'p port, pilot, face up',E.docked(s)===1&&!!s.slots[3].ship&&D.SLOT_NO(3)===3&&D.SLOT_NO(s.pilot)===4&&s.show.length===2);
  t(n+'p ships',s.deck.length===(n>2?21:9)&&(n>2||s.deck.every(x=>x.b===2)));
  t(n+'p prestige and recipes',s.prestige.length===Math.min(5,n+1)&&E.LEARN.every(b=>s.row.includes(b)?s.recs[b]===Math.max(2,n-1):s.wait.includes(b))&&s.row.length===4&&s.wait.length===3&&s.row.some(b=>BEERS[b].step==='town'));
  t(n+'p players',s.players.every(p=>p.grain===3&&p.hops===1&&p.recipes.join()==='gruit,hopped'&&!p.line.length));
  t(n+'p two different tiles to pick from',s.q.every(q=>q.opts.length===2&&q.opts[0]!==q.opts[1]));
  const kept=[];while(E.top(s).k==='pick'){const i=E.top(s).p,k=E.legal(s)[0].t;kept.push(k);E.apply(s,{k:'keep',t:k});t(n+'p it starts built at home, 1 point',s.players[i].line.join()===k&&s.players[i].pts.build===1&&s.players[i].grain===3);}
  t(n+'p a Gruit in every cellar, the workers on Brew',s.players.every(p=>p.at==='brew'&&JSON.stringify(p.cellar)==='[{"b":"gruit","d":1}]'&&E.dice(p)===3)&&E.legal(s).map(m=>m.to).join()==='harbor,build,cellar');
  t(n+'p different starting buildings, all useful early',new Set(kept).size===n&&kept.every(k=>DIALS.starters.includes(k))&&!kept.some(k=>['tavern','racking','shipyard','pilothouse'].includes(k)));
  {const f=s.ev.filter(e=>e.k==='found'),on=s.slots.map((x,i)=>x.tile?i:-1).filter(i=>i>=0);t(n+'p 3 basic buildings on the Wharf, none beside Brew',on.length===3&&on.every(i=>i>=1&&i<=6&&!E.isLine(s.slots[i].tile))&&s.players.every(p=>p.pts.build===1));
    const was=new Set();t(n+'p each where its die says, or the next clockwise',f.length===3&&f.every(e=>{let i=e.d;while(was.has(i))i=i===6?1:i+1;was.add(i);return i===e.n&&s.slots[i].tile===e.t;}));}
  t(n+'p the 3 on the Wharf are different starting buildings nobody kept',(w=>new Set(w).size===3&&w.every(k=>DIALS.starters.includes(k)&&!kept.includes(k)))(s.slots.map(x=>x.tile).filter(Boolean)));
  {const c={};[].concat(kept,s.slots.map(x=>x.tile).filter(Boolean),...LN.map(l=>s.stacks[l])).forEach(k=>c[k]=(c[k]||0)+1);t(n+'p no building there more often than it has tiles',Object.keys(c).every(k=>c[k]<=(E.isLine(k)?1:2)));}
  t(n+'p stacks',LN.every(l=>s.stacks[l].length===3+DIALS.stackDeal&&s.stacks[l].every((k,i)=>E.isLine(k)===i<3&&(i>2||TILES[k].line===l)))&&!s.box.length);}
{const c={};D.SHIPS.forEach(([b,g,h,k])=>k.forEach((x,i)=>c[LN[i]]=(c[LN[i]]||0)+x));t('six Ships a line',LN.every(l=>c[l]===6));}

group('a turn');
{const s=table(3);go(s,{k:'move',to:'harbor'});t('the action comes first',can(s,{k:'ship'}));go(s,{k:'skip'});
  t('then its two slots',can(s,{k:'grain',s:1})&&can(s,{k:'hops',s:2})&&E.legal(s).length===3);go(s,{k:'grain'});t('one slot, then the next player',s.turn===1&&s.players[0].grain===5);
  go(s,{k:'move',to:'harbor'});t('rivals may share a space',s.players[1].at==='harbor');done(s);go(s,{k:'move',to:'brew'});done(s);t('never stay',E.legal(s).length===3&&!can(s,{to:'harbor'}));}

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
  s=table(3);p=rich(s);p.aboard=2;p.land=[{t:'ribe',w:0,d:1}];p.cellar=[{b:'gruit',d:1}];t('four dice in all: cellar, Ships and towns',!E.room(p));
  s=table(3);p=rich(s);p.line.push('great');t('Great cellar: 1 older, to the limit',E.startDie(p,'hopped')===2&&E.startDie(p,'gruit')===1);}

group('several docked Ships of a line');
{let s=table(3);s.slots[0].ship=ship('london',2);s.show=[ship('london',2),ship('london',3)];s.deck=[ship('riga',2),ship('london',2)];go(s,{k:'move',to:'harbor'});
  t('a second Ship of the line, from anywhere',[0,1,'deck','london'].every(x=>can(s,{k:'ship',src:x}))&&s.show.length===2&&s.deck.length===2);
  go(s,{k:'ship',src:0});go(s,{k:'dock',s:2});s.q=[{k:'tileA',p:0,b:'shipyard'}];t('the Shipyard too',LN.every(l=>can(s,{src:l})));go(s,{src:'london'});go(s,{k:'dock',s:3});t('three of a line in port',E.docked(s)===3);
  s.q=[{k:'act',p:0}];s.players[0].at='harbor';s.slots[5].ship=ship('riga',2);t('a full port still takes none',!E.legal(s).some(m=>m.k==='ship'));}

group('harbor');
{let s=table(2),p=s.players[0];const c=s.show[0];go(s,{k:'move',to:'harbor'});go(s,{k:'ship',src:0});t('cargo is yours',p.grain===3+c.g&&p.hops===1+c.h);t('refilled',s.show.length===2);
  t('any slot without a Ship',E.legal(s).length===8);go(s,{k:'dock',s:2});t('load it the same turn',s.slots[2].ship.line===c.line&&E.top(s).k==='slot');
  s=table(2);s.slots[0].ship=ship('london',2);s.slots[1].ship=ship('riga',2);go(s,{k:'move',to:'harbor'});t('a full port takes none',E.top(s).k==='slot');
  s=table(3);go(s,{k:'move',to:'harbor'});t('the charter names its line',LN.every(l=>can(s,{k:'ship',src:l})));go(s,{k:'ship',src:'riga'});go(s,{k:'dock',s:3});t('two berths, no cargo',s.slots[3].ship.b===2&&s.players[0].grain===3&&s.charterOut);
  s=table(3);p=s.players[0];s.tokens.bergen=0;go(s,{k:'move',to:'harbor'});go(s,{k:'ship',src:'riga'});t('Bergen: 1 more good',E.top(s).k==='good');}

group('build');
{const S0=s=>{s.stacks={london:['tavern','hopyard'],bergen:['weigh'],riga:['granary','exchange'],novgorod:[]};};
  let s=table(3),p=rich(s);S0(s);go(s,{k:'move',to:'build'});t('no taphouse, no building',E.top(s).k==='slot');
  s=table(3);p=rich(s);S0(s);p.off.kampen=1;go(s,{k:'move',to:'build'});t('draw from the lines with your taphouse',E.legal(s).filter(m=>m.k==='draw').map(m=>m.l).join()==='london'&&!can(s,{k:'raise'}));
  go(s,{k:'draw',l:'london'});t('draw 2, take 1, and one must be taken',can(s,{k:'raise',t:'hopyard'})&&can(s,{k:'raise',t:'tavern'})&&!can(s,{k:'skip'}));
  go(s,{k:'raise',t:'hopyard',at:3});t('wharf 3 grain 1 hop, 3 points',p.grain===17&&p.hops===19&&p.pts.build===3&&s.slots[3].tile==='hopyard');t('the next one is revealed',E.faceUp(s,'london')==='tavern');
  t('a basic building lifts no line',LN.every(l=>E.lineValue(s,l)===0));s.slots[5].tile='hopyard2';t('a line building lifts its own line by 2',E.lineValue(s,'london')===2&&E.lineValue(s,'riga')===0);s.slots[5].tile=null;t('a basic one needs an empty slot',E.wharfSlots(s,'tavern').length===7);t('a line building may stand over a basic one',E.wharfSlots(s,'tavern2').length===8);s.slots[2].tile='weigh2';t('but not over another',E.wharfSlots(s,'tavern2').length===7);t('a prestige one over anything',E.wharfSlots(s,'quay').length===8);
  t('nothing to open and no goal met: no second Build, though the stack has more',E.top(s).k==='slot'&&s.stacks.london.length===1&&p.grain===17);
  {const s=table(3),p=rich(s);S0(s);p.off.kampen=1;p.land=[{t:'rostock',w:0,d:1}];s.prestige=['quay'];p.filled=3;go(s,{k:'move',to:'build'});go(s,{k:'draw',l:'london'});go(s,{k:'raise',t:'hopyard',at:3});go(s,{k:'again'});t('a second time for 2 grain',p.grain===15&&E.top(s).k==='build');
    t('it may open a taphouse or raise a prestige building, never draw',can(s,{k:'open',t:'rostock'})&&can(s,{k:'raise',t:'quay'})&&!can(s,{k:'draw'}));go(s,{k:'open',t:'rostock'});t('a town still gives its building',E.top(s).k==='take'&&E.top(s).free===1);go(s,{k:'raise',t:'exchange',at:4});t('and no third',E.top(s).k==='slot');}
  {const s=table(3),p=rich(s);S0(s);s.stacks.riga=['racking2','granary2'];p.off.rostock=1;s.q=[{k:'slot',p:0},{k:'act',p:0}];p.at='build';t('one taphouse buys no line building',!can(s,{k:'draw'}));p.off.danzig=1;t('two on its line do',can(s,{k:'draw',l:'riga'}));
    p.off={rostock:1,ribe:1};t('two on different lines do not',!can(s,{k:'draw',l:'riga'}));s.stacks.riga=['granary2','racking'];go(s,{k:'draw',l:'riga'});t('drawn with a basic one, only the basic one can be bought',can(s,{t:'racking',at:3})&&can(s,{t:'racking',at:'home'})&&!can(s,{t:'granary2'}));
    p.off={};p.land=[{t:'rostock',w:0,d:1}];s.stacks.riga=['racking2','granary2'];s.q=[{k:'slot',p:0},{k:'act',p:0}];go(s,{k:'open',t:'rostock'});t('a first taphouse may be given one',can(s,{t:'granary2',at:3})&&can(s,{t:'racking2',at:'home'}));}
  s=table(3);p=rich(s);S0(s);p.off.ribe=p.off.rostock=1;s.stacks.riga=['granary','racking','exchange'];go(s,{k:'move',to:'build'});t('a line with no taphouse or no stack gives none',!can(s,{k:'draw',l:'london'})&&!can(s,{k:'draw',l:'novgorod'}));
  {const x=E.clone(s);go(x,{k:'draw',l:'bergen'});t('a stack of one: draw the one',[...new Set(E.legal(x).map(m=>m.t))].join()==='weigh');}
  go(s,{k:'draw',l:'riga'});go(s,{k:'raise',t:'racking',at:3});t('the other goes to the bottom',s.stacks.riga.join()==='exchange,granary');
  s=table(3);p=s.players[0];S0(s);p.off.kampen=1;p.line=['cold'];p.grain=2;p.hops=0;go(s,{k:'move',to:'build'});t('nothing to pay with: no draw',E.top(s).k==='slot');
  s=table(3);p=rich(s);p.off={kampen:1,rostock:1,luebeck:1};const g=[[0,0],[2,1],[3,2]];['cold','kiln','granary'].forEach((k,i)=>{const a=p.grain,b=p.hops;s.stacks[TILES[k+'2'].line]=[k];s.q=[{k:'act',p:0}];p.at='build';go(s,{k:'draw',l:TILES[k+'2'].line});go(s,{k:'raise',t:k,at:'home'});if(E.top(s).k==='recipe')go(s,{k:'learn'});if(E.top(s)&&E.top(s).k==='again')go(s,{k:'skip'});t('site '+(i+1),a-p.grain===g[i][0]&&b-p.hops===g[i][1]);});
  t('1 point each, three sites',p.pts.build===3&&!E.canHome(p));
  s=table(3);p=rich(s);s.prestige=['overseas','quay'];p.at='build';s.q=[{k:'act',p:0}];t('goal first',!can(s,{t:'overseas'}));p.off.bruges=1;t('then it can rise',can(s,{t:'overseas'}));go(s,{t:'overseas'});p.filled=3;s.q=[{k:'act',p:0}];t('one each',!can(s,{t:'quay'})&&E.score(s,0).prestige===5);
  s=table(3);p=s.players[0];t('one more Jopenbier tile than players',s.jopen.length===4&&new Set(s.jopen).size===4);
  p.recipes.push('bock');p.at='brew';p.grain=9;p.hops=9;p.cellar=[];s.q=[{k:'act',p:0}];s.jopen=['grain','age','load','star'];t('choose any tile on show',E.legal(s).filter(m=>m.b==='jopenbier').length===4);
  go(s,{k:'brew',j:'grain'});t('the tile is yours',p.jop==='grain'&&!s.jopen.includes('grain')&&s.jopen.length===3&&p.jopAt===null);}

group('prestige goals');
{const s=table(3),p=s.players[0];t('none met at the start',D.PRESTIGE&&Object.keys(D.PRESTIGE).every(k=>!E.met(p,k)));p.off={ribe:2,bergen:1};t('Guildhall: a far city is one taphouse',!E.met(p,'guildhall'));p.off.ribe=3;t('Guildhall: 4 on a line',E.met(p,'guildhall'));
  p.off={ribe:1,kampen:1,rostock:1,luebeck:1};t('Counting house',E.met(p,'counting'));p.recipes.push('mumme');t('Great cellar not by a recipe',!E.met(p,'great'));p.cellar=[{b:'keut',d:2}];t('nor by a younger cask',!E.met(p,'great'));p.cellar=[{b:'keut',d:3}];t('Great cellar: a cask aged 3',E.met(p,'great'));p.filled=3;t('Long quay',E.met(p,'quay'));}

group('cellar and pilot');
{let s=table(3),p=s.players[0];p.cellar=[{b:'bock',d:3},{b:'hopped',d:1}];p.line=['cold','granary'];go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});go(s,{k:'up',c:1});t('aging never goes past ready',!can(s,{k:'up',c:1}));go(s,{k:'up',c:0});
  t('left to right',E.top(s).b==='cold');go(s,{k:'up',c:0});t('Cold cellar +1',p.cellar[0].d===5);
  {const z=table(3),q=z.players[0];q.cellar=[{b:'gruit',d:1},{b:'bock',d:6}];q.line=['cold'];go(z,{k:'move',to:'cellar'});go(z,{k:'cellar'});t('a ready beer takes no age points',E.top(z).b==='cold');t('no die past 6',!can(z,{k:'up',c:1}));go(z,{k:'up',c:0});t('an increase goes past ready',q.cellar[0].d===2);}const g=p.grain;go(s,{k:'use'});t('Granary at home 1',p.grain===g+1);t('then the pilot steps',s.pilot===5);
  s=table(2);go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});done(s);t('2 players: two steps',s.pilot===6);}

group('slots');
{let s=table(3),p=s.players[0];s.slots[4].tile='granary';go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});t('a building stands on its slot',!can(s,{k:'grain'})&&can(s,{k:'tile',s:4}));go(s,{k:'tile',s:4});t('the goods, and then the building',p.grain===8&&s.turn===1);
  s=table(3);p=s.players[0];s.slots[3].tile='cold2';p.cellar=[{b:'keut',d:1}];p.at='harbor';s.q=[{k:'slot',p:0}];p.at='cellar';go(s,{k:'tile',s:3});t('hops may still be bought there',E.top(s).k==='also');go(s,{k:'hops'});t('then the building, and a hop more from a line building',E.top(s).k==='tileA');go(s,{k:'up',c:0});t('both done',p.hops===4&&p.grain===2&&p.cellar[0].d===2);
  s=table(3);p=s.players[0];s.tokens.riga=0;go(s,{k:'move',to:'harbor'});go(s,{k:'skip'});go(s,{k:'grain'});t('Riga: 1 more grain',p.grain===6);}

group('where a taphouse may go');
{const s=table(3),p=s.players[0],T=l=>E.targets(s,p,l).map(x=>x.join(':')).join(' ');
  const put=(q,t,n)=>{q.off[t]=n;q.rows[t]=(1<<n)-1;};
  t('first town at 1',T('london')==='kampen:1');put(p,'kampen',1);t('one more, or the next town',T('london')==='kampen:2 bruges:3');put(p,'bruges',1);t('far city needs prestige',T('london')==='kampen:2 bruges:4');
  p.line.push('quay');t('then at 5',T('london')==='kampen:2 bruges:4 london:5');put(p,'london',1);t('far city one each',T('london')==='kampen:2 bruges:4');put(p,'kampen',3);t('three a town',T('london')==='bruges:4');
  p.off={};p.rows={};p.land=[{t:'rostock',w:0,d:1}];t('a waiting die closes its town until it is opened',T('riga')==='');put(p,'rostock',1);p.land[0].w=1;t('a waiting die fills its row',T('riga')==='rostock:3 danzig:3');p.land=[];s.slots[0].ship=ship('riga',2,[{p:0,b:'gruit',d:1}]);t('a die aboard holds no space',T('riga')==='rostock:2 danzig:3');
  p.off={};p.rows={};put(p,'ribe',1);p.line=['overseas'];t('Bergen has no middle town',T('bergen')==='ribe:2 bergen:5');p.off={};p.rows={};put(p,'kampen',1);t('Overseas hall skips the middle',T('london').includes('london:5'));
  p.line=['guildhall'];t('Guildhall: later taphouses 1 younger',T('london')==='kampen:1 bruges:3');}
{const s=table(4),[a,b,c,d]=s.players,T=(p,l)=>E.targets(s,p,l).map(x=>x.join(':')).join(' '),fill=(q,t,m)=>{q.rows[t]=m;q.off[t]=[0,1,1,2,1,2,2,3][m];};
  s.players.forEach(q=>fill(q,'kampen',1));t('four spaces in a near town’s first row',T(a,'london')==='kampen:2 bruges:3');
  fill(b,'kampen',3);fill(c,'kampen',3);fill(d,'kampen',3);t('its second row holds 3, then the third asks 3',T(a,'london')==='kampen:3 bruges:3');fill(b,'kampen',7);fill(c,'kampen',7);t('a full town takes no more',T(a,'london')==='bruges:3');
  fill(b,'bruges',1);fill(c,'bruges',1);fill(d,'bruges',1);t('a full row sends a first taphouse to the next',T(a,'london')==='bruges:4');d.land=[{t:'bruges',w:1,d:5}];fill(b,'bruges',3);t('waiting dice fill their space',T(a,'london')==='bruges:5');
  a.line=['quay'];fill(a,'bruges',4);fill(b,'london',1);t('two spaces in a far city',T(a,'london')==='london:5');fill(c,'london',1);t('then none',T(a,'london')==='');}

group('loading and sailing');
{let s=table(3),p=s.players[0];s.slots[1].ship=ship('bergen',2);p.cellar=[{b:'hopped',d:1}];go(s,{k:'move',to:'harbor'});go(s,{k:'skip'});t('a beer that is not ready cannot be loaded, not even for the berth',!can(s,{k:'load'}));p.cellar[0].d=2;t('ready: it can, and no town is asked',E.legal(s).filter(m=>m.k==='load').length===1&&!('t' in E.legal(s).find(m=>m.k==='load')));go(s,{k:'load'});
  t('loading opens nothing and gives no recipe',E.top(s).k==='move'&&E.actor(s)===1&&p.recipes.length===2&&!p.off.ribe);
  const q=s.players[1];q.cellar=[{b:'gose',d:3}];q.land=[{t:'ribe',w:1,d:2}];go(s,{k:'move',to:'harbor'});go(s,{k:'skip'});go(s,{k:'load'});
  t('full: sails at once, and the die lands',!s.slots[1].ship&&s.sailed===1&&!p.off.ribe&&p.land.length===1&&p.land[0].t==='ribe'&&p.aboard===0&&E.dice(p)===3);
  t('a die with no town in reach comes home, for nothing',q.land.length===1&&E.dice(q)===3&&q.grain===3);t('filling gives no points and no building',E.score(s,1).total===0&&q.filled===1&&E.top(s).k==='move');t('Gose gave 1 hop',q.hops===2);
  const far=x=>E.targets(s,p,'bergen').map(y=>y.join(':')).join();p.halls=1;p.line=['quay'];t('no going further while the die waits',far()==='');
  s.q=[{k:'slot',p:0},{k:'act',p:0}];p.at='build';p.grain=1;t('the price must be paid',!can(s,{k:'open'}));p.grain=2;s.stacks.bergen=['weigh','pilothouse','shipyard'];go(s,{k:'open',t:'ribe'});
  t('open: the price paid, the die back, a taphouse there',p.grain===0&&p.off.ribe===1&&E.dice(p)===4&&!p.land.length&&far()==='ribe:2,bergen:5');
  t('Ribe gives a building, free',E.top(s).k==='take'&&can(s,{t:'pilothouse',at:3})&&can(s,{k:'skip'}));t('but not at home, where the site asks its price',!can(s,{at:'home'}));p.grain=2;p.hops=1;{const c=JSON.parse(JSON.stringify(s)),q=c.players[0];t('with 2 grain and 1 hop it may go home',can(c,{t:'shipyard',at:'home'}));go(c,{k:'raise',t:'shipyard',at:'home'});t('it pays them and earns a recipe',q.grain===0&&q.hops===0&&E.top(c).k==='recipe');}p.grain=p.hops=0;go(s,{k:'raise',t:'pilothouse',at:3});t('free it is, and the other goes to the bottom',p.grain===0&&s.slots[3].tile==='pilothouse'&&p.pts.build===3&&s.stacks.bergen.join()==='shipyard,weigh');
  s=table(3);p=rich(s);p.land=[{t:'luebeck',w:0,d:1},{t:'kampen',w:0,d:1}];p.at='build';s.q=[{k:'slot',p:0},{k:'act',p:0}];go(s,{k:'open',t:'luebeck'});t('Lübeck gives a recipe for 1 hop',E.top(s).k==='recipe'&&p.hops===19&&p.grain===20);go(s,{k:'learn'});t('then a second build is on offer',E.top(s).k==='again');
  t('every town has a price and a reward',Object.values(TOWNS).every(x=>x.cost[0]+x.cost[1]>0&&/^(building|recipe)$/.test(x.gift)));}
{const take=(m,st,n,free)=>{const s=table(3),p=s.players[0];p.grain=9;p.hops=3;s.stacks.riga=st;p.at='build';s.q=[{k:'slot',p:0},{k:'take',p:0,line:'riga',n,free}];go(s,m);return s;};
  t('raised after drawing 3',take({k:'raise',t:'granary',at:1},['kiln','racking','exchange','granary'],3).stacks.riga.join()==='racking,exchange,kiln');
  t('the free one may be left: all go to the bottom',take({k:'skip'},['kiln','racking','exchange','granary'],3,1).stacks.riga.join()==='racking,exchange,granary,kiln');
  const s=table(3),p=rich(s);s.tokens.novgorod=0;p.off.rostock=1;s.q=[{k:'act',p:0}];p.at='build';go(s,{k:'draw',l:'riga'});t('Novgorod: draw 1 more',E.top(s).n===3);}
{const s=table(3),[p,q]=s.players;rich(s);p.filled=3;s.prestige=['quay'];s.slots[2].tile='cold';p.at='build';s.q=[{k:'slot',p:0},{k:'act',p:0}];go(s,{k:'raise',t:'quay',at:2});
  t('prestige on the Wharf: points to one, power and key to all',E.score(s,0).prestige===5&&E.score(s,1).prestige===0&&E.has(q,'quay')&&E.farKey(q)&&E.lineValue(s,'novgorod')===0&&p.grain===17);}
{const at=(line,f)=>{const s=table(3),p=rich(s);p.line=line.slice();p.off={kampen:1,rostock:1,luebeck:1};s.stacks={london:['hopyard'],bergen:[],riga:['granary','exchange'],novgorod:['kiln']};f&&f(s,p);p.at='build';s.q=[{k:'slot',p:0},{k:'act',p:0}];return [s,p];};
  let [s,p]=at(['cold']);go(s,{k:'draw',l:'london'});go(s,{k:'raise',t:'hopyard',at:'home'});t('home site 2 earns a recipe, a town beer first',E.top(s).k==='recipe'&&E.legal(s).length===4&&E.legal(s).every(m=>BEERS[m.b].step==='town'));go(s,{k:'learn',b:'keut'});t('then the slot',p.recipes.includes('keut')&&s.recs.keut===1&&/again|slot/.test(E.top(s).k));
  s.q=[{k:'slot',p:0},{k:'act',p:0}];go(s,{k:'draw',l:'novgorod'});go(s,{k:'raise',t:'kiln',at:'home'});t('home site 3 earns another, strong now too',E.legal(s).some(m=>m.b==='bock')&&!can(s,{k:'learn',b:'keut'}));go(s,{k:'learn',b:'bock'});t('two in all: no site is left',p.line.length===3&&!E.canHome(p));
  [s,p]=at(['cold']);go(s,{k:'draw',l:'london'});go(s,{k:'raise',t:'hopyard',at:3});t('the Wharf earns none',/again|slot/.test(E.top(s).k)&&p.recipes.length===2);
  [s,p]=at(['cold'],(s,p)=>{s.prestige=['quay'];p.filled=3;});go(s,{k:'raise',t:'quay'});t('a prestige building does',E.top(s).k==='recipe');
  [s,p]=at(['cold'],s=>s.row.forEach(b=>s.recs[b]=0));const g=p.grain;go(s,{k:'draw',l:'london'});go(s,{k:'raise',t:'hopyard',at:'home'});t('none to take, nothing happens',p.grain===g-2&&/again|slot/.test(E.top(s).k));
  s=table(3,{row:1});p=rich(s);p.line=['cold'];const b=s.row.find(x=>BEERS[x].step==='town'),n=s.wait[0];s.recs[b]=1;s.q=[{k:'slot',p:0},{k:'recipe',p:0,t:'cold'}];p.at='build';go(s,{k:'learn',b});t('an empty pile makes way for the next recipe',!s.row.includes(b)&&s.row.includes(n)&&s.recs[n]===2&&s.wait.length===2);
  // a full cellar at the Cellar
  const cel=(c,f)=>{const s=table(3,{row:1}),p=rich(s);p.at='harbor';p.cellar=c;p.line=['granary'];f&&f(s,p);s.q=[{k:'move',p:0}];go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});return [s,p];},G=()=>({b:'gruit',d:1});
  [s,p]=cel([G(),G(),G()]);t('the buildings come first',E.top(s).k==='line');go(s,{k:'use'});t('then a full cellar may buy a recipe',E.top(s).k==='buy'&&can(s,{k:'skip'})&&s.pilot===4);{const g=p.grain,h=p.hops;go(s,{k:'learn'});t('for 2 grain 1 hop, then the pilot',p.grain===g-2&&p.hops===h-1&&p.recipes.length===3&&s.pilot===5&&E.top(s).k==='slot');}
  [s,p]=cel([G(),G()]);go(s,{k:'use'});t('not while a space is free',E.top(s).k==='slot');
  [s,p]=cel([G(),G()],(s,p)=>{p.line=['kiln'];});go(s,{k:'use'});t('a free Gruit counts',p.cellar.length===3&&E.top(s).k==='buy');
  [s,p]=cel([G(),G(),G()],(s,p)=>{p.grain=0;p.hops=0;});go(s,{k:'use'});t('not without the goods',E.top(s).k==='slot');
  {const s=table(3,{row:1}),p=rich(s);p.at='brew';p.cellar=[G(),G()];s.q=[{k:'slot',p:0},{k:'act',p:0}];go(s,{k:'brew',b:'gruit'});t('and never at Brew',E.top(s).k==='slot');}
  {const s=table(3),p=s.players[0];for(const [a,b] of [['brew','harbor build cellar'],['harbor','brew build cellar'],['build','brew harbor cellar'],['cellar','brew harbor build']]){p.at=a;t('from '+a+', any of '+b,E.legal(s).map(m=>m.to).join(' ')===b);}}
  let ok1=0;for(let i=0;i<200;i++){const z=E.newGame({players:seats(2),seed:i});if(['town','strong'].every(k=>z.row.some(x=>BEERS[x].step===k))&&new Set(z.row.concat(z.wait)).size===7)ok1++;}t('never all town beers or all strong ones',ok1===200);}
{let s=table(3),p=s.players[0];s.slots[1].ship=ship('riga',3);p.cellar=[{b:'mumme',d:5},{b:'keut',d:3},{b:'zerbster',d:5}];p.off.rostock=1;p.at='harbor';s.q=[{k:'slot',p:0}];go(s,{k:'load',c:0});t('Mumme: 1 more',E.top(s).k==='more');go(s,{k:'load',c:1});t('Zerbster brews a Gruit',p.cellar.some(c=>c.b==='gruit'));
  s=table(3);p=s.players[0];p.cellar=[{b:'duckstein',d:2}];p.off.rostock=1;s.slots[1].ship=ship('riga',2);p.at='harbor';s.q=[{k:'slot',p:0}];go(s,{k:'load'});t('a Duckstein’s die increases by 1 as it is loaded',s.slots[1].ship.load[0].d===3);p.cellar=[{b:'duckstein',d:6}];s.q=[{k:'slot',p:0}];s.slots[1].ship=ship('riga',3);go(s,{k:'load'});t('never past 6',s.slots[1].ship.load[0].d===6);s.slots[1].ship=ship('riga',2);s.q=[{k:'slot',p:0}];
  for(const b of E.D.BN){p.cellar=[{b,d:E.D.BEERS[b].max}];t(b+' may go once it is ready',can(s,{k:'load'}));p.cellar[0].d--;t(b+' may not go before',!can(s,{k:'load'}));}
  s=table(3);p=s.players[0];p.recipes=E.LEARN.concat(['gruit','hopped']);p.cellar=[{b:'gruit',d:1}];s.slots[1].ship=ship('riga',2);p.at='harbor';s.q=[{k:'slot',p:0}];go(s,{k:'load'});t('nor any grain for a missing one as you load',p.grain===3);}

group('each owner chooses a town as the Ship sails');
{// a and b have a taphouse in Kampen; in the first row of Bruges c and d stand, so one space is left. b loaded first, a fills the Ship
  const set=(db,da)=>{const s=table(4),[a,b,c,d]=s.players,put=(q,t)=>{q.rows[t]=1;q.off[t]=1;};[a,b,c,d].forEach(q=>put(q,'kampen'));put(c,'bruges');put(d,'bruges');
    s.slots[1].ship=ship('london',2,[{p:1,b:'keut',d:db}]);b.aboard=1;a.cellar=[{b:'broyhan',d:da}];a.at='harbor';s.q=[{k:'move',p:1},{k:'slot',p:0}];go(s,{k:'load'});return s;};
  let s=set(3,5),[a,b]=s.players;t('the owner of the die loaded first chooses, on a rival’s turn',E.top(s).k==='land'&&E.actor(s)===1&&s.turn===0&&!s.slots[1].ship&&s.sail.line==='london');
  t('any town in reach, and no other',E.legal(s).map(m=>m.t).join()==='kampen,bruges');const z=E.clone(s);E.apply(z,E.legal(z)[0]);t('a copy sails on its own',s.sail.at===0&&b.aboard===1&&!b.land.length);
  go(s,{k:'land',t:'bruges'});t('it takes the lowest row with a space',b.land[0].w===0&&b.land[0].d===3);t('then the next die',E.actor(s)===0&&s.sail.at===1&&s.full===0);
  go(s,{k:'land',t:'bruges'});t('pushed to the next row by the die before it',a.land[0].w===1);t('then the Ship piece moves and the turn goes on',!s.sail&&s.full===1&&a.filled===1&&E.top(s).k==='move'&&s.players.every(p=>!p.aboard));
  s=set(3,3);a=s.players[0];go(s,{k:'land',t:'bruges'});t('one town left: the die lands there without a question',a.land.length===1&&a.land[0].t==='kampen'&&!s.sail);
  s=set(3,3);a=s.players[0];go(s,{k:'land',t:'kampen'});t('the space is still there if the first one goes elsewhere',E.actor(s)===0&&can(s,{t:'bruges'}));
  s=table(3);a=s.players[0];a.cellar=[{b:'gruit',d:1}];a.aboard=1;s.slots[1].ship=ship('riga',2,[{p:0,b:'gruit',d:1}]);a.at='harbor';s.q=[{k:'move',p:1},{k:'slot',p:0}];go(s,{k:'load'});t('two dice and one new town: the second comes home',a.land.length===1&&E.dice(a)===3&&a.grain===3&&s.full===1);}

group('the computer players');
{const A=require('../ai.js');let n=0,bad=0,back=0;for(let g=0;g<160;g++){const s=E.newGame({players:seats(3),seed:g,first:0});while(E.top(s).k==='pick')E.apply(s,E.legal(s)[0]);const top=s.deck[s.deck.length-1].line,z=E.clone(s);E.reshuffle(z,g);if(z.deck[z.deck.length-1].line===top&&z.deck.length===s.deck.length)back++;
    if(s.slots[DIALS.firstShip].ship.line!==top)continue;E.apply(s,{k:'move',to:'harbor'});if(E.top(s).k!=='act')continue;n++;const m=A.decide(s,'guildmaster',{ms:4000,iters:120});if(!E.legal(s).some(x=>JSON.stringify(x)===JSON.stringify(m)))bad++;}
  t('they see the line on the back of the top Ship, as everyone does',back===160);t('their moves at a second Ship of a line are legal ('+bad+' of '+n+')',n>10&&!bad);}

group('the Jopenbier');
{const s=table(3),p=rich(s);p.jop='grain';p.line=['weigh'];p.cellar=[{b:'jopenbier',d:6}];s.slots[1].ship=ship('riga',3);p.at='harbor';s.q=[{k:'move',p:0}];go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});if(E.top(s).k==='age')go(s,{k:'skip'});const g=p.grain;go(s,{k:'load'});
  t('loaded by a home Weigh house, it pays at once, and again when the line reaches its tile',p.grain===g+6&&p.jopAt==='grain');}
{const set=(j,f)=>{const s=table(3),p=rich(s);p.jop=j;p.cellar=[{b:'jopenbier',d:6},{b:'gose',d:3}];p.line=['granary'];s.slots[1].ship=ship('riga',3);p.at='harbor';if(f)f(s,p);s.q=[{k:'slot',p:0}];return [s,p];};
  let [s,p]=set('grain');let g=p.grain;go(s,{k:'load',c:0});t('loading it gives its bonus and turns the tile over',p.grain===g+3&&p.jopAt==='grain'&&p.line.length===1);
  s.q=[{k:'act',p:0}];p.at='cellar';g=p.grain;go(s,{k:'cellar'});t('the buildings first',E.top(s).k==='line');go(s,{k:'use'});t('then the tile pays again',p.grain===g+4&&p.jopAt==='grain');
  p.off.riga=1;p.at='build';s.q=[{k:'act',p:0}];go(s,{k:'draw',l:'riga'});go(s,{k:'raise',at:'home'});t('a building covers it for the best feast tile',p.jopAt===null&&p.feast===DIALS.feast[0]&&s.feast.length===3&&p.line.length===2);
  [s,p]=set('hops');let h=p.hops;go(s,{k:'load',c:0});t('2 hops, with no taphouse too',p.hops===h+2);
  [s,p]=set('star');go(s,{k:'load',c:0});t('2 points',p.feast===2&&E.score(s,0).feast===2);
  [s,p]=set('age');go(s,{k:'load',c:0});go(s,{k:'up',c:0});t('one die increased by 2',p.cellar[0].d===5);
  [s,p]=set('load');go(s,{k:'load',c:0});t('load one more',E.top(s).k==='jopen');go(s,{k:'load',c:0});t('on any Ship',s.slots[1].ship.load.length===2&&E.top(s).k==='move');
  [s,p]=set('gruit');g=p.grain;go(s,{k:'load',c:0});go(s,{k:'brew',b:'gruit'});t('a free Gruit',p.grain===g&&p.cellar.some(c=>c.b==='gruit'));
  [s,p]=set('grain',(s,p)=>{p.line=['granary','cold','kiln'];});g=p.grain;go(s,{k:'load',c:0});t('no empty site: the bonus once, no tile',p.grain===g+3&&p.jopAt===null);}

group('the pilot reaches a Ship');
{let s=table(3),p=s.players[0];s.recs.keut=1;p.aboard=1;s.slots[5].ship=ship('riga',2,[{p:0,b:'gruit',d:1}]);go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});
  t('2 grain a cask, no taphouse',p.grain===5&&!p.off.rostock&&p.aboard===0);t('and no recipe',p.recipes.length===2&&s.recs.keut===1);t('its die is back',E.dice(p)===4&&!p.land.length);
  s=table(3);s.slots[5].ship=ship('riga',2);const d=s.deck.length;go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});t('an empty one goes under the stack, and the track stands still',!s.slots[5].ship&&s.deck.length===d+1&&s.deck[0].line==='riga'&&s.full===0);
  s=table(3);s.slots[4].ship=ship('riga',2);go(s,{k:'move',to:'cellar'});go(s,{k:'cellar'});t('safe at the pilot’s own slot',!!s.slots[4].ship);}

group('leading a line');
{const open=(s,a)=>{const p=s.players[a];p.grain=9;p.land=[{t:'rostock',w:2,d:3}];p.at='build';s.stacks.riga=[];s.q=[{k:'act',p:a}];go(s,{k:'open',t:'rostock'});};
  const s=table(3);s.players[0].off={rostock:2};open(s,0);t('first to 3',s.tokens.riga===0&&E.score(s,0).leads===3);s.players[1].off={rostock:2};open(s,1);t('a tie changes nothing',s.tokens.riga===0);s.players[1].off={rostock:2,danzig:1};open(s,1);t('more takes it',s.tokens.riga===1);}

group('what undo may not pass');
{const shown=(f,m)=>{const s=table(3),p=s.players[0];p.grain=p.hops=9;p.at='harbor';f(s,p);s.ev=[];go(s,m);return s.ev.some(e=>e.k==='reveal');},act=s=>s.q=[{k:'act',p:0}],line=s=>LN.find(l=>!s.slots.some(x=>x.ship&&x.ship.line===l));
  const top=(s,l)=>{const i=s.deck.findIndex(x=>x.line===l);s.deck.push(s.deck.splice(i,1)[0]);};
  t('a face-up Ship is replaced by a hidden one',shown(s=>{act(s);const l=line(s);top(s,l);s.show[0]=s.deck.pop();},{k:'ship',src:0}));
  t('the top of the stack',shown(s=>{act(s);top(s,line(s));},{k:'ship',src:'deck'}));
  t('not the charter',!shown(act,{k:'ship',src:'bergen'}));
  t('a draw at Build',shown((s,p)=>{p.at='build';p.off.rostock=1;act(s);},{k:'draw',l:'riga'}));
  t('not a draw of the face-up tile alone',!shown((s,p)=>{p.at='build';p.off.rostock=1;s.stacks.riga=s.stacks.riga.slice(-1);act(s);},{k:'draw',l:'riga'}));
  t('the next tile, once one is raised',shown((s,p)=>{s.q=[{k:'take',p:0,line:'riga',n:2}];},{k:'raise',at:'home'}));
  t('not brewing',!shown((s,p)=>{p.at='brew';act(s);},{k:'brew',b:'gruit'}));
  t('nor the good of a slot',!shown(s=>{s.q=[{k:'slot',p:0}];},{k:'grain'}));}

group('building effects');
{const s=table(3),p=s.players[0];p.grain=5;s.q=[{k:'line',p:0,b:'granary2'}];go(s,{k:'use'});t('a line building at home: 1 hop more',p.grain===6&&p.hops===2);p.cellar=[{b:'gruit',d:1}];s.slots[6].ship=ship('riga',2);s.q=[{k:'tileA',p:0,b:'weigh2'}];go(s,{k:'load'});t('also when it loads',p.hops===3);
  for(const [q,side] of [['line','home'],['tileA','wharf']]){const z=table(3),w=z.players[0];z.q=[{k:q,p:0,b:'cold2'}];t('no die to increase: the hop may still be taken, '+side,can(z,{k:'hop'})&&!can(z,{k:'up'}));go(z,{k:'hop'});t('and it is 1 hop',w.hops===2);
    const y=table(3),v=y.players[0];v.cellar=[{b:'gruit',d:1}];y.q=[{k:q,p:0,b:'tavern2'}];go(y,{k:'hop'});t('the hop without serving a cask, '+side,v.hops===2&&v.cellar.length===1);y.q=[{k:q,p:0,b:'tavern'}];t('a basic one has no hop to take',!can(y,{k:'hop'}));}
  {const z=table(3),w=z.players[0];w.grain=0;w.at='cellar';z.slots[3].tile='cold2';z.q=[{k:'slot',p:0}];t('the slot may be used for the hop alone',can(z,{k:'tile',s:3}));}
  t('a brick one for each basic one, 1 point more',Object.keys(TILES).length===24);}
{const use=(k,f,m)=>{const s=table(3),p=s.players[0];p.grain=5;p.hops=5;f&&f(s,p);s.q=[{k:'tileA',p:0,b:k}];go(s,m||{k:'use'});return [s,p];};
  const is=(k,g,h,f,m)=>{const [,p]=use(k,f,m);t(k+' '+g+' '+h,p.grain===5+g&&p.hops===5+h);};
  is('hopyard',0,2);is('chandlery',-1,2);is('granary',3,0);is('guild',1,1);is('exchange',-2,2,null,{to:'hops'});is('exchange',2,-2,null,{to:'grain'});is('tavern',2,2,(s,p)=>p.cellar=[{b:'gruit',d:1}]);
  let [s,p]=use('kiln');t('Malt kiln',p.cellar[0].b==='gruit'&&p.grain===5);[s,p]=use('pilothouse');t('Pilot house',s.pilot===5);
  [s,p]=use('racking',(s,p)=>p.cellar=[{b:'bock',d:3},{b:'keut',d:1}],{c:0,to:1});t('Racking house',p.cellar[0].d===2&&p.cellar[1].d===3);
  [s,p]=use('racking',(s,p)=>p.cellar=[{b:'bock',d:3},{b:'hopped',d:2}],{c:0,to:1});t('past ready too',p.cellar[1].d===4);
  [s,p]=use('weigh',(s,p)=>{p.cellar=[{b:'gruit',d:1}];s.slots[6].ship=ship('riga',2);},{k:'load'});t('Weigh house: any Ship',s.slots[6].ship.load.length===1);
  [s,p]=use('shipyard',null,{src:'riga'});t('Shipyard',s.charterOut&&E.top(s).k==='dock');
  s=table(3);p=s.players[0];p.grain=5;s.q=[{k:'line',p:0,b:'guild'}];go(s,{k:'use',to:'hops'});t('Guild house at home',p.grain===5&&p.hops===2&&p.recipes.length===2);}

group('end and score');
{const s=table(2);s.round=75;done(go(s,{k:'move',to:'brew'}));done(go(s,{k:'move',to:'brew'}));t('only the Ship track ends the game, not a number of rounds',!s.over&&s.round===76);}
for(const ch of [0,1]){const s=table(3),p=s.players[0],r=s.round;s.full=DIALS.track[3]-1;s.slots[1].ship=Object.assign(ship('bergen',2,[{p:0,b:'gruit',d:1}]),{ch});p.aboard=1;p.cellar=[{b:'hopped',d:2}];
  go(s,{k:'move',to:'harbor'});go(s,{k:'skip'});const m=E.legal(s).find(x=>x.k==='load');t((ch?'a charter':'a Ship')+' that sails full fills the track',!!m&&(go(s,m),s.ending&&!s.over&&s.full===DIALS.track[3]&&s.lastRound===r+1));
  for(let i=0;i<200&&!s.over;i++)go(s,E.legal(s).find(x=>x.k==='skip')||E.legal(s)[0]);t('the round is finished and one more played, equal turns',s.over&&s.round===r+1&&s.players[0].turns===2&&s.players.every(x=>x.turns===2));}
{
  const z=table(3),p=z.players[0];p.off={kampen:2,bruges:1,london:1,ribe:1};z.slots[0].tile='hopyard2';z.slots[1].tile='tavern2';z.slots[2].tile='granary';p.land=[{t:'ribe',w:1,d:2}];const r=E.score(z,0);t('taphouses '+r.offices+' and lines '+r.lines+', a waiting die nothing',r.offices===6&&r.lines===16&&r.total===22);
  z.players[1].off={danzig:11};z.players[1].grain=0;t('ties go to more taphouses',E.ranking(z)[0].id===1);}

group('the guided opening');
{const L=require('../learn.js'),s=L.deal(E,['#000','#111']);let broke='',ask='';const took=[];
  L.STEPS.forEach((x,i)=>{if(x.read||broke)return;const o=E.legal(s).filter(m=>L.fits(m,x.m));if(x.m.k==='learn'){ask=BEERS[x.m.b].g+'/'+BEERS[x.m.b].h+' of '+E.top(s).p;}
    if(o.length!==1||E.actor(s)!==x.p){broke='step '+i+', '+x.t;return;}E.apply(s,o[0]);L.after(s);if(ask&&x.m.k!=='learn'){took.push(ask+' '+s.players[x.p].grain+'/'+s.players[x.p].hops);ask='';}});
  t('every step is one legal move'+(broke&&': '+broke),!broke);
  t('a step says one short thing',L.STEPS.every(x=>x.read||(x.x||'').replace(/<[^>]*>/g,'').length<=80));
  t('the recipes taken can be paid for by the end of the turn: '+took.join(', '),took.join()==='2/0 of 0 4/2');
  const [a,b]=s.players,n={};s.slots.forEach(x=>{if(x.tile)n[x.tile]=(n[x.tile]||0)+1;});LN.forEach(l=>s.stacks[l].forEach(k=>n[k]=(n[k]||0)+1));a.line.concat(b.line).forEach(k=>n[k]=(n[k]||0)+1);
  t('no building more than twice',Object.keys(n).every(k=>n[k]<=(E.isLine(k)?1:2)));t('the stack is the right height',s.deck.length===7);
  t('it ends as its words say',E.actor(s)===0&&E.top(s).k==='move'&&s.full===2&&a.at==='brew'&&b.at==='cellar'&&!s.slots[7].ship&&s.slots[3].ship.line==='bergen'&&s.slots[3].ship.load.length===1&&[a,b].every(p=>p.off.rostock===1&&p.land.length===1&&p.land[0].t==='kampen')&&s.slots[6].tile==='granary2'&&a.line.join()==='cold,granary'&&b.line.join()==='kiln'&&a.recipes.join()==='gruit,hopped,gose'&&b.recipes.join()==='gruit,hopped');}

group('what is not possible says why');
{const W=require('../why.js'),sig=x=>x.map(String).join(':'),bad=[],kinds={};let n=0,shown=0;
  // every action a decision could hold, legal or not
  const all=(s,t,p)=>{const o=[],SP=D.SPACES,sl=i=>D.SLOTS[i].sp===p.at;
    if(t.k==='move')return SP.map(x=>['move',x]);
    if(t.k==='act'&&p.at==='brew')return [...new Set(p.recipes.concat('jopenbier',s.row))].filter(b=>b!=='jopenbier'||!p.jop).map(b=>['brew',b]);
    if(t.k==='act'&&p.at==='harbor')return s.show.map((x,i)=>['ship',i]).concat(s.deck.length?[['ship','deck']]:[],[['ship','charter']]);
    if(t.k==='act'&&p.at==='build'||t.k==='build')return [...new Set(p.land.map(a=>a.t))].map(x=>['open',x]).concat(LN.map(l=>['draw',l]),s.prestige.map(k=>['raise',k]));
    if(t.k==='slot')D.SLOTS.forEach((x,i)=>{if(!sl(i))return;o.push(['good',i]);if(s.slots[i].ship)o.push(['load',i]);});
    if(t.k==='recipe'||t.k==='buy'&&p.cellar.length===3&&p.grain>1&&p.hops)return s.row.map(b=>['learn',b]);
    if(t.k==='land')return D.LINES[s.sail.line].towns.map(x=>['land',x]);
    if(t.k==='take')new Set(s.stacks[t.line].slice(-t.n)).forEach(k=>o.push(['raise',k,'home'],['raise',k,'wharf']));
    return o;};
  const id=(m,t)=>{switch(m.k){case 'move':return [['move',m.to]];case 'brew':return [['brew',m.b]];case 'ship':return [['ship',LN.includes(m.src)?'charter':m.src]];case 'open':return m.t?[['open',m.t]]:[];case 'draw':return m.ls?m.ls.map(l=>['draw',l]):[['draw',m.l]];
    case 'raise':return [t.k==='take'?['raise',m.t,m.at==='home'?'home':'wharf']:['raise',m.t]];case 'grain':case 'hops':case 'tile':return t.k==='slot'?[['good',m.s]]:[];case 'load':return t.k==='slot'&&m.s!=null?[['load',m.s]]:[];case 'learn':return [['learn',m.b]];case 'land':return [['land',m.t]];}return [];};
  const look=s=>{const t=E.top(s),p=s.players[t.p],before=JSON.stringify(s.q),can=new Set([].concat(...E.legal(s).map(m=>id(m,t))).map(sig)),l=W.list(s),not=new Set([].concat(...l.map(x=>x.k==='buy'?s.row.map(b=>['learn',b]):id(x,t))).map(sig));n++;shown+=l.length;
    if(t.k==='move')D.SPACES.forEach(x=>{const w=x===p.at?'':W.space(s,x);if(w){const z=E.clone(s);E.apply(z,{k:'move',to:x});if(E.top(z).k==='act')bad.push('space '+x);}else if(x!==p.at&&x!=='cellar'){const z=E.clone(s);E.apply(z,{k:'move',to:x});if(E.top(z).k!=='act')bad.push('no word for space '+x);}});
    if(JSON.stringify(s.q)!==before)bad.push('it changed the table');
    all(s,t,p).map(sig).forEach(x=>{if(can.has(x)===not.has(x))bad.push(t.k+' '+p.at+' '+x+(can.has(x)?' both':' neither'));});
    l.forEach(x=>{kinds[x.k]=1;if(!/^[A-Z].*\.$/.test(x.why)||x.why.length>52||/undefined|NaN/.test(x.why))bad.push(t.k+' says '+x.why);});return l;};
  for(const np of [2,3,4])for(let g=0;g<8;g++){const s=E.newGame({players:seats(np),seed:60+g}),R={rng:g*31+np};if(g%2)s.players.forEach(p=>{p.grain=p.hops=25;p.recipes=p.recipes.concat(s.row);for(const x of ['kampen','ribe','rostock','luebeck']){p.off[x]=1;p.rows[x]=1;}});let k=0;
    while(!s.over&&k++<4000){if(s.phase==='play')look(s);const l=E.legal(s);s.ev=[];E.apply(s,l[E.rnd(R)*l.length|0]);for(const e of s.ev)if(e.k==='pass'&&!look(e.was).length)bad.push('passed over without a word: '+e.step+' '+JSON.stringify(E.top(e.was)));}}
  t('every action is possible or says why not, '+n+' decisions, '+shown+' reasons'+(bad.length?': '+bad.length+' wrong, '+[...new Set(bad)].slice(0,6).join(' | '):''),!bad.length&&shown>1000);
  const s=table(3),p=s.players[0];p.off.ribe=1;p.land=[{t:'ribe',w:1,d:2}];p.grain=9;s.stacks.bergen=[];s.q=[{k:'act',p:0}];p.at='build';s.ev=[];go(s,{k:'open',t:'ribe'});t('a town whose stack is empty says so',s.ev.some(e=>e.k==='nostack'&&e.line==='bergen'));}

group('one version, stated once');
{const fs=require('fs'),path=require('path'),rd=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8'),V=D.VERSION;
  t('RULES.md names the key',rd('RULES.md').includes('`'+V.key+'`'));t('DESIGN.md names the version and the key',rd('DESIGN.md').includes('|**'+V.n+' “'+V.nm+'”** — `play.html`, KEY `'+V.key+'`'));
  t('the homepage, the game and the rulebook print no number of their own',['index.html','play.html','rulebook.html'].every(f=>!/\bv10\.\d|hanse-v1\d/.test(rd(f))));t('the homepage reads it',/MBD\.VERSION/.test(rd('index.html')));}

group('the icon glossary');
{const fs=require('fs'),path=require('path'),at=f=>path.join(__dirname,'..',f),I=require('../icons.js'),by={};I.ALL.forEach(i=>by[i.id]=i);
  const files=fs.readdirSync(at('art/icons')).filter(f=>/\.png$/.test(f)).map(f=>f.slice(0,-4)),extra=I.ALL.filter(i=>!i.drawn&&!files.includes(i.id)).map(i=>i.id),gone=files.filter(f=>!by[f]||by[f].drawn);
  t('every icon file is in icons.js'+(gone.length?': '+gone:''),!gone.length);t('and every line has its file'+(extra.length?': '+extra:''),!extra.length);t('no label twice',Object.keys(by).length===I.ALL.length);
  const map=new Function('return '+fs.readFileSync(at('components.js'),'utf8').match(/const ICON_ART=(\{[^}]*\})/)[1])(),miss=[];
  const cut=Object.values(map).filter(n=>!fs.existsSync(at('art/ui/'+n+'.webp')));t('every icon has its trimmed copy in art/ui'+(cut.length?': '+cut+' (run art/tools/trim.py)':''),!cut.length);
  const called=(f,re)=>[...fs.readFileSync(at(f),'utf8').matchAll(re)].map(m=>m[1]);
  const need=(k,ids)=>new Set(ids).forEach(i=>{if(!by[i]||!by[i].on.includes(k))miss.push(I.PAGES[k]+' '+i);}),file=n=>map[n]||'line-'+n;
  need('a',called('play.html',/(?:LU|stp|row)\('([a-z0-9-]+[a-z0-9])'/g).map(file));
  need('p',called('print.html',/LU\('([a-z0-9-]+[a-z0-9])'/g).filter(n=>!['image','download','folder-down'].includes(n)).map(file));
  {const A=D.AID,of=x=>[x.ic].concat((x.rows||[]).concat(x.path||[],x.table?x.table.rows:[]).map(r=>r[0])),app=A.front.concat(A.back);
    need('p',[].concat(...app.concat(A.key).map(of)).map(file));need('a',[].concat(...app.map(x=>of(x).slice(1))).map(file));
    t('the aid says its lines in whole sentences',app.concat(A.key).every(x=>(x.rows||[]).every(r=>/[.]$/.test(r[2])))&&A.box.every(l=>/[.]$/.test(l)));}
  need('r',called('rulebook.html',/art\/icons\/([a-z0-9-]+)\.png/g));
  t('every icon a page calls says so'+(miss.length?': '+miss.join(', '):''),!miss.length);
  const A=require('../actions.js'),said=fs.readFileSync(at('icons.html'),'utf8').match(/SAID=\{(.*?)\}/)[1],acts=A.BASIC.reduce((o,g)=>o.concat(g.of),[]).concat(A.COMPLEX),ids=acts.map(a=>a.id),lost=[],pic=w=>{if(!by[w])lost.push(w);};
  A.ITEMS.forEach(i=>[].concat(i[0]).forEach(pic));A.CHECK.forEach(g=>g.of.forEach(f=>f[0].forEach(pic)));
  acts.forEach(a=>{if(a.icon)pic(a.icon);[a.show].concat((a.steps||[]).map(x=>x[0])).filter(Boolean).forEach(l=>l.split(' ').forEach(w=>/^([+−\d].*|>|<>|\/)$/.test(w)||pic(w)));
    (a.steps||[]).forEach(x=>(x[1].match(/\{(\w+)\}/g)||[]).forEach(r=>ids.includes(r.slice(1,-1))&&said.includes(r.slice(1,-1)+':')||lost.push(r)));});
  t('the actions name only icons and actions that exist'+(lost.length?': '+lost:''),!lost.length&&new Set(ids).size===ids.length);}

group('the price on a button is what the move takes');
{let n=0;const bad=[],seen={};for(const np of [2,3,4])for(let g=0;g<10;g++){const s=E.newGame({players:seats(np),seed:400+g}),R={rng:g*13+np};let k=0;
    while(!s.over&&k++<4000){const l=E.legal(s);for(const m of l){const pid=E.top(s).p,p=s.players[pid],step=E.top(s).k,c=E.price(s,m)||[0,0],z=E.clone(s);z.ev=[];E.apply(z,m);const q=z.players[pid];
        // what came in, as the log of the move tells it; whatever else changed was paid
        let gi=0,hi=0;for(const e of z.ev)if(e.k==='gain'&&e.p===pid){gi+=e.g;hi+=e.h;}if(m.k==='hops')hi+=DIALS.hopsSlot;if(m.k==='use'&&(TILES[m.t].base||m.t)==='exchange'){if(m.to==='hops')hi+=2;else gi+=2;}
        const paid=[p.grain+gi-q.grain,p.hops+hi-q.hops];n++;if(c[0]||c[1])seen[m.k]=1;if(paid[0]!==c[0]||paid[1]!==c[1])bad.push(step+' '+m.k+' says '+c+', takes '+paid);}
      E.apply(s,l[E.rnd(R)*l.length|0]);}}
  t(n+' moves cost what they say ('+Object.keys(seen).join(', ')+')'+(bad.length?': '+[...new Set(bad)].slice(0,6).join(' | '):''),!bad.length&&['brew','open','raise','again','hops','learn','use'].every(x=>seen[x]));}

group('the line under the icons of a building');
{const bad=[];for(const k in TILES){const b=TILES[k].base||k,x=D.SAYS[b];(x&&x.length===4?x:['']).forEach(l=>{if(!l||l.length>38||!l.endsWith('.'))bad.push(b+': '+l);});}
  for(const k in D.PRESTIGE){const l=D.SAYS[k];if(!l||l.length>38||!l.endsWith('.'))bad.push(k+': '+l);}
  t('every building says what it does in one short line'+(bad.length?' ('+bad.join(' | ')+')':''),!bad.length);}

group('what happened says why');
{const B=require('../because.js'),bad=[],kinds={};let n=0;
  const look=(s,ev)=>{for(const e of ev)for(const q of s.players){if(!B.touches(s,e,q.id))continue;const x=B.explain(s,e,q.id);n++;kinds[e.k+(e.why?':'+e.why:'')+(e.p===q.id||e.k==='ending'?'':' of a rival')]=1;
    if(!x.length||x.length>3||x.some(y=>!/^[A-Z0-9].*[.”]$/.test(y[1])||y[1].length>150||/undefined|NaN|null|  /.test(y[1])))bad.push(e.k+' '+(e.why||'')+' '+JSON.stringify(x));}};
  for(const np of [2,3,4])for(let g=0;g<30;g++){const s=E.newGame({players:seats(np),seed:400+g}),R={rng:g*19+np};if(g%2)s.players.forEach(p=>{p.grain=p.hops=25;p.recipes=p.recipes.concat(s.row,'bock');for(const x of ['kampen','ribe','rostock','luebeck']){p.off[x]=1;p.rows[x]=1;}});
    look(s,s.ev);let k=0;while(!s.over&&k++<4000){const l=E.legal(s).filter((m,i,a)=>m.k!=='skip'||a.length<2||E.rnd(R)<.15);s.ev=[];E.apply(s,l[E.rnd(R)*l.length|0]);look(s,s.ev);}}
  t('everything that touches a player has its reason, '+n+' lines of '+Object.keys(kinds).length+' kinds'+(bad.length?': '+bad.length+' wrong, '+[...new Set(bad)].slice(0,6).join(' | '):''),!bad.length&&n>3000);
  const miss=['land','back','gain:early','gain:cargo','gain:trade','gain:keut','gain:gose','gain:quay','gain:jopen','gain:bergen','gain:slot','gain','buy','brew','age','up','learn','norecipe','nostack','office','again','lead','lead of a rival','raise','raise of a rival','draw','feast','flip','jopstar','start','ending'].filter(k=>!kinds[k]);
  t('and every kind came up'+(miss.length?', not '+miss.join(', '):''),!miss.length);
  // a taphouse in Ribe, its building on the second home site, and the recipe that brings
  const s=table(3),p=s.players[0],say=k=>B.explain(s,s.log.find(e=>e.k===k&&e.p===0),0).map(x=>x[1]).join(' ');s.log=[];const play=m=>{s.ev=[];go(s,m);s.log.push(...s.ev);};
  p.line=['racking'];p.land=[{t:'ribe',w:0,d:1}];p.grain=5;p.hops=1;s.stacks.bergen=['weigh','guild'];play({k:'move',to:'build'});play({k:'open',t:'ribe'});play({k:'raise',t:'guild',at:'home'});play({k:'learn',b:'broyhan'});
  t('a town’s building at home: the taphouse in Ribe, and the price of the site',/^You paid 2 grain to open a taphouse in Ribe, and the reward for that is a building\. Your second home site costs 2 grain and 1 hop/.test(say('raise')));
  t('a recipe: the taphouse, then the building on the second site',say('learn')==='You paid 2 grain to open a taphouse in Ribe, and the reward for that is a building. You raised the Guild house on your second home site, and a building there brings a recipe.');
  const was=JSON.stringify(E.score(s,0)),z=E.clone(s);z.ev=null;t('the causes change nothing in the game',JSON.stringify(E.legal(z))===JSON.stringify(E.legal(s))&&JSON.stringify(E.score(z,0))===was);}

group('whole games, random moves');
{let n=0,ended=0,inv=0,rival=0;for(const np of [2,3,4])for(let g=0;g<15;g++){const s=E.newGame({players:seats(np),seed:900+g});s.ev=null;let k=0;const R={rng:g*77+np};
    while(!s.over&&k++<6000){const l=E.legal(s);if(!l.length)break;if(s.phase==='play'&&E.actor(s)!==s.turn&&E.top(s).k!=='land')rival++;if(!!s.sail!==(E.top(s).k==='land')||s.sail&&l.length<2)inv++;E.apply(s,l[E.rnd(R)*l.length|0]);
      if(s.players.some(p=>new Set(p.recipes).size!==p.recipes.length))inv++;
      for(const p of s.players){let ab=0;s.slots.forEach(x=>x.ship&&x.ship.load.forEach(c=>{if(c.p===p.id)ab++;}));if(s.sail)s.sail.load.forEach((c,i)=>{if(i>=s.sail.at&&c.p===p.id)ab++;});if(ab!==p.aboard||p.cellar.length>3||ab+p.cellar.length>6||p.grain<0||p.hops<0||p.cellar.some(c=>c.d<1||c.d>DIALS.topDie))inv++;}
      if(E.docked(s)>DIALS.portRoom[np])inv++;if(s.row.length!==4||LN.some(l=>s.stacks[l].some(k=>E.isLine(k)&&TILES[k].line!==l)))inv++;for(const t in D.TOWNS)D.SPOTS[D.TOWNS[t].kind].forEach((cap,r)=>{let c=0;s.players.forEach(p=>{if((p.rows[t]||0)>>r&1)c++;});s.players.forEach(p=>p.land.forEach(l=>{if(l.t===t&&l.w===r)c++;}));if(c>cap)inv++;});
      for(const b of s.row){let c=s.recs[b];s.players.forEach(p=>{if(p.recipes.includes(b))c++;});if(c>DIALS.recipeCopies(np)||c<1)inv++;}}
    n++;if(s.over)ended++;}
  t(ended+' of '+n+' ended',ended===n);t('nobody decides on a rival’s turn but for a die that lands',rival===0);t('dice, goods, port, lines and recipe counts hold ('+inv+' broken)',inv===0);}
console.log('\n'+(bad?bad+' FAILED, ':'')+ok+' passed');process.exit(bad?1:0);
