/* =====================================================================
   7. Bridges: long parts bend, posts make them shorter, triangles make them stronger
   A span holds if 2 + 2 x (triangles on it) is at least weight x length.
   ===================================================================== */
const BR=[ // sections, places a post can stand, posts, triangles, weight
 [[2,[1],1,0,2],[3,[1,2],1,0,1],[3,[1,2],2,0,2]],[[2,[],0,1,2],[3,[],0,1,1],[3,[1,2],1,1,2]],[[2,[1],1,2,3],[3,[1,2],1,3,3],[4,[1,2,3],1,2,2]],
 [[4,[1,3],2,1,2],[5,[1,2,3,4],2,2,2],[4,[2,3],1,4,3]],[[3,[1,2],2,3,4],[5,[2,3],2,2,2],[4,[1,2,3],3,4,4]],[[6,[2,4],2,3,2],[5,[1,3,4],3,5,3],[6,[1,2,4,5],3,6,3]]];
const RIDER=[,['bunny','bunny'],['carriage','royal carriage'],['elephant','elephant'],['dragon','dragon']];
const braces=(w,l)=>Math.max(0,Math.ceil((w*l-2)/2));
function planBridge([n,ok,posts,tri,w],like=[]){let best=null;for(let m=0;m<1<<ok.length;m++){const ps=ok.filter((_,i)=>m>>i&1);if(ps.length>posts)continue;const ends=[0,...ps,n],tr=[];let good=true;for(let i=1;i<ends.length;i++){const l=ends[i]-ends[i-1],b=braces(w,l);if(b>l){good=false;break}for(let j=0;j<b;j++)tr.push(ends[i-1]+j)}if(good&&tr.length<=tri){const sc=ps.filter(p=>like.includes(p)).length*3-ps.filter(p=>!like.includes(p)).length;if(!best||sc>best.sc)best={ps,tr,sc}}}return best}
function bridge(){
  const set=BR[D.bridge.lv-1],B=set[D.bridge.st%set.length],[n,ok,nP,nT,w]=B,X0=62,seg=276/n,DY=132,jx=i=>X0+i*seg,[rid,rn]=RIDER[w];
  const put={plank:new Set(),post:new Set(),tri:new Set()},have={plank:n,post:nP,tri:nT};let busy=false,miss=0,bad=[];
  frame('bridge','<div class="stage"></div><div class="tray"></div>','--tray:24%');
  const wood=(x,y,w,h,c='#d99c64')=>form(rr(x,y,w,h,Math.min(6,h*.35)),c,-2,-4),stone=(x,y,w,h)=>form(rr(x,y,w,h,6),'#a5a1b8',-4,0)+[.24,.5,.76].map(k=>line(`M${x+3} ${y+h*k}h${w-9}`,'#837f99',3)).join('');
  const art={plank:form(rr(4,34,92,30,9),'#d99c64',-3,-6)+line('M16 45h26M54 45h26M28 54h20','#b97b45',4),post:form(rr(34,4,32,92,9),'#a5a1b8',-6,0)+line('M39 28h20M39 50h20M39 72h20','#837f99',4.500),tri:line('M50 16L88 82H12z','#c4402f',17)+line('M50 14L88 79H12z','#ef5b4c',13)};
  const spots=()=>[...Array.from({length:n},(_,i)=>['plank',i]),...ok.map(i=>['post',i]),...(nT?Array.from({length:n},(_,i)=>['tri',i]):[])];
  const at=(t,i)=>t==='plank'?[jx(i)+seg/2,DY+8]:t==='post'?[jx(i),DY+62]:[jx(i)+seg/2,DY-22];
  function draw(){
    const ghostly='fill="#fff6e4" fill-opacity=".62" stroke="#a5673f" stroke-opacity=".75" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="6 6"',wave=(y,c)=>`<path d="M-800 ${y}q12.500-9 25 0${'t25 0'.repeat(79)}V900H-800z" fill="${c}"/>`;let s=wave(204,'#74c3ea')+wave(212,'#4aa3dd')+wave(236,'#3f93d0');
    for(const i of ok)s+=put.post.has(i)?`<g class="spot" data-t="post" data-i="${i}">${stone(jx(i)-11,DY+12,22,108)}</g>`:`<rect class="spot" data-t="post" data-i="${i}" x="${jx(i)-11}" y="${DY+19}" width="22" height="88" rx="5" ${ghostly}/>`;
    const R=X0+276,rock=form(`M-800 ${DY}H${X0-3}C${X0-10} 170 ${X0} 196 ${X0-10} 216C${X0-22} 244 ${X0-30} 300 ${X0-44} 900H-800z`,'#b9784a',-7,0)+form(`M1200 ${DY}H${R+3}C${R+10} 170 ${R} 196 ${R+10} 216C${R+22} 244 ${R+30} 300 ${R+44} 900H1200z`,'#b9784a',7,0)+line(`M-6 168h26M8 226h18M-60 196h30M${R+26} 172h20M${R+34} 222h24M${R+80} 190h30`,'#a0643a',5);
    const turf=(x,d)=>Array.from({length:16},(_,i)=>`a7 9 0 0 1 ${-14*d} 0`).join('');
    s+=`${rock}<path d="M-800 ${DY-1}H${X0+1}Q${X0+4} ${DY+7} ${X0} ${DY+11}${turf(0,1)}H-800z" fill="#7dbd67"/><path d="M1200 ${DY-1}H${R-1}Q${R-4} ${DY+7} ${R} ${DY+11}${turf(0,-1).replaceAll('0 0 1','0 0 0')}H1200z" fill="#7dbd67"/><path d="M-800 ${DY-1}H${X0+1}v5H-800zM1200 ${DY-1}H${R-1}v5H1200z" fill="#a3d88b"/>${sBloom(-14,DY-20,'#f585ae',.62)}${sBloom(R+48,DY-20,'#fffaf2',.62)}<g class="rider" style="transition:none"></g>`;
    if(nT)for(let i=0;i<n;i++){const x=jx(i),d=`M${x+6} ${DY-4}L${x+seg/2} ${DY-46}L${x+seg-6} ${DY-4}z`;s+=put.tri.has(i)?`<path class="spot ${bad.includes(i)?'pulse':''}" data-t="tri" data-i="${i}" d="${d}" fill="#fff" fill-opacity=".01" stroke="#ef5b4c" stroke-width="8" stroke-linejoin="round"/>`:`<path class="spot" data-t="tri" data-i="${i}" d="${d}" ${ghostly.replace('.45','.22')} stroke-linejoin="round"/>`}
    for(let i=0;i<n;i++){const x=jx(i);s+=put.plank.has(i)?`<g class="spot pk" data-t="plank" data-i="${i}" style="transition:transform .5s">${wood(x+1,DY-1,seg-2,17,bad.includes(i)?'#ec5b48':'#e0a56b')}<path d="M${x+8} ${DY+6}h${seg*.35}M${x+seg*.55} ${DY+6}h${seg*.3}" stroke="${bad.includes(i)?'#b93d2f':'#b97b45'}" stroke-width="2.600" stroke-linecap="round"/></g>`:`<rect class="spot" data-t="plank" data-i="${i}" x="${x+2}" y="${DY-1}" width="${seg-4}" height="17" rx="5" ${ghostly}/>`}
    const rows=Math.ceil(w/2); // the sign shows how heavy the traveller is
    s+=`<g transform="translate(18 ${DY+48})">${line(`M0 0V${rows*26+16}`,'#8a5636',6)}${form(rr(-28,-18,56,rows*26+8,9),'#fff3dc',-2,-4)}${Array.from({length:w},(_,i)=>`<g transform="translate(${w===1||(w===3&&i===2)?0:(i%2)*24-12} ${Math.floor(i/2)*26-3}) scale(.92)"><path d="M-6-6a6 6 0 1 1 12 0" fill="none" stroke="#6b5a8e" stroke-width="4"/><path d="M-8-5H8l3 15h-22z" fill="#6b5a8e" stroke="#6b5a8e" stroke-width="3" stroke-linejoin="round"/></g>`).join('')}</g>`;
    $('.stage').innerHTML=svg('0 30 400 230',s,'class="full"');ride(24,DY)}
  // Small fingers, thin planks: a tap goes to the nearest spot.
  $('.stage').addEventListener('pointerup',e=>{const sv=$('.stage>svg'),o=spots().map(([t,i])=>{const[a,b]=toScreen(sv,...at(t,i));return[t,i,Math.hypot(a-e.clientX,(b-e.clientY)*1.15)]}).sort((a,b)=>a[2]-b[2])[0];if(o[2]<Math.max(56,seg*unit(sv)*.7))toggle(o[0],o[1])});
  const ride=(x,y,r=0)=>{const g=$('.rider');if(g)g.innerHTML=`<g transform="translate(${x-34} ${y-67}) rotate(${r} 34 34) scale(.68)"><g transform="translate(100 0) scale(-1 1)">${TILE[rid]}</g></g>`};
  const parts=()=>{$('.tray').innerHTML=['plank','post','tri'].filter(t=>have[t]).map(t=>{const l=have[t]-put[t].size;return `<button class="part chunk ${l?'':'none'}" data-t="${t}" aria-label="${{plank:'Plank',post:'Post',tri:'Triangle'}[t]}, ${l} left"><span style="display:block;width:100%;height:100%">${svg('0 0 100 100',art[t])}</span><em>${l}</em></button>`}).join('')+`<button class="part chunk go key" aria-label="Go">${ICON.play}</button>`;
    $$('.part[data-t]').forEach(b=>drag(b,{grow:()=>.8,tap:()=>{const t=b.dataset.t;say({plank:'Planks make the road.',post:'Posts hold it up from below.',tri:'Triangles make it stronger.'}[t]);look($$(`.spot[data-t="${t}"]`).filter(e=>!put[t].has(+e.dataset.i)))},
      drop:(x,y)=>{const t=b.dataset.t,sv=$('.stage>svg');if(busy||put[t].size>=have[t]){fx.boop();return false}const o=spots().filter(([a,i])=>a===t&&!put[t].has(i)).map(([,i])=>{const[a,c]=toScreen(sv,...at(t,i));return[i,Math.hypot(a-x,c-y)]}).sort((a,b)=>a[1]-b[1])[0];if(o&&o[1]<Math.max(70,seg*unit(sv)*.8))toggle(t,o[0]);return false}}));tap($('.go'),go)};
  function toggle(t,i){if(busy)return;bad=[];if(put[t].has(i)){put[t].delete(i);fx.pop()}else{if(put[t].size>=have[t]){fx.boop();say({plank:'No more planks.',post:'No more posts. Tap one to move it.',tri:'No more triangles. Tap one to move it.'}[t]);return}put[t].add(i);fx.snap()}draw();parts()}
  draw();parts();prompt(intro('bridge')+`Build a bridge for the ${rn}!${w>2?' It is very heavy!':''}`);
  S.hint=h=>{if(busy)return;const plan=planBridge(B,[...put.post]);if(h===1){say(nT&&!nP?'Triangles are super strong shapes. Where could they help?':nP?'A long road with nothing under it will bend. Posts hold it up.':'Fill every gap in the road.');return}
    const lost=[...put.post].find(i=>!plan.ps.includes(i)),extra=[...put.tri].find(i=>!plan.tr.includes(i));for(const[t,l]of[['plank',[...Array(n).keys()]],['post',plan.ps],['tri',plan.tr]]){const i=l.find(i=>!put[t].has(i));if(i===undefined)continue;
      if(put[t].size>=have[t]){look($(`.spot[data-t="${t}"][data-i="${t==='post'?lost:extra}"]`));say('Try moving this one.');return}look($(`.spot[data-t="${t}"][data-i="${i}"]`));say({plank:'A plank goes here.',post:'A post here would help.',tri:'A triangle here would help.'}[t]);return}say('It looks ready. Press go!')};
  async function go(){
    if(busy)return;busy=true;bad=[];draw();const ends=[0,...[...put.post].sort((a,b)=>a-b),n],hole=[...Array(n).keys()].find(i=>!put.plank.has(i));let fail=hole===undefined?null:{x:jx(hole)+seg/2,hole:1};
    for(let i=1;i<ends.length;i++){const a=ends[i-1],b=ends[i],l=b-a,t=[...put.tri].filter(j=>j>=a&&j<b).length;if(2+2*t<w*l){const x=(jx(a)+jx(b))/2;if(!fail||x<fail.x)fail={x,a,b};break}}
    say(pick(['Here we go!','Let us test it!','Ready, set, cross!']));const end=fail?fail.x:376,t0=performance.now(),T=(end-24)*13,id=S.scene;
    await new Promise(ok=>{(function f(now){if(id!==S.scene)return;const k=Math.min(1,(now-t0)/T),x=24+(end-24)*k;let dip=0;if(fail&&!fail.hole&&x>jx(fail.a)){dip=(x-jx(fail.a))/(fail.x-jx(fail.a))*14;$$('.pk').forEach(p=>{const i=+p.dataset.i;if(i>=fail.a&&i<fail.b)p.style.transform=`translateY(${dip}px)`})}ride(x,DY+dip+Math.sin(now/70)*1.2);if(k<1)requestAnimationFrame(f);else ok()})(t0)});
    if(!fail){win('bridge',{miss,fact:`The ${rn} made it across!`,next:bridge,extra:'bridge',pause:2200});return}
    miss++;hiss(0,.25,1800,300,.4);for(let i=1;i<=12;i++){ride(fail.x,DY+14+i*6,i*2);await wait(26)}fx.pour();fx.bubbles(10,1);const[sx,sy]=toScreen($('.stage>svg'),fail.x,210);for(let i=0;i<30;i++)add({t:'foam',x:sx,y:sy,vx:rnd(-240,240),vy:rnd(-560,-160),r:rnd(5,13),life:1.3,c:pick(['#bfe6ff','#fff','#6cc4ff'])});
    await sayHere(fail.hole?pick(['Splash! There is a hole in the road.','Splash! The road is missing a piece.']):pick(['Splash! That part was too bendy. How can you make it stronger?','Splash! The red part could not hold. What would help?','Splash! Engineers test, then fix. Try a new idea!']),4800);
    bad=fail.hole?[]:Array.from({length:fail.b-fail.a},(_,i)=>fail.a+i);busy=false;draw()}
}

