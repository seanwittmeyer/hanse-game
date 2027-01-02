// Brew, the merchant brewers of the Hanse — the shared CARD COMPONENT LIBRARY.
// Single source of the printed card faces: data + generators + card CSS, used by BOTH
// print.html (the print kit) and play.html (the app mirrors the kit). Faces are the
// canon — edit a card HERE, never per-page. Everything lives in one IIFE and is exposed as
// window.HC; the card CSS injects itself at load (scoped so it cannot restyle a host page).
//
// KEEP THIS FILE CLEAN AND LIGHT: style/art commentary — prompts, briefs, treatment recipes — lives in
// STYLE.md and art/PROMPTS.md (the icon accounting: art/ICONS.md), never here. A comment here marks a
// PLACEHOLDER awaiting replacement; when the placeholder is filled, the comment comes out.
(function(){
'use strict';
// ICON_ART maps a lucide name (or a virtual name) to art/icons/<file>.png; LU emits the art
// <img> when mapped, else the lucide <i>; LUX forces raw lucide. The icon accounting: art/ICONS.md.
const ICON_ART={coins:'goods',grain:'grain',hops:'hops',dices:'quality-die',
  'dice-1':'die-1','dice-2':'die-2','dice-3':'die-3','dice-4':'die-4','dice-5':'die-5','dice-6':'die-6',
  star:'star',check:'ready',beer:'cask',sailboat:'ship',landmark:'kontor','building-2':'building',
  wrench:'specialist','scroll-text':'recipe','map-pin':'presence',search:'build','package-plus':'bonus-load',
  'flask-conical':'station-brew',hourglass:'station-age',store:'open-taphouse',ship:'station-harbor',
  anchor:'wharf',hammer:'build',contract:'contract','age-3':'station-age-3','kontor-bruges':'kontor-bruges',
  'kontor-london':'kontor-london','kontor-bergen':'kontor-bergen','kontor-novgorod':'kontor-novgorod','kontor-riga':'kontor-riga',kontor:'kontor',
  'quality-1':'quality-1','quality-2':'quality-2','quality-3':'quality-3','quality-4':'quality-4',
  'quality-5':'quality-5','quality-6':'quality-6','die-q':'die-q','grain-q':'grain-q',gruit:'gruit','use-building':'use-building',sail:'sail','age-1':'station-age-1','age-2':'station-age-2',cellar:'station-cellar',
  'goods-1':'goods-1','goods-2':'goods-2','goods-3':'goods-3','brew-top':'station-brew-top',
  bourse:'bourse','bourse-plus1':'bourse-plus1','bourse-plus2':'bourse-plus2','bourse-pm1':'bourse-pm1','bourse-pm2':'bourse-pm2','bourse-minus1':'bourse-minus1',
  'star-plus1':'star-plus1','star-plus2':'star-plus2','star-plus3':'star-plus3','star-plus4':'star-plus4',
  'star-minus1':'star-minus1','star-minus2':'star-minus2','star-minus3':'star-minus3',
  'star-1':'star-1','star-2':'star-2','star-3':'star-3','star-4':'star-4','star-5':'star-5','star-6':'star-6',
  'swap-dice':'swap-dice',taphouse:'taphouse',market:'open-taphouse','land-die':'land-die',
  'grain-1':'grain-1','grain-2':'grain-2','grain-3':'grain-3','grain-4':'grain-4','grain-5':'grain-5','grain-6':'grain-6','hops-1':'hops-1','hops-2':'hops-2','hops-3':'hops-3','star-9':'star-9','venture-build':'venture-build',redeal:'redeal',serve:'serve',feast:'feast',learn:'learn','move-worker':'move-worker','draw-building':'draw-building',truck:'cart',crown:'hall',
  compass:'chart',waves:'pilot','move-pilot':'move-pilot','ship-piece':'ship-piece','move-ship':'move-ship','sent-off':'sent-off','first-player':'first-player',closure:'closure',factor:'factor',post:'post',mail:'mail',
  'die-plus1':'die-plus1','die-plus2':'die-plus2','die-plus3':'die-plus3','die-minus1':'die-minus1'};
const LUX=(n,cls)=>'<i data-lucide="'+n+'"'+(cls?' class="'+cls+'"':' class="ic"')+'></i>';
const LU=(n,cls)=>ICON_ART[n]?'<img class="ai ic'+(cls?' '+cls:'')+'" src="art/icons/'+ICON_ART[n]+'.png" alt="">':LUX(n,cls);
const cost=(g,h)=>{let a=[];if(g)a.push('<span class="gc g">'+LU('grain')+g+'</span>');if(h)a.push('<span class="gc h">'+LU('hops')+h+'</span>');return a.join('');};
const QI='beer', VP='star';  // quality icon (a beer = the age at which it is ready) · victory-point icon
// every number and printed line comes from rules-data.js; this file only draws it
const F=(typeof window!=='undefined'&&window.MBD)||(typeof MBD!=='undefined'?MBD:null);

// ---- the colour of each beer ----
const BEER_LOOK={gruit:'#8a949c',hopped:'#c2922f',broyhan:'#b06a34',keut:'#9c5f2e',gose:'#a8873c',duckstein:'#7d5a36',zerbster:'#5d6b3a',mumme:'#caa12a',bock:'#7c2128',jopenbier:'#3f2b22'};
const STEP_NM={house:'house beer',town:'town beer',strong:'strong beer',master:'masterpiece'};
// ---- the trade lines: the crest colour, the port painting on its Ships ----
const LINE_LOOK={
  london:{art:'wharf-london.png'},bergen:{art:'wharf-bergen.png'},
  riga:{art:'wharf-bruges.png'},   // PLACEHOLDER painting (no Riga yet)
  novgorod:{art:'wharf-novgorod.png'}};
if(F)for(const l in LINE_LOOK)LINE_LOOK[l].c=F.LINES[l].c;
const lineC=l=>(LINE_LOOK[l]||{}).c||'#6f6253';
// ---- the painting of each building as it stands on the wharf. At home every tile shows a room of the brewhouse (art/room-<building>.webp). A line building has its own, the same house larger and at dusk (art/dusk-<its basic building>.webp) ----
const TILE_LOOK={hopyard:'building-hopyard.png',chandlery:'building-hopex.png',tavern:'building-festkeller.png',weigh:'building-weighhouse.png',pilothouse:'building-missionq.png',shipyard:'building-richberth.png',
  granary:'building-granary.png',exchange:'building-exchange.png',racking:'building-racking.png',kiln:'building-maltkiln.png',cold:'private-coldstore.png',guild:'building-hansediet.png'};
const PRESTIGE_LOOK={guildhall:'private-guildhall.png',counting:'private-kaufhaus.png',great:'venture-age-l2.png',overseas:'building-ch_bergen.png',quay:'private-shipping.png'};
const GOODS=[{ic:'wheat',nm:'Grain',c:'#9c7414',n:50},{ic:'sprout',nm:'Hops',c:'#5d7d34',n:40}];
const DIE=n=>'<span class="diech">'+LU('dice-'+n)+'</span>';

//==================================================================
// ART — piece face generators
//==================================================================
// ART_ON=false paints a faint hatch instead of the image. Prompts: art/PROMPTS.md.
const ART_ON=true, ART_DIR='art/';
// art rides an <img> (object-fit:cover) rather than a CSS background, so a PNG export rasterizes it sharp
function artLayer(file){return ART_ON
  ? '<div class="artbg scrim"><img class="artbg-img" src="'+ART_DIR+file+'" alt=""></div>'
  : '<div class="artbg ph" data-art="'+ART_DIR+file+'"></div>';}
// ---- a face in icons: what sets it off or what it costs, a gold arrow, what it does. The lines are `show`, `goal`, `a` and `b` in rules-data.js ----
const im=(n,s)=>'<img class="fi" alt="" src="art/'+(n.includes('/')?n:'icons/'+n+'.png')+'" style="width:'+s+'in;height:'+s+'in">';
// what a player pays: one icon for each good, with its number on the corner
const pay=(c,s)=>(c[0]?im('grain-'+c[0],s):'')+(c[1]?im('hops-'+c[1],s):'');
const svg=(w,h,s,body,cls)=>'<svg class="'+(cls||'fi')+'" viewBox="0 0 '+w+' '+h+'" style="width:'+(s*w/h).toFixed(3)+'in;height:'+s.toFixed(3)+'in">'+body+'</svg>';
const INK='" stroke="#2b1a0c" stroke-width="';
const rail=(a,b,y,c)=>'<path d="M'+a+' '+y+'H'+b+INK+'7" stroke-linecap="round"/><path d="M'+a+' '+y+'H'+b+'" stroke="'+c+'" stroke-width="3.8" stroke-linecap="round"/>';
const roof=(x,y)=>'<image href="art/icons/taphouse.png" x="'+(x-2.5)+'" y="'+(y-1)+'" width="21" height="21"/>';
const AR='<svg class="far" viewBox="0 0 10 12"><path d="M1.5 1L9 6 1.5 11z" fill="#ffe08a'+INK+'1"/></svg>';
// four taphouses on one line · one on each line · three towns of a line, with a taphouse in those of d
const row4=s=>svg(80,30,s,rail(4,75,25,'#fbf1d6')+[0,1,2,3].map(i=>roof(3+i*19,2)).join(''));
const rows4=s=>svg(92,30,s,F.LN.map((l,i)=>rail(6+i*23,16+i*23,25,lineC(l))+roof(3+i*23,2)).join(''));
const towns3=(s,d,skip)=>svg(70,32,s,(skip?'<path d="M14 9C24 -1 46 -1 56 9" fill="none" stroke="#ffe08a" stroke-width="3.6" stroke-dasharray="6 4"/>':'')+rail(8,62,26,'#fbf1d6')+[8,35,62].map((x,i)=>d.includes(i)?roof(x-8,7):'<circle cx="'+x+'" cy="26" r="5" fill="#8d7650'+INK+'1.6"/>').join(''));
const SWAP='<svg class="fsw" viewBox="0 0 54 34"><path d="M2 17L18 3V12H36V3L52 17L36 31V22H18V31Z" fill="#ffe08a'+INK+'3" stroke-linejoin="round"/></svg>';
const SIGN={'>':()=>AR,'<>':()=>SWAP,'/':()=>'<b class="fsl">/</b>','house-line':s=>row4(s*.95),'house-lines':s=>rows4(s*.95),'house-middle':s=>towns3(s*.95,[1]),'house-skip':s=>towns3(s*.95,[0,2],1),
  slot:s=>'<em>'+im('grain',s*.9)+'</em>'};
const iconLine=(t,s)=>t.split(' ').map(w=>SIGN[w]?SIGN[w](s):/^[+−\d]/.test(w)?'<b>'+w+'</b>':im(w,s)).join('');
const ringOf=r=>r?';box-shadow:inset 0 0 0 .055in '+r:'';
// EVERY BUILDING reads the same way: the name top left, what it asks top right, what it does bottom left, what it earns in the frame bottom right.
const bface=(o,ring)=>'<div class="btile" style="--c:'+o.c+ringOf(ring)+'">'+artLayer(o.art)+'<div class="bt-wash"></div>'
  +'<div class="bt-head'+(!o.asks?' wide':o.goal?' goal':'')+'">'+(o.crest?im(o.crest,.34):'')+'<span>'+o.nm+'</span></div>'+(o.asks?'<div class="bt-asks">'+o.asks+'</div>':'')
  +'<div class="bt-does">'+iconLine(o.does,o.does.length>22?.36:o.does.length>18?.44:.5)+'</div><div class="bt-say">'+o.say+'</div>'
  +'<div class="bt-pts">'+im('star-'+o.pts,.5)+'</div></div>';
// a BUILDING, 2.5×1.32in, two sides on one tile: A stands on the wharf for everyone, B joins its owner's cellar line and prints no cost,
// since the home site does. A line building has the name of its basic one and wears its trade line's colour and crest, which say the line; on the wharf it lifts that line's taphouses. Under its cost stand the taphouses it asks for; a basic one wears none of these.
function buildingTile(k,side,ring){const t=F.TILES[k],A=side!=='B',w=F.DIALS.wharfCost;
  return bface({c:t.line?lineC(t.line):'#2e2721',art:!A?'room-'+(t.base||k)+'.webp':t.base?'dusk-'+t.base+'.webp':TILE_LOOK[k],crest:t.line&&'kontor-'+t.line,nm:(F.TILES[t.base]||t).nm,asks:A&&pay(w,.32)+(t.base?'<div class="bt-need">'+im('taphouse-'+F.DIALS.lineNeed,.34)+'</div>':''),does:A?t.a:t.b||t.a,say:F.SAYS[t.base||k][(t.base?2:0)+(A?0:1)],
    pts:(A?F.DIALS.wharfPts:F.DIALS.homePts)+(t.base?F.DIALS.linePts:0)},ring);}
// a PRESTIGE BUILDING, 2.5×1.32in, two sides that differ only in the painting: the goal to meet stands where the others print their cost
function prestigeTile(k,side,ring){const t=F.PRESTIGE[k];
  return bface({c:'#4a3a6e',art:side==='B'?'room-'+k+'.webp':PRESTIGE_LOOK[k],crest:'hall',nm:t.nm,goal:1,asks:iconLine(t.goal,.26),does:t.show,say:F.SAYS[k],pts:F.DIALS.prestigePts},ring);}
// what an open wharf slot prints: the grain you gain, or the price and the hops you buy; a building raised there covers it
function goodSeat(good){return '<div class="gseat">'+iconLine(F.SLOT_SHOW[good],good==='grain'?.78:.67)+'</div>';}

// the BEER TILE (2.4×1in): the start age prints in the die seat, the numbered cask is the age at which it is ready,
// the trick sits at the foot. A Jopenbier tile j prints its own bonus
function beerTile(b,j){const B=F.BEERS[b],show=j?'bonus-load > '+F.JOPEN[j].show:B.show;
  return '<div class="ctile ctB" style="--c:'+BEER_LOOK[b]+'"><div class="ct-art"><img src="'+ART_DIR+'cask-'+b+'.png" alt=""></div>'
    +'<div class="ct-die">'+im('die-'+B.start,.46)+'</div><div class="ct-lines"><div>'+im('quality-'+B.max,.4)+'<span>'+B.nm+'</span></div>'
    +(show?'<div>'+iconLine(show,j&&F.JOPEN[j].show.length>10?.3:.42)+'</div>':'')+'</div></div>';}
// the other side of a Jopenbier tile: its bonus, and what a building raised over it earns
function jopenBack(j){const s=F.JOPEN[j].show;return '<div class="ctile ctB jback" style="--c:#1d120c"><div class="ct-art"><img src="'+ART_DIR+'board/jopen-back.webp" alt=""></div>'
    +'<div class="jb"><div>'+iconLine(s,s.length>10?.48:.6)+'</div><div>'+iconLine('building > feast',.28)+'</div></div></div>';}
// a RECIPE CARD (1.85×2.55in) in its carved frame, black oak and gold for a strong beer: the beer and its trick above; the name, the age at which it is ready, the cost
// and the start age at the foot, the strip that shows when cards are fanned
function recipeCard(b){const B=F.BEERS[b];
  return '<div class="rco" style="--c:'+BEER_LOOK[b]+'"><div class="win"><img src="'+ART_DIR+'cask-'+b+'.png" alt=""></div><img class="fr" src="'+ART_DIR+'board/frame-'+(B.step==='strong'?'strong':'recipe')+'.webp" alt="">'
  +(B.show?'<div class="tag">'+iconLine(B.show,.4)+'</div>':'')
  +'<div class="ft"><div class="nm">'+LU('quality-'+B.max,'q')+B.nm+'</div><div class="ln">'+'<span class="gc">'+pay([B.g,B.h],.35)+'</span>'
  +'<svg viewBox="0 0 10 12"><path d="M1 1L9 6L1 11z" fill="#8a6a3c"/></svg>'+LU('dice-'+B.start,'d')+'</div></div></div>';}

// the SHIP TILE (2.5×3in): the port painting under the line's colour, the cargo it brings top right,
// one 1in berth a cask, numbered in the order they fill from the bottom up; the top one is the last, and the Ship sails with it
const SHIP_H=()=>3;
const shipHead=(l,cargo)=>'<div class="st-head">'+im(l?'kontor-'+l:'kontor',.38)+'<span>'+(l?F.LINES[l].nm:'')+'</span><em>'+(cargo||'')+'</em></div>';
function shipTile(d){const ch=d.ch||!d.line;
  let rows='';for(let i=d.b;i>=1;i--)rows+='<div class="st-in"><div class="st-berth'+(i===d.b?' last':'')+'"><b class="st-n">'+i+'</b>'+im('cask',i===d.b?.46:.56)+(i===d.b?'<b>&amp;</b>'+im('sail',.5):'')+'</div></div>';
  return '<div class="stile" style="--c:'+(d.line?lineC(d.line):'#5d5346')+';height:'+SHIP_H()+'in">'+artLayer(ch?'ship-back.png':LINE_LOOK[d.line].art)+'<div class="st-wash"></div>'
    +shipHead(d.line,d.ch?'':iconLine((d.g?'grain-'+d.g:'')+(d.h?'hops-'+d.h:''),.48))+rows+'</div>';}
// a Ship's back: the line and nothing else
function shipBack(l){return '<div class="stile ship-back" style="--c:'+(l?lineC(l):'#33445a')+';height:'+SHIP_H()+'in">'
  +'<div class="artbg"><img class="artbg-img" src="'+ART_DIR+'ship-back.png" alt=""></div>'+(l?'<div class="st-wash"></div>'+shipHead(l):'')+'</div>';}
function tok(d){const art={wheat:'grain',sprout:'hops'}[d.ic];   // the big .7in goods tokens carry the grain/hops art
  return '<div class="tok" style="--c:'+d.c+'">'+(art?'<img class="ai" src="art/icons/'+art+'.png" alt="">':LU(d.ic))+'</div>';}
function disc(c,ic){return '<div class="disc" style="--c:'+c+'">'+LU(ic||'circle')+'</div>';}
function wtok(d){return '<div class="wtok" style="--c:'+d.c+'">'+LU(d.ic)+(d.nm?'<span>'+d.nm+'</span>':'')+'</div>';}
// a LINE TOKEN: what it asks and its points, then its power, over the line's crest; whoever leads the line holds it
function lineToken(l){const D=F.DIALS;return '<div class="kchit" style="--c:'+lineC(l)+'"><div class="kt-mark">'+im('kontor-'+l,.9)+'</div>'
  +'<div class="kt-lead">'+im('taphouse-'+D.leadAt,.42)+AR+im('star-'+D.leadPts,.42)+'</div><div class="kt-pow">'+iconLine(F.LINES[l].show,F.LINES[l].show.length>24?.28:.38)+'</div></div>';}
// the drawn signs, for the icon glossary
const SIGNS={'mark-one-line':row4(.38),'mark-all-lines':rows4(.38),'mark-middle':towns3(.38,[1]),'mark-skip':towns3(.38,[0,2],1)};
// the PILOT pawn
/* the first player marker: its size and its outline, in inches; the painting runs 2 mm past it */
const FIRST={w:1.472,h:1.73,path:'M0.635 1.728L0.543 1.728L0.442 1.721L0.308 1.705L0.234 1.689L0.134 1.659L0.06 1.621L0.017 1.588L0.005 1.568L-0.002 1.545L0.005 1.457L0.032 1.398L0.039 1.365L0.026 1.235L0.058 1.1L0.087 0.647L0.07 0.515L0.105 0.377L0.1 0.342L0.072 0.257L0.073 0.222L0.092 0.181L0.159 0.111L0.223 0.082L0.284 0.035L0.378 0.001L0.408 0L0.465 0.007L0.533 0.027L0.586 0.03L0.635 0.039L0.663 0.037L0.718 0.022L0.753 0.023L0.81 0.037L0.872 0.077L0.934 0.087L0.97 0.103L0.996 0.125L1.052 0.199L1.058 0.243L1.046 0.295L1.044 0.32L1.056 0.347L1.078 0.37L1.114 0.382L1.19 0.382L1.24 0.374L1.302 0.351L1.322 0.348L1.348 0.355L1.372 0.375L1.386 0.402L1.396 0.48L1.444 0.6L1.466 0.695L1.472 0.79L1.461 0.872L1.44 0.953L1.386 1.088L1.37 1.178L1.356 1.195L1.338 1.205L1.26 1.21L1.211 1.233L1.172 1.273L1.126 1.358L1.122 1.395L1.142 1.457L1.15 1.528L1.146 1.557L1.134 1.582L1.108 1.607L1.062 1.635L0.964 1.675L0.822 1.707ZM1.17 1.06L1.196 1.051L1.22 1.033L1.248 1.004L1.268 0.973L1.302 0.888L1.314 0.833L1.318 0.785L1.308 0.678L1.298 0.635L1.282 0.6L1.262 0.573L1.238 0.551L1.211 0.539L1.178 0.535L1.128 0.542L1.094 0.563L1.072 0.598L1.064 0.645L1.088 1.008L1.1 1.032L1.118 1.05L1.142 1.06Z'};
function firstArt(b){return '<img alt="" src="'+ART_DIR+'board/first-player.webp" style="display:block;width:'+(FIRST.w+2*b)+'in;height:'+(FIRST.h+2*b)+'in">';}
function firstTok(){return '<span class="firsttok">'+LU('first-player')+'</span>';}
function pilotTok(){return '<span class="pilotpawn">'+LU('waves')+'</span>';}

const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
// ---- the card CSS, injected once ----
var HC_CSS='/* Brew — the shared CARD component styles (injected by components.js).\n\
   Verbatim from print.html (the vetted print kit); generic helpers are SCOPED to the\n\
   component roots so the library never restyles a host page\'s own UI (play.html). */\n\
.ccard,.bcard,.icard,.card,.tok,.disc,.frame,.cover,.wtok{--ink:#2b2018;--ink2:#5b4a37;--parch:#f3e9d2;--green:#4a6b3a;--gold:#b8860b;--red:#7c2128;--sea:#274b5c}\n\
.ccard .ic,.bcard .ic,.icard .ic,.card .ic,.tok .ic,.disc .ic,.frame .ic,.cover .ic,.wtok .ic{width:1em;height:1em;vertical-align:-.13em}\n\
.ccard .g,.bcard .g,.icard .g,.card .g{color:#ffe08a} .ccard .h,.bcard .h,.icard .h,.card .h{color:#c4e69c}\n\
.ccard .gc,.bcard .gc,.icard .gc,.card .gc{display:inline-flex;align-items:center;gap:.02in;font-size:.12in;font-weight:bold}\n\
.ccard .gc svg,.ccard .gc .ic,.bcard .gc svg,.bcard .gc .ic,.icard .gc svg,.icard .gc .ic,.card .gc svg,.card .gc .ic{width:.15in;height:.15in;flex:0 0 auto}\n\
  /* ====== SPECIALIST CARD — SQUARE, matching the 2in×2in building card: full-bleed object art + purple foot ====== */\n\
  .icard{width:2in;height:2in;background:var(--c,#46663a);color:#fff;position:relative;overflow:hidden;\n\
    display:flex;flex-direction:column;justify-content:space-between;text-shadow:0 1px 1.5px rgba(0,0,0,.55)}\n\
  .icard > *{position:relative;z-index:1}\n\
  .icard > .artbg{z-index:0}\n\
  .icard .ic-top{display:flex;align-items:center;gap:.06in;padding:.09in .1in 0;justify-content:flex-end}\n\
  .icard .ic-shelf{display:inline-flex;align-items:center;gap:.03in;background:rgba(0,0,0,.42);border-radius:.14in;padding:.02in .07in .02in .04in;font-variant:small-caps;font-weight:bold;font-size:.11in;line-height:1;white-space:nowrap}\n\
  .icard .ic-shelf img.ai,.icard .ic-shelf .ic{width:.2in;height:.2in}\n\
  .icard .ic-shelf b{font-size:.13in}\n\
  .icard .ic-nm{display:block;font-variant:small-caps;font-weight:bold;font-size:.19in;line-height:1.02;margin-bottom:.035in}\n\
  .icard .ic-foot{margin-top:auto;background:linear-gradient(to top,var(--c) 0%,var(--c) 42%,transparent 100%);\n\
    padding:.3in .17in .13in;display:flex;flex-direction:column;align-items:flex-start;gap:0}\n\
  .icard .ic-act{font-size:.115in;line-height:1.18;flex:1}\n\
  .icard .ic-act::first-letter{text-transform:uppercase}\n\
  .icard .ic-act .ic,.icard .ic-act svg{width:.13in;height:.13in;vertical-align:-.02in}\n\
  .icard .ic-act .g{color:#ffe08a} .icard .ic-act .h{color:#c4e69c}\n\
  .icard .ic-cost{margin-left:auto;font-weight:bold;font-size:.145in;display:inline-flex;align-items:center;flex:0 0 auto;background:rgba(0,0,0,.34);border-radius:.14in;padding:.025in .07in}\n\
  .icard .ic-cost .gc{gap:.02in} .icard .ic-cost .gc svg,.icard .ic-cost .gc .ic{width:.16in;height:.16in}\n\
  /* ====== BUILDING CARDS (2″, double-sided) — FRONT full-bleed building art + effect ·\n\
     BACK the generic Wild + developer ★ (displaced face). Nests in the 2.5″ player-colour owner FRAME\n\
     (the coloured edge showing around it = whose building it is). Same art-card grammar as the casks/ships. ====== */\n\
  .bcard{width:2in;height:2in;background:var(--c,#3a3342);color:#fff;position:relative;overflow:hidden;\n\
    display:flex;flex-direction:column;justify-content:space-between;text-shadow:0 1px 1.5px rgba(0,0,0,.55)}\n\
  .bcard > *{position:relative;z-index:1}\n\
  .bcard > .artbg{z-index:0}\n\
  .bcard .bc-top{display:flex;align-items:flex-start;gap:.05in;padding:.15in .17in 0}\n\
  /* (the PRIVILEGE/BUILDING verb badge is retired — the foot colour IS the type: blue pays its owner, green serves any dock) */\n\
  /* the card BACK\'s two faces of displacement: seat the Wild / +3★ & discard */\n\
  .bcard .bc-or{display:flex;align-items:center;justify-content:space-evenly;gap:.06in;width:100%}\n\
  .bcard .bc-opt{display:flex;flex-direction:column;align-items:center;gap:.015in;text-align:center}\n\
  .bcard .bc-big{display:inline-flex;align-items:center;gap:.04in;font-size:.24in;font-weight:900;line-height:1}\n\
  .bcard .bc-big svg,.bcard .bc-big .ic{width:.22in;height:.22in}\n\
  .bcard .bc-sub2{font-size:.095in;font-variant:small-caps;font-weight:normal;opacity:.92;line-height:1.2}\n\
  .bcard .bc-circ{display:inline-flex;align-items:center;justify-content:center;width:.3in;height:.3in;border-radius:50%;background:rgba(255,255,255,.92);flex:0 0 auto}\n\
  .bcard .bc-circ svg,.bcard .bc-circ .ic{width:.18in;height:.18in;color:#23201c;stroke-width:2.1}\n\
  .bcard .bc-opt.pts .bc-big svg,.bcard .bc-opt.pts .bc-big .ic{color:#e0b232}   /* the points star in the kit gold (dark-ground tint) */\n\
  .bcard .bc-slash{font-size:.3in;font-weight:300;opacity:.65}\n\
  .bcard .bc-ic{flex:0 0 auto} .bcard .bc-ic svg,.bcard .bc-ic .ic{width:.2in;height:.2in;stroke-width:1.8}\n\
  /* (the WHARFAGE chip is retired — value = a privilege, owner-only; no delivery payments between players) */\n\
  .bcard .bc-wf{display:none;\n\
    background:rgba(0,0,0,.34);border-radius:.04in;padding:.022in .05in}\n\
  .bcard .bc-wf svg,.bcard .bc-wf .ic{width:.13in;height:.13in;stroke-width:2}\n\
  .bcard .bc-wf .st{color:#ffd24a}\n\
  .bcard .bc-nm{font-variant:small-caps;font-weight:bold;font-size:.15in;line-height:1.02;flex:1;margin-top:-.01in}\n\
  .bcard .bc-foot{background:linear-gradient(to top,var(--c) 0%,var(--c) 52%,transparent 100%);\n\
    padding:.26in .17in .15in;display:flex;flex-direction:column;gap:.055in}\n\
  .bcard .bc-eff{font-size:.155in;line-height:1.18;font-weight:600}\n\
  .bcard .bc-eff::first-letter{text-transform:uppercase}   /* sentence-case the effect (data stays lowercase) */\n\
  /* resource icons inside effect text — colour by type (gold grain / green hops), notation: +1 [icon] */\n\
  .bcard .bc-eff .ic,.bcard .bc-eff svg{width:.15in;height:.15in;vertical-align:-.025in}\n\
  .bcard .bc-eff .g{color:#ffe08a} .bcard .bc-eff .h{color:#c4e69c}\n\
  .bcard .bc-row{display:flex;align-items:center;gap:.05in}\n\
  .bcard .bc-tgt{display:inline-flex;align-items:center;justify-content:center;width:.26in;height:.26in;border-radius:50%;background:rgba(255,255,255,.92);flex:0 0 auto}\n\
  .bcard .bc-tgt svg,.bcard .bc-tgt .ic{width:.15in;height:.15in;color:#23201c;stroke-width:2}\n\
  .bcard .bc-row .gc{margin-left:auto;font-size:.14in} .bcard .bc-row .gc svg,.bcard .bc-row .gc .ic{width:.15in;height:.15in}\n\
  .bcard .bc-top svg,.bcard .bc-top .ic{filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.6))}\n\
  /* BUILDING CARD BACK — the SAME building art + title as the front (muted), plus the Wild action + the\n\
     developer ★. Reuses the front\'s bc-top/bc-foot layout so a flipped card still reads as its building. */\n\
  .bcard.bc-bk .artbg{filter:grayscale(.55) brightness(.78)}\n\
  .bcard .bc-wild{font-size:.1in;line-height:1.15;flex:1}\n\
  .bcard .bc-sub{font-variant:small-caps;font-size:.092in;opacity:.85;letter-spacing:.3px}\n\
  .bcard .bc-dev{margin-left:auto;font-weight:900;font-size:.2in;display:inline-flex;align-items:center;gap:.02in}\n\
  .bcard .bc-dev svg,.bcard .bc-dev .ic{width:.2in;height:.2in;color:#ffd24a}\n\
  /* ====== CASK CARDS (double-sided, 2×3) — FRONT buy/age (aging track) · BACK brewed (action) ====== */\n\
  .ccard{width:2.5in;height:2.5in;background:var(--c,#777);color:#fff;position:relative;overflow:hidden;\n\
    display:flex;flex-direction:column;justify-content:space-between;text-shadow:0 1px 1.5px rgba(0,0,0,.5)}\n\
  .ccard .ce{padding:.12in .17in;display:flex;flex-direction:column;gap:.035in;flex:0 0 auto}   /* content margin (the gradient/art are full-bleed on .ce/.artbg, so this insets text only) */\n\
  .ccard .ce.bot{padding-top:.05in}\n\
  .ccard .ce-row{display:flex;align-items:center;gap:.06in}\n\
  .ccard .ce-row.sb{justify-content:space-between}\n\
  .ccard .cq{display:inline-flex;align-items:center;gap:.02in;font-weight:900;font-size:.2in;line-height:1;flex:0 0 auto}\n\
  .ccard .cq svg,.ccard .cq .ic{width:.17in;height:.17in;stroke-width:2.2}\n\
  .ccard .cq.big{font-size:.4in} .ccard .cq.big svg,.ccard .cq.big .ic{width:.34in;height:.34in}   /* the front top-end quality, 2× */\n\
  .ccard .cnm{font-variant:small-caps;font-weight:bold;font-size:.165in;line-height:1.02}\n\
  .ccard .ccost{display:inline-flex;gap:.05in;font-weight:bold;font-size:.135in;align-items:center}\n\
  .ccard .ccost .gc{gap:.02in} .ccard .ccost .gc svg,.ccard .ccost .gc .ic{width:.14in;height:.14in}\n\
  .ccard .ctitle{display:flex;flex-direction:column;align-items:flex-end;gap:.02in;line-height:1.05;text-align:right}   /* title + cost stacked on the right, beside the big quality */\n\
  /* the SPECIAL (Keut presence / specialty signatures) — a centered band UNDER the aging track, aging side only */\n\
  .ccard .cc-perk{margin-top:.05in;text-align:center;font-size:.17in;font-weight:700;line-height:1.15;color:#fff;\n\
    background:rgba(20,14,8,.5);border-radius:.05in;padding:.03in .08in;align-self:center}\n\
  .ccard .cc-perk svg,.ccard .cc-perk .ic{width:.18in;height:.18in;vertical-align:-.035in}\n\
  .ccard .cc-perk b{font-size:.2in}\n\
  .ccard .cact{display:flex;align-items:center;gap:.05in;background:rgba(0,0,0,.3);border-radius:.05in;padding:.05in .06in;font-size:.155in;line-height:1.12}\n\
  .ccard .cact .ac{display:inline-flex;align-items:center;justify-content:center;width:.27in;height:.27in;border-radius:50%;background:rgba(255,255,255,.92);flex:0 0 auto}\n\
  .ccard .cact .ac svg,.ccard .cact .ac .ic{width:.15in;height:.15in;color:#23201c;stroke-width:2.1}\n\
  .ccard .cc-mark{width:.3in;height:.3in;border:1.6px dashed rgba(255,255,255,.85);border-radius:.05in;flex:0 0 auto;margin-left:auto}\n\
  /* aging track on the FRONT centre */\n\
  /* FRONT centre = the maturation track on ONE line over a brewhouse-interior illustration (light parchment scrim keeps the ink legible) */\n\
  .cc-age{margin:.04in .05in;color:#fff;border-radius:.07in;padding:.05in .05in;overflow:hidden;\n\
    background:linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(\'art/brewhouse.png\');background-size:cover;background-position:center;\n\
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.05in;flex:1}   /* column: the track, then the special band below it */\n\
  .cc-agerow{display:flex;gap:.07in;align-items:center;justify-content:center;flex-wrap:nowrap}\n\
  .cc-step{width:.4in;height:.4in;border:1.9px solid rgba(255,255,255,.92);border-radius:.06in;display:flex;align-items:center;justify-content:center;font-size:.21in;font-weight:bold;color:#fff;background:transparent;text-shadow:0 1px 2px rgba(0,0,0,.75);flex:0 0 auto}\n\
  .cc-step.rdy{border-color:var(--green);background:var(--green);color:#fff;text-shadow:none;box-shadow:0 1px 2px rgba(0,0,0,.4)}   /* READY = flip the card to its brewed side */\n\
  .cc-step.rdy svg,.cc-step.rdy .ic{width:.26in;height:.26in;stroke-width:2.4}\n\
  .cc-step.start{border-style:dashed}   /* place the vessel marker here at brew (the Brewhouse beaker) */\n\
  .cc-step.start svg,.cc-step.start .ic{width:.25in;height:.25in;filter:drop-shadow(0 1px 2px rgba(0,0,0,.75))}\n\
  /* BACK centre */\n\
  .cc-big{flex:1;display:flex;align-items:center;justify-content:center;opacity:.32}\n\
  .cc-big svg,.cc-big .ic{width:.85in;height:.85in}\n\
  .cc-back .ce.bot{gap:.05in;padding-top:.34in;background:linear-gradient(to top,var(--c) 0%,var(--c) 38%,transparent 100%)}   /* the front\'s beer colour, solid at the foot, fading up into the illustration */\n\
  .cc-back .ce.top{padding-bottom:.3in;background:linear-gradient(to bottom,var(--c) 0%,var(--c) 36%,transparent 100%)}   /* a matching colour gradient at the top, fading down into the illustration */\n\
  .cc-actfloat{flex:1;display:flex;align-items:flex-end;justify-content:center;padding-bottom:0;transform:translateY(.13in)}   /* the action / berths float low over the illustration, dropped toward the colour foot */\n\
  /* SHIP CARD — hull + cost over the art, gate + berths floating low, the kontor name in the colour foot */\n\
  .ship-card .ce.top{background:none;padding-bottom:.08in}   /* ships keep a plain art top (no colour gradient — that\'s cask-back only) */\n\
  .ship-card .ce.top .cnm{font-size:.22in;display:inline-flex;align-items:center;gap:.05in}\n\
  .ship-card .ce.top .cnm svg,.ship-card .ce.top .cnm .ic{width:.26in;height:.26in}\n\
  .ship-card .ccost{font-size:.17in}\n\
  .ship-card .sberth{display:inline-flex;align-items:center;gap:.07in;background:rgba(0,0,0,.34);border-radius:.06in;padding:.055in .09in}\n\
  .ship-card .sbn{width:.42in;height:.42in;border:1.8px solid rgba(255,255,255,.92);border-radius:.05in;display:flex;align-items:center;justify-content:center;font-size:.18in;font-weight:900}   /* prints 0.336in — seats an 8mm cask cube; the tally die rides BESIDE the hull */\n\
  .ship-card .ce.bot .ce-row{align-items:flex-end}\n\
  .ship-card .ce.bot .sdest{font-size:.22in;font-variant:small-caps;font-weight:bold;display:inline-flex;align-items:center;gap:.06in}\n\
  .ship-card .ce.bot .sdest svg,.ship-card .ce.bot .sdest .ic{width:.2in;height:.2in}\n\
  .ship-card .ce.bot .sgate{font-weight:900;font-size:.2in;display:inline-flex;align-items:center;gap:.02in}\n\
  .ship-card .ce.bot .sgate svg,.ship-card .ce.bot .sgate .ic{width:.19in;height:.19in}\n\
  /* the BACK ends match (Q + title + a marker space), a little larger */\n\
  .cc-back .ce .cq{font-size:.24in} .cc-back .ce .cq svg,.cc-back .ce .cq .ic{width:.2in;height:.2in}\n\
  .cc-back .ce .cnm{font-size:.19in}\n\
  .cc-back .ce.top .cnm{font-size:.225in}   /* the back\'s top title a touch larger */\n\
  .cc-back .ce.top .cq{font-size:.44in}   /* big quality + beer icon on the left of the back\'s top */\n\
  .cc-back .ce.top .cq svg,.cc-back .ce.top .cq .ic{width:.38in;height:.38in}\n\
  /* ===== background ART slot: a layer behind the card/tile content. Placeholder = a faint hatch;\n\
     when ART_ON, it carries the generated image (art/cask-<beer>.png · art/ship-<hull>.png) with a scrim for legibility. ===== */\n\
  .ccard > *{position:relative;z-index:1}\n\
  .ccard > .artbg{z-index:0}\n\
  .artbg{position:absolute;inset:0;z-index:0;background-size:cover;background-position:center;background-repeat:no-repeat}\n\
  .artbg>img.artbg-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;display:block}\n\
  .artbg.ph{background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.07) 0 .09in,rgba(255,255,255,0) .09in .18in)}\n\
  .artbg.scrim::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.12) 28%,rgba(0,0,0,.12) 72%,rgba(0,0,0,.55))}\n\
  .artbg.baked::after{content:none}   /* PNG export: scrim is baked into the art <canvas> (see bakeArt) — drop the live pseudo */\n\
  .cc-back.baked-fg .ce.top,.cc-back.baked-fg .ce.bot{background:none}   /* PNG export: the colour foot is baked into the art <canvas> too */\n\
  /* keep the white end-icons legible over busy art */\n\
  .ccard .cq svg,.ccard .cq .ic,.ccard .ccost svg,.ccard .ccost .ic{filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.6))}\n\
  /* ====== goods TOKENS — laser-cut .7in circle inside a .95in bleed disc ======\n\
     FULL-BLEED: no printed ring — the laser cuts the circle out of the bled colour; the icon reads big. */\n\
  .tok{width:.95in;height:.95in;border-radius:50%;background:var(--c);color:#fff;position:relative;\n\
    display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:.1in;text-shadow:0 1px 1px rgba(0,0,0,.4)}\n\
  .tok svg{width:.44in;height:.44in}\n\
  /* ownership DISCS — .5in cut circle inside a .65in bleed disc */\n\
  .disc{width:.65in;height:.65in;border-radius:50%;background:var(--c);color:#fff;position:relative;\n\
    display:flex;align-items:center;justify-content:center}\n\
  .disc::after{content:"";position:absolute;inset:.075in;border:.6pt solid rgba(255,255,255,.7);border-radius:50%}\n\
  .disc svg{width:.2in;height:.2in}\n\
  /* BUILDING OWNERSHIP FRAMES — a player-colour 2.5in base the 2in Building tile sits on; the\n\
     colour border showing around the smaller tile = whose building it is. Sized to drop into a 2.5in wharf slot. */\n\
  .frame{width:2.5in;height:2.5in;background:var(--c);border-radius:.12in;position:relative;box-shadow:0 1px 3px rgba(0,0,0,.25)}\n\
  .frame::after{content:"";position:absolute;left:.25in;right:.25in;top:.59in;bottom:.59in;border:2px dashed rgba(255,255,255,.85);border-radius:.07in}   /* the 2x1.32 building tile seat */\n\
  .frame .fl{position:absolute;left:0;right:0;bottom:.07in;text-align:center;color:#fff;font-variant:small-caps;font-weight:bold;font-size:.12in;text-shadow:0 1px 1.5px rgba(0,0,0,.5)}\n\
  /* worker / marker DISCS — .8in cut circle inside a 1in bleed disc */\n\
  .wtok{width:1in;height:1in;border-radius:50%;background:var(--c);color:#fff;position:relative;\n\
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.02in;font-size:.085in;font-variant:small-caps;font-weight:bold;text-align:center;line-height:1;text-shadow:0 1px 1px rgba(0,0,0,.4)}\n\
  .wtok::after{content:"";position:absolute;inset:.1in;border:.8pt solid rgba(255,255,255,.75);border-radius:50%}\n\
  .wtok svg{width:.3in;height:.3in}\n\
  /* ====== RECIPE CARDS — 1.85×2.55in, square corners, gapless grid ====== */\n\
  .card{width:1.85in;height:2.55in;background:#f7efdc;color:var(--ink);\n\
    position:relative;padding:0;display:flex;flex-direction:column;overflow:hidden}\n\
  /* the cask art fills the face; the COST panel floats over it; the tuck strip stays at the foot */\n\
  .card>.art{position:absolute;inset:0;z-index:0}\n\
  .card>.art img{width:100%;height:100%;object-fit:cover;object-position:center}\n\
  .card .c-costpanel{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.03in;\n\
    margin:.12in auto 0;padding:.06in .14in;background:rgba(247,239,220,.92);border:1px solid rgba(0,0,0,.18);border-radius:.06in;align-self:center;flex:0 0 auto}\n\
  .card .c-costpanel .clab{font-variant:small-caps;font-weight:bold;font-size:.13in;color:var(--ink2);letter-spacing:.5px}\n\
  .card .c-costpanel .cbig{font-size:.24in;font-weight:900}\n\
  .card .c-costpanel .cbig .gc{gap:.03in}\n\
  .card .c-costpanel .cbig svg,.card .c-costpanel .cbig .ic{width:.26in;height:.26in}\n\
  .card .c-costpanel .g{color:#9c7414} .card .c-costpanel .h{color:#5d7d34}   /* the canonical goods colours — the global .g/.h tints are for dark grounds */\n\
  /* the vertical cask → ship → kontor column */\n\
  .card .c-chart{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.015in;color:#8a6408}\n\
  .card .c-chart .ci svg,.card .c-chart .ci .ic{width:.34in;height:.34in}\n\
  .card .c-chart .ca{font-size:.2in;font-weight:bold;line-height:1}\n\
  .card .c-chart .clab2{margin-top:.05in;font-variant:small-caps;font-weight:bold;font-size:.1in;color:var(--ink2);text-align:center;line-height:1.25}\n\
  .card .c-buy{flex:1;margin:.06in .14in;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.04in;\n\
    background:rgba(0,0,0,.05);border:1px solid rgba(0,0,0,.14);border-radius:.06in;padding:.06in .1in;\n\
    font-size:.1in;line-height:1.2;text-align:center}\n\
  .card .c-buy .lbl{font-variant:small-caps;font-weight:bold;color:var(--ink2)}\n\
  .card .c-buy .gc{font-size:.14in} .card .c-buy .gc svg,.card .c-buy .gc .ic{width:.17in;height:.17in}\n\
  .card .c-buy .gate{font-size:.09in;font-style:italic;color:var(--red);display:flex;align-items:center;gap:.03in}\n\
  .card .c-buy .gate svg,.card .c-buy .gate .ic{width:.12in;height:.12in}\n\
  /* title + BREW-cost strip — the visible edge when the card is tucked up under the board.\n\
     FIXED two-row layout (rung+name / cost) so every card\'s bottom edge reads identically.\n\
     the band grows .56→.72in, the brew cost .13→.17in, and\n\
     the bottom padding holds the cost row ~1/8in off the cut edge — a duplex-misalignment\n\
     safe margin (the live table\'s print clipped the old edge-hugging row). */\n\
  .card .c-strip{position:relative;z-index:1;margin-top:auto;flex:0 0 .72in;background:var(--cc,#8a6408);color:#fff;display:flex;flex-direction:column;justify-content:center;gap:.05in;\n\
    padding:.06in .12in .13in;text-shadow:0 1px 1.5px rgba(0,0,0,.45)}\n\
  .card .c-strip .c-row{display:flex;align-items:center;gap:.06in;line-height:1;white-space:nowrap}\n\
  .card .c-strip svg,.card .c-strip .ic{width:.14in;height:.14in;flex:0 0 auto}\n\
  .card .c-strip .c-rung{flex:0 0 auto;display:inline-flex;align-items:center;gap:.015in;\n\
    background:rgba(255,255,255,.92);color:var(--cc);border-radius:.04in;padding:.025in .05in;font-size:.115in;font-weight:bold;text-shadow:none}\n\
  .card .c-strip .c-rung svg,.card .c-strip .c-rung .ic{width:.13in;height:.13in}\n\
  .card .c-strip .c-nm{font-variant:small-caps;font-weight:bold;font-size:.16in}\n\
  .card .c-strip .c-cost{display:inline-flex;align-items:center;gap:.07in;font-weight:bold;font-size:.17in}\n\
  .card .c-strip .c-cost .gc{font-size:.17in;gap:.02in}\n\
  .card .c-strip .c-cost .gc svg,.card .c-strip .c-cost .gc .ic{width:.17in;height:.17in}\n\
  .card .c-strip .c-lbl{font-size:.105in;font-style:italic;opacity:.85}\n\
  .card .c-strip .c-gate{display:inline-flex;align-items:center;gap:.02in;font-size:.085in;font-style:italic}\n\
  .card .c-strip .c-gate svg,.card .c-strip .c-gate .ic{width:.12in;height:.12in}\n\
  /* ---- the cover tile ---- */\n\
  .cover{background:var(--c);border-radius:.1in;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.05in;color:#fff;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35)}\n\
  .cover svg,.cover .ic{width:.42in;height:.42in;opacity:.9}\n\
  .cover span{font-variant:small-caps;font-weight:bold;font-size:.12in;text-align:center;line-height:1.25;opacity:.92}\n\
  /* ---- the one-read die chip on Privilege tiles ---- */\n\
  .diech svg,.diech .ic{width:.14in;height:.14in;vertical-align:-.025in}';
var HC_CSS5="\n/* ===== THE POST TILE DISC (1.1in) and the CONTRACT CARD ===== */\n\
.ptdisc{width:1.1in;height:1.1in;border-radius:50%;background:#2f4858;color:#f3e9d2;position:relative;\n\
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.02in;text-align:center;\n\
  padding:.06in}\n\
.ptdisc::after{content:'';position:absolute;inset:.06in;border:.02in solid rgba(243,233,210,.5);border-radius:50%}\n\
.ptdisc .pt-ic svg,.ptdisc .pt-ic .ic{width:.32in;height:.32in;stroke-width:2}\n\
.ptdisc .pt-nm{font-variant:small-caps;font-weight:bold;font-size:.105in;line-height:1.05}\n\
.ctrcard .c-strip .c-cost{font-size:.13in;font-weight:700;display:inline-flex;align-items:center;gap:.04in}\n\
.ctrcard .c-strip .c-cost svg,.ctrcard .c-strip .c-cost .ic{width:.15in;height:.15in}\n\
.ctrcard .c-costpanel .cbig{display:inline-flex;align-items:center;gap:.04in}\n\
";
var HC_CSS2="\n/* ===== THE COMPONENT REFIT \u2014 cask TILES (2.5x1) \u00b7 buildings (2x1.32) \u00b7 carrier SHIPS ===== */\n/* CASK TILE: the beer art anchors the LEFT and fades into the beer's colour (a masked img over the\n   solid ground); the info rides the colour side. */\n.ctile{width:2.4in;height:1in;position:relative;overflow:hidden;color:#fff;background:var(--c,#777);border-radius:.09in;\n  display:flex;align-items:center;gap:.08in;padding:.09in .11in;text-shadow:0 1px 1.5px rgba(0,0,0,.55)}\n.ctile>*{position:relative;z-index:1}\n.ctile>.ct-art{position:absolute;left:0;top:0;bottom:0;width:1.2in;z-index:0;overflow:hidden;\n  -webkit-mask-image:linear-gradient(90deg,#000 24%,transparent 94%);mask-image:linear-gradient(90deg,#000 24%,transparent 94%)}\n.ctile>.ct-art img{position:relative;width:112%;height:152%;left:-6%;top:-26%;object-fit:cover;display:block}\n/* WHARF side: the die seat LEFT (the Q prints IN it; the parked die covers it), name over action mid,\n   the art on the RIGHT fading leftward into the colour */\n.ctB{padding-right:.15in}\n.ctB>.ct-art{left:auto;right:0;-webkit-mask-image:linear-gradient(270deg,#000 24%,transparent 94%);mask-image:linear-gradient(270deg,#000 24%,transparent 94%)}\n.seatdie{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:2}\n/* BUILDING 2x1.32 \u2014 art-forward (the reference look): big serif name over the art, ONE foot row:\n   the effect left, the cost BIG at right, in the verb colour fading up from the bottom. */\n.btile{width:2.5in;height:1.32in;position:relative;overflow:hidden;color:#fff;background:var(--c,#3a3342);\n  display:flex;flex-direction:column;justify-content:space-between;text-shadow:0 1px 2px rgba(0,0,0,.6);border-radius:.09in}\n.btile>*{position:relative;z-index:1}.btile>.artbg{position:absolute;inset:0;z-index:0}\n.btile .artbg.scrim::after{background:linear-gradient(180deg,rgba(0,0,0,.44),rgba(0,0,0,.04) 40%,rgba(0,0,0,.04) 62%,rgba(0,0,0,.35))}\n.btile .g,.stile .g,.ctile .g{color:#ffe08a}.btile .h,.stile .h,.ctile .h{color:#c4e69c}\n.stile{width:2.5in;flex:0 0 auto;position:relative;overflow:hidden;color:#fff;background:var(--c,#33445a);border-radius:.09in;\n  display:flex;flex-direction:column;text-shadow:0 1px 1.5px rgba(0,0,0,.55)}\n/* the hold: full-height port art under a kontor-colour wash + faint planking \u2014 the tile reads\n   as a ship of ITS port, never as blank board */\n.stile>.artbg{position:absolute;inset:0;z-index:0}\n.stile>.artbg.scrim::after{content:none}\n.stile>.artbg img{filter:saturate(1.12) contrast(1.06)}\n/* the wharf paintings carry flat cream mats top+bottom (the letterbox gotcha) — ride the art 125% tall, shifted up, so BOTH mats crop off and the dock scene reaches the tile foot (the ship back keeps the plain fill; bakeArt mirrors this window for the PNG export) */\n.stile:not(.ship-back)>.artbg img.artbg-img{height:125%;top:-13%;bottom:auto}\n.stile .st-wash{position:absolute;inset:0;z-index:0;\n  background:var(--c);\n  -webkit-mask-image:linear-gradient(180deg,#000 0,#000 .3in,rgba(0,0,0,.3) .95in,rgba(0,0,0,.3) 100%);\n  mask-image:linear-gradient(180deg,#000 0,#000 .3in,rgba(0,0,0,.3) .95in,rgba(0,0,0,.3) 100%)}\n.stile .gc{display:inline-flex;align-items:center;gap:.02in;font-weight:bold}\n.stile .gc svg,.stile .gc .ic{width:.16in;height:.16in;flex:0 0 auto}\n";
var HC_CSS3=''
/* BUILDING standard-verb chip — the cask tiles' .ac circle, same size, same grammar */
/* ILLUSTRATED ICONS — the art <img> tracks the .ic sizing everywhere the CSS pairs "svg,.ic";
   these cover the few svg-only spots + give any unsized site a 1em fallback */
+'img.ai{width:1em;height:1em;object-fit:contain;vertical-align:-.13em}'
+'.tok img.ai{width:.5in;height:.5in}.disc img.ai{width:.22in;height:.22in}.wtok img.ai{width:.32in;height:.32in}'
/* the white action circles RETIRE — a cask tile shows the bare
   action icon at the full height the circle had; a building shows it at TWICE that (unmissable) */
+'.card .c-strip .c-rung{background:none;padding:0}.card .c-strip .c-rung img.ai{width:.3in;height:.3in}'
/* building action rows — icon hugs the text (the sticker art carries its own
   transparent margin), and the description prints sentence case, never small-caps */
/* ONE consistent big icon size on building feet; the icon pulls ~1mm left,
   the text + cost BOTTOM-ALIGN beside it and long text wraps UPWARD (flex-end) */
/* the cask tile action chip grows the same way — negative margins absorb the growth so the
   title and the start/ready line never move */
/* the seat holds the START die face; the quality mark heads the title row; the
   action sits at the foot of the main column */
/* ship tiles: the berth imagery reads at arm\'s length — bigger cask-&-sail on the
   trigger, and the waiting berths\' cask ghost prints FULL-STRENGTH (the grey-out was invisible) */
+'\n/* ===== PLAYER BOARD (9.7x3.85in) \u2014 print + live app, one component ===== */'
+'.fl-row{display:flex;gap:.035in}'
+'.fl-cell{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1.4px dashed var(--pc);border-radius:.05in;padding:.025in 0;line-height:1.05}'
+'.fl-cell b{font-size:.13in}.fl-cell span{font-size:.09in;color:var(--ink2,#5b4a37)}'
+'.fl-cell.on{border-style:solid;background:var(--pc);color:#fff}.fl-cell.on span{color:rgba(255,255,255,.85)}'

;
var HC_CSS4=''
/* a tri-folded letter under a wax seal (unused) */
+'.invcard{width:1.85in;height:2.55in;box-sizing:border-box;position:relative;background:#f7efdc;color:#5b4a37;border:1px solid #b8a87f;display:flex;flex-direction:column;align-items:center;overflow:hidden}'
+'.invcard .iv-frame{position:absolute;inset:.08in;border:1.5px solid rgba(138,100,8,.45)}'
+'.invcard .iv-crease{position:absolute;left:.03in;right:.03in;height:0;border-top:1.5px solid rgba(91,74,55,.15)}'
+'.invcard .c1{top:.85in}.invcard .c2{top:1.7in}'
+'.invcard .iv-from{margin-top:.17in;display:inline-flex;align-items:center;gap:.045in;font-variant:small-caps;font-weight:bold;font-size:.115in;color:#8a6408}'
+'.invcard .iv-from svg,.invcard .iv-from .ic,.invcard .iv-from img.ai{width:.13in;height:.13in}'
+'.invcard .cv-cond{margin-top:.1in;display:flex;flex-direction:column;align-items:center;gap:.025in}'
+'.invcard .cv-lbl{font-variant:small-caps;font-weight:900;font-size:.115in;color:#8a6408;letter-spacing:.5px}'
+'.invcard .cv-ics{display:inline-flex;align-items:center;gap:.045in}'
+'.invcard .cv-ics img.ai,.invcard .cv-ics .ic,.invcard .cv-ics svg{width:.42in;height:.42in}'
+'.invcard .cv-plus{font-size:.28in;font-weight:900;color:#2b2018;line-height:1}'
+'.invcard .cv-txt{font-variant:small-caps;font-weight:900;font-size:.155in;color:#2b2018;text-align:center;line-height:1.08;max-width:1.55in}'
+'.invcard .iv-sealw{margin-top:.12in;width:.88in;height:.88in;border-radius:50%;background:#571a20;display:flex;align-items:center;justify-content:center;transform:rotate(-7deg);flex:0 0 auto}'
+'.invcard .iv-seal{width:.76in;height:.76in;border-radius:50%;background:#7c2128;color:#e8c87a;display:flex;align-items:center;justify-content:center;font-size:.46in;line-height:1;text-shadow:0 1px 2px rgba(0,0,0,.5)}'
+'.invcard .iv-sealw.sm{width:.6in;height:.6in;margin-top:.09in}'
+'.invcard .iv-sealw.sm .iv-seal{width:.5in;height:.5in;font-size:.3in}'
+'.invcard .iv-nm{margin-top:.09in;font-variant:small-caps;font-weight:900;font-size:.225in;color:#2b2018;line-height:1}'
+'.invcard .iv-verb{margin-top:.04in;display:inline-flex;align-items:center;gap:.04in;font-variant:small-caps;font-weight:bold;font-size:.105in;color:#8a6408;text-align:center;padding:0 .1in}'
+'.invcard .iv-verb svg,.invcard .iv-verb .ic,.invcard .iv-verb img.ai{width:.14in;height:.14in;flex:0 0 auto}'
+'.invcard.cvb .iv-sealw{margin-top:.62in}'
+'.invcard.cvb .iv-nm{margin-top:.16in}'
/* a parchment tile with two die seats (unused) */
+'.dmtile{width:2.5in;height:1.32in;box-sizing:border-box;position:relative;border:2.5px solid var(--c,#8a6408);border-radius:.08in;background:#f3ecdd;color:#2b2018;display:flex;flex-direction:column;justify-content:space-between;padding:.08in .11in .09in}'
+'.dmtile .dm-hd{display:flex;flex-direction:column;gap:.01in}'
+'.dmtile .dm-lbl{font-variant:small-caps;font-weight:900;font-size:.095in;color:var(--c);letter-spacing:.5px}'
+'.dmtile .dm-req{display:inline-flex;align-items:center;gap:.035in;line-height:1}'
+'.dmtile .dm-req img.ai,.dmtile .dm-req .ic,.dmtile .dm-req svg{width:.3in;height:.3in}'
+'.dmtile .dm-plus{font-size:.2in;font-weight:900}.dmtile .dm-dash{font-size:.18in;font-weight:900;margin:0 -.02in}'
+'.dmtile .dm-txt{font-variant:small-caps;font-weight:900;font-size:.185in;white-space:nowrap}'
+'.dmtile .dm-bot{display:flex;align-items:flex-end;justify-content:space-between;gap:.08in}'
+'.dmtile .dm-col{display:flex;flex-direction:column;gap:.025in}'
+'.dmtile .dm-bonus{display:inline-flex;align-items:center;gap:.03in;font-weight:900;font-size:.2in;line-height:1;color:var(--c)}'
+'.dmtile .dm-bonus img.ai,.dmtile .dm-bonus .ic,.dmtile .dm-bonus svg{width:.2in;height:.2in}'
+'.dmtile .dm-mkt{display:inline-flex;align-items:center;gap:.03in;font-size:.095in;font-variant:small-caps;font-weight:bold;color:#5b4a37}'
+'.dmtile .dm-mkt i{font-style:normal}.dmtile .dm-mkt img.ai,.dmtile .dm-mkt .ic{width:.16in;height:.16in}'
+'.dmtile .dm-seats{display:flex;gap:.06in}'
+'.dmtile .dm-sq{width:.42in;height:.42in;border:2px dashed rgba(0,0,0,.35);border-radius:.05in;background:rgba(255,255,255,.5);flex:0 0 auto}'
+'.dmtile.dmb{align-items:center;justify-content:center;background:#efe2c4}'
+'.dmtile.dmb .dm-bknm{font-size:.5in;line-height:1;color:#8a6408}'
+'.dmtile.dmb .dm-bksub{font-variant:small-caps;font-weight:900;font-size:.13in;color:#5b4a37}'
/* a .55in chit in a Kontor colour and a 1in chit in a player colour (unused) */
+'.ladmk{width:.55in;height:.55in;box-sizing:border-box;border-radius:.08in;background:var(--c,#8a6408);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4)}'
+'.ladmk img.ai,.ladmk .ic,.ladmk svg{width:.26in;height:.26in}'
+'.ladmk span{font-size:.14in;margin-top:.01in}'
+'.flagtok{width:1in;height:1in;box-sizing:border-box;position:relative;border-radius:.12in;background:#f3ecdd;border:.05in solid var(--c,#7c2128);color:var(--c,#7c2128);display:flex;align-items:center;justify-content:center}'
+'.flagtok svg,.flagtok .ic{width:.46in;height:.46in;stroke-width:2}'
+'.flagtok .ft-fee{position:absolute;right:.04in;bottom:.03in;font-weight:bold;font-size:.11in;background:rgba(0,0,0,.55);color:#fff;border-radius:.1in;padding:.015in .05in}'
+'.kchit{width:1.14in;height:.94in;border-radius:.18in;background:var(--c,#6f6253);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.03in;line-height:1;box-shadow:inset 0 0 0 .03in #fff5;font-family:Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 1px 2px rgba(0,0,0,.6)}';
var HC_CSS6=''
/* the building tile's second line, the goal of a prestige building, the start face on a recipe */
+'.card .c-costpanel .ctrick{display:inline-flex;align-items:center;gap:.04in;font-size:.115in;font-weight:600;line-height:1.1;max-width:1.4in;text-align:left}'
+'.card .c-costpanel .ctrick img.ai{width:.34in;height:.34in;flex:0 0 auto}'
+'.card .c-strip .c-start img.ai{width:.2in;height:.2in}'
/* the good printed on a wharf slot: the dashed seat every empty place on the board wears */
+'@font-face{font-family:"Pirata One";src:url(art/fonts/pirata-one.woff2) format("woff2");font-display:block}'
/* the recipe card in its carved frame */
+'.rco{position:relative;width:1.85in;height:2.55in;overflow:hidden;border-radius:.07in;background:#3c2414;color:#2b2018;font-family:Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;line-height:normal}.rco>*{position:absolute}.rco .fr{inset:0;width:100%;height:100%;pointer-events:none}'
+'.rco .win{left:.13in;top:.13in;width:1.59in;height:1.62in;overflow:hidden;background:#efe5cd}.rco .win img{position:absolute;left:-.18in;top:-.16in;width:1.95in;height:auto}'
+'.rco .stp{left:0;right:0;top:.31in;text-align:center;font:small-caps bold .14in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;color:#fff;text-shadow:0 0 .03in #1d120a,0 0 .05in #1d120a,0 .01in .02in #1d120a}'
+'.rco .tag{left:50%;transform:translateX(-50%);bottom:.87in;max-width:1.46in;white-space:nowrap;display:flex;align-items:center;gap:.05in;margin:0;padding:.025in .09in .025in .05in;background:#f6ecd2;color:#2b2018;border-radius:.05in;font:bold .11in/1.15 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;box-shadow:0 .015in .04in #0009}.rco .tag.two{white-space:normal;width:1.3in}.rco .tag img.ai{width:.27in;height:.27in;flex:0 0 auto;margin:0}'
+'.rco .ft{left:.17in;right:.17in;top:1.79in;height:.57in;display:block;padding:0}'
+'.rco .nm{position:absolute;left:0;right:0;top:0;height:.29in;border-radius:.04in;background:linear-gradient(#fff3,#0000 45%,#0003),var(--c);box-shadow:0 0 0 .012in #c9a45c,0 0 0 .022in #3a2412;color:#fff;text-shadow:0 .01in .03in #000a;display:flex;align-items:center;justify-content:center;gap:.06in;font:.2in/.29in "Pirata One",Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;letter-spacing:.014in}'
+'.rco .ln{position:absolute;left:0;right:0;top:.305in;height:.26in;display:flex;align-items:center;justify-content:center;gap:.07in;font:bold .2in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif}'
+'.rco .ln .gc{display:inline-flex;align-items:center;gap:.01in;color:#2b2018}.rco .ln .gc img.ai{width:.27in;height:.27in}.rco .nm img.q{width:.24in;height:.24in}.rco .ln svg{width:.09in;height:.11in}.rco .ln img.d{width:.24in;height:.24in}'
/* the first player marker, beside a name */
+'.firsttok{display:inline-flex;vertical-align:middle}.firsttok img.ai{width:1.7em;height:1.7em;object-fit:contain}'
/* the pilot */
+'.pilotpawn{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#f4ead0;border:3px solid #2b2018;box-shadow:0 2px 6px rgba(0,0,0,.55)}'
+'.pilotpawn img.ai{width:26px;height:26px}'
/* ICON SIZES on the printed faces. The art fills about four fifths of its square, so the margins tuck the empty edge away */
+'.rco .tag{gap:0;padding:.02in .07in .02in .02in;font-size:.115in;max-width:1.52in}.rco .tag img.ai{width:.42in;height:.42in;margin:-.06in 0 -.06in -.03in}.rco .tag.two{width:1.4in}'
+'.rco .nm{gap:.03in}.rco .nm img.q{width:.38in;height:.38in;margin:-.05in 0 0 -.06in}.rco .ln{gap:.06in;font-size:.23in}.rco .ln .gc{gap:0}.rco .ln .gc img.ai{width:.36in;height:.36in;margin:-.05in -.03in}.rco .ln img.d{width:.31in;height:.31in;margin:-.03in}'
+'.stile .gc svg,.stile .gc .ic{width:.34in;height:.34in;margin:-.06in -.03in}'
+'.tok img.ai{width:.66in;height:.66in}.wtok img.ai{width:.56in;height:.56in;margin:-.08in 0 -.05in}'
+'.ptdisc .pt-ic .ic{width:.44in;height:.44in;margin:-.06in 0 -.07in}.ptdisc .ft-n{width:.5in;height:.5in;margin:-.05in 0 -.06in}'
/* ===== FACES IN ICONS ===== */
+'.btile *,.ctile *,.stile *,.kchit,.kchit *{box-sizing:border-box}.fi{overflow:visible;object-fit:contain;flex:none;display:block;filter:drop-shadow(0 .012in .02in #0008)}.far{width:.13in;height:.16in;flex:none}.fsw{width:.34in;height:.22in;flex:none}.fsl{font-weight:400;padding:0 .02in}'
+'.btile,.ctile,.stile,.gseat,.kchit{font-family:Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-align:left}.btile b,.stile b,.ctile b,.gseat b,.kchit b{font-weight:bold}.btile u,.stile u,.kchit u{text-decoration:none;color:#ffd75e}'
+'.bt-wash{position:absolute!important;inset:0;background:linear-gradient(#0009,#0000 36%),linear-gradient(#0000 34%,color-mix(in srgb,var(--c) 72%,transparent) 82%)}.btile>.bt-head,.btile>.bt-asks,.btile>.bt-does,.btile>.bt-pts{position:absolute;display:flex;align-items:center;color:#fff}'
+'.btile>.bt-head{left:.1in;top:.08in;gap:.05in;max-width:1.58in;font:small-caps bold .185in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 0 .05in #000,0 .01in .03in #000}.btile>.bt-head.wide{max-width:2.2in}.btile>.bt-head.goal{max-width:1.42in}.bt-need{position:absolute;right:.05in;top:.35in;filter:drop-shadow(0 .01in .02in #000)}.btile>.bt-asks{right:.07in;top:.07in;height:.34in;padding:0 .05in;gap:.01in;border-radius:.17in;background:#1a0f0bb8;font-size:.16in;line-height:1}'
+'.btile>.bt-say{position:absolute;left:.1in;bottom:.07in;color:#fff;font:.101in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;white-space:nowrap;text-shadow:0 0 .03in #000,0 0 .06in #000,0 .01in .02in #000}.btile>.bt-does{left:.1in;bottom:.205in;height:.5in;gap:.02in;font-size:.28in;line-height:1;text-shadow:0 0 .05in #000,0 .01in .03in #000}.btile>.bt-pts{right:0;bottom:0;width:.68in;height:.64in;justify-content:center;border-radius:.09in 0 0 0;background:#fff4dc3d;box-shadow:inset .012in .012in 0 #fff6e08c}'
+'.gseat{width:2.5in;height:1.32in;box-sizing:border-box;color:#f4ead0;display:flex;align-items:center;justify-content:center;gap:.1in;text-shadow:0 1px 3px rgba(0,0,0,.85);font-size:.5in;line-height:1}.gseat .far{width:.16in;height:.19in}'
+'.ctB.jback .ct-art{left:0;right:0;width:auto;-webkit-mask:none;mask:none}.bl>.ctB.jback>.ct-art{left:-.08in;right:-.08in}.ctB.jback .ct-art img{position:absolute;inset:0;transform:none;margin:0;max-width:none;width:100%;height:100%;object-fit:cover;-webkit-mask:none;mask:none}.jback .ct-art::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#1a0f0bd0 42%,#1a0f0b00 62%)}.jback .jb{position:absolute;left:.08in;top:.05in;bottom:.05in;width:1.15in;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.03in}.jback .jb>div{display:flex;align-items:center;gap:.05in}'
+'.ctB .ct-die{position:absolute;left:.135in;top:.22in;width:.56in;height:.56in;border-radius:.08in;background:#0005;display:grid;place-items:center}.ctB .ct-lines{position:absolute;left:.79in;top:.05in;bottom:.05in;display:flex;flex-direction:column;justify-content:center;gap:.03in;font-size:.2in;line-height:1;text-shadow:0 0 .05in #000,0 .01in .03in #000}.ct-lines>div{display:flex;align-items:center;gap:.03in}.ct-lines span{font-variant:small-caps;font-weight:bold;white-space:nowrap}.ct-lines .fi{margin-top:-.02in;margin-bottom:-.02in}'
+'.st-head{position:absolute;left:0;right:0;top:0;height:.42in;z-index:2;display:flex;align-items:center;gap:.05in;padding:.02in .1in 0;font:small-caps bold .22in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;text-shadow:0 .01in .04in #000,0 0 .06in #000}.st-head em{margin-left:auto;font-style:normal;display:flex;align-items:center;font-size:.27in}'
+'.stile>.st-in{position:relative;z-index:1;flex:0 0 1in;min-height:0;padding:.08in .1in}.st-berth{position:relative;height:100%;border-radius:.09in;background:#1b110a59;border:.022in dashed #fffc;display:flex;align-items:center;justify-content:center;gap:.04in;font-size:.29in;line-height:1}.stile>.st-in:has(.last){padding:.43in .1in .03in}.st-berth.last{background:#1b110a8c}.st-n{position:absolute;left:.05in;top:.05in;width:.2in;height:.2in;border-radius:.04in;background:#1b110ab0;font-size:.16in;line-height:.2in;text-align:center}.st-berth>b:not(.st-n){font-size:.27in;padding:0 .05in}'
+'.kchit{position:relative;overflow:hidden;gap:.04in}.kt-mark{position:absolute;inset:0;display:grid;place-items:center;opacity:.27}.kt-lead,.kt-pow{position:relative;display:flex;align-items:center;justify-content:center;gap:.025in;height:.34in;font-size:.23in}.kt-pow{height:.3in;font-size:.17in;gap:.012in}.kchit .far{width:.1in;height:.13in}.kt-pow em{display:grid;place-items:center;width:.3in;height:.3in;border-radius:.04in;background:#f3e6c4}.kt-pow .fsl{padding:0}'
+'.rco .tag{padding:.02in .09in;gap:.05in;font:bold .24in/1 Iowan Old Style,Palatino Linotype,Palatino,Georgia,serif;max-width:none}';
if(typeof document!=='undefined'&&document.createElement){var st=document.createElement('style');st.id='hc-cards';st.textContent=HC_CSS+HC_CSS2+HC_CSS3+HC_CSS4+HC_CSS5+HC_CSS6;
  var hst=document.head||document.documentElement;if(hst&&typeof hst.appendChild==='function')hst.appendChild(st);}   // headless harness stubs skip the injection
window.HC={LU,LUX,ICON_ART,cost,ART_ON,SHIP_H,QI,VP,DIE,slug,artLayer,ART_DIR,BEER_LOOK,LINE_LOOK,TILE_LOOK,PRESTIGE_LOOK,STEP_NM,GOODS,lineC,buildingTile,prestigeTile,goodSeat,beerTile,jopenBack,recipeCard,shipTile,shipBack,tok,disc,wtok,lineToken,pilotTok,FIRST,firstArt,firstTok,iconLine,SIGNS};
})();
