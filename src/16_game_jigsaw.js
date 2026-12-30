/* =====================================================================
   10. Jigsaw Puzzles — 10 Animal Friends & Adventures!
   Real interlocking jigsaw-shaped pieces (tabs & notches!) using SVG
   clipPaths over cozy illustrated scenes. Levels scale piece count:
     Level 1: 4 pieces (2x2)   Level 2: 6 pieces (3x2)
     Level 3: 9 pieces (3x3)   Level 4: 12 pieces (4x3)
   ===================================================================== */
const JIGSAW_SCENES=[
  {
    id:'axolotl',say:'Axolotl Pond',bg:'#7ad8f5',
    art:`
      <rect width="300" height="300" fill="#7ad8f5"/>
      <ellipse cx="150" cy="255" rx="180" ry="70" fill="#52c0eb"/>
      <ellipse cx="56" cy="240" rx="44" ry="18" fill="#4cc46a"/>
      <path d="M56 240L82 228L66 248Z" fill="#52c0eb"/>
      <ellipse cx="246" cy="236" rx="40" ry="16" fill="#4cc46a"/>
      <circle cx="52" cy="222" r="10" fill="#ff8fc0"/><circle cx="52" cy="222" r="4" fill="#ffe27a"/>
      <circle cx="72" cy="74" r="14" fill="#dff8ff" opacity=".85"/>
      <circle cx="242" cy="64" r="18" fill="#dff8ff" opacity=".8"/>
      <circle cx="222" cy="108" r="9" fill="#dff8ff" opacity=".85"/>
      <g transform="translate(26 22) scale(.84)">${artOf(PICS.axolotl)}</g>`
  },
  {
    id:'unicorn',say:'Unicorn Meadow',bg:'#c7f0ff',
    art:`
      <rect width="300" height="300" fill="#c7f0ff"/>
      <circle cx="242" cy="58" r="32" fill="#ffc928"/>
      <ellipse cx="86" cy="278" rx="170" ry="74" fill="#7ccf6b"/>
      <ellipse cx="232" cy="284" rx="160" ry="68" fill="#63bd56"/>
      ${[[46,246,'#ff6fb1'],[84,264,'#ffc928'],[236,248,'#ff8fc0'],[266,266,'#fff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ffe27a"/>`).join('')}
      <g transform="translate(26 32) scale(.82)">${artOf(PICS.unicorn)}</g>`
  },
  {
    id:'cat',say:'Cat Garden',bg:'#dff4ff',
    art:`
      <rect width="300" height="300" fill="#dff4ff"/>
      <circle cx="56" cy="56" r="28" fill="#ffc928"/>
      <ellipse cx="150" cy="264" rx="190" ry="76" fill="#7ccf6b"/>
      <rect x="0" y="216" width="300" height="22" fill="#f7ebd6"/>
      ${[16,66,116,166,216,266].map(x=>`<rect x="${x}" y="190" width="20" height="48" rx="4" fill="#fffaf0"/>`).join('')}
      ${[[44,260,'#ff6fb1'],[244,250,'#ffc928'],[264,272,'#ff8fc0']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}
      <g transform="translate(30 22) scale(.8)">${artOf(PICS.cat)}</g>`
  },
  {
    id:'whale',say:'Whale Ocean',bg:'#4ea8f5',
    art:`
      <rect width="300" height="300" fill="#4ea8f5"/>
      <path d="M0 78Q38 56 75 78T150 78T225 78T300 78V300H0Z" fill="#2f8bdb"/>
      <path d="M0 242Q75 216 150 242T300 236V300H0Z" fill="#f2cf88"/>
      <path d="M36 250q-10-32 4-54m8 54q14-26 2-46" stroke="#39b86c" stroke-width="10" fill="none" stroke-linecap="round"/>
      <circle cx="242" cy="112" r="12" fill="#bfe9ff" opacity=".8"/>
      <circle cx="262" cy="84" r="8" fill="#bfe9ff" opacity=".85"/>
      <g transform="translate(22 30) scale(.84)">${artOf(PICS.whale)}</g>`
  },
  {
    id:'turtle',say:'Turtle Reef',bg:'#5ad2e6',
    art:`
      <rect width="300" height="300" fill="#5ad2e6"/>
      <ellipse cx="150" cy="278" rx="185" ry="62" fill="#f5d58c"/>
      <path d="M40 250q-12-36 4-62m208 66q12-32-6-58" stroke="#35b44a" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="66" cy="88" r="11" fill="#dffbff" opacity=".85"/>
      <circle cx="242" cy="70" r="15" fill="#dffbff" opacity=".8"/>
      <g transform="translate(28 36) scale(.82)">${artOf(PICS.turtle)}</g>`
  },
  {
    id:'butterfly',say:'Butterfly Sky',bg:'#b7ecff',
    art:`
      <rect width="300" height="300" fill="#b7ecff"/>
      <g fill="#fff" opacity=".92"><circle cx="66" cy="64" r="24"/><circle cx="92" cy="56" r="20"/><circle cx="112" cy="68" r="16"/><circle cx="222" cy="86" r="22"/><circle cx="246" cy="78" r="18"/></g>
      <ellipse cx="150" cy="284" rx="190" ry="62" fill="#7ccf6b"/>
      ${[[54,254,'#ff6fb1'],[118,266,'#ffe27a'],[196,260,'#ff8fc0'],[254,248,'#fff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><circle cx="${x}" cy="${y}" r="4.5" fill="#ffc928"/>`).join('')}
      <g transform="translate(30 22) scale(.8)">${artOf(PICS.butterfly)}</g>`
  },
  {
    id:'swan',say:'Swan Lake',bg:'#ffdcf0',
    art:`
      <rect width="300" height="300" fill="#ffdcf0"/>
      <circle cx="150" cy="112" r="46" fill="#ffe89e" opacity=".85"/>
      <rect y="182" width="300" height="118" fill="#6cc8f5"/>
      <path d="M24 236q24-12 48 0t48 0 48 0 48 0 48 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".65"/>
      <g transform="translate(26 26) scale(.82)">${artOf(PICS.swan)}</g>`
  },
  {
    id:'elephant',say:'Elephant Parade',bg:'#ffe7ba',
    art:`
      <rect width="300" height="300" fill="#ffe7ba"/>
      <circle cx="236" cy="66" r="36" fill="#ffc928"/>
      <path d="M0 30L60 66L120 30L180 66L240 30L300 66" fill="none" stroke="#ff4f8b" stroke-width="6" stroke-dasharray="10 8"/>
      <ellipse cx="150" cy="276" rx="190" ry="68" fill="#90d168"/>
      <g transform="translate(32 30) scale(.8)">${artOf(PICS.elephant)}</g>`
  },
  {
    id:'dragon',say:'Dragon Kingdom',bg:'#d9c8ff',
    art:`
      <rect width="300" height="300" fill="#d9c8ff"/>
      <g fill="#ffe88a">${[[44,44,4],[252,58,4.5],[212,118,3],[82,110,3.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <ellipse cx="150" cy="276" rx="190" ry="64" fill="#7ccf6b"/>
      <circle cx="60" cy="70" r="24" fill="#fff4fa" opacity=".85"/><circle cx="88" cy="68" r="20" fill="#fff4fa" opacity=".85"/>
      <g transform="translate(28 30) scale(.82)">${artOf(PICS.dragon)}</g>`
  },
  {
    id:'mermaid',say:'Mermaid Cove',bg:'#6ce0dc',
    art:`
      <rect width="300" height="300" fill="#6ce0dc"/>
      <path d="M0 86Q50 66 100 86T200 86T300 86V300H0Z" fill="#32b8c4"/>
      <ellipse cx="150" cy="276" rx="190" ry="60" fill="#f5d58c"/>
      <circle cx="52" cy="116" r="10" fill="#e6ffff" opacity=".85"/>
      <circle cx="250" cy="86" r="14" fill="#e6ffff" opacity=".85"/>
      <circle cx="232" cy="142" r="8" fill="#e6ffff" opacity=".8"/>
      <g transform="translate(32 22) scale(.79)">${artOf(PICS.mermaid)}</g>`
  },
  // === Space Adventures bucket ===
  {
    id:'moon',say:'Moon Landing',bg:'#1d2260',
    art:`
      <rect width="300" height="300" fill="#1d2260"/>
      <g fill="#ffe88a">${[[38,44,4],[96,28,3],[252,52,4.5],[270,136,3],[44,148,3.5],[188,42,3],[136,96,2.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <ellipse cx="150" cy="276" rx="176" ry="64" fill="#d8d4ea"/>
      <circle cx="86" cy="264" r="14" fill="#bcb7d6"/><circle cx="212" cy="258" r="18" fill="#bcb7d6"/>
      <g transform="translate(178 28) scale(.62)">${planetArt('Saturn')}</g>
      <g transform="translate(28 52) rotate(-14 60 80) scale(.62)"><path class="flame" d="M124 254Q150 326 176 254z" fill="#ff9d2e"/>${artOf(SHIPS[0])}</g>`
  },
  {
    id:'saturn',say:'Saturn Rings',bg:'#2a235e',
    art:`
      <rect width="300" height="300" fill="#2a235e"/>
      <g fill="#fff6cf">${[[36,64,3],[252,50,4],[228,236,3.5],[58,240,3],[146,32,2.5],[268,158,3],[44,168,2.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <g transform="translate(50 48) scale(1.25)">${planetArt('Saturn')}</g>`
  },
  {
    id:'planets',say:'Planet Friends',bg:'#1b2a66',
    art:`
      <rect width="300" height="300" fill="#1b2a66"/>
      <g fill="#ffe88a">${[[34,42,3],[156,28,4],[264,66,3],[52,258,3],[242,246,4],[138,162,2.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <g transform="translate(16 42) scale(.78)">${planetArt('Mars')}</g>
      <g transform="translate(148 36) scale(.86)">${planetArt('Jupiter')}</g>
      <g transform="translate(88 158) scale(.74)">${planetArt('Uranus')}</g>`
  },
  {
    id:'blastoff',say:'Space Rocket',bg:'#222a78',
    art:`
      <rect width="300" height="300" fill="#222a78"/>
      <g fill="#ffe88a">${[[46,56,4],[250,44,3],[62,188,3],[236,196,4],[260,122,2.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <circle cx="242" cy="70" r="24" fill="#e9e6f5"/>
      <g transform="translate(54 24) scale(.64)"><path class="flame" d="M124 254Q150 326 176 254z" fill="#ff9d2e"/>${artOf(SHIPS[2])}</g>`
  },
  // === Princess Kingdom bucket ===
  {
    id:'castle',say:'Princess Castle',bg:'#aee2ff',
    art:`
      <rect width="300" height="300" fill="#aee2ff"/>
      <g fill="none" stroke-width="11" opacity=".85">${['#ff6f69','#ffa84d','#ffe27a','#7ccf6b','#5cb8ff','#a47ef5'].map((c,i)=>`<path d="M${28+i*11} 230A${122-i*11} ${122-i*11} 0 0 1 ${272-i*11} 230" stroke="${c}"/>`).join('')}</g>
      <ellipse cx="150" cy="276" rx="190" ry="62" fill="#78cf69"/>
      <circle cx="56" cy="68" r="24" fill="#fff"/><circle cx="78" cy="60" r="20" fill="#fff"/><circle cx="96" cy="70" r="18" fill="#fff"/>
      <g transform="translate(46 42) scale(.74)">${artOf(PICS.castle)}</g>`
  },
  {
    id:'princess',say:'Royal Princess',bg:'#ffe3f1',
    art:`
      <rect width="300" height="300" fill="#ffe3f1"/>
      <circle cx="58" cy="70" r="28" fill="#fff" opacity=".6"/><circle cx="244" cy="96" r="36" fill="#fff" opacity=".55"/>
      <g fill="#ffc928">${[[56,144,4],[238,54,5],[248,196,4],[72,226,4.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <g transform="translate(30 22) scale(.82)">${artOf(PICS.princess)}</g>`
  },
  {
    id:'carriage',say:'Royal Carriage',bg:'#f3e6ff',
    art:`
      <rect width="300" height="300" fill="#f3e6ff"/>
      <rect y="236" width="300" height="64" fill="#8fd67c"/>
      <circle cx="242" cy="56" r="28" fill="#ffe27a"/>
      <g transform="translate(32 24) scale(.8)">${artOf(PICS.carriage)}</g>`
  },
  {
    id:'crown',say:'Crown Jewels',bg:'#fff0d6',
    art:`
      <rect width="300" height="300" fill="#fff0d6"/>
      <circle cx="150" cy="150" r="110" fill="#ffe4f2" opacity=".7"/>
      <g transform="translate(32 24) scale(2.35)">${TILE.crown}</g>`
  }
];

const JIGSAW_BUCKETS={
  animals:['axolotl','unicorn','cat','whale','turtle','butterfly','swan','elephant','dragon','mermaid'],
  space:['moon','saturn','planets','blastoff'],
  kingdom:['castle','princess','carriage','crown'],
  mix:JIGSAW_SCENES.map(s=>s.id)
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
    const ghosts=pieces.filter(p=>!placed.has(p.id)).map(p=>`<path d="${p.d}" fill="#fff" fill-opacity=".35" stroke="${INK}" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="6 5"/>`).join('');
    const locked=pieces.filter(p=>placed.has(p.id)).map(p=>`<g clip-path="url(#jc-${p.id})">${scene.art}</g><path d="${p.d}" fill="none" stroke="${over?'none':'#fff'}" stroke-width="2.2" opacity=".75"/>`).join('');
    stage.innerHTML=svg('0 0 300 300',`<defs>${stDefs}</defs><g class="jig-board ${over?'dance':''}"><g opacity="${over?1:'.18'}">${scene.art}</g>${ghosts}${locked}</g>`,'class="full"');
  };
  drawBoard();

  const pieceSvg=p=>{
    const pad=Math.min(w,h)*0.26;
    const vx=p.c*w-pad,vy=p.r*h-pad,vw=w+pad*2,vh=h+pad*2;
    return svg(`${vx} ${vy} ${vw} ${vh}`,`<defs><clipPath id="jt-${p.id}"><path d="${p.d}"/></clipPath></defs><g clip-path="url(#jt-${p.id})">${scene.art}</g><path d="${p.d}" fill="none" stroke="#fff" stroke-width="4"/><path d="${p.d}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="2"/>`);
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
    sparks(tx,ty,12,110,['#fff','#ffe27a','#ff8fc0']);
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
