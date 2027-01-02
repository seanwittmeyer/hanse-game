// Brew, the merchant brewers of the Hanse — WHY IT HAPPENED. engine.js gives every log line its cause (`by`); this puts the causes in words.
//   touches(s, e, me)  did log line e happen to player me: something gained, paid, lost, landed or changed
//   explain(s, e, me)  why, as a few steps in the order they happened: [icon, one short sentence]
// It reads only what the engine wrote down, so it can't tell another story than the rules did. It explains the one line it is asked about.
// playtests/verify.js checks that no line that touches a player is left without a reason.
(function(root){
'use strict';
const inNode=typeof module!=='undefined'&&module.exports,E=inNode?require('./engine.js'):root.MBE,W=inNode?require('./why.js'):root.MBW,D=E.D;
const {DIALS,LINES,TOWNS,BEERS,TILES,SAYS,PRESTIGE}=D;
const MINE=['gain','buy','brew','age','up','learn','land','back','office','again','lead','start','draw','nostack','norecipe','raise','feast','flip','jopstar'];
const num=(n,w)=>n+' '+w+(n===1?'':'s'),pts=n=>num(n,'point');
const goods=(g,h)=>[g&&g+' grain',h&&num(h,'hop')].filter(Boolean).join(' and ');
const nm=t=>(TILES[t]||PRESTIGE[t]).nm,line=l=>'the '+LINES[l].nm+' line',trade=t=>TILES[t]&&TILES[t].line;
const said=(t,side)=>PRESTIGE[t]?SAYS[t]:SAYS[TILES[t].base||t][(TILES[t].base?2:0)+(side==='B'?1:0)];

function touches(s,e,me){
  if(e.k==='ending')return true;
  if(e.p===me)return MINE.includes(e.k);
  if(e.k==='lead')return e.from===me;
  if(e.k!=='raise'||e.at==='home')return false;   // on the Wharf a rival's building may change what this player's taphouses score, or give a power to everyone
  return !!PRESTIGE[e.t]||!!trade(e.t)&&E.lineCount(s.players[me],trade(e.t))>0;
}
function explain(s,e,me){
  const who=p=>p===me?'You':s.players[p].name,b=e.by||{},L=e.line;
  const office=o=>['market',who(o.p)+' paid '+goods(...TOWNS[o.t].cost)+' to open a taphouse in '+TOWNS[o.t].nm+', and the reward for that is a '+(TOWNS[o.t].gift==='recipe'?'recipe':'building')+'.'];
  // a building that came from a town: the taphouse that brought it
  const gift=d=>d&&d.k==='draw'&&d.free&&d.by&&d.by.k==='office'?[office(d.by)]:[];
  const site=r=>(r.p===me?'your ':'the ')+['first','second','third'][r.n]+' home site';
  const used=(t,side)=>side==='B'?['cellar','You ran your cellar line, which uses the '+nm(t)+' at home.']:['building-2','You used the '+nm(t)+' on the Wharf.'];
  const tile=u=>[used(u.t,u.side),['building-2','Its tile says: “'+said(u.t,u.side)+'”']];
  const jopen=()=>b.k==='load'?['quality-6','You loaded your Jopenbier, which gives its bonus at once.']:['quality-6','You ran your cellar line, and your Jopenbier tile at home gives its bonus on every visit.'];
  const last=x=>{const p=x.by&&x.by.k==='load'?x.by.p:x.p;return p===me?'you':s.players[p].name;};   // who loaded the last cask
  switch(e.k){
    case 'start':return [['building-2','Everyone starts with one building at home, and you chose this one.']];
    case 'gain':switch(e.why){
      case 'slot':return [['grain','A grain slot gives '+DIALS.grainSlot+' grain.']].concat(e.g>DIALS.grainSlot?[['kontor-riga','You lead the Riga line, so you gain 1 more.']]:[]);
      case 'cargo':return [['ship','You brought in this Ship, so its cargo is yours.']];
      case 'bergen':return [['kontor-bergen','You lead the Bergen line, so each Ship you bring in gives you 1 more good.']];
      case 'trade':return [used(e.t,b.k==='use'?b.side:b.k==='cellar'?'B':'A'),['hops','A line building also gives '+num(DIALS.lineHops,'hop')+'.']];
      case 'keut':case 'gose':return [['package-plus','You loaded a '+BEERS[e.why].nm+', which gives you '+goods(e.g,e.h)+'.']];
      case 'quay':return [['sail','You loaded the last cask, and the Long quay gives '+e.g+' grain for filling a Ship.']];
      case 'jopen':return [jopen()];
      case 'early':{const c=b.by||{};return [c.k==='use'?['building-2',who(c.p)+' used the '+nm(c.t)+', which moves the pilot.']:['cellar',who(c.p)+' ran the cellar line, and its last step moves the pilot.'],
        ['sent-off','The pilot reached the '+LINES[b.line].nm+' Ship before it was full. You lose the beer, but you get your die and '+DIALS.failGrain+' grain for each cask.']];}
      default:return b.k==='use'?tile(b):[];}
    case 'buy':{const full=DIALS.hopPrice[Math.min(DIALS.hopPrice.length-1,e.n)];
      if(e.fix)return [['building-2','The Counting house makes '+DIALS.hopsSlot+' hops cost you 1 grain.']];
      return [['hops',DIALS.hopsSlot+' hops cost 1 grain for each docked Ship, and '+(e.n?num(e.n,'Ship')+(e.n===1?' was':' were')+' docked.':'the price is never below 1.')]].concat(e.c<full?[['kontor-london','You lead the London line, so you pay 1 less.']]:[]);}
    case 'brew':if(!e.free)return [['beer','The '+BEERS[e.b].nm+' recipe costs '+goods(BEERS[e.b].g,BEERS[e.b].h)+'.']];
      return b.k==='use'?tile(b):b.k==='load'&&b.b==='zerbster'?[['package-plus','You loaded a Zerbster, which brews a free Gruit.']]:[jopen()];
    case 'age':return [['hourglass','You ran your cellar line, which starts with '+num(DIALS.startAge,'age point')+' to spread over your dice.']];
    case 'up':return b.k==='use'?tile(b):b.k==='brew'?[['flask-conical','You brewed a Broyhan, which increases another of your dice by 1.']]:[jopen()];
    case 'again':return [['hammer','To build a second time on one visit costs '+DIALS.againCost+' grain.']];
    case 'office':return [['land-die','Your die was waiting in '+TOWNS[e.t].nm+', and the price of the town is '+goods(...TOWNS[e.t].cost)+'.']];
    case 'lead':return [['kontor-'+L,e.from==null?'You are the first with '+DIALS.leadAt+' open taphouses on '+line(L)+'.':e.p===me?'You now have more open taphouses on '+line(L)+' than '+who(e.from)+'.':who(e.p)+' now has more open taphouses on '+line(L)+' than you.']];
    case 'land':return [['sail','A full Ship sails at once, and '+last(b)+' loaded the last cask.'],['land-die',e.only?TOWNS[e.t].nm+' was the only town your die could reach.':'You chose '+TOWNS[e.t].nm+' for your die.'],['market','Landing gives no reward. That comes when you pay to open a taphouse there.']];
    case 'back':{const no=e.was?W.list(e.was).filter(x=>x.k==='land'&&x.why&&!/first\.$/.test(x.why)).slice(0,1):[];
      return [['sail','A full Ship sails at once, and '+last(b)+' loaded the last cask.'],['land-die','No town on the line could take your die.'+(no.length?' '+TOWNS[no[0].t].nm+': '+no[0].why:'')]];}
    case 'draw':return e.free?gift(e):[['draw-building',e.n>DIALS.buildDraw?'You lead the Novgorod line, so you draw 1 building more.':'You have an open taphouse on '+line(L)+', so you may draw from its stack.']];
    case 'nostack':return (b.k==='office'?[office(b)]:[]).concat([['building-2','The '+LINES[L].nm+' stack was already empty, so you get no building.']]);
    case 'raise':{const l=trade(e.t),was=trade(e.over),p=(PRESTIGE[e.t]?DIALS.prestigePts:(e.at==='home'?DIALS.homePts:DIALS.wharfPts)+(l?DIALS.linePts:0));
      if(e.p!==me)return PRESTIGE[e.t]?[['crown','On the Wharf, its power works for everyone: “'+said(e.t)+'”']].concat(was&&E.lineCount(s.players[me],was)?[['taphouse','It covers a line building, so your open taphouses on '+line(was)+' score '+DIALS.shieldPts+' points less.']]:[])
        :[['taphouse','A line building on the Wharf makes every open taphouse on '+line(l)+' score '+DIALS.shieldPts+' points more, and that includes yours.']];
      return gift(b).concat([[e.at==='home'?'beer':'anchor',(!e.c[0]&&!e.c[1]?'The building is free':(e.at==='home'?'Your '+['first','second','third'][e.n]+' home site':'A building on the Wharf')+' costs '+goods(...e.c))+', and '
        +(PRESTIGE[e.t]?'a prestige building':l?'a line building':'a building')+(PRESTIGE[e.t]?'':e.at==='home'?' at home':' on the Wharf')+' scores '+pts(p)+'.']]);}
    case 'learn':case 'norecipe':{
      const o=e.k==='learn'&&e.c?[['cellar','All '+DIALS.cellar+' of your cellar spaces were filled, so you could buy a recipe for '+goods(...e.c)+'.']]
        :b.k==='raise'?gift(b.by).concat([['hammer','You raised the '+nm(b.t)+' on '+site(b)+', and a building there brings a recipe.']]):b.k==='office'?[office(b)]:[];
      return o.concat(e.k==='norecipe'?[['learn','No recipe on show was open to you.']]:e.only?[['learn','It was the only recipe you could take.']]:[]);}
    case 'feast':return [['hammer','You raised the '+nm(b.t)+' over your Jopenbier tile, which earns the best feast tile left.']];
    case 'flip':return [['package-plus','You loaded your Jopenbier, so its tile turns over onto your next empty home site.']];
    case 'jopstar':return [jopen()];
    case 'ending':return [['sail',s.full+' Ships have now sailed full, and '+last(b)+' loaded the last cask.']];
  }
  return [];
}
const B={touches,explain};
if(inNode)module.exports=B;else root.MBB=B;
})(typeof self!=='undefined'?self:this);
