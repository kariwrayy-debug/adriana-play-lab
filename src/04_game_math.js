/* =====================================================================
   1. Math blocks: twelve levels of adding and taking away
   Hands-on edition: tap to count, pop away to subtract, tap "?" to grow
   mystery blocks, toggle between Block Friends & Ten-Frames, and bundle
   big numbers (>=20) into glowing Ten-Bars + Ones!
   ===================================================================== */
const MATH=[ // make() returns [terms, answer, optionalTotal]. null marks the missing number.
 {show:1,make(){const r=int(5,10),b=int(1,r-1);return[[r-b,'+',b],r]}},
 {show:1,make(){const a=int(5,10),b=int(1,a-1);return[[a,'−',b],a-b]}},
 {show:1,make(){const r=int(10,15),b=int(Math.max(2,r-10),9);return[[r-b,'+',b],r]}},
 {show:1,make(){const a=int(11,15),b=int(2,9);return[[a,'−',b],a-b]}},
 {show:1,find:1,make(){const r=int(5,10),a=int(1,r-1);return[[a,'+',null],r-a,r]}},
 {make(){const r=int(11,20),b=int(Math.max(2,r-12),9);return[[r-b,'+',b],r]}},
 {make(){const a=int(12,20),b=int(2,9);return[[a,'−',b],a-b]}},
 {find:1,make(){if(Math.random()<.5){const r=int(9,15),a=int(2,r-2);return[[a,'+',null],r-a,r]}const a=int(8,15),x=int(2,a-2);return[[a,'−',null],x,a-x]}},
 {make(){const a=int(2,7),b=int(1,6),c=int(1,5);return[[a,'+',b,'+',c],a+b+c]}},
 {make(){const t=int(1,5)*10;if(Math.random()<.6){const u=int(1,9);return[[t,'+',u],t+u]}const s=int(1,4)*10;return[[t,'+',s],t+s]}},
 {make(){const a=int(4,10),b=int(2,8),c=int(1,Math.min(9,a+b-1));return[[a,'+',b,'−',c],a+b-c]}},
 {make(){const t=int(2,8)*10;if(Math.random()<.5){const u=int(1,5),v=int(2,9-u);return[[t+u,'+',v],t+u+v]}const u=int(4,9),v=int(2,u-1);return[[t+u,'−',v],t+u-v]}}
];
let lastSum='',mathMode=store.get('mathMode','blocks');

function mathOpts(r,n){
  const step=r>=20&&r%10===0?[10,-10,1,-1,20]:r>20?[1,-1,10,-10,2]:[1,-1,2,-2,3,-3];
  const s=[r];
  for(const d of shuffle(step.slice(0,3)).concat(step.slice(3))){
    if(s.length<n&&r+d>0&&!s.includes(r+d))s.push(r+d);
  }
  return shuffle(s);
}

// Draws a number as glowing golden Ten-Bars (columns of 10) + colorful Ones cubes (columns of 5).
function placeTower(n,tag='',pop=false){
  const tens=Math.floor(n/10),ones=n%10,barW=26,barGap=6,u=24,colGap=4;
  let s='',x=0;
  for(let t=0;t<tens;t++){
    const id=tag?`data-b="${tag}T${t}" data-val="10"`:'';
    s+=`<g ${id} class="${pop?'popin':''}" ${pop?`style="animation-delay:${t*80}ms"`:''}><g>
      <rect x="${x}" y="${-112}" width="${barW}" height="110" rx="7" fill="#ffb01f" stroke="#d98a00" stroke-width="2.5"/>
      ${Array.from({length:9},(_,j)=>`<line x1="${x+2}" y1="${-12-j*11}" x2="${x+barW-2}" y2="${-12-j*11}" stroke="#d98a00" stroke-width="1.6" opacity=".6"/>`).join('')}
      <rect x="${x+4}" y="${-108}" width="5" height="98" rx="2.5" fill="#fff" opacity=".4"/>
      <text x="${x+barW/2}" y="${-52}" font-size="13" fill="${INK}">10</text>
    </g></g>`;
    x+=barW+barGap;
  }
  if(ones>0){
    const c=BC[(ones-1)%10+1];
    const startX=x+(tens?4:0);
    for(let i=0;i<ones;i++){
      const bx=startX+Math.floor(i/5)*(u+colGap),by=-(i%5+1)*u;
      const id=tag?`data-b="${tag}O${i}" data-val="1"`:'';
      s+=`<g ${id} class="${pop?'popin':''}" ${pop?`style="animation-delay:${(tens+i)*60}ms"`:''}><g>
        <rect x="${bx+1}" y="${by+1}" width="${u-2}" height="${u-2}" rx="6" fill="${c}"/>
        <rect x="${bx+5}" y="${by+4}" width="${u-12}" height="3.5" rx="1.7" fill="#fff" opacity=".45"/>
        ${i===Math.min(ones,5)-1?smile(bx+u/2,by+u/2+1,.46):''}
      </g></g>`;
    }
    x=startX+Math.ceil(ones/5)*(u+colGap);
  }
  return{svg:s,w:Math.max(40,x)};
}

// Draws a 10-frame (two rows of 5 gems) for crystal-clear subitizing ("5 and 2 more = 7").
function tenFrame(n,{tag='',color='#ff4f8b',maxSlots=10,pop=false,ghost=false,gone=0}={}){
  const frames=Math.max(1,Math.ceil(Math.max(n,1)/10)),fw=140,fh=62,fgap=10;
  const cols=frames<=2?frames:2,rows=Math.ceil(frames/2);
  const keep=Math.max(0,n-gone);
  let s='';
  for(let f=0;f<frames;f++){
    const fx0=(f%cols)*(fw+fgap),fy0=-(rows-Math.floor(f/cols))*(fh+fgap)+fgap;
    s+=`<rect x="${fx0}" y="${fy0}" width="${fw}" height="${fh}" rx="12" fill="#f7f4ff" stroke="#c9c0ea" stroke-width="3"/>`;
    for(let k=1;k<5;k++)s+=`<line x1="${fx0+k*(fw/5)}" y1="${fy0+3}" x2="${fx0+k*(fw/5)}" y2="${fy0+fh-3}" stroke="#dfd8f5" stroke-width="2"/>`;
    s+=`<line x1="${fx0+3}" y1="${fy0+fh/2}" x2="${fx0+fw-3}" y2="${fy0+fh/2}" stroke="#dfd8f5" stroke-width="2"/>`;
    for(let j=0;j<10;j++){
      const idx=f*10+j;if(idx>=n&&idx>=maxSlots)continue;
      const cx0=fx0+(j%5+0.5)*(fw/5),cy0=fy0+(Math.floor(j/5)+0.5)*(fh/2);
      if(idx<keep){
        const id=tag?`data-b="${tag}${idx}"`:'';
        s+=`<g ${id} class="${pop?'popin':''}" ${pop?`style="animation-delay:${idx*55}ms"`:''}><g>
          <circle cx="${cx0}" cy="${cy0}" r="11" fill="${ghost?'#ffc928':color}" stroke="#fff" stroke-width="2"/>
          <circle cx="${cx0-3}" cy="${cy0-3.5}" r="3.2" fill="#fff" opacity=".65"/>
        </g></g>`;
      }else if(idx<n){
        s+=`<circle cx="${cx0}" cy="${cy0}" r="10" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="4 3"/>`;
      }else if(ghost){
        s+=`<circle cx="${cx0}" cy="${cy0}" r="9" fill="none" stroke="#c9c0ea" stroke-width="2" stroke-dasharray="4 4"/>`;
      }
    }
  }
  return{svg:s,w:cols*fw+(cols-1)*fgap,h:rows*fh+(rows-1)*fgap};
}

// Mini card art for the answer tray
function mathCardArt(c,mini,useBig){
  if(!mini)return svg('0 0 120 100',`<text x="60" y="76" font-size="78" fill="${INK}">${c}</text>`);
  if(useBig){
    const pt=placeTower(c);
    const sc=Math.min(.72,102/pt.w,66/114);
    return svg('0 0 120 146',`<text x="60" y="52" font-size="58" fill="${INK}">${c}</text><g transform="translate(${60-pt.w*sc/2} 142) scale(${sc})">${pt.svg}</g>`);
  }
  if(mathMode==='frame'&&c<=20){
    const tf=tenFrame(c,{color:BC[(c-1)%10+1]});
    const sc=Math.min(.68,106/tf.w,68/tf.h);
    return svg('0 0 120 146',`<text x="60" y="52" font-size="58" fill="${INK}">${c}</text><g transform="translate(${60-tf.w*sc/2} 140) scale(${sc})">${tf.svg}</g>`);
  }
  const k=Math.min(.62,78/(U*Math.min(5,c)),104/(U*cols(c)));
  return svg('0 0 120 146',`<text x="60" y="54" font-size="60" fill="${INK}">${c}</text><g transform="translate(${60-cols(c)*U*k/2} 144) scale(${k})">${tower(c,{limbs:false})}</g>`);
}

function math(){
  const L=D.math.lv,M=MATH[L-1];
  let terms,r,total,key;
  do{[terms,r,total]=M.make();key=terms.map(t=>t===null?'?':t).join(' ')+(total?' = '+total:'')}while(key===lastSum);
  lastSum=key;

  const minus=terms.includes('−'),hasAdd=terms.includes('+');
  const nums=terms.filter(t=>typeof t==='number');
  const biggest=Math.max(...nums,r,total||0);
  const useBig=biggest>20;
  const canSubPop=minus&&!M.find&&!useBig&&terms.length===3; // simple a - b = ?
  const canCombine=!minus&&!M.find&&!useBig&&terms.length===3; // simple a + b = ?
  const canFindBuild=!!M.find&&!useBig;

  let blocks=!!M.show,miss=0,over=false,run=0;
  let seen=[];          // tapped blocks while counting
  let poppedCount=0;    // interactive take-away counter for simple a - b
  let combined=false;   // whether simple a + b towers have snapped together
  let mysteryN=0;       // interactive blocks placed in the '?' slot on find:1
  const subTarget=canSubPop?nums[1]:0;

  const n=L<4?3:4,ch=mathOpts(r,n),mini=M.show;
  frame('math',`<div class="stage board math-stage" data-answer="${r}"></div><div class="tray"></div>`);
  const stage=$('.stage'),tray=$('.tray');

  function renderTray(){
    tray.innerHTML=ch.map(c=>`<button class="ans chunk" data-n="${c}" ${c===r?'data-ok="1"':''} aria-label="${c}">${mathCardArt(c,mini,useBig)}</button>`).join('');
    $$('.ans').forEach(b=>tap(b,()=>choose(b)));
  }

  function renderTools(){
    $('.math-tools')?.remove();
    if(useBig)return; // big numbers always show crisp Ten-Bars + Ones
    const bar=document.createElement('div');
    bar.className='math-tools';
    if(blocks){
      bar.innerHTML=`
        <button class="math-pill ${mathMode==='blocks'?'on':''}" data-m="blocks" aria-label="Block friends">
          ${svg('0 0 28 28','<rect x="3" y="13" width="10" height="12" rx="3" fill="#ff8a1f"/><rect x="15" y="5" width="10" height="20" rx="3" fill="#2f8bff"/>')}
        </button>
        <button class="math-pill ${mathMode==='frame'?'on':''}" data-m="frame" aria-label="Ten frame">
          ${svg('0 0 32 22','<rect x="2" y="2" width="28" height="18" rx="4" fill="#fff" stroke="#8a4fe0" stroke-width="2.5"/><circle cx="9" cy="8" r="2.6" fill="#ff4f8b"/><circle cx="16" cy="8" r="2.6" fill="#ff4f8b"/><circle cx="23" cy="8" r="2.6" fill="#ff4f8b"/><circle cx="9" cy="14.5" r="2.6" fill="#17b3c4"/><circle cx="16" cy="14.5" r="2.6" fill="#17b3c4"/>')}
        </button>`;
      $$('.math-pill',bar).forEach(btn=>tap(btn,()=>{
        if(over)return;
        mathMode=btn.dataset.m;store.set('mathMode',mathMode);
        fx.pop();seen=[];poppedCount=0;combined=false;
        draw(blocks,over);
        say(mathMode==='frame'?'Ten frame!':'Blocks!');
      }));
      stage.append(bar);
    }
  }

  function statusBanner(){
    let txt='';
    if(over)return '';
    if(blocks&&canSubPop&&poppedCount>0)txt=`${poppedCount} / ${subTarget} popped`;
    else if(blocks&&canCombine&&combined)txt=`All together!`;
    else if(blocks&&canFindBuild&&mysteryN>0)txt=`+${mysteryN} block${mysteryN===1?'':'s'}`;
    return txt?`<div class="math-badge popin">${txt}</div>`:'';
  }

  function renderNumberBlocks(v,tag,pop,color){
    if(useBig){
      const pt=placeTower(v,tag,pop);
      return{svg:pt.svg,w:pt.w,h:116};
    }
    if(mathMode==='frame'){
      const tf=tenFrame(v,{tag,color,pop,gone:tag==='a'?poppedCount:0});
      const sc=Math.min(1,165/tf.w);
      return{svg:`<g transform="scale(${sc})">${tf.svg}</g>`,w:tf.w*sc,h:tf.h*sc};
    }
    return{svg:tower(v,{tag,pop,gone:tag==='a'?poppedCount:0}),w:cols(v)*U,h:Math.max(3,Math.min(5,v))*U};
  }

  function draw(showBlocks,solved=false){
    const seq=[...terms,'=',total||'#'];
    // Combined visual mode for simple a + b
    const maxBlockH=showBlocks?(useBig?122:(mathMode==='frame'?96:Math.max(3,Math.min(5,biggest))*U+26)):0;
    const H0=maxBlockH;
    let x=14,s='',ti=0;
    const num=(t,cx,col=INK)=>`<text x="${cx}" y="${H0+70}" font-size="74" fill="${col}">${t}</text>`;

    if(showBlocks&&canCombine&&combined&&!solved){
      // One joyful merged tower showing a + b snapped together!
      const sumVal=nums[0]+nums[1];
      const w=Math.max(cols(sumVal)*U+60,260);
      const colA=BC[(nums[0]-1)%10+1],colB=BC[(nums[1]-1)%10+1];
      let grp='';
      if(mathMode==='frame'){
        const tf=tenFrame(sumVal,{tag:'m',color:colA});
        const sc=Math.min(1.08,230/tf.w);
        // Recolor the added dots to colB so she still sees both parts!
        let inner=tf.svg;
        grp=`<g transform="translate(${(w-tf.w*sc)/2} ${H0-8}) scale(${sc})">${inner}</g>`;
        // Overlay second color badges cleanly
        for(let j=nums[0];j<sumVal;j++){
          const f=Math.floor(j/10),jj=j%10,frames=Math.max(1,Math.ceil(sumVal/10)),fcols=frames<=2?frames:2,frows=Math.ceil(frames/2);
          const fx0=(f%fcols)*150,fy0=-(frows-Math.floor(f/fcols))*72+10;
          const cx0=fx0+(jj%5+0.5)*28,cy0=fy0+(Math.floor(jj/5)+0.5)*31;
          grp+=`<g transform="translate(${(w-tf.w*sc)/2} ${H0-8}) scale(${sc})"><circle cx="${cx0}" cy="${cy0}" r="11" fill="${colB}" stroke="#fff" stroke-width="2"/></g>`;
        }
      }else{
        let cells='';
        const tw=cols(sumVal)*U;
        if(sumVal===10)cells+=`<rect x="${-8}" y="${-5*U-8}" width="${tw+16}" height="${5*U+16}" rx="18" fill="#ffe27a" opacity=".45" stroke="#ffb01f" stroke-width="4"/>`;
        for(let i=0;i<sumVal;i++){
          const[bx,by]=pos(i),col=i<nums[0]?colA:colB;
          cells+=`<g data-b="m${i}" class="popin" style="animation-delay:${i>=nums[0]?(i-nums[0])*45:0}ms"><g>${cell(bx,by,col,i===Math.min(sumVal,5)-1)}</g></g>`;
        }
        grp=`<g transform="translate(${(w-tw)/2} ${H0-10})">${cells}</g>`;
      }
      const eqText=`${nums[0]} + ${nums[1]} = ?`;
      s=grp+`<text x="${w/2}" y="${H0+70}" font-size="68" fill="${INK}">${eqText}</text>`;
      stage.innerHTML=svg(`0 -14 ${w} ${H0+98}`,s,'class="full"')+statusBanner();
      renderTools();
      $$('.stage [data-b]').forEach(e=>e.addEventListener('pointerdown',()=>touch(e)));
      return;
    }

    for(const t of seq){
      if(t==='+'||t==='−'||t==='='){
        const cls=(t==='+'&&canCombine&&showBlocks&&!solved)?' class="spot math-op" data-op="combine"':'';
        const opBg=(t==='+'&&canCombine&&showBlocks&&!solved)?`<circle cx="${x+24}" cy="${H0+44}" r="30" fill="#fff3cf" stroke="#ffc928" stroke-width="4"/>`:'';
        s+=`<g${cls}>${opBg}${num(t,x+24,t==='+'&&canCombine&&showBlocks&&!solved?'#e89a00':INK)}</g>`;
        x+=58;continue;
      }
      const q=t===null||t==='#';
      const v=q?r:t;
      const bSpec=(showBlocks&&(!q||solved))?renderNumberBlocks(v,q?'':'abc'[ti],q,BC[(v-1)%10+1]):null;
      const mystSpec=(showBlocks&&q&&!solved&&canFindBuild&&mysteryN>0)?renderNumberBlocks(mysteryN,'mys',false,'#2fb457'):null;
      const visualW=bSpec?bSpec.w:(mystSpec?mystSpec.w:0);
      const w=Math.max(String(v).length*46+18,visualW+18,q?92:0);

      if(q&&!solved){
        const interactive=showBlocks&&canFindBuild;
        const label=interactive&&mysteryN>0?`${minus?'−':'+'}${mysteryN}`:'?';
        s+=`<g class="${interactive?'spot math-q':'pulse'}" ${interactive?'data-op="grow"':''}>
          <rect x="${x}" y="${H0+4}" width="${w}" height="84" rx="20" fill="${mysteryN>0?'#e6f9ea':'#fff3cf'}" stroke="${mysteryN>0?'#2fb457':'#ffc928'}" stroke-width="5" stroke-dasharray="13 9"/>
          <text x="${x+w/2}" y="${H0+67}" font-size="${mysteryN>0?52:62}" fill="${mysteryN>0?'#1e8a3f':'#e89a00'}">${label}</text>
        </g>`;
        if(mystSpec){
          s+=`<g transform="translate(${x+(w-mystSpec.w)/2} ${H0-10})">${mystSpec.svg}</g>`;
        }
      }else{
        s+=`<g class="${solved?'m-eq-win':''}">${num(v,x+w/2,q?'#1e8a3f':INK)}</g>`;
      }

      if(bSpec){
        const opStyle=(canSubPop&&ti===1&&poppedCount>0)?`opacity:${Math.max(.22,1-poppedCount/subTarget)};transition:opacity .25s`:'';
        const gCls=(canSubPop&&ti===1&&!solved?'spot t1':'t'+ti)+(solved?' m-dance':'');
        const gAttr=(canSubPop&&ti===1&&!solved)?' data-op="pop"':'';
        s+=`<g transform="translate(${x+(w-bSpec.w)/2} ${H0-10})"><g class="${gCls}"${gAttr}${opStyle?` style="${opStyle}"`:''}>${bSpec.svg}</g></g>`;
      }
      if(!q)ti++;
      x+=w+12;
    }

    stage.innerHTML=svg(`-6 ${showBlocks?-14:0} ${x+12} ${H0+104}`,s,'class="full"')+statusBanner();
    renderTools();

    // Wire interactive blocks & operators
    $$('.stage [data-b]').forEach(e=>e.addEventListener('pointerdown',ev=>{
      ev.stopPropagation();
      if(over)return;
      const btag=e.dataset.b;
      // On simple subtraction, tapping a block in the 1st tower or 2nd tower pops one away!
      if(canSubPop&&btag[0]==='b'&&poppedCount<subTarget){popOne();return}
      if(canSubPop&&btag[0]==='a'&&poppedCount<subTarget&&+btag.slice(1)>=nums[0]-subTarget){popOne();return}
      touch(e);
    }));
    const popGrp=$('.stage [data-op="pop"]');
    if(popGrp)popGrp.addEventListener('pointerdown',()=>{if(!over&&poppedCount<subTarget)popOne()});
    const comb=$('.stage [data-op="combine"]');
    if(comb)comb.addEventListener('pointerdown',()=>{
      if(over)return;
      combined=true;fx.snap();
      const[sx,sy]=mid(comb);sparks(sx,sy,16,120,['#ffe27a','#ff4f8b','#2fb457']);
      say(`${nums[0]} and ${nums[1]} together!`);
      draw(blocks,false);
    });
    const grow=$('.stage [data-op="grow"]');
    if(grow)grow.addEventListener('pointerdown',()=>{
      if(over)return;
      if(mysteryN>=Math.max(10,r+2)){mysteryN=0;fx.pop();draw(blocks,false);return}
      mysteryN++;fx.note(mysteryN%11);
      const[sx,sy]=mid(grow);sparks(sx,sy,6,70,['#2fb457','#ffe27a']);
      const nowVal=minus?nums[0]-mysteryN:nums[0]+mysteryN;
      draw(blocks,false);
      if(mysteryN===r)say(`${mysteryN}! That makes ${total}!`);
      else say(minus?`Take away ${mysteryN}. ${nowVal} left.`:`Plus ${mysteryN} makes ${nowVal}.`);
    });
  }

  function popOne(){
    if(over||poppedCount>=subTarget)return;
    const targetEl=$(`.stage [data-b="a${nums[0]-1-poppedCount}"]`);
    if(targetEl){
      const r0=targetEl.getBoundingClientRect();
      sparks(r0.left+r0.width/2,r0.top+r0.height/2,8,85,['#ff8a1f','#ffe27a','#fff']);
      targetEl.classList.add('leave');
    }
    poppedCount++;fx.pop();
    const left=nums[0]-poppedCount;
    setTimeout(()=>{
      if(over)return;
      draw(blocks,false);
      if(poppedCount===subTarget)say(`All ${subTarget} taken away! Count what is left.`);
      else say(`${left} left!`);
    },260);
  }

  const live=()=>$$('.stage [data-b]').filter(e=>!e.dataset.gone&&!e.dataset.b.startsWith('b')&&!e.dataset.b.startsWith('mys'));
  const mark=(e,label)=>{
    e.classList.remove('hop');void e.getBoundingClientRect();e.classList.add('hop');
    $('.n',e)?.remove();
    const isTen=e.dataset.val==='10';
    const t=document.createElementNS('http://www.w3.org/2000/svg','g');t.setAttribute('class','n');
    if(mathMode==='frame'&&!useBig){
      const c=$('circle',e);if(!c)return;
      const cx0=+c.getAttribute('cx'),cy0=+c.getAttribute('cy');
      t.innerHTML=`<circle cx="${cx0}" cy="${cy0}" r="11" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="${cx0}" y="${cy0+5}" font-size="13" fill="${INK}">${label}</text>`;
    }else if(useBig){
      const rect=$('rect',e);if(!rect)return;
      const rx=+rect.getAttribute('x'),ry=+rect.getAttribute('y'),rw=+rect.getAttribute('width');
      t.innerHTML=`<circle cx="${rx+rw/2}" cy="${ry+(isTen?14:12)}" r="11" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="${rx+rw/2}" y="${ry+(isTen?18:16)}" font-size="${label>=10?10:12}" fill="${INK}">${label}</text>`;
    }else{
      const[bx,by]=pos(+e.dataset.b.slice(1));
      t.innerHTML=`<circle cx="${bx+U-10}" cy="${by+11}" r="13" fill="#fff" stroke="${INK}" stroke-width="2.5"/><text x="${bx+U-10}" y="${by+17}" font-size="16" fill="${INK}">${label}</text>`;
    }
    e.firstElementChild.append(t);
    fx.note((seen.length-1)%11);
  };
  const wipe=()=>{$$('.stage .n').forEach(e=>e.remove());seen=[]};

  function touch(e){
    if(over||e.dataset.gone)return;
    run++;
    const allLive=$$('.stage [data-b]').filter(el=>!el.dataset.gone);
    if(seen.length>=allLive.length)wipe();
    if(seen.includes(e))return;
    seen.push(e);
    if(useBig){
      const totalSoFar=seen.reduce((sum,el)=>sum+(+(el.dataset.val||1)),0);
      mark(e,totalSoFar);say(String(totalSoFar));
    }else{
      mark(e,seen.length);say(String(seen.length));
    }
  }

  renderTray();
  draw(blocks);

  const eq=terms.map(t=>t===null?'what':t==='+'?'plus':t==='−'?'take away':t).join(' ');
  const q=total?`${eq} makes ${total}?`:`${eq}. What does it make?`;
  const tip=canSubPop&&blocks?' Tap blocks to pop them away, or pick the answer!':canCombine&&blocks?' Tap the plus to snap them together!':canFindBuild&&blocks?' Tap the question mark to add blocks!':'';
  prompt(intro('math')+q+tip);

  async function walk(){
    const me=++run;wipe();
    if(M.find){
      const a=nums[0];
      if(canFindBuild&&blocks){
        mysteryN=0;
        await sayHere(minus?`Let us take away from ${a} until ${total} are left.`:`Let us count up from ${a} to ${total}.`);
        for(let step=1;step<=r;step++){
          if(me!==run||over)return;
          mysteryN=step;fx.note((a+step)%11);draw(blocks,false);
          await sayHere(minus?String(a-step):String(a+step),800);
        }
        await sayHere(`That took ${r}!`);
        return;
      }
      if(minus){say(`Start at ${a}. How many do we take away to leave ${total}?`);return}
      say(`Start at ${a}. Count up to ${total}.`);await wait(1900);
      for(let i=a+1;i<=total;i++){if(me!==run||over)return;fx.note(i%11);await sayHere(String(i),850)}
      return;
    }
    if(canSubPop&&poppedCount<subTarget){
      await sayHere(`Let us pop away ${subTarget}.`);
      while(poppedCount<subTarget){
        if(me!==run||over)return;
        popOne();await wait(520);
      }
    }
    if(canCombine&&!combined&&!useBig){
      combined=true;fx.snap();draw(blocks,false);await wait(450);
    }
    const l=useBig?$$('.stage [data-b]'):live();
    if(useBig){
      say(`Count the tens first: ${Math.floor(r/10)*10}. Then the ones: ${r%10}.`);return;
    }
    const from=!minus&&nums[0]>=8&&!combined?nums[0]:0;
    if(from){l.slice(0,from).forEach((e,i)=>mark(e,i+1));await sayHere(`Start at ${from}, and count on.`)}
    for(let i=from;i<l.length;i++){if(me!==run||over)return;mark(l[i],i+1);await sayHere(String(i+1),850)}
  }

  S.hint=h=>{
    if(!blocks){blocks=true;draw(true);say(useBig?'Here are the ten-bars and ones to help you!':'Here are the blocks to help you!');return}
    if(h>=(mini?2:3)&&strike()){say('It is not that one.');return}
    walk();
  };

  function choose(b){
    if(over||b.dataset.off)return;
    run++;
    if(+b.dataset.n!==r){miss++;oops(b);return}
    over=true;b.classList.add('yes');
    const[bx,by]=mid(b);sparks(bx,by,18,130,['#ffe27a','#2fb457','#fff','#ff6fb1']);
    combined=false;poppedCount=subTarget;
    draw(blocks,true);
    const f=M.find?(minus?`${nums[0]} take away ${r} leaves ${total}!`:`${nums[0]} plus ${r} makes ${total}!`):`${terms.map(t=>t==='+'?'plus':t==='−'?'take away':t).join(' ')} ${minus?'leaves':'makes'} ${r}!`;
    win('math',{miss,fact:f,key,next:math});
  }
}
