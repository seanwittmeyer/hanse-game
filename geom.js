// The one board, in inches from its top left corner: 28 x 16 (711 x 406 mm). Everything else reads this file.
(function(r){
const W=28,H=16,S=2.5,G=.15,B=1.32,SW=2.5,SH=3,gp=2/25.4,q=gp,BM=1.05; // BM: the oak beam down each side         // gp: 2 mm of air round every piece; space, gap, building depth, Ship width and height, quay lip
const h=S+G/2,far=h+G,out=far+B+q,cx=BM+.04+SH+out,cy=.15+SH+out; // wharf centre, set by the Ships docked at the left and the top
const g={gap:gp,board:[W,H],mm:[711,406],bleed:.125,folds:{x:[28/3,56/3],y:[8]},beam:[[0,0,BM,16],[W-BM,0,BM,16]],wharf:[BM,0,13.45,16],map:[15.5,0,11.45,16]};
g.spaces={brew:[cx-h,cy-h,S,S],harbor:[cx+G/2,cy-h,S,S],build:[cx-h,cy+G/2,S,S],cellar:[cx+G/2,cy+G/2,S,S]};
const a=cx-h,b=cx+G/2,k=.36,m=far+B/2,d=gp;
// slots clockwise from the top left: rectangle, turn, Ship rectangle (every Ship stands upright), pilot spot
// (side Ships lie on their side, stern to the quay, like the buildings there)
g.slots=[[a,cy-far-B,S,B,0,a,cy-out-SH,a-k,cy-m],[b,cy-far-B,S,B,0,b,cy-out-SH,b+S+k,cy-m],
 [cx+far,a-cx+cy,B,S,90,cx+out,a-cx+cy,cx+m,cy-h-k],[cx+far,b-cx+cy,B,S,90,cx+out,b-cx+cy,cx+m,cy+h+k],
 [b,cy+far,S,B,0,b,cy+out,b+S+k,cy+m],[a,cy+far,S,B,0,a,cy+out,a-k,cy+m],
 [cx-far-B,b-cx+cy,B,S,-90,cx-out-SH,b-cx+cy,cx-m,cy+h+k],[cx-far-B,a-cx+cy,B,S,-90,cx-out-SH,a-cx+cy,cx-m,cy-h-k]]
 .map(v=>({rect:v.slice(0,4),turn:v[4],ship:[v[5],v[6],v[4]?SH:SW,v[4]?SW:SH],pilot:[v[7],v[8],.31]}));
g.deck=[cx-out,cy-out,2*out,2*out];g.arm=h+.12;                // the quay: a cross inside this square, arms this wide each way from the centre
g.jetty=[1.15,14.55,15.09,1.25];
g.track=[BM+.16,14.72,12.92,.92];                              // the Ship track lies on the jetty below the wharf
g.table=[11.35,11.35,2.6,2.6];g.feast=[[.3,.29],[.703,.29],[.3,.703],[.703,.703]].map(p=>[g.table[0]+p[0]*2.6,g.table[1]+p[1]*2.6]);g.feastR=.43; // the banquet table and its four platters
g.hopkey=[1.7,11.5,3.2,2.4];g.title=[1.95,.95,2.7,1.27]; // the framed hop price in the bottom left corner; the logo with open water round it
// ---- notches: 10 mm deep, as tall as the piece that sits in them, centred on the edge
const nd=.394,col=(n,len,tabs)=>{const t=n*len+tabs.reduce((s,x)=>s+x,0);let y=(H-t)/2;return Array.from({length:n},(_,i)=>{const v=y;y+=len+(tabs[i]||0);return [v,len]})};
g.notch={depth:nd,ships:col(4,SH+2*gp,[.394,.394,.394]).map(([y,l])=>[y+.5,l]),recipes:col(4,2.55+2*gp,[.394,.394,.394]).map(([y,l])=>[y-.401,l])};
g.notch.prestige=[0,1,2,3,4].map(i=>[12.2+i*(S+2*gp+.394),S+2*gp]);   // along the top; the fifth is for 4 players
g.prestige=g.notch.prestige.map(([x])=>[x+gp,nd-gp-B,S,B]);
g.rail=[10.88,0,17.12,.72];// the oak rail those notches are cut in
g.shipStacks=g.notch.ships.map(([y])=>[nd-gp-SW,y+gp,SW,SH]); // the deck, two face up, and the charter Ships at the bottom
g.recipes=g.notch.recipes.map(([y])=>[W-nd+gp,y+gp,1.85,2.55]);
g.jopen=[0,1,2,3,4].map(i=>[-.35+i*2.5,-1.08,2.4,1]);             // the Jopenbier tiles on show, in a row above the board
g.icons={ship:[.065,.1,.92,1.4],prestige:[10.94,.1,.88,1.4],recipe:[W-.985,13.72,.92,2.18]}; // one plate a side: how a Ship or a recipe is gained
// ---- the map
g.seats={near:[4,3,2],mid:[3,2,1],far:[2]};g.TWmid=1.86; // taphouse spaces per row, lowest die first; a second town's panel is narrower
g.TW=2.66;g.TH=2.27;g.CH=2.13;g.hamburg=[20.3,11.75,.6];
g.towns={kampen:{port:[18.9,12.4],panel:[18.42,13.42]},bruges:{port:[16.98,12.6],panel:[15.62,13.42]},london:{port:[18.1,10.75],panel:[16.46,8.08]},
 ribe:{port:[19.86,8.75],panel:[20.12,6.04]},bergen:{port:[18.81,3.2],panel:[15.62,2.36]},
 rostock:{port:[22.58,12.5],panel:[21.22,13.42]},danzig:{port:[24.94,12.5],panel:[24.02,13.42]},riga:{port:[25.38,10.55],panel:[24.02,7.84]},
 luebeck:{port:[21.74,11.1],panel:[22.16,10.03]},visby:{port:[23.4,6.4],panel:[21.28,3.65]},novgorod:{port:[25.55,4.85],panel:[24.02,2.36]}};
g.stacks={london:[16.46,6.52],bergen:[15.62,.8],riga:[24.02,6.3],novgorod:[24.02,.8]};for(const l in g.stacks)g.stacks[l].push(S+2*gp,B+2*gp); // the seat, 2 mm bigger than a tile all round
g.routes={london:['M19.86 11.9C19.43 11.5 19.08 11.7 18.9 12.4','M18.9 12.4C18.46 11.9 17.76 12 16.98 12.6','M16.98 12.6C16.9 11.7 18.3 11.7 18.1 10.75'],
 bergen:['M19.95 11.35C19.35 10.7 19.4 9.6 19.86 8.75','M19.86 8.75C19.5 7.4 19.75 5.4 18.81 3.2'],
 riga:['M20.65 12.05C21.26 12.65 21.88 12.55 22.58 12.5','M22.58 12.5C23.36 12.7 24.15 12.7 24.94 12.5','M24.94 12.5C25.25 11.9 25.4 11.3 25.38 10.55'],
 novgorod:['M20.7 11.45C21 11 21.35 10.9 21.74 11.1','M21.74 11.1C21.5 10.3 21.8 9.6 22.5 9.1C23.2 8.6 23.5 7.4 23.4 6.4','M23.4 6.4C24 6.1 25.05 5.95 25.55 4.85']};
g.land={continent:[[15.05,18],[15.05,16],[15.31,14.6],[15.75,13.4],[16.45,12.9],[16.98,12.72],[17.76,12.75],[18.38,12.7],[18.9,12.5],[19.34,12],[19.8,11.6],[19.85,10.8],[19.9,9.6],[19.9,8.5],[20.05,7.2],[20.45,6.3],[21.1,6.1],[21.4,6.8],[21.55,8.2],[21.35,9.4],[21.42,10.4],[21.74,11.15],[22.05,11.9],[22.58,12.6],[23.45,12.45],[24.24,12.8],[24.94,12.6],[25.29,12],[25.11,11.3],[25.38,10.6],[25.07,9.8],[24.59,8.8],[24.5,7.6],[24.76,6.7],[25.46,5.7],[26.16,5.2],[27.39,5],[31,5],[31,18]],
 scandinavia:[[18.9,-3],[18.9,0],[18.68,1.3],[18.86,2.6],[18.77,3.4],[18.99,4.2],[19.51,4.8],[20.13,4.4],[20.56,3.6],[20.91,4.3],[21.26,5.3],[21.7,5.8],[21.96,5.2],[22.05,3.9],[22.49,2.8],[23.1,1.9],[23.01,.9],[23.36,0],[23.36,-3]],
 finland:[[23.89,-3],[23.89,0],[23.84,1.2],[24.06,2.6],[24.33,3.8],[25.03,4.35],[25.55,4.55],[26.34,4.3],[27.39,4.4],[31,4.4],[31,-3]],
 england:[[16.6,6.5],[17.5,6.35],[18.3,6.8],[18.75,7.8],[18.8,9.2],[18.6,10.2],[18.15,10.75],[18.1,11.1],[17.2,11.4],[16.3,11.5],[16.05,10.9],[16.4,9.6],[16.3,8]],
 zealand:[[22,8.55],[22.2,8.5],[22.25,8.75],[22,9.05],[21.85,8.8]],gotland:[[23.2,6.5],[23.42,6.05],[23.68,6.1],[23.64,6.65],[23.38,6.9]]};
// ---- the outline the knife follows
const c=.12,L=g.notch.ships,R=g.notch.recipes;let p=`M${c} 0`;g.notch.prestige.forEach(([x,l])=>p+=`H${x}V${nd-c}A${c} ${c} 0 0 0 ${x+c} ${nd}H${x+l-c}A${c} ${c} 0 0 0 ${x+l} ${nd-c}V0`);p+=`H${W-c}A${c} ${c} 0 0 1 ${W} ${c}`;
R.forEach(([y,l])=>p+=`V${y}H${W-nd+c}A${c} ${c} 0 0 0 ${W-nd} ${y+c}V${y+l-c}A${c} ${c} 0 0 0 ${W-nd+c} ${y+l}H${W}`);
p+=`V${H-c}A${c} ${c} 0 0 1 ${W-c} ${H}H${c}A${c} ${c} 0 0 1 0 ${H-c}`;
[...L].reverse().forEach(([y,l])=>p+=`V${y+l}H${nd-c}A${c} ${c} 0 0 0 ${nd} ${y+l-c}V${y+c}A${c} ${c} 0 0 0 ${nd-c} ${y}H0`);
g.outline=p+`V${c}A${c} ${c} 0 0 1 ${c} 0Z`;
if(typeof module!=='undefined')module.exports=g;else r.GEOM=g;
})(this);
