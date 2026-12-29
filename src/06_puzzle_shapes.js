/* =====================================================================
   Shape puzzle: used by the picture builder and by the rocket
   ===================================================================== */
function puzzle({pic,turn=false,decoys=0,sil=false,onDone}){
  const slots=slotsOf(pic),un=new Set(slots.map(s=>s.i)),st=()=>$('.stage>svg');let miss=0,sel=null,over=false,pid=0;
  const kinds=[...new Set(slots.map(s=>s.k))],spare=shuffle(['pent','hex','para','quarter','star','heart','dia','trap','rtri','semi','oval'].filter(k=>!kinds.includes(k)));
  const turned=(k,w,h,r)=>{const n=symm(k,w,h);if(!turn||n<=90)return r;const a=[90,180,270].filter(q=>q%n);return r+pick(a)};
  const all=shuffle([...slots.map(s=>({k:s.k,w:s.w,h:s.h,c:s.c,r:turned(s.k,s.w,s.h,s.r)})),...Array.from({length:decoys},(_,i)=>({k:spare[i%spare.length],w:int(50,80),h:int(46,76),c:pick(CONF),r:0,fake:1}))]).map(p=>({...p,id:pid++}));
  const N=Math.min(6,all.length),queue=all.slice(N),big=Math.max(...slots.map(s=>Math.hypot(s.w,s.h)));
  const tray=$('.tray');tray.className='tray bits';tray.style.setProperty('--c',wide()?2:innerWidth>innerHeight?6:3);
  $('.stage').innerHTML=svg('0 0 300 300','','class="full"');
  const draw=()=>{const g=(s,x)=>bit(s,x);st().innerHTML=`<g class="pix">${sil?slots.filter(s=>!s.inner).map(s=>g(s,'fill="#fff" fill-opacity=".72" stroke="#fff" stroke-opacity=".0"')).join(''):''}${slots.filter(s=>!un.has(s.i)).map(s=>g(s)).join('')}${slots.filter(s=>un.has(s.i)&&(!sil||s.inner)).map(s=>g(s,`fill="#fff" fill-opacity="${s.inner?.75:.42}" stroke="${INK}" stroke-opacity=".6" stroke-width="3" stroke-dasharray="8 6" class="hole" data-s="${s.i}"`)).join('')}</g>`};
  draw();
  const by={},view=p=>{const a=p.r*Math.PI/180,bw=Math.abs(p.w*Math.cos(a))+Math.abs(p.h*Math.sin(a)),bh=Math.abs(p.w*Math.sin(a))+Math.abs(p.h*Math.cos(a)),d=Math.max(bw,bh)*.86+big*.13;return svg(`${-d/2} ${-d/2} ${d} ${d}`,bit({...p,x:0,y:0}))};
  const same=(p,s)=>p.k===s.k&&Math.abs(p.w-s.w)<3&&Math.abs(p.h-s.h)<3;
  const faces=(p,s)=>{const n=symm(p.k,p.w,p.h),d=(((p.r-s.r)%n)+n)%n;return d<2||n-d<2};
  const grow=el=>unit(st())/pieceUnit(el);
  function cellFor(p){const el=document.createElement('button');el.className='piece popin'+(turn?' turnme':'');el.dataset.id=p.id;el.setAttribute('aria-label',SAY[p.k]);el.innerHTML=`<span>${view(p)}</span>`;by[p.id]=p;
    drag(el,{grow:()=>grow(el),tap:()=>{if(turn){p.r+=90;el.firstElementChild.innerHTML=view(p);pickUp(el);return}pickUp(el);say(SAY[p.k])},drop:(x,y)=>drop(el,x,y)});return el}
  const pickUp=el=>{$$('.piece').forEach(e=>e.classList.toggle('sel',e===el));sel=el};
  all.slice(0,N).forEach(p=>tray.append(cellFor(p)));
  function drop(el,x,y){
    if(over||el.dataset.off)return false;const p=by[el.dataset.id],u=unit(st());
    const near=slots.filter(s=>un.has(s.i)).map(s=>{const[a,b]=toScreen(st(),s.x,s.y);return{s,d:Math.hypot(a-x,b-y),reach:Math.max(44,Math.min(90,Math.min(s.w,s.h)*u*.75))}}).filter(o=>o.d<o.reach).sort((a,b)=>a.d-b.d);
    if(!near.length)return false;
    const hit=near.find(o=>same(p,o.s)&&faces(p,o.s));if(hit){place(el,p,hit.s);return true}
    miss++;const kin=near.find(o=>same(p,o.s));oops(el,kin?'Right shape! Does it point the right way?':undefined);return false}
  async function place(el,p,s){
    el.dataset.off=1;un.delete(s.i);if(sel===el)sel=null;const done=!un.size,[x,y]=toScreen(st(),s.x,s.y);
    await flyTo(el,x,y,grow(el),130);slots.find(o=>o.i===s.i).c=p.c;draw();fx.snap();sparks(x,y,8,110);
    if(queue.length&&!done)el.replaceWith(cellFor(queue.shift()));else el.classList.add('gone');
    if(done&&!over){over=true;S.hint=null;await wait(300);$('.pix').innerHTML=slots.map(s=>bit(s)).join('')+(pic.d||'');onDone({miss})}}
  // Tapping a piece and then its place works as well as dragging.
  $('.stage').addEventListener('pointerup',e=>{if(sel&&!sel.classList.contains('held'))drop(sel,e.clientX,e.clientY)});
  let hel=null,hs=0;S.hint=()=>{
    if(!hel||hel.dataset.off||!hel.isConnected){hs=0;hel=$$('.piece').find(e=>!e.dataset.off&&!by[e.dataset.id].fake)}
    if(!hel){const f=$('.piece:not([data-off])');if(f&&queue.length)f.replaceWith(cellFor(queue.shift()));return}
    const p=by[hel.dataset.id],s=slots.find(s=>un.has(s.i)&&same(p,s)&&faces(p,s))||slots.find(s=>un.has(s.i)&&same(p,s));if(!s)return;hs++;
    if(hs===1){look(hel);say(`Look at this ${SAY[p.k]}. Find the space that matches.`);return}
    if(!faces(p,s)){look(hel);say(`Tap the ${SAY[p.k]} to turn it.`);hs=1;return}
    say('It goes here.');hand(mid(hel),toScreen(st(),s.x,s.y))};
}
/* =====================================================================
   3. Shape pictures
   ===================================================================== */
const SHAPE_LV=[['fish','boat','cat'],['castle','butterfly','airplane'],['princess','elephant','unicorn'],['whale','swan','turtle'],['dragon','mermaid','carriage'],null];
let shapeBag=[],shapeLv=0;
function shapes(){
  const L=D.shapes.lv;if(shapeLv!==L||!shapeBag.length){shapeLv=L;shapeBag=shuffle(SHAPE_LV[L-1]||Object.keys(PICS))}
  const n=shapeBag.pop(),pic=PICS[n];frame('shapes','<div class="stage"></div><div class="tray"></div>','--tray:31%');
  prompt(intro('shapes')+`Let us build a ${pic.say}!`);
  puzzle({pic,turn:L>=4,decoys:L===3?2:L===5?2:L===6?3:0,sil:L>=5,onDone:({miss})=>{found('shapes',n);$('.pix').classList.add('dance');fx.sparkle();win('shapes',{miss,fact:`It is a ${pic.say}!`,next:shapes,extra:'build',pause:2600})}});
}

