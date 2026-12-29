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
  const art={plank:'<rect x="4" y="36" width="92" height="26" rx="7" fill="#c98a4b"/><path d="M14 49h30M54 49h32" stroke="#9a5f2c" stroke-width="5" stroke-linecap="round"/>',post:'<rect x="36" y="4" width="28" height="92" rx="6" fill="#8d95ab"/><path d="M36 34h28M36 64h28" stroke="#6b738a" stroke-width="5"/>',tri:'<path d="M50 14L90 84H10z" fill="none" stroke="#ff4b3e" stroke-width="15" stroke-linejoin="round"/>'};
  const spots=()=>[...Array.from({length:n},(_,i)=>['plank',i]),...ok.map(i=>['post',i]),...(nT?Array.from({length:n},(_,i)=>['tri',i]):[])];
  const at=(t,i)=>t==='plank'?[jx(i)+seg/2,DY+8]:t==='post'?[jx(i),DY+62]:[jx(i)+seg/2,DY-22];
  function draw(){
    const ghostly='fill="#fff" fill-opacity=".45" stroke="#2a2350" stroke-opacity=".5" stroke-width="2.500" stroke-dasharray="7 5"';let s='<rect x="-400" y="206" width="1200" height="400" fill="#2f8bdb"/><path d="M-400 206q12.500-9 25 0'+'t25 0'.repeat(47)+'V222H-400z" fill="#5fb2f2"/>';
    for(const i of ok)s+=put.post.has(i)?`<g class="spot" data-t="post" data-i="${i}"><rect x="${jx(i)-10}" y="${DY+15}" width="20" height="104" rx="4" fill="#8d95ab"/><path d="M${jx(i)-10} ${DY+45}h20M${jx(i)-10} ${DY+75}h20" stroke="#6b738a" stroke-width="4"/></g>`:`<rect class="spot" data-t="post" data-i="${i}" x="${jx(i)-11}" y="${DY+19}" width="22" height="88" rx="5" ${ghostly}/>`;
    s+=`<path d="M-400 ${DY}H${X0}V240Q40 262 20 300H-400zM800 ${DY}H${X0+276}V240Q360 262 380 300H800z" fill="#9a6a3f"/><path d="M-400 ${DY}H${X0}v13H-400zM800 ${DY}H${X0+276}v13H800z" fill="#5cbf5a"/><g class="rider" style="transition:none"></g>`;
    if(nT)for(let i=0;i<n;i++){const x=jx(i),d=`M${x+6} ${DY-4}L${x+seg/2} ${DY-46}L${x+seg-6} ${DY-4}z`;s+=put.tri.has(i)?`<path class="spot ${bad.includes(i)?'pulse':''}" data-t="tri" data-i="${i}" d="${d}" fill="#fff" fill-opacity=".01" stroke="#ff4b3e" stroke-width="7" stroke-linejoin="round"/>`:`<path class="spot" data-t="tri" data-i="${i}" d="${d}" ${ghostly.replace('.45','.22')} stroke-linejoin="round"/>`}
    for(let i=0;i<n;i++){const x=jx(i);s+=put.plank.has(i)?`<g class="spot pk" data-t="plank" data-i="${i}" style="transition:transform .5s"><rect x="${x+1}" y="${DY-1}" width="${seg-2}" height="16" rx="4" fill="${bad.includes(i)?'#e0503c':'#c98a4b'}"/><path d="M${x+8} ${DY+7}h${seg*.35}M${x+seg*.55} ${DY+7}h${seg*.3}" stroke="#000" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/></g>`:`<rect class="spot" data-t="plank" data-i="${i}" x="${x+2}" y="${DY-1}" width="${seg-4}" height="17" rx="5" ${ghostly}/>`}
    s+=`<g transform="translate(22 ${DY+60})">${Array.from({length:w},(_,i)=>`<g transform="translate(${(i%2)*24-12} ${Math.floor(i/2)*26})"><path d="M-7-6a7 7 0 1 1 14 0" fill="none" stroke="#2a2350" stroke-width="4"/><path d="M-9-5H9l3 16h-24z" fill="#2a2350"/></g>`).join('')}</g>`;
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

