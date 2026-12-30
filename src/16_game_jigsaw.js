/* =====================================================================
   10. Jigsaw Puzzles — 10 Animal Friends & Adventures!
   Real interlocking jigsaw-shaped pieces (tabs & notches!) using SVG
   clipPaths over cozy illustrated scenes. Levels scale piece count:
     Level 1: 4 pieces (2x2)   Level 2: 6 pieces (3x2)
     Level 3: 9 pieces (3x3)   Level 4: 12 pieces (4x3)
   ===================================================================== */
// Scenery for the 300 x 300 pictures
const jSky=c=>flat('M-2-2H302V302H-2z',c);
const jHill=(y,c)=>flat(`M-2 ${y+14}Q70 ${y-14} 150 ${y+8}T302 ${y}V302H-2z`,c);
const jSun=(x,y,r)=>flat(circ(x,y,r*1.32),'#fff0c0')+flat(circ(x,y,r),'#fcc441');
const jBub=(x,y,r)=>flat(circ(x,y,r),'#d9f5f5')+flat(circ(x-r*.32,y-r*.34,r*.26),'#fff');
const jShade=(x,y,a)=>flat(oval(x,y,a,a*.13),INK,'opacity=".16"');
const jSea=(c,ray)=>jSky(c)+flat('M20-2H78L10 302H-2V120zM128-2H176L150 302H74zM236-2H276L268 302H206z',ray)+flat('M-2 252Q60 232 140 248T302 240V302H-2z','#f3d28c')+[[40,276],[108,286],[196,272],[262,284]].map(([x,y])=>flat(circ(x,y,4),'#dcb468')).join('');
const jWeed=(x,y,h,c)=>line(`M${x} ${y}q-12 ${-h*.25} 0 ${-h*.5}t0 ${-h*.5}`,c,11)+line(`M${x+18} ${y+4}q12 ${-h*.18} 0 ${-h*.36}t0 ${-h*.34}`,dk(c,.12),11);
const jCoral=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})">${line('M0 0V-54M0-18Q-24-22-24-46M0-30Q24-32 24-58M-24-34L-36-46M24-44L36-52',c,12)}</g>`;
const jPad=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${form('M0 2L34-14C20-26-44-24-46 2C-44 26 44 26 46 4C46-2 42-8 38-12z','#6fb95f',-1,-5)}</g>`;
const jStar=(l)=>l.map(([x,y,k])=>starP(x,y,k)).join('')+[[20,120],[284,110],[120,20],[210,24],[30,200],[276,210]].map(([x,y])=>flat(circ(x,y,2.6),'#fff3d0')).join('');
const jHero=(n,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${heroArt(n)}</g>`;
const jReed=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${line('M0 0V-84M14 0V-62M-12 0Q-14-40-26-56','#5b9f4b',6)}${line('M0-98V-78M14-74V-58','#8a5636',12)}</g>`;
const JIGSAW_SCENES=[
  {id:'axolotl',say:'Axolotl Pond',bg:'#8fd6e6',art:jSky('#c3ecee')+sCloud(14,18,.8,'#fffaf2')+sCloud(214,30,.72,'#fffaf2')+jHill(118,'#a3d6a0')+sTree(30,146,.62)+sTree(272,142,.68)+flat('M-2 142Q74 130 150 142T302 138V302H-2z','#64bfe0')+line('M20 168h30M250 172h26M70 190h20M222 200h24','#a9dff0',5)+jReed(20,250,.8)+jReed(280,240,.72)+jPad(46,274,.85)+jPad(262,276,.8)+flat(circ(46,264,8),'#f585ae')+flat(circ(46,264,3.5),'#ffdf85')+form(oval(150,264,96,24),'#7cc576',0,-7)+jHero('axolotl',26,18,.85)},
  {id:'unicorn',say:'Unicorn Meadow',bg:'#c9ebe4',art:jSky('#c9ebf2')+jSun(246,52,27)+sCloud(16,24,.95,'#fffaf2')+jHill(168,'#b4dd9a')+sTree(24,212,.8)+sTree(280,206,.72)+jHill(208,'#94cd7c')+jShade(152,262,96)+jHero('unicorn',26,34,.82)+sBloom(34,262,'#f585ae',1.1)+sBloom(270,254,'#fffaf2',1.1)+sBloom(214,278,'#fbc53f',.95)+sBloom(84,280,'#a98ce6',.95)},
  {id:'cat',say:'Cat Garden',bg:'#cfeaf2',art:jSky('#cfeaf2')+jSun(52,50,25)+sCloud(196,24,.9,'#fffaf2')+jHill(176,'#a8d797')+[4,50,96,142,188,234,280].map(x=>form(`M${x} 232V158L${x+14} 146L${x+28} 158V232z`,'#fff0d6',-4,0)).join('')+form(rr(-6,184,312,14,5),'#f2dcb8',0,-4)+jHill(222,'#84c56f')+jShade(152,264,92)+jHero('cat',30,24,.8)+sBloom(28,250,'#f585ae',1.2)+sBloom(274,256,'#a98ce6',1.2)+sBloom(66,276,'#fbc53f',.9)},
  {id:'whale',say:'Whale Ocean',bg:'#4aa3dd',art:jSea('#58b4e4','#6fc1ea')+jWeed(28,268,86,'#5fb060')+jCoral(262,270,.95,'#ef7a5c')+`<g transform="translate(206 254) scale(.36)">${TILE.starfish}</g>`+jHero('whale',22,20,.86)+jBub(258,56,12)+jBub(280,86,7)+jBub(24,60,9)+jBub(160,24,6)},
  {id:'turtle',say:'Turtle Reef',bg:'#5ccbd6',art:jSea('#62cdd4','#79d8dc')+jWeed(256,264,92,'#5fb060')+jCoral(40,270,1.05,'#ec5a8a')+jCoral(92,284,.6,'#a98ce6')+`<g transform="translate(198 250) scale(.38)">${TILE.shell}</g>`+jHero('turtle',28,6,.82)+jBub(52,58,12)+jBub(78,30,7)+jBub(256,48,10)},
  {id:'butterfly',say:'Butterfly Sky',bg:'#a9dff0',art:jSky('#a9dff0')+sCloud(8,14,.95,'#fffaf2')+sCloud(212,30,.9,'#fffaf2')+jHill(206,'#a8d797')+jHill(236,'#84c56f')+[[36,240,'#ec5a8a',1.7],[96,262,'#fbc53f',1.4],[204,264,'#a98ce6',1.4],[266,238,'#f585ae',1.7],[150,276,'#fffaf2',1.2]].map(([x,y,c,k])=>sBloom(x,y,c,k)).join('')+jHero('butterfly',34,20,.78)},
  {id:'swan',say:'Swan Lake',bg:'#ffd3dc',art:jSky('#ffd9cf')+flat(circ(212,96,58),'#ffe6b8')+flat(circ(212,96,42),'#ffcf7a')+jHill(128,'#c9a5d8')+jHill(150,'#a98cc9')+flat('M-2 172H302V302H-2z','#8ccfe6')+line('M190 188h48M200 204h30','#ffe6b8',6)+flat('M-2 234Q16 224 36 233T74 233T112 233T150 233T188 233T226 233T264 233T302 233V302H-2z','#74c9e4')+jReed(22,262,.95)+jReed(278,256,.85)+jHero('swan',26,18,.82)+flat('M-2 243Q16 231 36 238T74 238T112 238T150 238T188 238T226 238T264 238T302 238V302H-2z','#4fb1d6')+jPad(56,284,.7)+jPad(254,282,.7)},
  {id:'elephant',say:'Elephant Parade',bg:'#ffe2ae',art:jSky('#ffe2ae')+form('M96 236V120L196 62L296 120V236z','#ef7a5c',-5,-2)+[116,166,216,266].map(x=>flat(`M${x} 236V${x<196?Math.round(120-(x-96)*.58):Math.round(62+(x-196)*.58)}L196 62L${x+20} ${x+20<196?Math.round(120-(x-76)*.58):Math.round(62+(x-176)*.58)}V236z`,'#fff0d6')).join('')+line('M196 62V36','#a5673f',5)+flat('M196 34L222 42L196 52z','#2aa9a6')+line('M-4 14Q80 58 150 22T304 18','#a5673f',4)+[[24,26,'#ec5a8a'],[70,34,'#2aa9a6'],[116,28,'#fbc53f'],[166,16,'#8b70cb'],[214,18,'#ec5a8a'],[262,20,'#2aa9a6']].map(([x,y,c])=>flat(`M${x-12} ${y}H${x+12}L${x} ${y+22}z`,c)).join('')+jHill(218,'#94cd7c')+jShade(152,264,100)+jHero('elephant',26,30,.82)},
  {id:'dragon',say:'Dragon Kingdom',bg:'#d9c8f7',art:jSky('#d9c8f7')+flat('M-2 210L66 92Q74 82 82 92L150 210zM170 210L238 78Q246 68 254 78L310 190V210z','#b9a4e4')+flat('M52 116L66 92Q74 82 82 92L96 116Q84 126 74 114Q64 126 52 116zM222 109L238 78Q246 68 254 78L270 108Q256 118 246 106Q236 120 222 109z','#f6f0ff')+sCloud(4,28,.75,'#fff4fa')+sCloud(196,14,.8,'#fff4fa')+jHill(204,'#94cd7c')+jShade(152,266,100)+jHero('dragon',28,26,.82)+sPine(20,276,.62)+sPine(286,280,.58)},
  {id:'mermaid',say:'Mermaid Cove',bg:'#5fcfcb',art:jSea('#62cdc9','#7ad9d2')+jWeed(30,262,110,'#4f9f6a')+jWeed(254,264,88,'#5fb060')+jHero('mermaid',32,14,.8)+`<g transform="translate(32 246) scale(.42)">${TILE.shell}</g><g transform="translate(226 246) scale(.42)">${TILE.starfish}</g>`+jBub(48,92,11)+jBub(256,60,13)+jBub(270,104,7)+jBub(66,48,7)},
  // === Space Adventures bucket ===
  {id:'moon',say:'Moon Landing',bg:'#262a63',art:jSky('#2b2f6e')+jStar([[40,48,.5],[116,34,.36],[262,150,.44],[40,160,.36]])+`<g transform="translate(180 20) scale(.66)">${planetArt('Saturn')}</g>`+form('M-6 306V232Q70 196 150 208T306 226V306z','#d9d3ea',0,-9)+[[58,254,17],[226,248,21],[146,280,13]].map(([x,y,r])=>flat(oval(x,y,r,r*.55),'#bab1d4')+flat(oval(x,y+2,r*.76,r*.36),'#a79dc6')).join('')+`<g transform="translate(18 34) rotate(-10 60 80) scale(.72)"><path class="flame" d="M124 254Q150 326 176 254z" fill="#f9a13f"/>${artOf(SHIPS[0])}${smile(150,132,.8)}</g>`},
  {id:'saturn',say:'Saturn Rings',bg:'#3a2a6e',art:jSky('#40307a')+flat('M-2 220Q90 150 180 210T302 150V302H-2z','#4b3a8a')+jStar([[42,52,.6],[254,44,.7],[232,250,.6],[52,238,.5],[148,26,.4]])+form(circ(262,130,17),'#e8e2f0',-3,-4)+`<g transform="translate(38 42) scale(1.4)">${planetArt('Saturn')}</g>`+line('M60 276L104 256','#ffdf85',6)+starP(54,280,.6)},
  {id:'planets',say:'Planet Friends',bg:'#26306b',art:jSky('#2b3a78')+flat('M-2 120Q80 60 160 120T302 90V200Q220 150 150 210T-2 220z','#354788')+jStar([[34,38,.5],[150,34,.5],[270,60,.4],[44,262,.5],[256,262,.6]])+`<g transform="translate(6 34) scale(.86)">${planetArt('Mars')}</g><g transform="translate(142 30) scale(.98)">${planetArt('Jupiter')}</g><g transform="translate(74 154) scale(.88)">${planetArt('Uranus')}</g>`},
  {id:'blastoff',say:'Space Rocket',bg:'#2f3a86',art:jSky('#38459a')+jStar([[44,54,.6],[252,150,.5],[62,170,.46],[118,34,.36]])+form(circ(246,62,27),'#fff0c8',-4,-5)+flat(circ(238,54,5),'#ecd59a')+flat(circ(256,70,7),'#ecd59a')+[[14,284,36],[64,272,40],[118,290,38],[182,288,40],[236,272,42],[290,286,36]].map(([x,y,r])=>form(circ(x,y,r),'#fff0dc',-3,-6)).join('')+`<g transform="translate(38 6) scale(.76)"><path class="flame" d="M124 254Q150 346 176 254z" fill="#f9a13f"/>${artOf(SHIPS[2])}${smile(150,100,.7)}</g>`},
  // === Princess Kingdom bucket ===
  {id:'castle',say:'Princess Castle',bg:'#a9dff0',art:jSky('#a9dff0')+`<g fill="none" stroke-width="12">${['#ef5b4c','#f58a3c','#fcc441','#5cb35f','#3f93d8','#8b70cb'].map((c,i)=>`<path d="M${14+i*12} 250A${136-i*12} ${150-i*12} 0 0 1 ${286-i*12} 250" stroke="${c}"/>`).join('')}</g>`+sCloud(0,14,.75,'#fffaf2')+sCloud(228,20,.7,'#fffaf2')+jHill(206,'#a8d797')+sTree(22,250,.75)+sTree(280,248,.7)+jHill(242,'#84c56f')+flat('M132 262H168Q176 284 206 304H94Q124 284 132 262z','#f3d9a8')+jHero('castle',42,40,.76)},
  {id:'princess',say:'Royal Princess',bg:'#ffd9e4',art:jSky('#ffd6e2')+[0,1,2,3,4,5].map(i=>flat(`M${i*54-10}-2H${i*54+17}V250H${i*54-10}z`,'#fbc9d8')).join('')+flat('M-2 240H302V302H-2z','#e2a868')+line('M-2 262H302M-2 284H302','#c98850',4)+form(oval(150,272,112,20),'#a98ce6',0,-5)+form('M-4-4H60C52 60 34 110 12 150V250H-4z','#ec5a8a',-6,0)+form('M304-4H240C248 60 266 110 288 150V250H304z','#ec5a8a',6,0)+flat(rr(4,144,24,10,5),'#fcc441')+flat(rr(272,144,24,10,5),'#fcc441')+jHero('princess',28,22,.82)},
  {id:'carriage',say:'Royal Carriage',bg:'#e4d8f6',art:jSky('#e0d2f5')+flat(circ(56,56,30),'#fff0c8')+jStar([[112,36,.4],[250,44,.55],[208,28,.3]])+jHill(172,'#a9cfa0')+sPine(26,224,.78,'#6db387')+sPine(276,220,.85,'#6db387')+jHill(214,'#8cc67c')+flat('M-2 256Q150 236 302 254V292Q150 276-2 294z','#f3d9a8')+jShade(150,264,104)+jHero('carriage',32,32,.8)},
  {id:'crown',say:'Crown Jewels',bg:'#ffe9c2',art:jSky('#8b70cb')+Array.from({length:12},(_,i)=>flat('M150 150L132-90H168z','#9a80d6',`transform="rotate(${i*30} 150 150)"`)).join('')+jStar([[44,54,.6],[256,60,.6],[40,176,.4],[264,170,.4]])+form('M40 214C26 196 44 186 62 192Q150 206 238 192C256 186 274 196 260 214C270 236 272 256 262 272C254 286 240 278 226 276Q150 266 74 276C60 278 46 286 38 272C28 256 30 236 40 214z','#ec5a8a',-6,-8)+[[40,206],[260,206],[40,274],[260,274]].map(([x,y])=>flat(circ(x,y,9),'#fcc441')).join('')+`<g transform="translate(58 44) scale(1.84)">${TILE.crown}</g>`}
];
for(const s of JIGSAW_SCENES)s.art=inside('M0 0H300V300H0z',s.art); // nothing spills past the picture edge

const JIGSAW_BUCKETS={
  animals:['axolotl','unicorn','cat','whale','turtle','butterfly','swan','elephant','dragon','mermaid'],
  space:['moon','saturn','planets','blastoff'],
  kingdom:['castle','princess','carriage','crown']
};
let jigBucket='animals',jigBag=[];

function jigsawStart(bucket='animals'){
  jigBucket=bucket;
  jigBag=shuffle([...(JIGSAW_BUCKETS[bucket]||JIGSAW_BUCKETS.animals)]);
  jigsaw();
}

/* Build a real interlocking jigsaw piece SVG path for cell (c,r) in a cols x rows grid on 300x300 */
function jigsawPath(c,r,cols,rows,hTabs,vTabs){
  const w=300/cols,h=300/rows,x0=c*w,y0=r*h,x1=x0+w,y1=y0+h;
  const tab=Math.min(w,h)*0.22;

  const hEdge=(ax,ay,bx,by,dir)=>{
    if(!dir)return `L${bx} ${by}`;
    const mx=(ax+bx)/2,my=(ay+by)/2,s=(bx>ax?1:-1)*dir;
    const dx=(bx-ax)*0.16;
    return `L${mx-dx} ${my} C${mx-dx} ${my-tab*1.1*s} ${mx+dx} ${my-tab*1.1*s} ${mx+dx} ${my} L${bx} ${by}`;
  };
  const vEdge=(ax,ay,bx,by,dir)=>{
    if(!dir)return `L${bx} ${by}`;
    const mx=(ax+bx)/2,my=(ay+by)/2,s=(by>ay?1:-1)*dir;
    const dy=(by-ay)*0.16;
    return `L${mx} ${my-dy} C${mx+tab*1.1*s} ${my-dy} ${mx+tab*1.1*s} ${my+dy} ${mx} ${my+dy} L${bx} ${by}`;
  };

  const topDir=r===0?0:-hTabs[r-1][c];
  const rightDir=c===cols-1?0:vTabs[r][c];
  const botDir=r===rows-1?0:hTabs[r][c];
  const leftDir=c===0?0:-vTabs[r][c-1];

  return `M${x0} ${y0} ${hEdge(x0,y0,x1,y0,topDir)} ${vEdge(x1,y0,x1,y1,rightDir)} ${hEdge(x1,y1,x0,y1,botDir)} ${vEdge(x0,y1,x0,y0,leftDir)} Z`;
}

let jigsawNextId=null;
function jigsaw(sceneId){
  const L=D.jigsaw.lv;
  const cols=L===1?2:L>=4?4:3;
  const rows=L>=3?3:2;
  let pickId=sceneId||jigsawNextId;jigsawNextId=null;
  if(!pickId){
    if(!jigBag.length)jigBag=shuffle([...(JIGSAW_BUCKETS[jigBucket]||JIGSAW_BUCKETS.animals)]);
    pickId=jigBag.pop();
  }
  const scene=JIGSAW_SCENES.find(s=>s.id===pickId)||JIGSAW_SCENES[0];
  const w=300/cols,h=300/rows;

  const hTabs=Array.from({length:rows-1},()=>Array.from({length:cols},()=>Math.random()<.5?1:-1));
  const vTabs=Array.from({length:rows},()=>Array.from({length:cols-1},()=>Math.random()<.5?1:-1));

  const pieces=[];
  let pid=0;
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      pieces.push({id:pid++,c,r,cx:(c+0.5)*w,cy:(r+0.5)*h,d:jigsawPath(c,r,cols,rows,hTabs,vTabs)});
    }
  }
  const placed=new Set();
  const order=shuffle([...pieces]);
  const trayMax=Math.min(6,order.length),queue=order.slice(trayMax);
  let miss=0,sel=null,over=false;

  frame('jigsaw',`<div class="stage board jig-stage"></div><div class="tray bits jig-tray"></div>`,'--tray:31%');
  const stage=$('.stage'),tray=$('.tray');
  tray.style.setProperty('--c',wide()?2:innerWidth>innerHeight?Math.min(6,trayMax):3);

  const drawBoard=()=>{
    const stDefs=pieces.map(p=>`<clipPath id="jc-${p.id}"><path d="${p.d}"/></clipPath>`).join('');
    const ghosts=pieces.filter(p=>!placed.has(p.id)).map(p=>`<path d="${p.d}" fill="#fff6e4" fill-opacity=".45" stroke="#a5673f" stroke-opacity=".6" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 7"/>`).join('');
    const locked=pieces.filter(p=>placed.has(p.id)).map(p=>`<g clip-path="url(#jc-${p.id})">${scene.art}</g><path d="${p.d}" fill="none" stroke="${over?'none':'#fff'}" stroke-width="2.2" opacity=".75"/>`).join('');
    stage.innerHTML=svg('0 0 300 300',`<defs>${stDefs}</defs><g class="jig-board ${over?'dance':''}"><g opacity="${over?1:'.18'}">${scene.art}</g>${ghosts}${locked}</g>`,'class="full"');
  };
  drawBoard();

  const pieceSvg=p=>{
    const pad=Math.min(w,h)*0.26;
    const vx=p.c*w-pad,vy=p.r*h-pad,vw=w+pad*2,vh=h+pad*2;
    return svg(`${vx} ${vy} ${vw} ${vh}`,`<defs><clipPath id="jt-${p.id}"><path d="${p.d}"/></clipPath></defs><g clip-path="url(#jt-${p.id})">${scene.art}</g><path d="${p.d}" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linejoin="round"/>`);
  };

  function mkCell(p){
    const el=document.createElement('button');
    el.className='piece jig-piece popin';
    el.dataset.id=p.id;
    el.setAttribute('aria-label','Puzzle piece');
    el.innerHTML=`<span>${pieceSvg(p)}</span>`;
    drag(el,{
      grow:()=>unit($('.stage>svg'))/pieceUnit(el),
      tap:()=>{$$('.piece').forEach(e=>e.classList.toggle('sel',e===el));sel=el;fx.pop()},
      drop:(x,y)=>tryDrop(el,p,x,y)
    });
    return el;
  }
  order.slice(0,trayMax).forEach(p=>tray.append(mkCell(p)));

  function tryDrop(el,p,x,y){
    if(over||el.dataset.off)return false;
    const sv=$('.stage>svg');
    const[tx,ty]=toScreen(sv,p.cx,p.cy);
    const reach=Math.max(58,Math.min(115,Math.min(w,h)*unit(sv)*0.82));
    if(Math.hypot(tx-x,ty-y)<reach){
      snap(el,p,tx,ty);return true;
    }
    miss++;oops(el,'Not that spot yet! Try another place.');
    return false;
  }

  async function snap(el,p,tx,ty){
    el.dataset.off=1;placed.add(p.id);if(sel===el)sel=null;
    const done=placed.size===pieces.length;
    await flyTo(el,tx,ty,unit($('.stage>svg'))/pieceUnit(el),125);
    fx.snap();fx.note((placed.size-1)%11);
    sparks(tx,ty,12,110,['#fff','#ffdf85','#f8a3c0']);
    drawBoard();
    if(queue.length&&!done)el.replaceWith(mkCell(queue.shift()));else el.classList.add('gone');
    if(done&&!over){
      over=true;S.hint=null;
      found('jigsaw',scene.id);
      drawBoard();
      win('jigsaw',{miss,fact:`You finished ${scene.say}!`,next:()=>jigsaw(),extra:'build',pause:2200});
    }
  }

  stage.addEventListener('pointerup',e=>{
    if(sel&&!sel.classList.contains('held')){
      const p=pieces.find(q=>q.id===+sel.dataset.id);
      if(p)tryDrop(sel,p,e.clientX,e.clientY);
    }
  });

  prompt(intro('jigsaw')+`Put together ${scene.say}!`);
  S.hint=()=>{
    if(over)return;
    const nextEl=$$('.piece',tray).find(e=>!e.dataset.off);
    if(!nextEl)return;
    const p=pieces.find(q=>q.id===+nextEl.dataset.id);
    if(!p)return;
    look(nextEl);
    hand(mid(nextEl),toScreen($('.stage>svg'),p.cx,p.cy));
    say('This piece goes right here!');
  };
}
