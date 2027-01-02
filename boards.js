// Brew, the merchant brewers of the Hanse — THE BOARDS. The one board and the four player boards, drawn in inches from
// geom.js and rules-data.js. play.html and print.html both draw with this file, so the table and the kit are the same board.
// The painting is one picture in two sizes: art/board/board.webp for the screen (200 dpi, cut to the board) and
// board-print.webp for the print kit (300 dpi, .12 in of spare all round). Replace both together and nothing else changes.
(function(){
'use strict';
const g=GEOM,D=MBD,{DIALS,LINES,TOWNS,AGES,SPOTS,SLOTS,SLOT_NO,SPACE_NM,LN,PRESTIGE}=D,C=HC.lineC,A='art/board/',PAINTING=A+(window.BOARD_PAINTING||'board.webp');
const cost=(c,s)=>(c[0]?ic('grain-'+c[0],s):'')+(c[1]?ic('hops-'+c[1],s):'');   // what a player pays: the number is on the icon
const ic=(n,s,st)=>'<img class="ai" alt="" src="art/icons/'+n+'.png" style="width:'+s+'in;height:'+s+'in;'+(st||'')+'">';
const box=(r,html,cls,st,at)=>'<div class="i '+(cls||'')+(at?at.c:'')+'" style="left:'+r[0].toFixed(3)+'in;top:'+r[1].toFixed(3)+'in;width:'+r[2]+'in;height:'+r[3]+'in;'+(st||'')+'"'+(at?at.a:'')+'>'+html+'</div>';
const MAN='<svg viewBox="0 0 13 15"><path d="M6.5 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM1 15c0-5 2-8 5.5-8S12 10 12 15z" fill="#fff4d8"/></svg>';
const STEP='<svg viewBox="0 0 9 10" style="width:.13in;height:.15in;margin:0 .02in 0 .05in"><path d="M1 0l7 5-7 5z" fill="#ffe08a"/></svg>';
const WHO=(w,h)=>MAN.replace('<svg','<svg style="width:'+w+'in;height:'+h+'in;margin-left:.03in;vertical-align:-.015in"');
// a player's worker, standing: one painted wooden figure a seat
const worker=i=>'<img class="wkr" alt="" src="'+A+'worker-'+(i+1)+'.webp">';
const MOVE=t=>'<svg viewBox="0 0 54 34" style="width:.54in;height:.34in;display:block;transform:rotate('+t+'deg)"><path d="M2 17L18 3V12H36V3L52 17L36 31V22H18V31Z" fill="#ffe08a" stroke="#2b1a0c" stroke-width="3" stroke-linejoin="round"/></svg>',DOWN='<svg viewBox="0 0 26 15" width="100%" height="100%"><path d="M1 1H25L13 14Z" fill="#e8c87a" stroke="#1b110a" stroke-width="2"/></svg>';   // a worker may step here, turned t degrees · for that you get
const none=()=>({c:'',a:''});
// the name motion.js knows a piece or a place by, beside what it does when it is clicked
const nm=k=>' data-mv="'+k+'"',tag=(at,k)=>({c:at?at.c:'',a:(at?at.a:'')+nm(k)});
// a taphouse: a small wooden house in its player's color, plain wood for any other color
const PAINT=['#7c2128','#274b5c','#4a6b3a','#b8860b'];
const house=c=>'<img class="of" alt="" src="'+(PAINT.includes(c)?A+'taphouse-'+(PAINT.indexOf(c)+1)+'.webp':'art/icons/taphouse.png')+'">';
const seat='<svg class="hs" viewBox="0 0 20 20"><path d="M1 19.5V8.6L10 .5l9 8.1v10.9z" fill="#f6ecd2" opacity=".72"/></svg>';
const turned=(html,w,h,t)=>'<div class="turn" style="width:'+w+'in;height:'+h+'in;transform:translate(-50%,-50%) rotate('+t+'deg)">'+html+'</div>';
const SPACE_LOOK={brew:['scene-brewhouse','station-brew'],harbor:['scene-harbor','station-harbor'],build:['building-workshop','build'],cellar:['scene-cellar','station-cellar']};
const FAR=t=>TOWNS[t].kind==='far';
// where a town's panel lies: narrower for a middle town
function panel(t){const v=g.towns[t],P=v.panel,n=SPOTS[TOWNS[t].kind],w=!FAR(t)&&Math.max(...n)===3?g.TWmid:g.TW,h=FAR(t)?g.CH:g.TH;
  return [P[0]+(v.port[0]>P[0]+g.TW/2?g.TW-w:0),P[1],w,h];}

// ---- the one board. L is the live table, or nothing for the printed board:
//   at(kind,value) the class and attributes of a place · pawns(space) the seats there · slot(i) {tile,ship,pilot,wait} · rows(town) what stands in
//   each row [[{c,die}]]: a taphouse or a die · token(line) · stack(line) {tile,n} · feast, the tiles left · hop, the price now · track, {n,of}: the Ships that sailed full, of how many
//   b: the print bleed; the paint then runs that far past the outline and through the notches, and nothing is clipped
function mainBoard(L,b){b=b||0;
  const at=L&&L.at||none;let H='';const put=(...x)=>{H+=box(...x);};
  // the painting and the sea lanes
  const X=b?.12:0;let sv='<image href="'+PAINTING+'" x="'+-X+'" y="'+-X+'" width="'+(28+2*X)+'" height="'+(16+2*X)+'" preserveAspectRatio="none"/>';
  LN.forEach(l=>{const p=g.routes[l].join(''),q='<path d="'+p+'" fill="none" stroke-linecap="round" stroke="';
    sv+=q+'#dcc79a" stroke-opacity=".5" stroke-width=".3"/>'+q+'#14323c" stroke-opacity=".82" stroke-width=".25"/>'+q+C(l)+'" stroke-width=".13"/>'+q+'#fff" stroke-opacity=".5" stroke-width=".025"/>';});
  for(const t in g.towns){const v=g.towns[t].port;sv+='<circle cx="'+v[0]+'" cy="'+v[1]+'" r=".2" fill="#f3e9d2" stroke="#2b2018" stroke-width=".05"/><circle cx="'+v[0]+'" cy="'+v[1]+'" r=".1" fill="'+C(D.lineOf[t])+'"/>';}
  H+='<svg class="paint" viewBox="'+-b+' '+-b+' '+(28+2*b)+' '+(16+2*b)+'" style="left:'+-b+'in;top:'+-b+'in;width:'+(28+2*b)+'in;height:'+(16+2*b)+'in">'+sv+'</svg>';
  // the wharf: four spaces, and one ribbon a space that reads: use a building in one of its two slots / load
  for(const k in g.spaces){const r=g.spaces[k],R=k==='harbor'||k==='cellar',low=k==='build'||k==='cellar',G=at('space',k);
    // the ribbon's end of the space is darkened under the ribbon and the icon beside it; the icon stands in the middle of what the ribbon leaves open, and the name is in the corner across
    put(r,'<img class="s" alt="" src="art/'+SPACE_LOOK[k][0]+'.png"><i class="gr"></i>'+ic(SPACE_LOOK[k][1],1.14,'position:absolute;'+(low?'bottom':'top')+':.17in;'+(R?'right':'left')+':.98in;filter:drop-shadow(0 .03in .06in #0009)')+'<b>'+SPACE_NM[k]+'</b>','sp '+(R?'il':'ir')+(low?' up':''),'',G);
    put(r,'','fb','border-width:.115in;border-image:url('+A+'frame-wide.webp) 58 / .115in stretch');
    const w=.52,h=w*2.952,x=R?r[0]+2.5-w-.2:r[0]+.2,y=low?r[1]+2.5-h+.09:r[1]-.09,z=.52;
    put([x,y,w,h],'<img alt="" src="'+A+'ribbon.webp" style="position:absolute;inset:0;width:100%;height:100%;'+(low?'transform:rotate(180deg)':'')+'"><i style="position:absolute;left:.01in;right:.015in;height:.2in;'+(low?'bottom:0;transform:rotate(180deg)':'top:0')+';background:linear-gradient(#2b1a0ce0,#4a321a80 28%,#fff6 52%,#fff0);border-radius:.03in"></i>'
      +['use-building','bonus-load'].map((n,i)=>ic(n,z,'position:absolute;left:'+(w/2-z/2)+'in;top:'+(h*[[.27,.71],[.3,.73]][+low][i]-z/2)+'in')).join(''),'','z-index:3;pointer-events:none;filter:drop-shadow(.02in .035in .04in #000b)');
    if(k==='build')put([r[0]+1.26,r[1]+.76,.94,.4],cost(DIALS.wharfCost,.42),'bp');   // what a building on the Wharf costs, under the name
    const ps=L&&L.pawns?L.pawns(k):[];ps.forEach((c,i)=>{const [px,py]=[[.17,1.6],[.63,1.6],k==='build'?[.95,1.5]:[.98,1.18],k==='build'?[.4,1.2]:[1.5,1.18]][i],w=.66,h=.73;   // beside the name and under the icon; at Build, clear of the cost
      put([r[0]+(R?2.5-px-w:px),r[1]+(low?2.5-py-h:py),w,h],worker(c),'','z-index:'+(i>1?5:6)+';pointer-events:none',tag(0,'w'+c));});}
  // the eight slots, each with its quay for a Ship and its place for the pilot
  g.slots.forEach((s,i)=>{const x=L&&L.slot?L.slot(i):{},w=.07,a=s.ship,b=s.rect,Gs=at('dock',i),Gt=at('plot',i);
    put([a[0]-w,a[1]-w,a[2]+2*w,a[3]+2*w],x.ship?'':ic('ship',.6,'opacity:.4'),'dk','',x.ship?null:Gs);
    put([b[0]-w,b[1]-w,b[2]+2*w,b[3]+2*w],'','','background:#1b110a80;border-radius:.1in');
    if(x.ship)put(a,turned(x.ship,2.5,3,s.turn),'pc','',tag(Gs,'dock'+i));
    put(b,turned(x.tile?PRESTIGE[x.tile]?HC.prestigeTile(x.tile):HC.buildingTile(x.tile,'A'):HC.goodSeat(SLOTS[i].good),2.5,1.32,s.turn),x.tile?'pc':'pc0','',tag(Gt,'plot'+i));
    if(!x.tile)put([b[0]+.05,b[1]+.05,.3,.3],SLOT_NO(i),'sn','pointer-events:none');
    const p=s.pilot;put([p[0]-.31,p[1]-.31,.62,.62],x.pilot?'<span class="pilot">'+ic('pilot',.5)+'</span>':x.wait?'<b>'+x.wait+'</b>':ic('sent-off',.4,'opacity:.9'),'pl'+(x.wait&&!x.pilot?' w':''),x.pilot?'z-index:7':'',tag(at('pilot',i),'pl'+i));});
  put(g.title,'<img alt="Brew, the merchant brewers of the Hanse" src="art/logo.webp" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 .02in .05in #000b)">');
  // the feast table
  const T=g.table;put(T,'<img alt="" src="'+A+'feast-table.webp" style="width:100%;height:100%;display:block;border-radius:.06in">','','filter:drop-shadow(0 .04in .07in #000a)',at('feast'));
  put(T,'','fb','border-width:.13in;border-image:url('+A+'frame-wide.webp) 58 / .13in stretch');
  DIALS.feast.forEach((n,i)=>{const [x,y]=g.feast[i],r=g.feastR,on=L&&L.feast&&L.feast.includes(n);
    put([x-r,y-r,2*r,2*r],on?feastTile(n):'<span class="fn off">'+ic('star-'+n,.5)+'</span>','','pointer-events:none',tag(0,'feast'+n));});
  // the hop price: three harbours filling up, a price under each
  // the Ship track on the jetty: the first bay says what it counts, each player count starts on its own space, and every game ends on the last
  {const [X,Y,W,Q]=g.track,N=Math.max(...Object.values(DIALS.track)),bw=W/(N+2),by=i=>X+bw*i,mark=L&&L.track?N-L.track.of+Math.min(L.track.n,L.track.of):-1;
   put(g.track,'','','',at('track'));put([by(0),Y,bw,Q],ic('sail',.5)+ic('move-ship',.5),'cn','pointer-events:none;filter:drop-shadow(0 .03in .04in #000c)');
   for(let i=0;i<=N;i++){const who=Object.keys(DIALS.track).find(k=>N-DIALS.track[k]===i),t=i===N?'End':who?who+MAN:'';
    if(t&&i!==mark)put([by(i+1)+.05,Y+.08,bw-.1,.68],t,'bay','pointer-events:none');
    if(i===mark)put([by(i+1),Y,bw,Q],ic('ship-piece',.84),'cn','pointer-events:none;filter:drop-shadow(0 .03in .04in #000c)',tag(0,'track'));}}
  {const [X,Y,W,Q]=g.hopkey,cell=(u,v,w,h,c,cls)=>put([X+u*W,Y+v*Q,w*W,h*Q],c,'hk '+(cls||''),'pointer-events:none');
   put(g.hopkey,'<img alt="" src="'+A+'hop-price.webp" style="width:100%;height:100%;display:block;border-radius:.05in">','','filter:drop-shadow(0 .04in .07in #000a)',at('hop'));
   cell(.075,.09,.44,.14,HC.iconLine(D.SLOT_SHOW.hops,.36));
   [1,2,3].forEach((n,i)=>{const u=[.078,.369,.66][i];cell(u,.71,.263,.19,ic('grain-'+n,.56),L&&L.hop===n?'now':'');
     if(n>2)put([X+(u+.263)*W-.58,Y+.655*Q-.23,.58,.25],Object.keys(DIALS.portRoom).filter(p=>DIALS.portRoom[p]>=n).join('–')+WHO(.13,.15),'hs2');});}   // a port that holds fewer never gets here
  // the towns: a row of taphouse spaces for each age it asks
  for(const t in g.towns){const l=D.lineOf[t],k=TOWNS[t].kind,F=FAR(t),R=panel(t),nar=R[2]<2.3,rows=L&&L.rows?L.rows(t):[],n=SPOTS[k];
    const row=(a,i)=>'<div class="row">'+ic('die-'+a,.34)+Array.from({length:n[i]},(_,j)=>{const o=(rows[i]||[])[j];return '<span class="st">'+seat+(o?(o.die?'<div class="die4" style="background:'+o.c+'">'+o.die+'</div>':house(o.c)).replace(/^<\w+/,'$&'+(o.p==null?'':nm('sp-'+t+'-'+i+'-'+o.p))):'')+'</span>';}).join('')+'</div>';
    const tk=F&&L&&L.token?L.token(l):null;
    // under the name, what opening a taphouse here costs and brings; at the corner, what the town itself is worth
    const T=TOWNS[t],bar='<div class="bar">'+cost(T.cost,.5)+STEP+ic(T.gift==='recipe'?'learn':'building',.42)+'</div>',
      worth=F?ic('star-'+DIALS.farPts,.5):k==='middle'?ic('star-plus'+(DIALS.midPts-DIALS.officePts),.44):'';
    put(R,'<div class="win" style="background-image:url('+A+'city-'+t+'.webp)"></div><img class="fr" alt="" src="'+A+'frame-'+(nar?'narrow':'wide')+'.webp"><i class="tint"></i><i class="tint"></i>'
      +'<div class="nm">'+(F?ic('kontor-'+l,.29):'')+T.nm+'</div>'+bar+(worth?'<span class="key">'+worth+'</span>':'')
      +(F?'<div class="pw"><div class="row"><span class="ask">'+ic('die-'+AGES.far[0],.36)+ic('hall',.4)+'</span>'+row(AGES.far[0],0).replace(/^<div class="row"><img[^>]*>|<\/div>$/g,'')+'</div><span class="seat"'+(L?nm('tok-'+l):'')+(L&&L.token?at('token',l).a:'')+(tk?' style="box-shadow:0 0 0 .05in '+tk+',0 0 0 .07in #fff"':'')+'>'+(L&&!tk?HC.lineToken(l):ic('kontor-'+l,.5))+'</span></div>'
        :'<div class="rows">'+AGES[k].map(row).join('')+'</div>'),'ot'+(F?' fc':''),'--c:'+C(l),at('town',t));}
  put([g.hamburg[0]-.6,g.hamburg[1]-.6,1.2,1.2],'Hamburg','hh');
  // the oak beams: how a Ship, a prestige building and a recipe are gained
  const put2=(x,y,z,h)=>put([x-z/2,y-z/2,z,z],h,'cn','filter:drop-shadow(0 .02in .03in #000a)'),tri=(x,y)=>put([x-.13,y-.075,.26,.15],DOWN),
    tx=(x,y,w,t,s)=>put([x-w/2,y-.2,w,.4],t,'tx','font-size:'+s+'in'),plate=(x,y,h)=>put([x-.46,y,.92,h],'','','border-radius:.12in;'+(x<5?'background:#10303cc4;box-shadow:inset 0 .03in .07in #0009':'background:#1d120ab8;box-shadow:inset 0 .03in .07in #000c,0 .015in 0 #c49a6a55')),xl=.525,xr=28-.525;
  plate(xl,.1,1.4);put2(xl,.38,.52,ic('station-harbor',.52));tri(xl,.74);put2(xl-.17,1.12,.56,ic('ship',.56));put2(xl+.21,1.12,.44,ic('goods',.44));
{const x=11.38;put2(x,.4,.56,ic('build',.56));tri(x,.77);put2(x,1.12,.6,ic('hall',.6));}
  {const y=g.icons.recipe[1];plate(xr,y,1.72);put([xr-.37,y+.12,.74,.61],'<svg viewBox="0 -.45 4.46 3.65" style="width:.74in;height:.61in;display:block"><path d="'+HOUSES[0].out+'" fill="#e8d6ac"/></svg>');put2(xr+.1,y+.33,.38,ic('building',.38));tri(xr,y+.88);put2(xr,y+1.3,.66,ic('learn',.7));}
  put([g.notch.prestige[4][0],.405,2.66,.3],'4'+WHO(.17,.2),'tx','font:small-caps bold .2in/.3in Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif');
  // the building stacks, face up beside their line
  for(const l in g.stacks){const r=g.stacks[l],x=L&&L.stack?L.stack(l):{};put(r,ic('kontor-'+l,.5)+LINES[l].nm,'bx','background:'+C(l));
    if(x.tile)put([r[0]+g.gap,r[1]+g.gap,2.5,1.32],HC.buildingTile(x.tile,'A')+(x.n>1?'<span class="cnt up">×'+x.n+'</span>':''),'pc'+(x.n>1?' pile':''),'',tag(at('stack',l),'stk-'+l));}
  const clip=g.outline.replace(/A[^A-Z]*|[\d.]+/g,m=>m[0]==='A'?'A'+m.slice(1).trim().split(/\s+/).map((v,i)=>i>1&&i<5?v:(v*96).toFixed(1)).join(' '):(m*96).toFixed(1));
  return '<div class="mb"><div class="mbin" style="'+(b?'overflow:visible':'clip-path:path(\''+clip+'\')')+'">'+H+'</div></div>';
}
// ---- what sits in the notches round the board: ships(i) for the four stacks at the left, prestige, recipes, and jopen, the Jopenbier tiles above it; each {html,at,n}. sail {html,say,c}: a full Ship on its way, floating over the Wharf while its dice land, what the player has to do and their color
const STAGE={x:2.36,y:1.14,w:32.02,h:17.24};
function table(L){
  let H='';const cnt=n=>n>1?'<span class="cnt">×'+n+'</span>':'',one=(r,x,k)=>{if(x)H+=box([r[0]+STAGE.x,r[1]+STAGE.y,r[2],r[3]],x.html+cnt(x.n),'pc'+(x.n>1?' pile':''),'',tag(x.at,k));};
  g.shipStacks.forEach((r,i)=>one(r,L.ships[i],'nship'+i));g.prestige.forEach((r,i)=>one(r,L.prestige[i],'npr'+i));g.recipes.forEach((r,i)=>one(r,L.recipes[i],'nrec'+i));g.jopen.forEach((r,i)=>one(r,(L.jopen||[])[i],'njo'+i));
  // a Ship just taken, until it is docked: it waits over the middle of the Wharf
  if(L.held){const s=g.spaces.harbor,c=g.spaces.build;H+=box([(s[0]+c[0]+c[2])/2-1.25+STAGE.x,(s[1]+s[3]+c[1])/2-1.5+STAGE.y,2.5,3],L.held,'pc','z-index:8;pointer-events:none;filter:drop-shadow(0 .12in .14in #000a)',tag(0,'held'));}
  if(L.sail){const b=g.spaces.brew,c=g.spaces.cellar,w=c[0]+c[2]-b[0],h=c[1]+c[3]-b[1];
    H+=box([b[0]+STAGE.x,b[1]+STAGE.y,w,h],'<i class="shade"></i><div class="hull">'+L.sail.html+'</div><div class="calls"><span style="background:'+L.sail.c+'">'+L.sail.say+'</span></div>','sailing');}
  return '<div class="mbstage" style="width:'+STAGE.w+'in;height:'+STAGE.h+'in"><div style="position:absolute;left:'+STAGE.x+'in;top:'+STAGE.y+'in;filter:drop-shadow(0 .05in .1in #0007)">'+mainBoard(L)+'</div><div class="mbo">'+H+'</div></div>';}
function feastTile(n){return '<div class="platter"><img alt="" src="'+A+'feast-'+n+'.webp"><span class="fn">'+ic('star-'+n,.5)+'</span></div>';}

// ==== THE PLAYER BOARD: the gabled street, 11 in wide. Two layers of card: the top one is cut away wherever a piece sits.
const T=2.66,q=2/25.4,NX=8.6,ND=1.5,PH=4.72,TOP=-.45,CK=[.3,3.08,5.86],SITE=[1.5,4.46,7.42],
  rr=(x,y,w,h,r)=>'M'+(x+r)+' '+y+'h'+(w-2*r)+'a'+r+' '+r+' 0 0 1 '+r+' '+r+'v'+(h-2*r)+'a'+r+' '+r+' 0 0 1 '+-r+' '+r+'h'+-(w-2*r)+'a'+r+' '+r+' 0 0 1 '+-r+' '+-r+'v'+-(h-2*r)+'a'+r+' '+r+' 0 0 1 '+r+' '+-r+'Z';
const DX=Array.from({length:DIALS.dice},(_,i)=>2.205-DIALS.dice*.31+.035+i*.62);   // one seat a die, centred left of the taphouses
const PB={W:11,H:PH,top:TOP,step:.75,build:SITE.map(x=>[x+q,1.7-q-1.32]),cost:SITE.map(x=>[x+T/2,1.375]),age:[.75,1.62],pilot:[10.52,1.19],end:10.08,cask:CK.map(x=>[x+q,3.76]),
  dice:DX.map(x=>[x,2.33]),off:[4.3,2.22,2.85,.8],grain:[7.35,2.22,1.6,.8],hops:[9.12,2.22,1.55,.8],card:NX+q,
  bar:1.7-2*q-1.32,   // the top of the color bar: a whole building lies on it, 2 mm of air above and below
  wells:CK.map(x=>'M'+x+' 4.75V3.68C'+x+' 3.2 '+(x+.75)+' 3.17 '+(x+1.28)+' 3.17S'+(x+2.56)+' 3.2 '+(x+2.56)+' 3.68V4.75Z')
    .concat(DX.map(x=>rr(x,2.33,.55,.55,.09)),[[4.3,2.22,2.85,.8],[7.35,2.22,1.6,.8],[9.12,2.22,1.55,.8]].map(r=>rr(...r,.2)),['M'+NX+' 5V'+(PH-ND+.08)+'a.08 .08 0 0 1 .08 -.08h1.85a.08 .08 0 0 1 .08 .08V5Z'])};
const HOUSES=[
 {k:'a',nm:'Lübeck',end:'V.65H10.245V.395H10.39V.13H10.7V.395H10.845V.65H11',front:'M0 .95H.157V.6H.331V.25H.488V-.1H.61V-.4H.89V-.1H1.012V.25H1.169V.6H1.343V.95H1.5V1.7',post:(x,w)=>'V1.02H'+(x+.07)+'V.8H'+(x+w-.07)+'V1.02H'+(x+w)},
 {k:'c',nm:'Bruges',end:'V.26H10.275V.43H10.445V.26H10.64V.43H10.815V.26H11',front:'M0 -.35H.262V-.12H.488V-.35H.872V-.12H1.012V-.35H1.5V1.7',post:(x,w)=>'V.82H'+(x+.09)+'V.96H'+(x+w-.09)+'V.82H'+(x+w)},
 {k:'b',nm:'Brunswick',end:'V.98L10.51 .15Q10.585 .05 10.67 .15L11 .74',front:'M0 1C.262 .72 .48 .2 .663 -.32Q.75 -.5 .837 -.32C1.02 .2 1.238 .72 1.5 1V1.7',post:(x,w)=>'V1.05C'+x+' .72 '+(x+w)+' .72 '+(x+w)+' 1.05'},
 {k:'d',nm:'Bergen',end:'V.78L10.565 -.23Q10.597 -.29 10.629 -.23L11 .54',front:'M0 1.12L.209 .78V.42L.698 -.36Q.75 -.44 .802 -.36L1.291 .42V.78L1.5 1.12V1.7',post:(x,w)=>'V1.12L'+(x+w/2-.05)+' .76Q'+(x+w/2)+' .71 '+(x+w/2+.05)+' .76L'+(x+w)+' 1.12'}];
const FOOT='V4.6a.12 .12 0 0 1 -.12 .12H.12a.12 .12 0 0 1 -.12 -.12Z';
HOUSES.forEach(v=>{v.out=v.front+[[4.16,.3],[7.12,.3]].map(([x,w])=>'H'+x+v.post(x,w)+'V1.7').join('')+'H'+PB.end+v.end+FOOT;
  // the plain card below: one straight bar behind the three home sites, from the house front to the tower
  v.low=v.front.replace(/V1\.7$/,'V'+(PB.bar+.08)+'a.08 .08 0 0 1 .08 -.08H'+PB.end)+v.end+FOOT;});
const notch='<rect x="'+NX+'" y="'+(PH-ND)+'" width="2.01" height="3" fill="#000"/>';
// one of its two layers, as cut: 'lo' the plain card under the wells, 'hi' the painted one with the wells cut through
// where the knife goes round each of the two layers
const cut=(i,which)=>which==='lo'?HOUSES[i].low+'M'+NX+' '+PH+'V'+(PH-ND)+'h2.01V'+PH:HOUSES[i].out+PB.wells.join('').replace('M'+NX+' 5','M'+NX+' '+PH).replace(/V5Z$/,'V'+PH);
// b: the print bleed in inches; the ink then runs that far past every cut, and the painting comes from its own file with the bleed on it
function layer(i,which,pc,b){const v=HOUSES[i],id='pb'+i+which+(b?'b':''),out=b?' stroke="#fff" stroke-width="'+2*b+'" stroke-linejoin="round"':'';
  return '<svg width="1152" height="547.2" viewBox="-.5 -.6 12 5.7" style="display:block"><defs><mask id="'+id+'" maskUnits="userSpaceOnUse" x="-1" y="-1" width="13" height="8"><path d="'+(b?cut(i,which).split('M')[1].replace(/^/,'M'):which==='lo'?v.low:v.out)+'" fill="#fff"'+out+'/>'
    +(which==='lo'?b?'':notch:PB.wells.map(p=>'<path d="'+p+'" fill="#000"'+out+'/>').join(''))+'</mask></defs><g mask="url(#'+id+')">'
    +(which==='lo'?'<rect x="-1" y="-1" width="13" height="8" style="fill:color-mix(in srgb,'+pc+' 72%,#000)"/>':b?'<image href="'+A+'player-'+v.k+'-bleed.webp" x="-.1" y="'+(TOP-.1)+'" width="11.2" height="'+(PH-TOP+.2)+'" preserveAspectRatio="none"/>':'<image href="'+A+'player-'+v.k+'.webp" x="0" y="'+TOP+'" width="11" height="'+(PH-TOP)+'" preserveAspectRatio="none"/>')+'</g></svg>';}
// what each layer prints: Age 2 and the pilot on top; below, the home sites' costs and a ghost of each piece in its well
function prints(which){let H='';const p=(x,y,h,st)=>H+='<div class="i" style="left:'+x+'in;top:'+y+'in;'+(st||'')+'">'+h+'</div>';
  if(which!=='lo'){p(PB.age[0]-.47,PB.age[1]-.47,ic('station-age-2',.94),'z-index:4;filter:drop-shadow(0 .03in .05in #000a)');
    // the line ends in the turret on the right: the pilot steps, so many slots for so many players
    p(PB.pilot[0]-.4,PB.pilot[1]-.4,ic('move-pilot',.8),'z-index:4;filter:drop-shadow(0 .03in .05in #000a)');
    p(PB.pilot[0]-.4,PB.pilot[1]+.41,'<div class="pst">'+Object.entries(Object.entries(DIALS.pilotSteps).reduce((o,[n,k])=>((o[k]=o[k]||[]).push(n),o),{})).reverse().map(([k,n])=>'<span>'+n[0]+(n[1]?'–'+n[n.length-1]:'')+MAN+'</span><b>'+k+'</b>').join('')+'</div>','z-index:4');
    [SITE[0]-.03,SITE[1]-.15,SITE[2]-.15,PB.end-.02].forEach(x=>p(x-.09,1.83,'<svg viewBox="0 0 9 10" style="width:.18in;height:.2in;display:block"><path d="M1.5 1l6 4-6 4z" fill="#ffe08a" stroke="#2b1a0c" stroke-width="1.2" stroke-linejoin="round"/></svg>','z-index:4'));}
  // what a home site costs and the recipe it earns: on the bar, along its foot, so a waiting Jopenbier tile leaves it in sight and a building covers it
  if(which!=='hi')PB.cost.forEach(([x,y],i)=>{const c=DIALS.siteCost[i];if(c[0]||c[1])p(x,y,'<div class="cost2" style="padding:0;background:none">'+cost(c,.44)+STEP+ic('learn',.44)+'</div>','z-index:3');});
  if(which!=='hi'){const [x,y]=PB.cask[DIALS.cellar-1],c=DIALS.cellarRecipe;   // above the last cask, so the price shows with the beer in place: the step of the cellar line before the pilot
    p(x+1.2,y-.2,'<div class="cost2" style="font-size:.26in;gap:.04in;padding:0;background:none">'+ic('grain',.38)+c[0]+'&nbsp;'+ic('hops',.38)+c[1]+STEP+ic('learn',.46)+'</div>','z-index:5');
    PB.cask.forEach(([x,y])=>p(x+.86,y+.22,ic('cask',.56),'z-index:3;opacity:.45'));PB.dice.forEach(d=>p(d[0]+.09,d[1]+.09,ic('die-1',.37),'z-index:3;opacity:.3'));
    p(PB.off[0]+PB.off[2]/2-.18,PB.off[1]+PB.off[3]/2-.18,house('#fbf1d6'),'z-index:3;opacity:.3');[[PB.grain,'grain'],[PB.hops,'hops']].forEach(([r,n])=>p(r[0]+r[2]/2-.25,r[1]+r[3]/2-.25,ic(n,.5),'z-index:3;opacity:.5'));}
  return H;}
// the board with its pieces. d {i,c} the seat and its colour. L: sites[3], casks[3], dice, offices, grain, hops, cards[] and at(kind,value)
function playerBoard(d,L){
  const pc=d.c,at=L&&L.at||none,Sh='filter:drop-shadow(0 .03in .04in #0009);';let H='';
  const me=k=>tag(0,'p'+d.i+k),cards=L&&L.cards||[],hgt=Math.max(PH,PH-ND+.11+PB.step*cards.length)+.15;
  const put=(x,y,w,h,html,st,cls,a)=>H+=box([x,y,w,h],html,cls,st,a);
  for(let n=cards.length-1;n>=0;n--)put(PB.card,PH-ND+.11+PB.step*(n+1)-2.55,1.85,2.55,HC.recipeCard(cards[n]),'z-index:0;'+Sh,'pc3',me('rec-'+cards[n]));   // each slides under the one above, its foot showing
  H+='<div class="i" style="left:-.5in;top:-.6in;z-index:1;filter:drop-shadow(0 .05in .07in #0009)">'+layer(d.i,'lo',pc)+'</div><div class="i" style="left:-.5in;top:-.6in;z-index:2;pointer-events:none;filter:drop-shadow(0 .015in 0 #e4d3ac) drop-shadow(0 .05in .05in #000c)">'+layer(d.i,'hi',pc)+'</div>'+prints();
  if(L){
    // the strip of each recipe that shows is what a hand reaches for
    cards.forEach((c,n)=>{put(PB.card,PH-ND+.11+PB.step*n,1.85,PB.step,'','z-index:5','hot',at('beer',c));});
    PB.build.forEach(([x,y],i)=>{const k=L.sites[i],G=at(k?'homeTile':'site',k||i);if(!k&&L.jopen&&i===L.sites.length)put(x+.05,PB.bar-.07,2.4,1,HC.jopenBack(L.jopen),'z-index:3;'+Sh,'pc2',tag(at('jopenTile',L.jopen),'p'+d.i+'jt'));if(k||G.a)put(x,y,2.5,1.32,k?(PRESTIGE[k]?HC.prestigeTile(k,'B'):HC.buildingTile(k,'B')):'','z-index:4;'+(k?Sh:''),k?'pc2':'hot',tag(G,'p'+d.i+'site'+i));});
    PB.cask.forEach(([x,y],i)=>{const c=L.casks[i];if(c)put(x,y,2.4,1,cask(c.b,c.d,pc,c.b==='jopenbier'?L.jop:null),'z-index:4;'+Sh,'pc2',tag(at('cask',i),'p'+d.i+'cask'+i));});
    for(let i=0;i<L.dice;i++)put(PB.dice[i][0]+.04,PB.dice[i][1]+.04,.47,.47,'<div class="die4" style="background:'+pc+'">1</div>','z-index:4','',me('die'+i));
    const per=6;for(let i=0;i<Math.min(12,L.offices);i++)put(PB.off[0]+.12+(i%per)*.44,PB.off[1]+.02+Math.floor(i/per)*.38,.36,.36,house(pc),'z-index:4','',me('of'+i));
    [[PB.grain,'grain',L.grain],[PB.hops,'hops',L.hops]].forEach(([r,n,v])=>{const w=r[2]-.62,m=Math.min(v,8);for(let i=0;i<m;i++)put(r[0]+.06+(m>1?i*Math.min(.3,(w-.5)/(m-1)):0),r[1]+.12,.56,.56,ic(n,.56),'z-index:4;filter:drop-shadow(0 .02in .02in #000a)');
      put(r[0]+r[2]-.56,r[1]+.17,.48,.46,v,'z-index:5','num4',me(n));});
  }
  return {html:'<div class="pb4" style="width:11in;height:'+(hgt-TOP)+'in"><div style="position:absolute;left:0;top:'+-TOP+'in">'+H+'</div></div>',w:11,h:hgt-TOP,tail:Math.max(0,hgt-PH-.15)};}
// a beer tile with its die standing on the printed seat, or d=0 for the tile alone, its die ashore; j is which Jopenbier tile
function cask(b,d,pc,j){return '<div class="ck4"><div class="ck4in">'+HC.beerTile(b,j)+'</div>'+(d?'<div class="die4" style="position:absolute;left:.18in;top:.265in;background:'+pc+'">'+d+'</div>':'')+'</div>';}

const css=`
.mb,.mbstage,.pb4{position:relative;font-family:Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;color:#2b2018;line-height:normal;font-size:16px}.mb{width:28in;height:16in}.mbin{position:absolute;inset:0;overflow:hidden}.mb *,.mbstage *,.pb4 *{box-sizing:border-box}
.mb .paint{position:absolute;left:0;top:0;width:28in;height:16in}.mb .i,.mbo .i,.pb4 .i{position:absolute}.mb img.ai,.pb4 img.ai{object-fit:contain;vertical-align:0}
.mb .sp{border-radius:.05in;overflow:hidden;box-shadow:0 3px 10px #0006}.mb .sp img.s{width:100%;height:100%;object-fit:cover}.mb .sp .gr{position:absolute;inset:0;background:linear-gradient(#170d05e0,#170d0599 28%,#170d0500 58%)}.mb .sp.up .gr{transform:scaleY(-1)}.mb .sp b{position:absolute;bottom:.27in;font:.38in/1 "Pirata One",Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;color:#fff;text-shadow:0 0 .03in #000,0 .015in .07in #000,0 0 .14in #000a}.mb .sp.up b{bottom:auto;top:.27in}.mb .ir b{right:.3in}.mb .il b{left:.3in}
.mb .bp{display:flex;align-items:center;justify-content:center;gap:.03in;border-radius:.2in;background:#1a0f0bb8;text-shadow:0 0 .05in #000;color:#fff;font:bold .26in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;z-index:4;pointer-events:none}.mb .bp span{display:flex;align-items:center;gap:.03in}.mb .bp .ic{position:static;margin:0}.mb .ot .ask{display:flex;flex-direction:column;gap:.03in;margin-right:.02in}
.mb .fb{pointer-events:none;border-style:solid;border-color:transparent;z-index:2;border-radius:.05in}
.mb .turn{position:absolute;left:50%;top:50%}.mb .turn>*{border-style:none;outline:none}
.mb .dk{background:radial-gradient(closest-side,#06191f1c,#06191f00);border-radius:.12in;display:flex;align-items:center;justify-content:center}
.mb .pl{border-radius:50%;background:#e8c87a40;color:#ffe08a;display:flex;align-items:center;justify-content:center;z-index:4}.mb .pl.w{background:#1d120ab0}.mb .pl b{font:bold .3in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif}
.mb .pilot{width:.62in;height:.62in;border-radius:50%;background:#e8c87a;border:.045in solid #2b2018;box-shadow:0 .04in .08in #000a;display:flex;align-items:center;justify-content:center}
.wkr{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 .03in .03in #000b) drop-shadow(0 0 .015in #fff8)}
.mb .hh{border-radius:50%;background:radial-gradient(circle at 40% 30%,#4a3020,#1f130b);border:.05in solid #c9a45c;box-shadow:0 0 0 .02in #3a2412,inset 0 0 0 .02in #1b110a,0 .04in .09in #000a;color:#fff;font:.33in "Pirata One",Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;display:flex;align-items:center;justify-content:center}
.mb .bx{border-radius:.1in;display:flex;align-items:center;justify-content:center;gap:.08in;color:#f4ead0;font:small-caps bold .2in Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-align:center}
.mb .hk{display:flex;align-items:center;justify-content:center;gap:.05in;color:#2b2018;font:bold .28in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;border-radius:.05in}.mb .hk.now{box-shadow:0 0 0 .04in #d8a72a,0 0 .12in #ffe08a}.mb .hs2{background:#1d120ac0;color:#f3e9d2;border-radius:.05in;font:bold .16in/.23in Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-align:center;pointer-events:none}
.mb .bay{display:flex;align-items:center;justify-content:center;gap:.05in;color:#fff4d8;font:bold .36in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 .015in .03in #000,0 0 .05in #000c,0 0 .1in #0008}.mb .bay svg{width:.22in;height:.28in;filter:drop-shadow(0 .015in .03in #000)}
.mb .sn{display:flex;align-items:center;justify-content:center;z-index:2;color:#fff4d8;font:bold .2in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;background:#1b110ab0;border-radius:50%}.mb .cn{display:flex;align-items:center;justify-content:center}.mb .bay{display:flex;align-items:center;justify-content:center;gap:.05in;color:#fff4d8;font:bold .36in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 .015in .03in #000,0 0 .05in #000c,0 0 .1in #0008}.mb .bay svg{width:.22in;height:.28in;filter:drop-shadow(0 .015in .03in #000)}.mb .tx{color:#fff;font:bold .24in/.4in Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-align:center;text-shadow:0 0 3px #000,0 1px 3px #000}
.fn{position:absolute;left:0;right:0;bottom:.02in;text-align:center;line-height:0}.fn.off{opacity:.6;bottom:.18in}
.platter{position:relative;width:.86in;height:.86in}.platter>img{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 .02in .03in #000b)}
.mb .of,.pb4 .of{width:.33in;height:.33in;position:relative;filter:drop-shadow(0 .015in .02in #0009);display:block}.mb .st .die4,.mb .st .of{z-index:1}.pb4 .of{width:.36in;height:.36in}
.mb .ot{border-radius:.05in;filter:drop-shadow(0 .035in .06in #0009)}.mb .ot>*{position:absolute}.mb .ot .win{left:5%;right:5%;top:5%;height:29%;background:#efe5cd 50% 45%/cover no-repeat}.mb .ot.fc .win{height:36%}.mb .ot .fr{inset:0;width:100%;height:100%;display:block}.mb .ot .tint{left:4.6%;right:4.6%;top:32%;bottom:5%;background:var(--c);mix-blend-mode:color;opacity:.6}.mb .ot .tint+.tint{mix-blend-mode:multiply;opacity:.42}
.mb .ot .nm{left:50%;top:-.07in;transform:translateX(-50%);height:.33in;padding:0 .16in;border-radius:.05in;background:linear-gradient(#fff3,#0000 45%,#0003),var(--c);box-shadow:0 0 0 .018in #c9a45c,0 0 0 .03in #3a2412,0 .03in .05in #000a;color:#fff;font:.235in/.32in "Pirata One",Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;letter-spacing:.014in;display:flex;align-items:center;gap:.06in;white-space:nowrap}
.mb .ot.fc .tint{top:40%}.mb .ot .bar{left:.13in;right:.13in;top:.3in;height:.54in;display:flex;align-items:center;justify-content:center;gap:.04in;background:linear-gradient(#1a0f0b00,#1a0f0bd0 28%,#1a0f0bd0 82%,#1a0f0b30);color:#fff;font:bold .29in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 .01in .03in #000}.mb .ot.fc .bar{top:.34in}.mb .ot .bar svg{margin:0 .05in}.mb .ot .rows{left:0;right:0;top:34.5%;bottom:5.5%;display:flex;flex-direction:column;justify-content:space-evenly}.mb .ot .row{display:flex;align-items:center;padding:0 0 0 .14in}.mb .ot .row>img{margin:-.03in .02in -.03in -.03in;filter:drop-shadow(0 .01in .02in #0008)}.mb .ot .st{width:.495in;height:.485in;margin-left:.01in;display:flex;align-items:center;justify-content:center;position:relative}.mb .ot .hs{position:absolute;inset:0;width:100%;height:100%}
.mb .ot .key{right:-.1in;top:-.16in;z-index:3;display:flex;filter:drop-shadow(0 .01in .03in #000)}.mb .ot .pw{left:.14in;top:42%;bottom:6%;right:.06in;display:flex;align-items:center;gap:.03in}.mb .ot .pw .row{padding:0}
.mb .seat{flex:none;margin-left:auto;width:1.14in;height:.94in;border-radius:.18in;background:#1d120a66;box-shadow:inset 0 .02in .06in #0009;display:flex;flex-direction:column;align-items:center;justify-content:center;font:bold .26in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;color:#fff}.mb .seat>span{display:flex;align-items:center;gap:.04in}
.mb .pc,.mbo .pc{border-radius:.08in}.mb .pc>.btile,.mb .pc>.turn>*,.mbo .pc>*:first-child{box-shadow:0 .04in .1in #0008}.mbo .pc>.rco{box-shadow:0 .03in .08in #0009}
.pile::before{content:'';position:absolute;inset:.05in -.05in -.05in .05in;border-radius:.08in;background:#cdb98d;box-shadow:0 0 0 1px #7d6a45,0 .04in .08in #0008}.pile>*{position:relative}.mbo .pile>.cnt,.mb .pile>.cnt,.cnt{position:absolute;right:-.12in;bottom:-.14in;z-index:6;background:#2b2018;color:#f3e9d2;border:.02in solid #e8c87a;border-radius:.2in;padding:.02in .1in;font:bold .22in/1.1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif}
.sailing{z-index:20}.sailing .shade{position:absolute;inset:-.3in;border-radius:.3in;background:#0c1c24b0}
.sailing .hull{position:absolute;left:50%;top:0;width:2.5in;height:3in;transform-origin:50% 0;transform:translateX(-50%) scale(1.5);filter:drop-shadow(0 .09in .1in #000c);animation:afloat 3.2s ease-in-out infinite}
.sailing .calls{position:absolute;left:-.2in;right:-.2in;top:4.66in;text-align:center;font-weight:bold;font-size:.27in;line-height:.4in;color:#fff}.sailing .calls span{display:inline-block;padding:.03in .2in;border-radius:.3in;box-shadow:0 0 0 .02in #fff8}
@keyframes afloat{50%{transform:translateX(-50%) translateY(-.05in) scale(1.5) rotate(.5deg)}}@media(prefers-reduced-motion:reduce){.sailing .hull{animation:none}}
.die4{width:.47in;height:.47in;border-radius:.07in;color:#fff;font:bold .3in/.47in Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-align:center;box-shadow:inset 0 0 0 .015in #fff5,0 .03in .05in #0008}
.pb4 .pst{width:.8in;display:grid;grid-template-columns:auto auto;justify-content:center;column-gap:.09in;row-gap:.03in;align-items:center;color:#fff;font:bold .19in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;background:#1d120ab0;border-radius:.12in;padding:.05in .05in}.pb4 .pst span{font-size:.15in;color:#fff4d8;text-align:right;white-space:nowrap}.pb4 .pst svg{width:.11in;height:.13in;margin-left:.02in;vertical-align:-.01in}.pb4 .cost2{display:flex;gap:.06in;align-items:center;color:#fff;font:bold .24in Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 0 .05in #000,0 0 .03in #000;transform:translate(-50%,-50%);background:#1d120a99;border-radius:.2in;padding:0 .14in 0 .08in;white-space:nowrap}
.mb .pile>.cnt.up,.cnt.up{right:auto;bottom:auto;left:1.02in;top:-.13in}
.pb4 .num4{display:flex;align-items:center;justify-content:center;color:#fff;font:bold .36in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 0 .05in #000,0 0 .03in #000}.pb4 .hot{border-radius:.08in}
.ck4{position:relative;width:2.4in;height:1in}.ck4in{position:relative;z-index:0;width:2.4in;height:1in}
`;
if(typeof document!=='undefined'){const s=document.createElement('style');s.id='boards-css';s.textContent=css;document.head.appendChild(s);}
window.BRD={MARKS:{player:MAN,then:STEP,move:MOVE(0),down:DOWN,seat},cut,worker,OUTLINE:g.outline,mainBoard,table,playerBoard,layer,prints,cask,house,feastTile,panel,STAGE,PB,HOUSES,PAINTING};
})();
