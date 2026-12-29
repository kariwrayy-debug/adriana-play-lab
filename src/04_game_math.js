/* =====================================================================
   1. Math blocks: twelve levels of adding and taking away
   ===================================================================== */
const MATH=[ // make() returns the terms; null marks the number to find. show = blocks are drawn from the start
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
let lastSum='';
function mathOpts(r,n){const step=r>=20&&r%10===0?[10,-10,1,-1,20]:r>20?[1,-1,10,-10,2]:[1,-1,2,-2,3,-3];const s=[r];for(const d of shuffle(step.slice(0,3)).concat(step.slice(3))){if(s.length<n&&r+d>0&&!s.includes(r+d))s.push(r+d)}return shuffle(s)}
function math(){
  const L=D.math.lv,M=MATH[L-1];let terms,r,total,key;do{[terms,r,total]=M.make();key=terms.map(t=>t===null?'?':t).join(' ')+(total?' = '+total:'')}while(key===lastSum);lastSum=key;
  const minus=terms.includes('−'),nums=terms.filter(t=>typeof t==='number');
  // The sum is a line of numbers; the blocks stand above it, in columns of five.
  function draw(blocks,solved){
    const seq=[...terms,'=',total||'#'],biggest=Math.max(...nums,r,total||0),sc=biggest>20?.5:1,u=U*sc;
    const H0=blocks?Math.max(3,Math.min(5,biggest))*u+26:0;let x=6,s='',ti=0;
    const num=(t,x,col=INK)=>`<text x="${x}" y="${H0+70}" font-size="74" fill="${col}">${t}</text>`;
    for(const t of seq){
      if(t==='+'||t==='−'||t==='='){s+=num(t,x+22);x+=56;continue}
      const q=t===null||t==='#',v=q?r:t,w=Math.max(String(v).length*46+18,blocks?cols(v)*u+16:0,q?88:0);
      if(q&&!solved)s+=`<g class="pulse"><rect x="${x}" y="${H0+4}" width="${w}" height="84" rx="20" fill="#fff3cf" stroke="#ffc928" stroke-width="5" stroke-dasharray="13 9"/><text x="${x+w/2}" y="${H0+68}" font-size="62" fill="#e89a00">?</text></g>`;
      else s+=num(v,x+w/2,q?'#1e8a3f':INK);
      if(blocks&&(!q||solved))s+=`<g transform="translate(${x+(w-cols(v)*u)/2} ${H0-10}) scale(${sc})" class="t${ti}">${tower(v,{tag:q?'':'abc'[ti],pop:q})}</g>`;
      if(!q)ti++;x+=w+12}
    $('.stage').innerHTML=svg(`0 ${blocks?-6:0} ${x} ${H0+96}`,s,'class="full"');
    $$('.stage [data-b]').forEach(e=>e.addEventListener('pointerdown',()=>touch(e)));
  }
  const n=L<4?3:4,ch=mathOpts(r,n),mini=M.show,mx=Math.max(...ch.map(c=>Math.min(5,c))),mc=Math.max(...ch.map(cols)),k=Math.min(.62,78/(U*mx),104/(U*mc));
  frame('math',`<div class="stage board" data-answer="${r}"></div><div class="tray">${ch.map(c=>`<button class="ans chunk" data-n="${c}" ${c===r?'data-ok="1"':''} aria-label="${c}">${mini?svg('0 0 120 146',`<text x="60" y="56" font-size="62" fill="${INK}">${c}</text><g transform="translate(${60-cols(c)*U*k/2} 145) scale(${k})">${tower(c,{limbs:false})}</g>`):svg('0 0 120 100',`<text x="60" y="78" font-size="80" fill="${INK}">${c}</text>`)}</button>`).join('')}</div>`);
  let blocks=!!mini,miss=0,over=false,run=0,seen=[];draw(blocks);
  const live=()=>$$('.stage [data-b]').filter(e=>!e.dataset.gone);
  const mark=(e,n)=>{e.classList.remove('hop');void e.getBoundingClientRect();e.classList.add('hop');$('.n',e)?.remove();const[bx,by]=pos(+e.dataset.b.slice(1)),t=document.createElementNS('http://www.w3.org/2000/svg','g');t.setAttribute('class','n');
    t.innerHTML=`<circle cx="${bx+U-10}" cy="${by+11}" r="13" fill="#fff" stroke="${INK}" stroke-width="2.500"/><text x="${bx+U-10}" y="${by+17}" font-size="16" fill="${INK}">${n}</text>`;e.firstElementChild.append(t);fx.note((n-1)%11)};
  const wipe=()=>{$$('.stage .n').forEach(e=>e.remove());seen=[]};
  // She can always touch blocks to count them herself.
  function touch(e){if(over||e.dataset.gone)return;run++;if(seen.length>=live().length)wipe();if(seen.includes(e))return;seen.push(e);mark(e,seen.length);say(String(seen.length))}
  const eq=terms.map(t=>t===null?'what':t==='+'?'plus':t==='−'?'take away':t).join(' ');
  const q=total?`${eq} makes ${total}?`:`${eq}. What does it make?`;prompt(intro('math')+q);
  async function walk(){ // the big hint: take away, then count what is left
    const me=++run;wipe();
    if(M.find){const a=nums[0];if(minus){say(`Start at ${a}. How many do we take away to leave ${total}?`);return}say(`Start at ${a}. Count up to ${total}.`);await wait(1900);for(let i=a+1;i<=total;i++){if(me!==run)return;fx.note(i%11);await sayHere(String(i),850)}return}
    if(minus&&!$('[data-gone]')){let cut=nums[nums.length-1];await sayHere(`Take away ${cut}.`);if(me!==run)return;$(`.t${nums.length-1}`).style.opacity=.25;$$(`.t${nums.length-1} [data-b]`).forEach(e=>e.dataset.gone=1);
      for(const e of live().reverse().slice(0,cut)){e.dataset.gone=1;e.classList.add('leave');fx.pop();await wait(230)}}
    const l=live();if(r>20){say(`Count the tens first: ${Math.floor(r/10)*10}. Then the ones: ${r%10}.`);return}
    const from=!minus&&nums[0]>=8?nums[0]:0;if(from){l.slice(0,from).forEach((e,i)=>mark(e,i+1));await sayHere(`Start at ${from}, and count on.`)}
    for(let i=from;i<l.length;i++){if(me!==run)return;mark(l[i],i+1);await sayHere(String(i+1),850)}}
  S.hint=h=>{if(!blocks&&nums.concat(r).every(v=>v<=60)){blocks=true;draw(true);say('Here are the blocks to help you.');return}
    if(h>=(mini?2:3)&&strike()){say('It is not that one.');return}walk()};
  $$('.ans').forEach(b=>tap(b,async()=>{if(over||b.dataset.off)return;run++;
    if(+b.dataset.n!==r){miss++;oops(b);return}
    over=true;b.classList.add('yes');draw(blocks,true);
    const f=M.find?(minus?`${nums[0]} take away ${r} leaves ${total}!`:`${nums[0]} plus ${r} makes ${total}!`):`${terms.map(t=>t==='+'?'plus':t==='−'?'take away':t).join(' ')} ${minus?'leaves':'makes'} ${r}!`;
    win('math',{miss,fact:f,key,next:math})}));
}

