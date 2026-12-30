// Two pictures from the one-board layout page, for painting and for judging a painting.
//   node art/tools/board-layers.js <board.html> <out folder>
// guide-clean.png  the base only: water, coast, quay, route beds, ports. No panels, so none get painted.
// overlay.png      everything printed on top, transparent, with a thin line in each route's colour.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const [page,out]=process.argv.slice(2),url='file://'+path.resolve(page)+'?',b=await chromium.launch();
const shot=async(q,file,fn)=>{const p=await b.newPage({viewport:{width:2880,height:1920},deviceScaleFactor:1.5});
 p.on('pageerror',e=>{console.error(q,e.message);process.exitCode=1});
 await p.goto(url+q);await p.waitForTimeout(1500);await p.evaluate(fn);
 await p.screenshot({path:path.join(out,file),omitBackground:true});await p.close()};
await shot('guide=1','guide-clean.png',()=>document.querySelectorAll('#b>svg [fill="#ffffff"],#b>svg [fill="#fff"],#b>svg [fill="#2c6464"]').forEach(e=>e.remove()));
await shot('mid=1','overlay.png',()=>{const s=document.querySelector('#b>svg'),keep=[...s.querySelectorAll('path[stroke-width=".22"],circle')];
 keep.forEach(e=>{if(e.tagName=='path')e.setAttribute('stroke-width','.09')});
 s.replaceChildren(...keep);document.getElementById('b').style.background='none';document.body.style.background='none'});
await b.close()})()
