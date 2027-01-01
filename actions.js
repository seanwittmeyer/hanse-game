// Brew — THE ACTIONS: every icon is one of three things, an item, a basic action or a complex action. icons.html shows this list.
// Numbers come from rules-data.js. playtests/verify.js fails if a picture or a link here does not exist.
//   ITEMS    [picture, name, sentence]
//   BASIC    groups of {id, nm, icon, show, need, pay, get, at}   icon: the action's own picture, or nothing · show: a line for HC.iconLine
//   COMPLEX  {id, nm, icon, sub, steps:[[show, sentence]], by, more}   {id} in a sentence links to that action
//   CHECK    what has no icon, what means two things, what is none of the three: [pictures, name, sentence]
(function(root){
'use strict';
const M=typeof module!=='undefined'&&module.exports?require('./rules-data.js'):root.MBD,D=M.DIALS;
const pl=(n,w)=>n+' '+w+(n===1?'':'s'),cost=c=>c[0]+' grain and '+pl(c[1],'hop'),line=c=>c[0]+' grain '+c[1]+' hops';
const cap=Math.max(...D.hopPrice),low=Math.min(...D.hopPrice),ends=[2,3,4].map(n=>D.shipsEnd[n]),J=M.BEERS.jopenbier;

const ITEMS=[
 ['grain','Grain','You pay with it.'],['hops','Hops','You pay with them.'],['quality-die','Die','You have '+D.dice+'. In a cellar or on a Ship, a die is a cask and shows its age.'],['cask','Cask','It is a die on a beer tile.'],
 ['recipe','Recipe','You need it to brew that beer.'],['ship','Ship','It belongs to one line and holds 2 or 3 casks.'],['building','Basic building','It belongs to one line and has a Wharf side and a home side.'],['hall','Prestige building','It is the key to a far city.'],
 ['mark-taphouse','Taphouse','You have '+D.offices+'. It stands in a town abroad.'],['kontor-london','London','This line runs to Kampen, Bruges and London.'],['kontor-bergen','Bergen','This line runs to Ribe and Bergen.'],['kontor-riga','Riga','This line runs to Rostock, Danzig and Riga.'],
 ['kontor-novgorod','Novgorod','This line runs to Lübeck, Visby and Novgorod.'],['kontor','Any line','It stands for any one of the four lines.'],['pilot','Pilot','It walks around the eight slots.'],['line-user-round','Worker','You have one.'],['star','Point','The most points win.']];

const BASIC=[
 {nm:'Grain and hops',of:[
  {id:'gain-grain',nm:'Gain grain',show:'+'+D.grainSlot+' grain',get:'You gain the grain shown.',at:'Grain slots, the Granary, the Guild house and some Ships give grain.'},
  {id:'gain-hops',nm:'Gain hops',show:'+2 hops',get:'You gain the hops shown.',at:'The Hop yard, the Guild house and some Ships give hops.'},
  {id:'buy-hops',nm:'Buy hops',show:'grain > '+D.hopsSlot+' hops',pay:'You pay 1 grain for each Ship docked on the Wharf, but never less than '+low+' or more than '+cap+'.',get:'You gain '+D.hopsSlot+' hops.',at:'You do this at a hops slot.'},
  {id:'trade',nm:'Trade goods',show:'2 grain <> 2 hops',pay:'You pay the goods on one side.',get:'You gain the goods on the other side.',at:'The Exchange and the Chandlery do this.'},
  {id:'serve',nm:'Serve a cask',show:'cask > 2 grain 2 hops',need:'The cask is not a Jopenbier.',pay:'You give up one cask and take its die back.',get:'You gain the goods shown.',at:'The Market hall does this.'}]},
 {nm:'Beer',of:[
  {id:'brew',nm:'Brew a beer',icon:'station-brew',show:'grain hops > cask',need:'You have its recipe, an empty cellar space and a die. For the Jopenbier, any strong beer recipe will do.',pay:'You pay the cost on the recipe.',get:'You set a die on the beer at its starting age.',at:'You do this at the Brew space. The Malt kiln and the Zerbster brew a Gruit for nothing.'},
  {id:'age',nm:'Age beer',icon:'station-age',show:'die-plus1',need:'The beer has not reached its highest age.',get:'You turn its die up by the number shown. You may split Age '+D.startAge+' between two casks.',at:'Your cellar line, the Cold cellar and the Broyhan do this.'},
  {id:'rack',nm:'Rack beer',show:'die-minus1 die-plus2',need:'You have two casks, and the first is older than 1.',pay:'You turn the first die down by 1.',get:'You turn the second die up by 2.',at:'The Racking house does this.'},
  {id:'learn',nm:'Learn a recipe',icon:'recipe',show:line(D.cellarRecipe)+' > recipe',need:'You know a town beer before you take a strong one.',pay:'You pay '+cost(D.cellarRecipe)+' at the Cellar, and nothing when you raise a building at home.',get:'You take one of the recipes on show.',at:'You do this when you visit the Cellar with '+D.cellar+' casks, or when you raise a building at home.'},
  {id:'feast',nm:'Hold a feast',show:'die-'+J.max+' > feast',need:'Your Jopenbier has reached age '+J.max+'.',pay:'You serve it and take its die back.',get:'You take the best feast tile left.',at:'You do this at the Build space.'}]},
 {nm:'Ships and the Wharf',of:[
  {id:'step',nm:'Move your worker',show:'line-user-round',get:'You move to a space beside your own.',at:'You start every turn this way.'},
  {id:'ship',nm:'Bring in a Ship',icon:'station-harbor',show:'station-harbor > ship',need:'Its line has no Ship docked. The port holds '+D.portRoom[3]+' Ships, or '+D.portRoom[2]+' with two players.',get:'You choose a face-up Ship, the top Ship of the deck or the charter. You take its cargo and dock it at a slot without a Ship. If neither face-up Ship can dock, you first put both under the deck and turn up two more.',at:'You do this at the Harbor. The Shipyard brings in only the charter.'},
  {id:'turn',nm:'Turn a stack',show:'redeal building',get:'You put one face-up building under its stack and turn up the next.',need:'You have a taphouse on that line.',at:'You may do this once on each visit to the Build space.'}]},
 {nm:'Taphouses',of:[
  {id:'place',nm:'Place a taphouse',show:'cask > mark-waiting',need:'The cask is as old as the row asks. The town is the next one along the line, or you already have a taphouse there. A far city also asks for your prestige building.',get:'You lay a taphouse on its side in the lowest row that is free to you.',at:'You do this as you load a cask.'},
  {id:'open',nm:'Open a taphouse',show:'mark-waiting > house',get:'You stand the taphouse up.',at:'This happens when its Ship sails full.'}]}];

const COMPLEX=[
 {id:'load',nm:'Load a cask',icon:'bonus-load',sub:'You do this at a slot with a Ship. The Weigh house lets you load onto any Ship.',steps:[
   ['cask > ship','You move a cask from your cellar to an empty berth.'],
   ['cask > mark-waiting','You may {place}.'],
   ['bonus-load > +2 grain','Some beers give you something now. It is printed on the beer.'],
   ['sail','If the Ship is full, {sail}.']],by:'You make every choice.'},
 {id:'sail',nm:'A full Ship sails',icon:'sail',sub:'This happens at once when somebody fills the last berth.',steps:[
   ['mark-waiting > house','Every player with a cask aboard gets their die back and {open}.'],
   [D.leadAt+' house > '+D.leadPts+' star','If a player is the first with '+D.leadAt+' taphouses on the line, or now has more than its leader, they take the line’s token.'],
   ['sail > '+D.fillPts+' star','You keep the Ship. If it is the charter, you take a token instead.'],
   ['grain > building','You may {raise} of that line and pay only the grain. A house beer offers you the top building of the stack, a town beer the top '+D.search.town+' and a strong beer the top '+D.search.strong+'.'],
   ['ship +1','You move the marker on the Ship track by 1. At the end of the track, everyone finishes the round and the game is over.']],by:'The player who filled the Ship makes every choice. The other players receive what is theirs and choose nothing.',
   more:'The Novgorod token offers one more building in step 4. The Long quay adds 3 grain for each Ship you fill.'},
 {id:'raise',nm:'Raise a building',icon:'build',sub:'You do this at the Build space, or when you fill a Ship.',steps:[
   ['building / hall','You choose the face-up building of a line where you have a taphouse, or a prestige building whose goal you have met. You may own one prestige building. When you fill a Ship, you choose from its line instead.'],
   ['mark-down','You choose where it goes: a slot without a building, or your next home site. A prestige building goes only at home.'],
   [line(D.wharfCost)+' / '+line(D.siteCost[1])+' / '+line(D.siteCost[2]),'You pay '+cost(D.wharfCost)+' on the Wharf, '+cost(D.siteCost[1])+' on your second home site, or '+cost(D.siteCost[2])+' on your third.'],
   ['star-'+D.wharfPts+' / star-'+D.homePts+' / star-'+D.prestigePts,'You score '+D.wharfPts+' points on the Wharf, '+D.homePts+' at home, or '+D.prestigePts+' for a prestige building. On the Wharf it also makes every taphouse on its line worth 1 point more, for every player.'],
   ['recipe','If you raised it at home, you {learn} for nothing.']],by:'You make every choice.'},
 {id:'cellar',nm:'Run your cellar line',icon:'station-age-2',sub:'You do this at the Cellar space. You may skip any step except the last.',steps:[
   ['station-age-'+D.startAge,'You {age} by '+D.startAge+' in all.'],
   ['building building building','You use each basic building at home once, from left to right.'],
   [D.cellar+' cask > recipe','If you have '+D.cellar+' casks, you may {learn}.'],
   ['move-pilot','You {pilot}.']],by:'You make every choice.'},
 {id:'pilot',nm:'Move the pilot',icon:'move-pilot',sub:'This ends your cellar line. The Pilot house also does it.',steps:[
   ['pilot +1','You move the pilot to the next slot, clockwise. At the end of your cellar line it moves '+D.pilotSteps[3]+' slot, or '+D.pilotSteps[2]+' with two players. The Pilot house always moves it 1.'],
   ['pilot > ship','If a Ship is docked there, it leaves at once.'],
   ['cask > '+D.failGrain+' grain','Every player with a cask aboard gets '+D.failGrain+' grain, and takes back their die and their taphouse. The beer is lost.'],
   ['ship +1','If there was beer aboard, you move the marker on the Ship track by 1. The Ship goes under the deck, or beside the board if it is the charter.']],by:'Nobody has a choice to make.'}];

const CHECK=[
 {nm:'Actions with no icon of their own',of:[
  [['line-user-round'],'Move your worker','The board shows nothing, and the app has only a plain drawn figure.'],
  [['cask'],'Serve a cask','The Market hall shows a cask and an arrow, so the cask itself has to mean “serve”.'],
  [['recipe'],'Learn a recipe','Only the recipe is drawn, not the act of learning it.'],
  [['redeal'],'Turn a stack','The app has an icon for this, but the board and the pieces do not.'],
  [['mark-waiting','mark-taphouse'],'Place and open a taphouse','The two states are drawn on the board, but neither action has an icon.'],
  [['build'],'Hold a feast','The beer shows the Build icon and a picture of a feast. There is no icon for the feast in the set.'],
  [['ship'],'A Ship that leaves part full','The pilot’s icon shows the walk, but nothing shows that the Ship leaves and pays grain.']]},
 {nm:'Icons that mean two things',of:[
  [['station-age-2'],'Age 2','On the Wharf it means “run your whole cellar line”. On your board it means only its first step.'],
  [['sail'],'Full Ship','It means that you fill a Ship, but it also marks the Ship track, which moves for Ships that leave part full. It even marks the pilot’s path, where a Ship that is not full is sent away.'],
  [['bonus-load','station-brew'],'Load and Brew','On some pieces they tell you to do the action. On others they mean “when you do this action”.'],
  [['building'],'Basic building','On the ribbons of the Wharf it means “use this building”. On a Ship it means “raise a building”.'],
  [['build'],'Build','It means “raise a building” on the Wharf and “hold a feast” on the Jopenbier.'],
  [['quality-1'],'Cask 1','On a beer it means that the beer can reach age 1. On the Malt kiln and the Zerbster it means a Gruit.'],
  [['die-plus1'],'Die +1','It can mean that you turn a die up, that a beer starts older, or that a cask counts as older.'],
  [['die-minus1'],'Die −1','On the Racking house you turn a die down. On the Guildhall a town asks for younger beer.'],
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
