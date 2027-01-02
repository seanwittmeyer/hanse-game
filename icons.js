// Brew — THE ICON ROSTER: every icon of the game, its name, what it means and the pages that print it. icons.html shows
// it. Where an icon appears on a piece is not written here: the page reads that from the pieces themselves.
// playtests/verify.js fails if a file in art/icons/ is missing here, or if a page calls an icon whose line does not say so.
//   [label, name, meaning, pages]   label: the file art/icons/<label>.png, or the name of a drawn mark
//   pages: a the app · p the printed player aid · r the rulebook
(function(root){
'use strict';
const num=(s,a,f)=>a.map(n=>f(s+n,n));
const W=['','one','two','three','four','five','six','seven','eight','nine'],pl=(n,w)=>W[n]+' '+w+(n>1?'s':'');
const GROUPS=[
 {nm:'Goods',rows:[
  {nm:'Grain and hops',of:[['grain','Grain','Grain is one of the two goods. You pay it for beer and buildings.','apr'],['hops','Hops','Hops are the other good. You buy them at the hop price, or get them from Ships and buildings.','apr'],
    ['goods','Goods','This stands for grain and hops together.','a']]},
  {nm:'Grain you gain or pay',of:num('grain-',[1,2,3,4,5,6],(s,n)=>[s,'Grain '+n,n>5?'You pay '+n+' grain.':'You gain or pay '+n+' grain.',n===2?'apr':'ar'])},
  {nm:'A price that varies',of:[['grain-q','Grain ?','You pay grain, and the amount can change. The hop price is paid like this.','pr']]},
  {nm:'Hops you gain or pay',of:num('hops-',[1,2,3],(s,n)=>[s,'Hops '+n,'You gain or pay '+pl(n,'hop')+'.','ar'])},
  {nm:'Goods of your choice',of:num('goods-',[1,2,3],(s,n)=>[s,'Goods '+n,'You gain '+pl(n,'good')+', and you choose between grain and hops.',n===1?'p':''])},
  {nm:'Goods that change another gain or cost',of:[['goods-plus1','Goods +1','You gain 1 good more than you would, grain or hops.'],['grain-plus1','Grain +1','You gain 1 grain more than you would.'],['grain-minus1','Grain −1','You pay 1 grain less than you would.']]}]},
 {nm:'Age and dice',rows:[
  {nm:'The age on a die',of:num('die-',[1,2,3,4,5,6],(s,n)=>[s,'Die '+n,n<6?'This is a cask of age '+n+', or the age that a town asks for.':'This is a cask of age 6, the oldest there is.','a'])},
  {nm:'Changing a die',of:[['die-plus1','Die +1','You increase a die by one, past ready too, or your beer is one older.','p'],['die-plus2','Die +2','You increase a die by two, past ready too.'],['die-plus3','Die +3','You increase a die by three.'],['die-minus1','Die −1','A town accepts beer that is one younger.']]},
  {nm:'Dice',of:[['quality-die','A die','This is one of your four dice, and it is free to brew with.','ap'],['die-q','Any die','This stands for whatever number the die shows.'],['swap-dice','Swap dice','You decrease one die and increase another.']]}]},
 {nm:'Beer and recipes',rows:[
  {nm:'The free beer',of:[['gruit','Free Gruit','You brew a Gruit and pay nothing for it.','p']]},
  {nm:'The age at which a beer is ready',of:num('quality-',[1,2,3,4,5,6],(s,n)=>n<6?[s,'Ready at '+n,'This beer is fully aged and ready at '+n+'.',n===3?'p':'']:[s,'Ready at 6','This beer is fully aged and ready at 6, so it is the Jopenbier.','ap'])},
  {nm:'Beer',of:[['cask','Cask','This stands for a cask of beer, or for your cellar.','apr'],['recipe','Recipe','A recipe lets you brew that beer.','ap'],['ready','Ready','The beer has reached its ready age, so you can load it.','ap']]}]},
 {nm:'Points',rows:[
  {nm:'Star',of:[['star','Star','Stars are the points of the game.','ap']]},
  {nm:'Points you gain',of:num('star-',[1,2,3,4,5,6,9],(s,n)=>[s,'Star '+n,'You gain '+pl(n,'point')+'.','r'])},
  {nm:'Points added to another gain',of:num('star-plus',[1,2,3,4],(s,n)=>[s,'Star +'+n,'Something else is worth '+pl(n,'point')+' more.'])},
  {nm:'Points you lose',of:num('star-minus',[1,2,3],(s,n)=>[s,'Star −'+n,'You lose '+pl(n,'point')+'.'])}]},
 {nm:'The Wharf',rows:[
  {nm:'The four spaces',of:[['station-brew','Brew','This marks the Brew space, and anything that lets you brew a beer.','apr'],['station-harbor','Harbor','This marks the Harbor space, where you bring in a Ship.','apr'],['build','Build','This marks the Build space, where you raise a building.','apr'],['station-cellar','Cellar','This marks the Cellar space, where you run your whole cellar line.','apr']]},
  {nm:'Aging',of:[['station-age','Age','You age your beer, up to the value at which it is ready.','apr'],['station-age-1','Age 1','You age one beer by one step.'],['station-age-2','Age 2','You have two age points to spread across your beers, and none goes past ready. This is the first step of your cellar line.','ap'],['station-age-3','Age 3','You have three age points to spread across your beers, and none goes past ready.']]},
  {nm:'The Wharf and its pilot',of:[['wharf','The Wharf','This stands for the Wharf and its slots.','apr'],['pilot','Pilot','The pilot walks around the slots and sends Ships away.','ap'],['move-pilot','Move the pilot','You move the pilot. This is the last step of your cellar line.','ap']]}]},
 {nm:'Ships',rows:[
  {nm:'The Ship track',of:[['ship-piece','Ship piece','This is the wooden piece that counts the full Ships.','ap'],['move-ship','Move the Ship piece','You move the Ship piece one space forward on the Ship track.','ap']]},
  {nm:'Ships',of:[['ship','Ship','This is a Ship, or a place where one can dock.','ap'],['sail','Full Ship','A full Ship sails at once.','apr'],['sail-3','Three full Ships','You have filled three Ships.'],['sent-off','Ship sent away','The pilot reaches a Ship that is not full, and it leaves. This also marks the pilot’s path.','ap'],['bonus-load','Load','You load one ready cask onto a Ship.','apr']]}]},
 {nm:'Trade lines and taphouses',rows:[
  {nm:'The four lines',of:[['kontor-london','London','This is the crest of the London line.','apr'],['kontor-bergen','Bergen','This is the crest of the Bergen line.','apr'],['kontor-riga','Riga','This is the crest of the Riga line.','apr'],['kontor-novgorod','Novgorod','This is the crest of the Novgorod line.','apr']]},
  {nm:'Other crests',of:[['kontor','Any line','This stands for any of the four lines, or for a Ship that may sail any of them.','pr'],['kontor-bruges','Bruges','This is the crest of Bruges, which is now a middle town and not a line.']]},
  {nm:'Taphouses',of:[['taphouse','Taphouse','This is the wooden piece that stands for your taphouse.','apr'],['taphouse-2','Two taphouses','You need two open taphouses on the line to buy this line building.'],['taphouse-3','Three taphouses','You have three taphouses on the line.'],['land-die','A die lands','A Ship sails full, and your die lands in a town you choose and waits there.','ap'],['open-taphouse','Open a taphouse','You pay the town’s price, take your die back and stand a taphouse in its place.','ap'],['presence','Leading a line','You lead a line when you have the most taphouses on it.','r']]}]},
 {nm:'Buildings and players',rows:[
  {nm:'Using a building',of:[['use-building','Use a building','After the action of your space, you may use the building in one of its two slots. You choose which one.','p']]},
  {nm:'Buildings',of:[['building','Building','This is a basic or a line building, which can stand on the Wharf or at home.','apr'],['hall','Prestige building','This is a prestige building. A far city asks you for one.','apr']]},
  {nm:'Players',of:[['worker','Worker','This is the wooden piece that stands for you on the Wharf.'],['move-worker','Move your worker','You move to any space but the one you are on.','a'],['first-player','First player','This player goes first in every round.','a']]},
  {nm:'Other actions',of:[['draw-building','Draw 2, take 1','You draw the top two buildings of a stack, take one and put the other at the bottom.','ap'],['redeal','Turn over','You take the top Ship of the deck.','a'],['feast','Take a feast tile','You raise a building over your Jopenbier tile, so you take the best feast tile left.','apr'],['learn','Learn a recipe','You gain a new recipe, one of those on show.','ap'],['serve','Serve a cask','You give up one cask and take its die back.','ap']]}]},
 {nm:'Left from earlier versions',sub:'Nothing in the game uses these icons now, so they are free for something new.',rows:[
  {nm:'The price of beer',of:[['bourse','Beer price','This was the price of beer.'],['bourse-plus1','Price +1','The price of beer rose by one.'],['bourse-plus2','Price +2','The price of beer rose by two.'],['bourse-minus1','Price −1','The price of beer fell by one.'],['bourse-pm1','Price ±1','You moved the price of beer by one, up or down.'],['bourse-pm2','Price ±2','You moved the price of beer by two, up or down.']]},
  {nm:'Spaces and buildings',of:[['kontorhaus','Old taphouse','This was the picture of a taphouse.'],['station-market','Market','This marked the opening of a taphouse.'],['station-brew-top','Brew the top tile','You brewed the beer on top of the stack.'],['venture-build','Open a building','You paid to open a private building.']]},
  {nm:'Travel and trade',of:[['cart','Cart','The cart took beer to Bruges by road.'],['current','Current','The current moved Ships along.'],['closure','Closed water','A chain closed this water to Ships.'],['chart','Chart','This stood for finding the way at sea.'],['post','Trading post','This was a trading post on a route.']]},
  {nm:'People and papers',of:[['specialist','Specialist','This was a specialist whom you could hire.'],['contract','Contract','This was a contract for you to fulfil.'],['mail','Sealed letter','This was a sealed letter with a contract or an invitation.'],['factor','Quill and seal','This stood for the agent who traded for you.']]}]},
 {nm:'Drawn marks',sub:'These are simple shapes drawn by the game itself, not painted pictures.',drawn:1,rows:[
  {nm:'Arrows',of:[['mark-then','Then','The step on the right follows the one on the left.',''],['mark-down','What you get','You do what is shown above and get what is shown below.',''],['mark-move','Swap','You swap one side for the other, in either direction.','']]},
  {nm:'Taphouses on a piece',of:[['mark-one-line','Four on one line','You have four taphouses on one line.',''],['mark-all-lines','One on every line','You have a taphouse on each of the four lines.',''],['mark-middle','Middle town','You have a taphouse in a middle town.',''],['mark-skip','Skip the middle','You may skip the middle town on the way to a far city.','']]},
  {nm:'Taphouse spaces',of:[['mark-space','Empty space','A taphouse can go here.',''],['mark-standing','Standing taphouse','This taphouse is open.','a']]},
  {nm:'Players',of:[['mark-player','Players','This shows how many players a number is for.',''],['mark-home','At home','This is your player board, where you raise a building at home.','']]},
  {nm:'Headings on the player aid',of:[['line-list-ordered','Your turn','This marks the steps of a turn.','p'],['line-book-open','Lines and score','This marks the back of the player aid.','p']]}]}];
const ICONS={GROUPS,PAGES:{a:'the app',p:'the player aid',r:'the rulebook'},ALL:GROUPS.reduce((o,g)=>o.concat(...g.rows.map(r=>r.of.map(i=>({id:i[0],nm:i[1],what:i[2],on:i[3]||'',drawn:!!g.drawn})))),[])};
if(typeof module!=='undefined'&&module.exports)module.exports=ICONS;else root.ICONS=ICONS;
})(typeof window!=='undefined'?window:this);
