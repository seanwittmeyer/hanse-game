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
  'flask-conical':'station-brew',hourglass:'station-age',store:'station-market',ship:'station-harbor',
  anchor:'wharf',hammer:'build',contract:'contract','age-3':'station-age-3','kontor-bruges':'kontor-bruges',
  'kontor-london':'kontor-london','kontor-bergen':'kontor-bergen','kontor-novgorod':'kontor-novgorod','kontor-riga':'kontor-riga',kontor:'kontor',
  'quality-1':'quality-1','quality-2':'quality-2','quality-3':'quality-3','quality-4':'quality-4',
  'quality-5':'quality-5','quality-6':'quality-6','die-q':'die-q',sail:'sail','age-1':'station-age-1','age-2':'station-age-2',
  'goods-1':'goods-1','goods-2':'goods-2','goods-3':'goods-3','brew-top':'station-brew-top',
  bourse:'bourse','bourse-plus1':'bourse-plus1','bourse-plus2':'bourse-plus2','bourse-pm1':'bourse-pm1','bourse-pm2':'bourse-pm2','bourse-minus1':'bourse-minus1',
  'star-plus1':'star-plus1','star-plus2':'star-plus2','star-plus3':'star-plus3','star-plus4':'star-plus4',
  'star-minus1':'star-minus1','star-minus2':'star-minus2','star-minus3':'star-minus3',
  'star-1':'star-1','star-2':'star-2','star-3':'star-3','star-4':'star-4','star-5':'star-5','star-6':'star-6',
  'swap-dice':'swap-dice','venture-build':'venture-build',redeal:'redeal',truck:'cart',crown:'hall',
  compass:'chart',waves:'pilot','move-pilot':'move-pilot','first-player':'first-player',closure:'closure',factor:'factor',kontorhaus:'kontorhaus',post:'post',mail:'mail',
  'die-plus1':'die-plus1','die-plus2':'die-plus2','die-plus3':'die-plus3','die-minus1':'die-minus1'};
const LUX=(n,cls)=>'<i data-lucide="'+n+'"'+(cls?' class="'+cls+'"':' class="ic"')+'></i>';
const LU=(n,cls)=>ICON_ART[n]?'<img class="ai ic'+(cls?' '+cls:'')+'" src="art/icons/'+ICON_ART[n]+'.png" alt="">':LUX(n,cls);
const cost=(g,h)=>{let a=[];if(g)a.push('<span class="gc g">'+LU('grain')+g+'</span>');if(h)a.push('<span class="gc h">'+LU('hops')+h+'</span>');return a.join('');};
const QI='beer', VP='star';  // quality icon (a beer = the age it can reach) · victory-point icon
// every number and printed line comes from rules-data.js; this file only draws it
const F=(typeof window!=='undefined'&&window.MBD)||(typeof MBD!=='undefined'?MBD:null);

// ---- how each beer looks: its colour and its trick's icon ----
const BEER_LOOK={
  gruit:{c:'#8a949c'},hopped:{c:'#c2922f'},broyhan:{c:'#b06a34',ai:'die-plus1'},keut:{c:'#9c5f2e',ai:'grain'},
  gose:{c:'#a8873c',ai:'hops'},duckstein:{c:'#7d5a36',ai:'die-plus1'},zerbster:{c:'#5d6b3a',ai:'flask-conical'},
  mumme:{c:'#caa12a',ai:'package-plus'},bock:{c:'#7c2128'},jopenbier:{c:'#3f2b22',ai:'crown'}};
const STEP_NM={house:'house beer',town:'town beer',strong:'strong beer',master:'masterpiece'};
// ---- the trade lines: the crest colour, the port painting on its Ships ----
const LINE_LOOK={
  london:{art:'wharf-london.png'},bergen:{art:'wharf-bergen.png'},
  riga:{art:'wharf-bruges.png'},   // PLACEHOLDER painting (no Riga yet)
  novgorod:{art:'wharf-novgorod.png'}};
if(F)for(const l in LINE_LOOK)LINE_LOOK[l].c=F.LINES[l].c;
const lineC=l=>(LINE_LOOK[l]||{}).c||'#6f6253';
// ---- the buildings: the painting and the icon of each side ----
const TILE_LOOK={
  hopyard:{art:'building-hopyard.png',A:'hops',B:'hops'},
  chandlery:{art:'building-hopex.png',A:'hops',B:'hops'},
  tavern:{art:'building-festkeller.png',A:'beer',B:'beer'},
  weigh:{art:'building-weighhouse.png',A:'package-plus',B:'package-plus'},
  pilothouse:{art:'building-missionq.png',A:'move-pilot',B:'move-pilot'},
  shipyard:{art:'building-richberth.png',A:'sailboat',B:'sailboat'},
  granary:{art:'building-granary.png',A:'grain',B:'grain'},
  exchange:{art:'building-exchange.png',A:'coins',B:'coins'},
  racking:{art:'building-racking.png',A:'swap-dice',B:'swap-dice'},
  kiln:{art:'building-maltkiln.png',A:'flask-conical',B:'flask-conical'},
  cold:{art:'private-coldstore.png',A:'die-plus1',B:'die-plus1'},
  guild:{art:'building-hansediet.png',A:'coins',B:'coins'}};
const PRESTIGE_LOOK={
  guildhall:{art:'private-guildhall.png',ic:'die-minus1'},counting:{art:'private-kaufhaus.png',ic:'hops'},
  great:{art:'venture-age-l2.png',ic:'die-plus1'},overseas:{art:'building-ch_bergen.png',ic:'kontorhaus'},
  quay:{art:'private-shipping.png',ic:'grain'}};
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
const nmCls=nm=>'bt-nm'+(nm.length>18?' long':'');
const stars=n=>'<span class="vt-pub vt-pts" title="printed points">'+LU('star-'+n,'starmark')+'</span>';

// a BASIC BUILDING, 2.5×1.32in, two sides on one tile: A stands on the wharf for everyone,
// B joins its owner's cellar line. The foot is the trade line's colour; the crest names the line.
function buildingTile(k,side,ring){const t=F.TILES[k],L=TILE_LOOK[k],A=side!=='B';
  return '<div class="btile btW" style="--c:'+lineC(t.line)+(ring?';box-shadow:inset 0 0 0 .055in '+ring:'')+'">'+artLayer(L.art)
  +'<div class="bt-top vt-top"><span class="bt-crest">'+LU('kontor-'+t.line)+'</span>'
    +'<span class="bt-tcol"><span class="'+nmCls(t.nm)+'">'+t.nm+'</span><span class="bt-trig">'+(A?'Wharf':'Cellar line')+'</span></span>'
    +(A?'<span class="bt-cost">'+cost(F.DIALS.wharfCost[0],F.DIALS.wharfCost[1])+'</span>':'')+'</div>'
  +'<div class="bt-foot vt2"><span class="vt-own"><span class="ac">'+LU(A?L.A:L.B)+'</span><span class="vt-txt">'+(A?t.A:t.B)+'</span></span>'
    +stars(A?F.DIALS.wharfPts:F.DIALS.homePts)+'</div></div>';}
// a PRESTIGE BUILDING, 2.5×1.32in, one side: the goal to meet, the power, the points
const PREST_FOOT='#4a3a6e';
function prestigeTile(k,ring){const t=F.PRESTIGE[k],L=PRESTIGE_LOOK[k];
  return '<div class="btile btW" style="--c:'+PREST_FOOT+(ring?';box-shadow:inset 0 0 0 .055in '+ring:'')+'">'+artLayer(L.art)
  +'<div class="bt-top vt-top"><span class="bt-crest">'+LU('crown')+'</span>'
    +'<span class="bt-tcol"><span class="'+nmCls(t.nm)+'">'+t.nm+'</span><span class="bt-trig bt-goal">'+t.need+'</span></span></div>'
  +'<div class="bt-foot vt2"><span class="vt-own"><span class="ac">'+LU(L.ic)+'</span><span class="vt-txt">'+t.power+'</span></span>'
    +stars(F.DIALS.prestigePts)+'</div></div>';}
// the GOOD printed on a wharf slot; a building raised there covers it
function goodSeat(good){const g=good==='grain';
  return '<div class="gseat">'+LU(g?'grain':'hops')+'<span class="gs-t"><b>'+(g?F.DIALS.grainSlot:F.DIALS.hopsSlot)+'</b>'
    +(g?'':'<span class="gs-c">'+LU('sailboat')+' = '+LU('grain')+'</span>')+'</span></div>';}

// the BEER TILE (2.4×1in): the start age prints in the die seat, the numbered cask is the age it can reach,
// the trick sits at the foot
function beerTile(b){const B=F.BEERS[b],L=BEER_LOOK[b];
  return '<div class="ctile ctB" style="--c:'+L.c+'">'
    +'<div class="ct-art"><img src="'+ART_DIR+'cask-'+b+'.png" alt=""></div>'
    +'<div class="ct-seat" data-die-seat title="set your die to this face when you brew">'+LU('dice-'+B.start)+'</div>'
    +'<div class="ct-main"><div class="ct-hd2"><span class="ct-q2" title="ages up to '+B.max+'">'+LU('quality-'+B.max)+'</span><span class="ct-nm2">'+B.nm+'</span></div>'
      +(B.tk?'<span class="ct-act2"><span class="ac">'+LU(L.ai)+'</span><span class="t">'+B.tk+'</span></span>':'')+'</div>'
  +'</div>';}
// a RECIPE CARD (1.85×2.55in) in its carved frame, black oak and gold for a strong beer: the beer and its trick above; the name, the age it can reach, the cost
// and the start age at the foot, the strip that shows when cards are fanned
function recipeCard(b){const B=F.BEERS[b],L=BEER_LOOK[b];
  return '<div class="rco" style="--c:'+L.c+'" title="'+STEP_NM[B.step]+'"><div class="win"><img src="'+ART_DIR+'cask-'+b+'.png" alt=""></div><img class="fr" src="'+ART_DIR+'board/frame-'+(B.step==='strong'?'strong':'recipe')+'.webp" alt="">'
  +'<div class="stp">'+STEP_NM[B.step]+'</div>'+(B.tk?'<div class="tag'+(B.tk.length>20?' two':'')+'">'+LU(L.ai)+'<span>'+B.tk+'</span></div>':'')
  +'<div class="ft"><div class="nm">'+LU('quality-'+B.max,'q')+B.nm+'</div><div class="ln">'+(B.g?'<span class="gc">'+LU('grain')+B.g+'</span>':'')+(B.h?'<span class="gc">'+LU('hops')+B.h+'</span>':'')
  +'<svg viewBox="0 0 10 12"><path d="M1 1L9 6L1 11z" fill="#8a6a3c"/></svg>'+LU('dice-'+B.start,'d')+'</div></div></div>';}

// the SHIP TILE (2.5×3in): the port painting under the line's colour, the cargo it brings top right,
// one 1in berth a cask; the top berth is the last to fill, and filling it sails the Ship
const SHIP_H=()=>3;
function shipTile(d){const c=lineC(d.line),cap=d.b;
  const cg=d.ch?'':'<span class="st-cost">+'+cost(d.g,d.h)+'</span>';
  let rows='<div class="st-trig"><div class="st-toprow"><span class="st-k">'+(d.line?LU('kontor-'+d.line)+' '+F.LINES[d.line].nm:LU('kontor')+' Any line')+'</span>'
      +'<span class="st-meta">'+(d.ch?'<span class="st-cost">Charter</span>':cg)+'</span></div>'
    +'<div class="st-seat st-tseat" title="the last berth: fill it and the Ship sails at once; its owner keeps the Ship and wins a building"><span class="st-num">'+cap+'</span><span class="st-go">'+LU(QI)+'<b class="amp">&amp;</b>'+LU('sail')+'</span>'
      +'<span class="st-hop">+'+LU('building-2')+' '+F.DIALS.fillPts+'★</span></div></div>';
  for(let i=cap-1;i>=1;i--)rows+='<div class="st-berth"><div class="st-seat"><span class="st-num">'+i+'</span><span class="st-ghost">'+LU(QI)+'</span></div></div>';
  rows+='<div class="st-hold"></div>';
  return '<div class="stile" style="--c:'+c+';height:'+SHIP_H()+'in">'+artLayer(d.line&&!d.ch?LINE_LOOK[d.line].art:'ship-back.png')+'<div class="st-wash"></div>'+rows+'</div>';}
// a Ship's back: the line and nothing else
function shipBack(l){return '<div class="stile ship-back" style="--c:'+(l?lineC(l):'#33445a')+';height:'+SHIP_H()+'in">'
  +'<div class="artbg"><img class="artbg-img" src="'+ART_DIR+'ship-back.png" alt=""></div>'
  +(l?'<div class="st-wash"></div><div class="st-trig"><div class="st-toprow"><span class="st-k">'+LU('kontor-'+l)+' '+F.LINES[l].nm+'</span></div></div>':'')+'</div>';}
function tok(d){const art={wheat:'grain',sprout:'hops'}[d.ic];   // the big .7in goods tokens carry the grain/hops art
  return '<div class="tok" style="--c:'+d.c+'">'+(art?'<img class="ai" src="art/icons/'+art+'.png" alt="">':LU(d.ic))+'</div>';}
function disc(c,ic){return '<div class="disc" style="--c:'+c+'">'+LU(ic||'circle')+'</div>';}
function wtok(d){return '<div class="wtok" style="--c:'+d.c+'">'+LU(d.ic)+(d.nm?'<span>'+d.nm+'</span>':'')+'</div>';}
// a LINE TOKEN: whoever leads the line holds it
// a power as icons: > an arrow, slot a grain slot, a name its icon, anything else a word or a number
const powerRow=t=>t.split(' ').map(w=>w==='>'?'<i></i>':w==='slot'?'<em>'+LU('grain')+'</em>':/^(hops|grain|building-2|sail|ship)$/.test(w)?LU(w):'<b'+(w==='choice'?' class="w"':'')+'>'+w.replace('-','\u2212')+'</b>').join('');
function lineToken(l){return '<div class="kchit" style="--c:'+lineC(l)+'" title="'+F.LINES[l].power+'"><div class="kt1">'+LU('kontor-'+l)+'<span>'+F.DIALS.leadPts+'<u>★</u></span></div><div class="kt2">'+powerRow(F.LINES[l].show)+'</div></div>';}
// the PILOT pawn
/* the first player marker: its size and its outline, in inches; the painting runs 2 mm past it */
const FIRST={w:1.472,h:1.73,path:'M0.635 1.728L0.543 1.728L0.442 1.721L0.308 1.705L0.234 1.689L0.134 1.659L0.06 1.621L0.017 1.588L0.005 1.568L-0.002 1.545L0.005 1.457L0.032 1.398L0.039 1.365L0.026 1.235L0.058 1.1L0.087 0.647L0.07 0.515L0.105 0.377L0.1 0.342L0.072 0.257L0.073 0.222L0.092 0.181L0.159 0.111L0.223 0.082L0.284 0.035L0.378 0.001L0.408 0L0.465 0.007L0.533 0.027L0.586 0.03L0.635 0.039L0.663 0.037L0.718 0.022L0.753 0.023L0.81 0.037L0.872 0.077L0.934 0.087L0.97 0.103L0.996 0.125L1.052 0.199L1.058 0.243L1.046 0.295L1.044 0.32L1.056 0.347L1.078 0.37L1.114 0.382L1.19 0.382L1.24 0.374L1.302 0.351L1.322 0.348L1.348 0.355L1.372 0.375L1.386 0.402L1.396 0.48L1.444 0.6L1.466 0.695L1.472 0.79L1.461 0.872L1.44 0.953L1.386 1.088L1.37 1.178L1.356 1.195L1.338 1.205L1.26 1.21L1.211 1.233L1.172 1.273L1.126 1.358L1.122 1.395L1.142 1.457L1.15 1.528L1.146 1.557L1.134 1.582L1.108 1.607L1.062 1.635L0.964 1.675L0.822 1.707ZM1.17 1.06L1.196 1.051L1.22 1.033L1.248 1.004L1.268 0.973L1.302 0.888L1.314 0.833L1.318 0.785L1.308 0.678L1.298 0.635L1.282 0.6L1.262 0.573L1.238 0.551L1.211 0.539L1.178 0.535L1.128 0.542L1.094 0.563L1.072 0.598L1.064 0.645L1.088 1.008L1.1 1.032L1.118 1.05L1.142 1.06Z'};
function firstArt(b){return '<img alt="" src="'+ART_DIR+'board/first-player.webp" style="display:block;width:'+(FIRST.w+2*b)+'in;height:'+(FIRST.h+2*b)+'in">';}
function firstTok(){return '<span class="firsttok" title="First player">'+LU('first-player')+'</span>';}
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
var HC_CSS2="\n/* ===== THE COMPONENT REFIT \u2014 cask TILES (2.5x1) \u00b7 buildings (2x1.32) \u00b7 carrier SHIPS ===== */\n/* CASK TILE: the beer art anchors the LEFT and fades into the beer's colour (a masked img over the\n   solid ground); the info rides the colour side. */\n.ctile{width:2.4in;height:1in;position:relative;overflow:hidden;color:#fff;background:var(--c,#777);border-radius:.09in;\n  display:flex;align-items:center;gap:.08in;padding:.09in .11in;text-shadow:0 1px 1.5px rgba(0,0,0,.55)}\n.ctile>*{position:relative;z-index:1}\n.ctile>.ct-art{position:absolute;left:0;top:0;bottom:0;width:1.2in;z-index:0;overflow:hidden;\n  -webkit-mask-image:linear-gradient(90deg,#000 24%,transparent 94%);mask-image:linear-gradient(90deg,#000 24%,transparent 94%)}\n.ctile>.ct-art img{position:relative;width:112%;height:152%;left:-6%;top:-26%;object-fit:cover;display:block}\n/* AGING side: two rows on the colour \u2014 Q\u00b7name\u00b7cost up top, perk + the track + the action below\n   (the track keeps right, past the art fade) */\n.ctA{flex-direction:column;justify-content:space-between;align-items:stretch;padding:.04in .09in .05in}\n.ctA .ct-hd{display:flex;align-items:center;gap:.06in;min-width:0}\n.ctA .ct-act2{justify-content:flex-end}\n.ctA .ct-act2 .ac{width:.26in;height:.26in}\n.ctA .ct-q{display:inline-flex;align-items:center;gap:.03in;font-weight:900;font-size:.24in;line-height:1;flex:0 0 auto}\n.ctA .ct-q svg,.ctA .ct-q .ic{width:.19in;height:.19in;stroke-width:2.2;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.6))}\n.ctA .ct-nm{font-variant:small-caps;font-weight:bold;font-size:.17in;line-height:1;white-space:nowrap;overflow:hidden;flex:0 1 auto}\n.ctA .ct-cost{margin-left:auto;display:inline-flex;gap:.05in;font-weight:bold;font-size:.14in;align-items:center;flex:0 0 auto;background:rgba(0,0,0,.34);border-radius:.14in;padding:.025in .07in}\n.ctA .ct-cost .gc{gap:.02in;font-size:.14in}.ctA .ct-cost .gc svg,.ctA .ct-cost .gc .ic{width:.16in;height:.16in}\n.ctA .ct-bot{display:flex;align-items:center;justify-content:flex-end;gap:.06in;min-width:0}\n.ctA .ct-perk{position:absolute;left:.08in;bottom:.05in;z-index:1;max-width:.92in;font-size:.078in;font-style:italic;line-height:1.1;opacity:.95}\n.ctA .ct-perk b{font-size:.105in;font-style:normal}\n.ctA .ct-perk .ic,.ctA .ct-perk svg{width:.1in;height:.1in}\n.ctA .ct-step{width:.36in;height:.25in;border:1.9px solid rgba(255,255,255,.92);border-radius:.05in;\n  display:flex;align-items:center;justify-content:center;font-size:.15in;font-weight:bold;flex:0 0 auto;background:rgba(0,0,0,.14)}\n.ctA .ct-step.rdy{border-color:#4a6b3a;background:#4a6b3a;box-shadow:0 1px 2px rgba(0,0,0,.4)}\n.ctA .ct-step.rdy svg,.ctA .ct-step.rdy .ic{width:.19in;height:.19in;stroke-width:2.4}\n.ctA .ct-step.start{border-style:dashed}\n.ctA .ct-step.start svg,.ctA .ct-step.start .ic{width:.18in;height:.18in}\n/* WHARF side: the die seat LEFT (the Q prints IN it; the parked die covers it), name over action mid,\n   the art on the RIGHT fading leftward into the colour */\n.ctB{padding-right:.15in}\n.ctB>.ct-art{left:auto;right:0;-webkit-mask-image:linear-gradient(270deg,#000 24%,transparent 94%);mask-image:linear-gradient(270deg,#000 24%,transparent 94%)}\n.ctB .ct-seat{flex:0 0 auto;width:.56in;height:.56in;border:2px dashed rgba(255,255,255,.88);border-radius:.07in;\n  display:flex;align-items:center;justify-content:center;gap:.025in;font-weight:900;font-size:.24in;background:rgba(0,0,0,.18);position:relative}\n.ctB .ct-seat svg,.ctB .ct-seat .ic{width:.19in;height:.19in;stroke-width:2.2;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.6))}\n.ctB .ct-main{flex:1;display:flex;flex-direction:column;gap:.05in;min-width:0;max-width:1.54in}\n.ctB .ct-nm2{font-variant:small-caps;font-weight:bold;font-size:.18in;line-height:1;white-space:nowrap;overflow:hidden;text-align:left}\n.ctile .ct-act2{display:flex;align-items:center;gap:.05in;font-size:.13in;line-height:1.05;font-weight:600;min-width:0}\n.ctile .ct-act2 .ac{display:inline-flex;align-items:center;justify-content:center;width:.28in;height:.28in;border-radius:50%;background:rgba(255,255,255,.92);flex:0 0 auto}\n.ctile .ct-act2 .ac svg,.ctile .ct-act2 .ac .ic{width:.16in;height:.16in;color:#23201c;stroke-width:2.1}\n.seatdie{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:2}\n/* BUILDING 2x1.32 \u2014 art-forward (the reference look): big serif name over the art, ONE foot row:\n   the effect left, the cost BIG at right, in the verb colour fading up from the bottom. */\n.btile{width:2.5in;height:1.32in;position:relative;overflow:hidden;color:#fff;background:var(--c,#3a3342);\n  display:flex;flex-direction:column;justify-content:space-between;text-shadow:0 1px 2px rgba(0,0,0,.6);border-radius:.09in}\n.btile>*{position:relative;z-index:1}.btile>.artbg{position:absolute;inset:0;z-index:0}\n.btile .artbg.scrim::after{background:linear-gradient(180deg,rgba(0,0,0,.44),rgba(0,0,0,.04) 40%,rgba(0,0,0,.04) 62%,rgba(0,0,0,.35))}\n.btile .bt-top{display:flex;align-items:center;gap:.06in;padding:.08in .1in 0}\n.btile .bt-ic{flex:0 0 auto;display:inline-flex}.btile .bt-ic svg,.btile .bt-ic .ic{width:.21in;height:.21in;stroke-width:1.9;filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}\n.btile .bt-nm{font-variant:small-caps;font-weight:bold;font-size:.185in;line-height:1;flex:1;white-space:nowrap;overflow:hidden}\n.btile .bt-nm.long{font-size:.148in}\n.btile .bt-nm.xlong{font-size:.128in}\n.btile .bt-foot{position:relative;z-index:1;background:none;\n  padding:.12in .1in .07in;display:flex;align-items:center;gap:.07in}\n.btile .bt-foot::before{content:\"\";position:absolute;inset:0;z-index:-1;opacity:.7;\n  background:linear-gradient(to top,var(--c) 0%,var(--c) 70%,transparent 100%)}\n.btile .bt-eff{font-size:.15in;font-weight:600;line-height:1.1;flex:1;min-width:0}\n.btile .bt-eff::first-letter{text-transform:uppercase}\n.btile .bt-eff .ic,.btile .bt-eff svg{width:.15in;height:.15in;vertical-align:-.02in}\n.btile .bt-eff .g{color:#ffe08a}.btile .bt-eff .h{color:#c4e69c}\n.btile .bt-cost{flex:0 0 auto;display:inline-flex;align-items:center;font-weight:bold;font-size:.14in;background:rgba(0,0,0,.34);border-radius:.14in;padding:.025in .07in}\n.btile .bt-cost .gc{gap:.02in;font-size:.14in}.btile .bt-cost .gc svg,.btile .bt-cost .gc .ic{width:.16in;height:.16in}\n.btile .g,.stile .g,.ctile .g{color:#ffe08a}.btile .h,.stile .h,.ctile .h{color:#c4e69c}\n.btile .diech svg,.btile .diech .ic{width:.14in;height:.14in;vertical-align:-.025in}\n/* BUILDING \u2014 floor side: WILD, nothing else */\n.btF .artbg{filter:grayscale(.55) brightness(.72)}\n.btF .bt-wild{flex:1;display:flex;align-items:center;justify-content:center;gap:.08in;font-size:.24in;font-weight:900;letter-spacing:1px}\n.btF .bt-circ{display:inline-flex;align-items:center;justify-content:center;width:.34in;height:.34in;border-radius:50%;background:rgba(255,255,255,.92)}\n.btF .bt-circ svg,.btF .bt-circ .ic{width:.2in;height:.2in;color:#23201c;stroke-width:2.1}\n.btF .bt-sub{text-align:center;font-variant:small-caps;font-weight:bold;font-size:.095in;opacity:.9;padding-bottom:.07in}\n.stile{width:2.5in;flex:0 0 auto;position:relative;overflow:hidden;color:#fff;background:var(--c,#33445a);border-radius:.09in;\n  display:flex;flex-direction:column;text-shadow:0 1px 1.5px rgba(0,0,0,.55)}\n/* the hold: full-height port art under a kontor-colour wash + faint planking \u2014 the tile reads\n   as a ship of ITS port, never as blank board */\n.stile>.artbg{position:absolute;inset:0;z-index:0}\n.stile>.artbg.scrim::after{content:none}\n.stile>.artbg img{filter:saturate(1.12) contrast(1.06)}\n/* the wharf paintings carry flat cream mats top+bottom (the letterbox gotcha) — ride the art 125% tall, shifted up, so BOTH mats crop off and the dock scene reaches the tile foot (the ship back keeps the plain fill; bakeArt mirrors this window for the PNG export) */\n.stile:not(.ship-back)>.artbg img.artbg-img{height:125%;top:-13%;bottom:auto}\n.stile .st-wash{position:absolute;inset:0;z-index:0;\n  background:var(--c);\n  -webkit-mask-image:linear-gradient(180deg,#000 0,#000 .3in,rgba(0,0,0,.3) .95in,rgba(0,0,0,.3) 100%);\n  mask-image:linear-gradient(180deg,#000 0,#000 .3in,rgba(0,0,0,.3) .95in,rgba(0,0,0,.3) 100%)}\n.stile>.st-trig,.stile>.st-berth{position:relative;z-index:1}\n/* the TRIGGER berth (top 1in): identity above, its own marked seat below \u2014 the last cask covers it and sails */\n.stile .st-trig{flex:0 0 1in;display:flex;flex-direction:column}\n.stile .st-toprow{display:flex;justify-content:space-between;align-items:center;gap:.08in;padding:.06in .1in 0;flex:0 0 auto}\n.stile .st-k{display:inline-flex;align-items:center;gap:.06in;font-variant:small-caps;font-weight:bold;font-size:.185in;min-width:0;white-space:nowrap;overflow:hidden}\n.stile .st-k svg,.stile .st-k .ic{width:.2in;height:.2in;flex:0 0 auto;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.5))}\n.stile .st-meta{display:inline-flex;align-items:center;gap:.09in;flex:0 0 auto}\n.stile .st-gate{font-weight:900;font-size:.16in;display:inline-flex;align-items:center;gap:.02in}\n.stile .st-cost{font-weight:bold;font-size:.14in;display:inline-flex;align-items:center;background:rgba(0,0,0,.34);border-radius:.14in;padding:.025in .07in}\n.stile .st-gate svg,.stile .st-gate .ic{width:.17in;height:.17in}\n.stile .gc{display:inline-flex;align-items:center;gap:.02in;font-weight:bold}\n.stile .gc svg,.stile .gc .ic{width:.16in;height:.16in;flex:0 0 auto}\n/* the SEAT \u2014 one grammar with the die seat: dashed outline = a component parks on this footprint */\n.stile .st-seat{position:relative;flex:1;margin:.055in .07in .06in;border:2px dashed rgba(255,255,255,.72);border-radius:.07in;\n  display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.12)}\n.stile .st-berth{flex:0 0 1in;display:flex;flex-direction:column}\n.stile .st-hold{flex:1 1 auto;position:relative;z-index:0}\n.stile .st-num{position:absolute;left:.05in;top:.05in;min-width:.2in;height:.2in;padding:0 .03in;border-radius:.04in;\n  background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-size:.13in;font-weight:900}\n.stile .st-ghost{opacity:.38}.stile .st-ghost svg,.stile .st-ghost .ic{width:.3in;height:.3in}\n.stile .st-go{display:inline-flex;align-items:center;gap:.06in}\n.stile .st-go svg,.stile .st-go .ic{width:.26in;height:.26in;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}\n.stile .st-go .amp{font-family:Georgia,serif;font-weight:bold;font-size:.19in;line-height:1}\n";
var HC_CSS3='.ctB .ct-start{display:inline-flex;align-items:center;gap:.03in;font-size:.105in;font-weight:600;opacity:.95;background:rgba(0,0,0,.28);border-radius:.1in;padding:.015in .05in;align-self:flex-start}.ctB .ct-start b{font-size:.13in}.ctB .ct-start svg,.ctB .ct-start .ic{width:.12in;height:.12in}'
/* BUILDING standard-verb chip — the cask tiles' .ac circle, same size, same grammar */
+'.btile .bt-eff.bt-act{display:inline-flex;align-items:center;gap:.06in;font-variant:small-caps;font-weight:bold;font-size:.16in}'
+'.btile .ac{display:inline-flex;align-items:center;justify-content:center;width:.28in;height:.28in;border-radius:50%;background:rgba(255,255,255,.92);flex:0 0 auto}'
+'.btile .ac svg,.btile .ac .ic{width:.16in;height:.16in;color:#23201c;stroke-width:2.1}'

/* ILLUSTRATED ICONS — the art <img> tracks the .ic sizing everywhere the CSS pairs "svg,.ic";
   these cover the few svg-only spots + give any unsized site a 1em fallback */
+'img.ai{width:1em;height:1em;object-fit:contain;vertical-align:-.13em}'
+'.tok img.ai{width:.5in;height:.5in}.disc img.ai{width:.22in;height:.22in}.wtok img.ai{width:.32in;height:.32in}'
/* the white action circles RETIRE — a cask tile shows the bare
   action icon at the full height the circle had; a building shows it at TWICE that (unmissable) */
+'.ctile .ct-act2 .ac{background:transparent;border-radius:0;width:.3in;height:.3in}'
+'.ctile .ct-act2 .ac svg,.ctile .ct-act2 .ac .ic{width:.3in;height:.3in}'
+'.ctA .ct-act2 .ac{width:.3in;height:.3in}'
+'.btile .ac{background:transparent;border-radius:0;width:.56in;height:.56in}'
+'.btile .ac svg,.btile .ac .ic{width:.56in;height:.56in}'
/* the numbered QUALITY-cask marks (the number rides the icon, age-3 style) */
+'.ctA .ct-q img.ai{width:.36in;height:.36in}'
+'.ctB .ct-seat img.ai{width:.44in;height:.44in}'
+'.card .c-strip .c-rung{background:none;padding:0}.card .c-strip .c-rung img.ai{width:.3in;height:.3in}'
/* building action rows — icon hugs the text (the sticker art carries its own
   transparent margin), and the description prints sentence case, never small-caps */
+'.btile .bt-eff.bt-act{gap:0;font-variant:normal}'
/* the die MODIFIER marks print big inline in building effects (class dlift — print.html owns .dl) */
+'.btile .bt-eff img.ai.dlift{width:.34in;height:.34in;vertical-align:-.12in;margin-right:.01in}'
/* ONE consistent big icon size on building feet; the icon pulls ~1mm left,
   the text + cost BOTTOM-ALIGN beside it and long text wraps UPWARD (flex-end) */
+'.btile .bt-foot{align-items:flex-end}'
+'.btile .bt-eff.bt-act{align-items:flex-end}'
+'.btile .ac{width:.5in;height:.5in;margin:0 .02in -.02in -.04in}'
+'.btile .ac svg,.btile .ac .ic{width:.5in;height:.5in}'
+'.btile .bt-etext{padding-bottom:.035in;min-width:0}'
+'.btile .bt-cost{margin-bottom:.02in}'
/* the cask tile action chip grows the same way — negative margins absorb the growth so the
   title and the start/ready line never move */
+'.ctile .ct-act2{gap:0}'
+'.ctile .ct-act2 .ac{width:.44in;height:.44in;margin:-.07in .025in -.07in 0}'
+'.ctile .ct-act2 .ac svg,.ctile .ct-act2 .ac .ic{width:.44in;height:.44in}'
+'.ctA .ct-act2 .ac{width:.44in;height:.44in}'
/* the seat holds the START die face; the quality mark heads the title row; the
   action sits at the foot of the main column */
+'.ctB .ct-main{justify-content:space-between;padding:.03in 0}'
+'.ctB .ct-hd2{display:flex;align-items:center;gap:.045in;min-width:0}'
+'.ctB .ct-hd2 img.ai{width:.4in;height:.4in;flex:0 0 auto;margin:-.03in 0}'
/* ship tiles: the berth imagery reads at arm\'s length — bigger cask-&-sail on the
   trigger, and the waiting berths\' cask ghost prints FULL-STRENGTH (the grey-out was invisible) */
+'.stile .st-go svg,.stile .st-go .ic{width:.42in;height:.42in}'
+'.stile .st-ghost{opacity:1}'
+'.stile .st-ghost svg,.stile .st-ghost .ic{width:.48in;height:.48in}'
/* the mark's start-face chip on the building top row */
+'.btile .bt-ms{flex:0 0 auto;display:inline-flex;align-items:center;margin-right:.02in}'
+'.btile .vt-row{display:flex;align-items:center;width:100%}'
+'.btile .vt-pub{position:absolute;right:-.06in;bottom:-.06in;z-index:3;display:flex;align-items:flex-start;justify-content:flex-start;width:.82in;height:.82in;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.45);border-radius:.09in;padding:.045in 0 0 .045in;margin:0}'
+'.btile .vt-led{border-style:dashed;align-items:center;justify-content:center;padding:0;opacity:.85}'   /* the LEDGER SEAT (unused) */
+'.btile .vt-led svg,.btile .vt-led .ic,.btile .vt-led img.ai{width:.3in;height:.3in;opacity:.75}'
+'.btile .vt-top{align-items:flex-start}'
+'.btile .bt-tcol{display:flex;flex-direction:column;gap:.02in;min-width:0;flex:1}'
+'.btile .bt-trig{font-variant:small-caps;font-weight:bold;font-size:.13in;line-height:1;opacity:.95}'
+'.btile .vt2{align-items:center;gap:.05in;padding-right:.62in}'
+'.btile .vt2 .vt-own{display:inline-flex;align-items:center;gap:0;min-width:0}'
+'.btile .vt2 .ac .starmark{width:.5in!important;height:.5in!important;vertical-align:0}'
+'.btile .vt2 .ac{margin:0;position:relative;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center}'
+'.btile .vt2 .ac svg{color:#f4ead0;filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}'
+'.btile .vt2 .ac svg.h,.btile .vt2 .ac .h{color:#c4e69c}'
+'.btile .vt2 .vt-txt{font-size:.15in;font-weight:600;line-height:1.1;margin-left:.03in;min-width:0;text-wrap:balance}'
+'.btile .vsep{font-weight:900;font-size:.2in;line-height:1;margin:0;flex:0 0 auto}'
+'.btile .vnum{font-weight:900;font-size:.24in;line-height:1;margin-right:.015in;text-shadow:0 1px 2px rgba(0,0,0,.7)}'
+'.btile .vt-pub .ic,.btile .vt-pub img.ai,.btile .vt-pub svg{width:.55in;height:.55in}'
+'.btile .vt-own{display:inline-flex;align-items:center;gap:.015in}'
+'.btile .starmark,.itile .starmark{width:.26in!important;height:.26in!important;vertical-align:-.08in}'
+'.btile .bt-crest{flex:0 0 auto;margin-right:.05in;display:inline-flex}.btile .bt-crest .ic,.btile .bt-crest img.ai{width:.34in;height:.34in}'
+'.btile .bt-ms img.ai,.btile .bt-ms svg{width:.24in;height:.24in;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}'
+'.btile .bt-nm{white-space:normal;overflow:visible;line-height:1.02}'
+'.btile .bt-nm.long{font-size:.16in}'
+'.btile .bt-cond{font-variant:small-caps;font-weight:bold;font-size:.13in;line-height:1;opacity:.95;display:inline-flex;align-items:center;gap:.025in}'
+'.btile .bt-cond img.ai,.btile .bt-cond svg{width:.17in;height:.17in}'
+'.btile .btF2{align-items:center;gap:.06in}'
+'.btile .btF2 .ac{width:.5in;height:.5in;margin:0;flex:0 0 auto}'
+'.btile .btF2 .ac svg,.btile .btF2 .ac .ic{width:.5in;height:.5in}'
+'.btile .bt-2col{display:flex;flex-direction:column;justify-content:center;gap:.025in;min-width:0;flex:1}'
+'.btile .btF2 .bt-etext{padding-bottom:0;font-size:.15in;font-weight:600;line-height:1.1}'
+'.btile .btFC{flex-direction:column;align-items:flex-start;gap:.02in;padding-top:.14in}'
+'.btile .bt-nm,.btile .bt-cond,.btile .bt-eff,.btile .bt-etext{text-align:left}'   // the face owns its alignment — a centering ancestor (the app's board slot) must never restyle a printed component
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
+'.btile .vt-pub.vt-pts{border-style:solid;width:.6in;height:.6in;right:-.04in;bottom:-.04in;align-items:center;justify-content:center;gap:0;padding:0;font-weight:900;font-size:.24in;line-height:1;color:#ffd24a}'   // the star-N glyph alone — a right-sized box, the foot's text gains the width
+'.btile .vt-pts .starmark{width:.46in!important;height:.46in!important;vertical-align:0!important}'
+'.btile.kbt .bt-nm{font-size:.15in}.btile.kbt .kb-seat{position:absolute;right:.06in;top:.3in;width:.42in;height:.42in;border:2px dashed rgba(255,255,255,.85);border-radius:.06in;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.2)}'
+'.btile.kbt .kb-seat img.ai,.btile.kbt .kb-seat svg{width:.3in;height:.3in;opacity:.7}'
+'.btile.kbt .btFC{padding-top:.06in;gap:.02in}.btile.kbt .bt-cond{max-width:.64in;font-size:.12in;white-space:normal;line-height:1.1}.btile.kbt .ac,.btile.kbt .ac svg,.btile.kbt .ac .ic{width:.44in;height:.44in}'   // the condition line wraps in the band left of the die seat; the action icon sits below the seat
+'.stile .st-chit{display:inline-flex;align-items:center;gap:.04in;border:2px dashed rgba(255,255,255,.8);border-radius:.05in;padding:.01in .05in}'

+'.kchit{width:1.14in;height:.94in;border-radius:.18in;background:var(--c,#6f6253);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.03in;line-height:1;box-shadow:inset 0 0 0 .03in #fff5;font-family:Georgia,serif;text-shadow:0 1px 2px rgba(0,0,0,.6)}'
+'.kt1,.kt2{display:flex;align-items:center;justify-content:center;gap:.02in;white-space:nowrap}.kt1 span{font-weight:bold;font-size:.25in}.kt1 u{text-decoration:none;color:#ffd75e;font-size:.21in}.kt1 img.ai,.kt1 .ic{width:.44in;height:.44in;margin:0}'
+'.kt2{height:.28in;font-size:.17in;gap:.012in}.kt2 img.ai,.kt2 .ic{width:.235in;height:.235in;margin:0;flex:none}.kt2 .w{font-size:.1in;margin-left:-.015in}.kt2 i{flex:none;border:.05in solid transparent;border-left:.075in solid #fff4d8;border-right:0}.kt2 em{display:grid;place-items:center;width:.28in;height:.28in;border-radius:.04in;background:#f3e6c4}'
+'.stile .st-hop{position:absolute;right:.05in;bottom:.05in;display:inline-flex;align-items:center;gap:.01in;height:.2in;padding:0 .04in;border-radius:.04in;background:rgba(0,0,0,.5);font-size:.12in;font-weight:900}'
+'.stile .st-hop img.ai,.stile .st-hop .ic{width:.15in;height:.15in}';
var HC_CSS6=''
/* the building tile's second line, the goal of a prestige building, the start face on a recipe */
+'.btile .bt-crest{margin-right:0}.btile .bt-goal{font-size:.115in;font-variant:normal;font-style:italic}'
+'.btile .vt-own .ac{flex:0 0 auto}.btile .bt-top .bt-cost{margin:0;align-self:flex-start}'
+'.card .c-costpanel .ctrick{display:inline-flex;align-items:center;gap:.04in;font-size:.115in;font-weight:600;line-height:1.1;max-width:1.4in;text-align:left}'
+'.card .c-costpanel .ctrick img.ai{width:.34in;height:.34in;flex:0 0 auto}'
+'.card .c-strip .c-start img.ai{width:.2in;height:.2in}'
/* the good printed on a wharf slot: the dashed seat every empty place on the board wears */
+'.gseat{width:2.5in;height:1.32in;box-sizing:border-box;border:2px dashed rgba(255,255,255,.72);border-radius:.09in;background:rgba(20,14,8,.34);color:#f4ead0;display:flex;align-items:center;justify-content:center;gap:.1in;text-shadow:0 1px 3px rgba(0,0,0,.85)}'
+'.gseat>img.ai{width:.86in;height:.86in;filter:drop-shadow(0 2px 5px rgba(0,0,0,.65))}'
+'.gseat .gs-t{display:flex;flex-direction:column;align-items:center;line-height:1}.gseat .gs-t b{font-size:.5in}'
+'.gseat .gs-c{display:inline-flex;align-items:center;gap:.03in;font-size:.15in;font-weight:bold;margin-top:.04in}'
+'.gseat .gs-c img.ai{width:.24in;height:.24in}.gseat .gs-c .ic{width:.19in;height:.19in;color:#ffe08a}'
/* names are set in Pirata One, rules text in Georgia */
+'@font-face{font-family:"Pirata One";src:url(art/fonts/pirata-one.woff2) format("woff2");font-display:block}'
/* the recipe card in its carved frame */
+'.rco{position:relative;width:1.85in;height:2.55in;overflow:hidden;border-radius:.07in;background:#3c2414;color:#2b2018;font-family:Georgia,serif;line-height:normal}.rco>*{position:absolute}.rco .fr{inset:0;width:100%;height:100%;pointer-events:none}'
+'.rco .win{left:.13in;top:.13in;width:1.59in;height:1.62in;overflow:hidden;background:#efe5cd}.rco .win img{position:absolute;left:-.18in;top:-.16in;width:1.95in;height:auto}'
+'.rco .stp{left:0;right:0;top:.31in;text-align:center;font:small-caps bold .14in/1 Georgia,serif;color:#fff;text-shadow:0 0 .03in #1d120a,0 0 .05in #1d120a,0 .01in .02in #1d120a}'
+'.rco .tag{left:50%;transform:translateX(-50%);bottom:.87in;max-width:1.46in;white-space:nowrap;display:flex;align-items:center;gap:.05in;margin:0;padding:.025in .09in .025in .05in;background:#f6ecd2;color:#2b2018;border-radius:.05in;font:bold .11in/1.15 Georgia,serif;box-shadow:0 .015in .04in #0009}.rco .tag.two{white-space:normal;width:1.3in}.rco .tag img.ai{width:.27in;height:.27in;flex:0 0 auto;margin:0}'
+'.rco .ft{left:.17in;right:.17in;top:1.79in;height:.57in;display:block;padding:0}'
+'.rco .nm{position:absolute;left:0;right:0;top:0;height:.29in;border-radius:.04in;background:linear-gradient(#fff3,#0000 45%,#0003),var(--c);box-shadow:0 0 0 .012in #c9a45c,0 0 0 .022in #3a2412;color:#fff;text-shadow:0 .01in .03in #000a;display:flex;align-items:center;justify-content:center;gap:.06in;font:.2in/.29in "Pirata One",Georgia,serif;letter-spacing:.014in}'
+'.rco .ln{position:absolute;left:0;right:0;top:.305in;height:.26in;display:flex;align-items:center;justify-content:center;gap:.07in;font:bold .2in/1 Georgia,serif}'
+'.rco .ln .gc{display:inline-flex;align-items:center;gap:.01in;color:#2b2018}.rco .ln .gc img.ai{width:.27in;height:.27in}.rco .nm img.q{width:.24in;height:.24in}.rco .ln svg{width:.09in;height:.11in}.rco .ln img.d{width:.24in;height:.24in}'
/* the first player marker, beside a name */
+'.firsttok{display:inline-flex;vertical-align:middle}.firsttok img.ai{width:1.7em;height:1.7em;object-fit:contain}'
/* the pilot */
+'.pilotpawn{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#f4ead0;border:3px solid #2b2018;box-shadow:0 2px 6px rgba(0,0,0,.55)}'
+'.pilotpawn img.ai{width:26px;height:26px}'
/* ICON SIZES on the printed faces. The art fills about four fifths of its square, so the margins tuck the empty edge away */
+'.btile .bt-top{padding:.06in .05in 0 .06in;gap:.03in}.btile .bt-crest{margin:-.01in -.02in -.1in -.02in}.btile .bt-crest .ic,.btile .bt-crest img.ai{width:.48in;height:.48in}.btile .bt-tcol{padding-top:.03in}'
+'.btile .bt-cost{padding:.025in .06in .025in .04in}.btile .bt-cost .gc{font-size:.17in;gap:.005in}.btile .bt-cost .gc svg,.btile .bt-cost .gc .ic{width:.31in;height:.31in;margin:-.06in -.035in -.06in -.03in}'
+'.btile .vt2{padding:.1in .7in .05in .05in}.btile .vt2 .ac,.btile .vt2 .ac svg,.btile .vt2 .ac .ic{width:.66in;height:.66in}.btile .vt2 .ac{margin:-.08in -.03in -.04in -.03in}'
+'.btile .vt-pub.vt-pts{width:.72in;height:.72in}.btile .vt-pts .starmark{width:.64in!important;height:.64in!important}'
+'.ctB .ct-hd2 img.ai{width:.5in;height:.5in;margin:-.06in -.02in -.06in -.03in}.ctile .ct-act2 .ac{width:.52in;height:.52in;margin:-.08in .01in -.08in -.04in}.ctile .ct-act2 .ac svg,.ctile .ct-act2 .ac .ic{width:.52in;height:.52in}.ctB .ct-seat img.ai{width:.5in;height:.5in}'
+'.rco .tag{gap:0;padding:.02in .07in .02in .02in;font-size:.115in;max-width:1.52in}.rco .tag img.ai{width:.42in;height:.42in;margin:-.06in 0 -.06in -.03in}.rco .tag.two{width:1.4in}'
+'.rco .nm{gap:.03in}.rco .nm img.q{width:.38in;height:.38in;margin:-.05in 0 0 -.06in}.rco .ln{gap:.06in;font-size:.23in}.rco .ln .gc{gap:0}.rco .ln .gc img.ai{width:.36in;height:.36in;margin:-.05in -.03in}.rco .ln img.d{width:.31in;height:.31in;margin:-.03in}'
+'.stile .st-k svg,.stile .st-k .ic{width:.34in;height:.34in;margin:-.04in -.03in -.04in -.04in}.stile .st-cost{font-size:.18in}.stile .gc svg,.stile .gc .ic{width:.34in;height:.34in;margin:-.06in -.03in}'
+'.stile .st-go{margin-right:.62in;gap:0}.stile .st-go svg,.stile .st-go .ic{width:.52in;height:.52in}.stile .st-ghost svg,.stile .st-ghost .ic{width:.66in;height:.66in}'
+'.stile .st-hop{height:.3in;font-size:.17in;right:.04in;bottom:.04in}.stile .st-hop img.ai,.stile .st-hop .ic{width:.32in;height:.32in;margin:0 -.02in}'
+'.kt1 img.ai,.kt1 .ic{width:.5in;height:.5in;margin:-.03in}.kt2{height:.32in}.kt2{gap:0}.kt2 img.ai,.kt2 .ic{width:.28in;height:.28in;margin:0 -.035in}.kt2 i{margin:0 .01in 0 .02in}.kt2 .w{margin-left:.01in}.kt2 em{width:.3in;height:.3in}'
+'.tok img.ai{width:.66in;height:.66in}.wtok img.ai{width:.56in;height:.56in;margin:-.08in 0 -.05in}'
+'.ptdisc .pt-ic .ic{width:.5in;height:.5in;margin:-.08in 0 -.07in}'
+'.gseat>img.ai{width:1.02in;height:1.02in}.gseat .gs-c img.ai{width:.36in;height:.36in}.gseat .gs-c{font-size:.2in}';
if(typeof document!=='undefined'&&document.createElement){var st=document.createElement('style');st.id='hc-cards';st.textContent=HC_CSS+HC_CSS2+HC_CSS3+HC_CSS4+HC_CSS5+HC_CSS6;
  var hst=document.head||document.documentElement;if(hst&&typeof hst.appendChild==='function')hst.appendChild(st);}   // headless harness stubs skip the injection
window.HC={LU,LUX,ICON_ART,cost,ART_ON,SHIP_H,QI,VP,DIE,slug,artLayer,ART_DIR,BEER_LOOK,LINE_LOOK,TILE_LOOK,PRESTIGE_LOOK,STEP_NM,GOODS,lineC,buildingTile,prestigeTile,goodSeat,beerTile,recipeCard,shipTile,shipBack,tok,disc,wtok,lineToken,pilotTok,FIRST,firstArt,firstTok};
})();
