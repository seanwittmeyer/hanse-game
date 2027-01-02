// Brew — THE ACTIONS: every icon is one of three things, an item, a basic action or a complex action. icons.html shows this list.
// Numbers come from rules-data.js. playtests/verify.js fails if a picture or a link here does not exist.
//   ITEMS    [picture, name, sentence]
//   BASIC    groups of {id, nm, icon, show, need, pay, get, at}   icon: the action's own picture, or nothing · show: a line for HC.iconLine
//   COMPLEX  {id, nm, icon, sub, steps:[[show, sentence]], by, more}   {id} in a sentence links to that action
//   CHECK    what has no icon, what means two things, what is none of the three: [pictures, name, sentence]
(function(root){
'use strict';
const M=typeof module!=='undefined'&&module.exports?require('./rules-data.js'):root.MBD,D=M.DIALS;
const pl=(n,w)=>n+' '+w+(n===1?'':'s'),cost=c=>c[0]+' grain and '+pl(c[1],'hop'),line=c=>'grain-'+c[0]+' hops-'+c[1];
const cap=Math.max(...D.hopPrice),low=Math.min(...D.hopPrice);

const ITEMS=[
 ['grain','Grain','You pay with it.'],['hops','Hops','You pay with them.'],['quality-die','Die','You have '+D.dice+'. In a cellar or on a Ship, a die is a cask and shows its age. In a town, it waits for its taphouse.'],
 ['die-3','Die with a value','It shows the age of a cask, or the age that a town asks for. The labels are die-1 to die-6.'],['cask','Cask','It is a die on a beer tile.'],
 ['recipe','Recipe','You need it to brew that beer.'],['ship','Ship','It belongs to one line and holds 2 or 3 casks.'],['building','Building','It has a Wharf side and a home side. A line building carries the shield of its line, and gives a hop more than the basic one.'],['hall','Prestige building','It opens the far cities, to you from home or to everyone from the Wharf.'],
 ['taphouse','Taphouse','You have '+D.offices+'. It stands in a town abroad.'],['kontor-london','London','This line runs to Kampen, Bruges and London.'],['kontor-bergen','Bergen','This line runs to Ribe and Bergen.'],['kontor-riga','Riga','This line runs to Rostock, Danzig and Riga.'],
 ['kontor-novgorod','Novgorod','This line runs to Lübeck, Visby and Novgorod.'],['kontor','Any line','It stands for any one of the four lines.'],['pilot','Pilot','It walks around the eight slots.'],['worker','Worker','You have one.'],['star','Point','The most points win.']];

const BASIC=[
 {nm:'Grain and hops',of:[
  {id:'gain-grain',nm:'Gain grain',show:M.SLOT_SHOW.grain,get:'You gain the grain shown.',at:'Grain slots, the Granary, the Guild house and some Ships give grain.'},
  {id:'gain-hops',nm:'Gain hops',show:'hops-2',get:'You gain the hops shown.',at:'The Hop yard, the Guild house and some Ships give hops.'},
  {id:'buy-hops',nm:'Buy hops',show:M.SLOT_SHOW.hops,pay:'You pay 1 grain for each Ship docked on the Wharf, but never less than '+low+' or more than '+cap+'.',get:'You gain '+D.hopsSlot+' hops.',at:'You do this at a hops slot.'},
  {id:'trade',nm:'Trade goods',show:'grain-2 <> hops-2',pay:'You pay the goods on one side.',get:'You gain the goods on the other side.',at:'The Exchange and the Chandlery do this.'},
  {id:'serve',nm:'Serve a cask',icon:'serve',show:'cask > grain-2 hops-2',pay:'You give up one cask and take its die back.',get:'You gain the goods shown.',at:'The Market hall does this.'}]},
 {nm:'Beer',of:[
  {id:'brew',nm:'Brew a beer',icon:'station-brew',show:'grain hops > cask',need:'You have its recipe, an empty cellar space and a die. For the Jopenbier you also need a strong beer recipe.',pay:'You pay the cost on the recipe.',get:'You place the beer’s tile in your cellar and set a die on it, at its starting age. For the Jopenbier, you choose one of its tiles on show.',at:'You do this at the Brew space.'},
  {id:'gruit-free',nm:'Brew a free Gruit',icon:'gruit',show:'gruit',need:'You have an empty cellar space and a die.',get:'You place a Gruit tile in your cellar and set a die on it.',at:'The Malt kiln and the Zerbster do this. With the Zerbster you must, if you have room.'},
  {id:'age',nm:'Age beer',icon:'station-age',show:'station-age-'+D.startAge,need:'The beer is not ready yet.',get:'You spread the age points across your casks, and none goes past ready.',at:'Only the start of your cellar line does this.'},
  {id:'increase',nm:'Increase a die',show:'die-plus1 / die-plus2',need:'The die is in your cellar and shows less than '+D.topDie+'.',get:'You increase it by the number shown. It may go past ready.',at:'The Cold cellar, the Broyhan, the Duckstein, the Racking house and one Jopenbier tile do this.'},
  {id:'rack',nm:'Rack beer',show:'die-minus1 die-plus2',need:'You have two casks, and the first is older than 1.',pay:'You decrease the first die by 1.',get:'You increase the second die by 2, past ready too.',at:'The Racking house does this.'},
  {id:'learn',nm:'Learn a recipe',icon:'learn',show:line(D.cellarRecipe)+' > learn',need:'You know a town beer before you take a strong one.',pay:'You pay '+cost(D.cellarRecipe)+' at the Cellar, and nothing anywhere else.',get:'You take one of the recipes on show.',at:'You do this when you visit the Cellar with '+D.cellar+' casks, when you raise a building at home, and when you open a taphouse in Kampen, Lübeck or Danzig.'},
  {id:'feast',nm:'Take a feast tile',icon:'feast',show:'building > feast',need:'Your Jopenbier tile lies on your next home site.',pay:'The tile goes back to the box.',get:'You take the best feast tile left.',at:'This happens when you raise any building on that site.'}]},
 {nm:'Ships and the Wharf',of:[
  {id:'step',nm:'Move your worker',icon:'move-worker',show:'move-worker',get:'You move to any space but the one you are on.',at:'You start every turn this way.'},
  {id:'use',nm:'Use a building',icon:'use-building',show:'use-building',need:'The building stands in one of the two slots beside your space. You choose one of them.',get:'You do what the building shows. Each benefit is a choice, so you may take the extra hop of a line building alone. It serves every player, whoever raised it.',at:'After the action of your space, you do this or load a cask.'},
  {id:'ship',nm:'Bring in a Ship',icon:'station-harbor',show:'station-harbor > ship',need:'The port holds '+D.portRoom[3]+' Ships, or '+D.portRoom[2]+' with two players.',get:'You choose a face-up Ship, the top Ship of the deck or the charter. You take its cargo and dock it at a slot without a Ship.',at:'You do this at the Harbor. The Shipyard brings in only the charter.'},
  {id:'draw',nm:'Draw buildings',icon:'draw-building',show:'draw-building',need:'You have an open taphouse on that line, and you can pay for a building. If a line building lies on top, you need '+D.lineNeed+' open taphouses there.',get:'You draw the top '+D.buildDraw+' buildings of one stack and take 1. The other goes to the bottom.',at:'You do this at the Build space, but not when you build a second time, and when you open a taphouse in any of the other eight towns.'}]},
 {nm:'Taphouses',of:[
  {id:'place',nm:'Choose a town',show:'cask > land-die',need:'Your die is at least as old as the row asks. The town is the next one along the line, or you already have an open taphouse there. A far city also asks for a prestige building.',get:'You set the die in the lowest row of the town that has a free space and no piece of yours.',at:'You do this when a Ship with your die aboard sails full, also during another player’s turn.'},
  {id:'land',nm:'A die lands',icon:'land-die',show:'sail > land-die',get:'Your die leaves the Ship and waits in the town you chose. You can’t go further along the line until you open the taphouse.',at:'This happens when its Ship sails full.'}]}];

const COMPLEX=[
 {id:'load',nm:'Load a cask',icon:'bonus-load',sub:'You do this at a slot with a Ship. The Weigh house lets you load onto any Ship.',steps:[
   ['cask > ship','You take a ready beer from your cellar and place it, with its die, on the lowest empty berth of the Ship. A beer is ready at the age printed on its tile.'],
   ['bonus-load > grain-2','Some beers give you something now. It is printed on the beer.'],
   ['sail','If the Ship is full, {sail}.']],by:'You make every choice.'},
 {id:'jopen',nm:'Load your Jopenbier',icon:'quality-6',sub:'You load it like any other cask, once it is ready.',steps:[
   ['bonus-load > die-plus2','You use the bonus printed on its tile. There are six different ones.'],
   ['quality-6 > building','You turn the tile over onto your next empty home site. If you have none, it goes back to the box.'],
   ['station-cellar > die-plus2','Each time you {cellar}, you use the bonus again.'],
   ['building > feast','When you raise a building on that site, you {feast}.']],by:'You make every choice.'},
 {id:'sail',nm:'A full Ship sails',icon:'sail',sub:'This happens at once when somebody fills the last berth.',steps:[
   ['sail > land-die','The dice land one at a time, the one loaded first going first. For your own die, you {place}, and {land}. If only one town is possible, it goes there. If none is, you take the die back.'],
   ['sail','The player who filled the Ship keeps it. It counts toward the Long quay and is worth no points. The charter goes back beside the board.'],
   ['sail > move-ship','The Ship piece moves one space forward on the Ship track. At the last space, you finish the round and play one more.']],by:'Each player chooses for their own dice. Then the player whose turn it is goes on.',
   more:'The Long quay adds 3 grain for each Ship you fill.'},
 {id:'open',nm:'Open a taphouse',icon:'open-taphouse',sub:'You do this at the Build space, in a town where your die waits.',steps:[
   ['grain-2','You pay the price on the town.'],
   ['quality-die > taphouse','You take your die back and stand a taphouse in its place.'],
   ['taphouse-'+D.leadAt+' > star-'+D.leadPts,'If you are the first with '+D.leadAt+' open taphouses on the line, or now have more than its leader, you take the line’s token.'],
   ['building / learn','You take the town’s reward. It is a recipe, or a building of its line: you {draw}, and {raise}. It is free on the Wharf, and at home you pay for its site. You may also leave the building.'],
   ['grain-'+D.againCost+' > open-taphouse / hall','If this was your first Build, you may pay '+D.againCost+' grain to open another taphouse or to raise a prestige building.']],by:'You make every choice.',
   more:'At the end of the game, a taphouse scores '+D.shieldPts+' points for each line building of its line on the Wharf. It scores '+D.midPts+' more in a middle town and '+D.farPts+' more in a far city.'},
 {id:'raise',nm:'Raise a building',icon:'build',sub:'You do this at the Build space, or when a town gives you a building.',steps:[
   ['building / hall','You {draw} and take 1, or you choose a prestige building whose goal you have met. You may raise one prestige building in the game. When a town gives you the building, you draw from that town’s line.'],
   ['building > taphouse-'+D.lineNeed,'To buy a line building, you need '+D.lineNeed+' open taphouses on its line. One that a town gives you asks for none.'],
   ['mark-down','You choose where it goes: a slot on the Wharf, or your next home site. On the Wharf, a line building may stand over a basic one, and a prestige building over either. Nothing is built over at home.'],
   [line(D.wharfCost)+' / '+line(D.siteCost[1])+' / '+line(D.siteCost[2]),'You pay '+cost(D.wharfCost)+' on the Wharf, '+cost(D.siteCost[1])+' on your second home site, or '+cost(D.siteCost[2])+' on your third. A building that a town gives you is free on the Wharf, but not at home.'],
   ['star-'+D.wharfPts+' / star-'+D.homePts+' / star-'+D.prestigePts,'You score '+D.wharfPts+' points on the Wharf, '+D.homePts+' at home, or '+D.prestigePts+' for a prestige building. A line building scores '+D.linePts+' more. On the Wharf, a line building also makes every taphouse on its line worth '+D.shieldPts+' points more, for every player. A basic building belongs to no line.'],
   ['building > feast','If your Jopenbier tile lay on that site, you {feast}.'],
   ['learn','If you raised it at home, you {learn} for nothing.'],
   ['grain-'+D.againCost+' > open-taphouse / hall','If this was your first Build, you may pay '+D.againCost+' grain to {open} or to raise a prestige building.']],by:'You make every choice.'},
 {id:'cellar',nm:'Run your cellar line',icon:'station-cellar',sub:'You do this at the Cellar space. You may skip any step except the last.',steps:[
   ['station-age-'+D.startAge,'You {age} by '+D.startAge+' in all.'],
   ['building building building','You use each building at home once, from left to right.'],
   ['quality-6','If your Jopenbier tile lies at home, you use its bonus.'],
   ['cask cask cask > learn','If you have '+D.cellar+' casks, you may {learn}.'],
   ['move-pilot','You {pilot}.']],by:'You make every choice.'},
 {id:'pilot',nm:'Move the pilot',icon:'move-pilot',sub:'This ends your cellar line. The Pilot house also does it.',steps:[
   ['move-pilot','You move the pilot to the next slot, clockwise. At the end of your cellar line it moves '+D.pilotSteps[3]+' slot, or '+D.pilotSteps[2]+' with two players. The Pilot house always moves it 1.'],
   ['sent-off','If a Ship is docked there, it leaves at once.'],
   ['cask > grain-'+D.failGrain,'Every player with a cask aboard gets '+D.failGrain+' grain, and takes back their die. The beer is lost.'],
   ['ship','The Ship goes under the stack, or beside the board if it is the charter. The Ship piece stays where it is.']],by:'Nobody has a choice to make.'}];

const CHECK=[
 {nm:'Actions with no icon of their own',of:[
  [['build'],'Build a second time','Only the player aid says that it costs '+D.againCost+' grain, and that it draws no buildings.']]},
 {nm:'Icons that mean two things',of:[
  [['die-plus1'],'Die +1','It can mean that you increase a die, past ready too, or that a beer starts older.'],
  [['die-minus1'],'Die −1','On the Racking house you decrease a die. On the Guildhall a town asks for younger beer.'],
  [['ship'],'Ship','It marks the place where a Ship docks, and on the Shipyard it tells you to bring one in.'],
  [['kontor'],'Any line','On the Weigh house it means any docked Ship. On the Shipyard it means the charter.']]},
 {nm:'Things that are none of the three',of:[
  [['mark-one-line','die-3'],'Conditions','The goals of prestige buildings and the ages that towns ask for are neither items nor actions. They say when you may act.'],
  [['hall'],'Lasting powers','The line tokens and the prestige buildings change other actions for the rest of the game.'],
  [['mark-then','mark-down','mark-move'],'Joining marks','Arrows, slashes and plus signs join the icons together.'],
  [['star'],'The final score','It happens once, and the player aid explains it in words.']]}];

const ACTIONS={ITEMS,BASIC,COMPLEX,CHECK};
if(typeof module!=='undefined'&&module.exports)module.exports=ACTIONS;else root.ACTIONS=ACTIONS;
})(typeof window!=='undefined'?window:this);
