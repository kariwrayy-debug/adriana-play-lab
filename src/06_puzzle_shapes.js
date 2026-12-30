/* =====================================================================
   Shape puzzle: used by the picture builder and by the rocket
   4yo UI/UX edition: forgiving magnetic snap, rising musical notes as
   pieces lock in, subtle matching-slot glow when a piece is selected,
   and finished pictures COME ALIVE when tapped!
   ===================================================================== */
function puzzle({pic,turn=false,decoys=0,sil=false,onDone}){
  const slots=slotsOf(pic),un=new Set(slots.map(s=>s.i)),st=()=>$('.stage>svg');let miss=0,sel=null,over=false,pid=0,placedN=0;
  const kinds=[...new Set(slots.map(s=>s.k))],spare=shuffle(['pent','hex','para','quarter','star','heart','dia','trap','rtri','semi','oval'].filter(k=>!kinds.includes(k)));
  const turned=(k,w,h,r)=>{const n=symm(k,w,h);if(!turn||n<=90)return r;const a=[90,180,270].filter(q=>q%n);return r+pick(a)};
  const all=shuffle([...slots.map(s=>({k:s.k,w:s.w,h:s.h,c:s.c,r:turned(s.k,s.w,s.h,s.r)})),...Array.from({length:decoys},(_,i)=>({k:spare[i%spare.length],w:int(50,80),h:int(46,76),c:pick(CONF),r:0,fake:1}))]).map(p=>({...p,id:pid++}));
  const N=Math.min(6,all.length),queue=all.slice(N),big=Math.max(...slots.map(s=>Math.hypot(s.w,s.h)));
  const tray=$('.tray');tray.className='tray bits';tray.style.setProperty('--c',wide()?2:innerWidth>innerHeight?6:3);
  $('.stage').innerHTML=svg('0 0 300 300','','class="full"');
  const by={},view=p=>{const a=p.r*Math.PI/180,bw=Math.abs(p.w*Math.cos(a))+Math.abs(p.h*Math.sin(a)),bh=Math.abs(p.w*Math.sin(a))+Math.abs(p.h*Math.cos(a)),d=Math.max(bw,bh)*.86+big*.13;return svg(`${-d/2} ${-d/2} ${d} ${d}`,bit({...p,x:0,y:0}))};
  const same=(p,s)=>p.k===s.k&&Math.abs(p.w-s.w)<3&&Math.abs(p.h-s.h)<3;
  const faces=(p,s)=>{const n=symm(p.k,p.w,p.h),d=(((p.r-s.r)%n)+n)%n;return d<2||n-d<2};
  const draw=(glowId=null)=>{
    const g=(s,x)=>bit(s,x);
    const selP=sel&&!sil?by[sel.dataset.id]:null;
    const isHinted=s=>glowId===s.i||(selP&&!s.inner&&same(selP,s)&&faces(selP,s));
    st().innerHTML=`<g class="pix">${
      sil?slots.filter(s=>!s.inner).map(s=>g(s,'fill="#e6cfa8" stroke="none"')).join(''):''
    }${
      slots.filter(s=>!un.has(s.i)).map(s=>g(s)).join('')
    }${
      slots.filter(s=>un.has(s.i)&&(!sil||s.inner)).map(s=>g(s,isHinted(s)
        ?`fill="#ffd968" fill-opacity=".9" stroke="#f3a62f" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 9" class="hole hole-glow" data-s="${s.i}"`
        :`fill="${s.inner?'#f3e2c2':'#ecd8b5'}" stroke="#c39a68" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 8" class="hole" data-s="${s.i}"`)).join('')
    }</g>`;
  };
  draw();
  const grow=el=>unit(st())/pieceUnit(el);
  function cellFor(p){
    const el=document.createElement('button');
    el.className='piece popin'+(turn?' turnme':'');
    el.dataset.id=p.id;
    el.setAttribute('aria-label',SAY[p.k]);
    el.innerHTML=`<span>${view(p)}</span>`;
    by[p.id]=p;
    drag(el,{
      grow:()=>grow(el),
      tap:()=>{
        if(turn){p.r+=90;el.firstElementChild.innerHTML=view(p);pickUp(el);return}
        pickUp(el);say(SAY[p.k]);
      },
      drop:(x,y)=>drop(el,x,y)
    });
    return el;
  }
  const pickUp=el=>{$$('.piece').forEach(e=>e.classList.toggle('sel',e===el));sel=el;if(!over)draw()};
  all.slice(0,N).forEach(p=>tray.append(cellFor(p)));
  function drop(el,x,y){
    if(over||el.dataset.off)return false;
    const p=by[el.dataset.id],u=unit(st());
    const near=slots.filter(s=>un.has(s.i)).map(s=>{
      const[a,b]=toScreen(st(),s.x,s.y);
      return{s,d:Math.hypot(a-x,b-y),reach:Math.max(52,Math.min(98,Math.min(s.w,s.h)*u*.82))};
    }).filter(o=>o.d<o.reach).sort((a,b)=>a.d-b.d);
    if(!near.length)return false;
    const hit=near.find(o=>same(p,o.s)&&faces(p,o.s));
    if(hit){place(el,p,hit.s);return true}
    miss++;const kin=near.find(o=>same(p,o.s));
    oops(el,kin?'Right shape! Does it point the right way?':undefined);
    return false;
  }
  async function place(el,p,s){
    el.dataset.off=1;un.delete(s.i);if(sel===el)sel=null;
    const done=!un.size,[x,y]=toScreen(st(),s.x,s.y);
    await flyTo(el,x,y,grow(el),125);
    slots.find(o=>o.i===s.i).c=p.c;
    placedN++;draw();
    fx.snap();fx.note((placedN-1)%11);
    sparks(x,y,12,120,['#fff','#ffdf85',p.c]);
    if(queue.length&&!done)el.replaceWith(cellFor(queue.shift()));else el.classList.add('gone');
    if(done&&!over){
      over=true;S.hint=null;
      await wait(280);
      $('.pix').innerHTML=slots.map(s=>bit(s)).join('')+(pic.d||'');
      onDone({miss});
    }
  }
  // Tapping a piece and then its place works as well as dragging.
  $('.stage').addEventListener('pointerup',e=>{if(sel&&!sel.classList.contains('held'))drop(sel,e.clientX,e.clientY)});
  let hel=null,hs=0;
  S.hint=()=>{
    if(!hel||hel.dataset.off||!hel.isConnected){hs=0;hel=$$('.piece').find(e=>!e.dataset.off&&!by[e.dataset.id].fake)}
    if(!hel){const f=$('.piece:not([data-off])');if(f&&queue.length)f.replaceWith(cellFor(queue.shift()));return}
    const p=by[hel.dataset.id],s=slots.find(s=>un.has(s.i)&&same(p,s)&&faces(p,s))||slots.find(s=>un.has(s.i)&&same(p,s));
    if(!s)return;hs++;
    if(hs===1){look(hel);draw(s.i);say(`Look at this ${SAY[p.k]}. Find the space that matches.`);return}
    if(!faces(p,s)){look(hel);say(`Tap the ${SAY[p.k]} to turn it.`);hs=1;return}
    say('It goes here.');hand(mid(hel),toScreen(st(),s.x,s.y));
  };
}

/* Bring finished Shape Pictures to life when tapped! */
function animatePic(name,stage){
  const px=$('.pix',stage);if(!px)return;
  const[x,y]=mid(stage);
  const react=()=>{
    px.classList.remove('dance','pic-boing');void px.getBoundingClientRect();px.classList.add('pic-boing');
    if(name==='axolotl'){
      fx.bubbles(10,.9);
      for(let i=0;i<8;i++)add({t:'bub',x:x+rnd(-55,55),y:y+rnd(-20,30),vx:rnd(-35,35),vy:rnd(-160,-85),r:rnd(12,24),life:rnd(2.1,3.2),c:pick(['#f8a3c0','#a9e0ee','#ffc7e1'])});
      for(let i=0;i<6;i++)add({t:'heart',x:x+rnd(-50,50),y:y-10,vx:rnd(-45,45),vy:rnd(-210,-120),r:rnd(10,16),life:1.7,c:pick(['#e85f93','#f8a3c0'])});
    }else if(['fish','whale','turtle','mermaid','swan','boat'].includes(name)){
      fx.bubbles(10,.8);
      for(let i=0;i<9;i++)add({t:'bub',x:x+rnd(-60,60),y:y+rnd(-10,40),vx:rnd(-40,40),vy:rnd(-150,-80),r:rnd(12,24),life:rnd(2.0,3.1),c:'#a9e0ee'});
    }else if(['cat','princess','unicorn','butterfly'].includes(name)){
      fx.sparkle();
      for(let i=0;i<8;i++)add({t:'heart',x:x+rnd(-60,60),y:y+rnd(-10,20),vx:rnd(-55,55),vy:rnd(-230,-120),r:rnd(10,18),life:1.8,c:pick(['#ec5a8a','#f8a3c0','#f9bd3a'])});
      if(name==='butterfly'||name==='unicorn')for(let i=0;i<6;i++)add({t:'fly',x:x+rnd(-40,40),y:y+rnd(-10,20),vx:rnd(-120,120),vy:rnd(-180,-90),r:rnd(12,18),life:2.2,c:pick(['#f585ae','#7f62c0','#2aa9a6','#f9bd3a'])});
    }else if(['castle','dragon','carriage'].includes(name)){
      fx.sparkle();sparks(x,y,22,190,['#ffdf85','#ec5a8a','#7f62c0','#fff']);
      for(let i=0;i<7;i++)add({t:'star',x:x+rnd(-50,50),y:y-10,vx:rnd(-90,90),vy:rnd(-320,-180),r:rnd(12,20),vr:rnd(-3,3),life:1.9,c:'#f9bd3a'});
    }else{
      fx.whoosh();
      for(let i=0;i<14;i++)add({t:'conf',x,y,vx:rnd(-180,180),vy:rnd(-340,-140),r:rnd(6,10),vr:rnd(-6,6),life:1.8,c:pick(CONF)});
    }
  };
  stage.style.cursor='pointer';
  stage.addEventListener('pointerup',react);
  react();
}

/* =====================================================================
   3. Shape pictures
   ===================================================================== */
const SHAPE_LV=[['axolotl','fish','boat','cat'],['castle','butterfly','airplane'],['princess','elephant','unicorn'],['whale','swan','turtle'],['dragon','mermaid','carriage'],null];
let shapeBag=[],shapeLv=0;
function shapes(){
  const L=D.shapes.lv;
  if(shapeThemeFilter&&shapeThemeFilter.pool?.length){
    if(!shapeBag.length)shapeBag=shuffle([...shapeThemeFilter.pool]);
  }else if(shapeLv!==L||!shapeBag.length){
    shapeLv=L;shapeBag=shuffle(SHAPE_LV[L-1]||Object.keys(PICS));
  }
  const n=shapeBag.pop(),pic=PICS[n];frame('shapes','<div class="stage board"></div><div class="tray"></div>','--tray:31%');
  prompt(intro('shapes')+`Let us build ${/^[aeiou]/i.test(pic.say)?'an':'a'} ${pic.say}!`);
  puzzle({
    pic,
    turn:L>=4,
    decoys:L===3?2:L===5?2:L===6?3:0,
    sil:L>=5,
    onDone:({miss})=>{
      found('shapes',n);
      $('.pix').innerHTML=heroArt(n); // the shapes come to life as the real friend
      $('.pix').classList.add('dance');
      animatePic(n,$('.stage'));
      fx.sparkle();
      win('shapes',{miss,fact:`It is ${/^[aeiou]/i.test(pic.say)?'an':'a'} ${pic.say}!`,next:shapes,extra:'build',pause:2600});
    }
  });
}
