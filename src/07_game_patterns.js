/* =====================================================================
   4. Pattern parade
   ===================================================================== */
const THEMES=[
 {t:'#ffe3ef',i:['crown','slipper','wand','gown','bow','princess']},{t:'#cdeffb',i:['fish','whale','octopus','shell','starfish','mermaid','turtle']},
 {t:'#dff3d2',i:['cat','bunny','butterfly','unicorn','elephant','swan']},{t:'#e5dcfb',i:['castle','dragon','carriage','crown','unicorn','princess']}];
const GEMS=['#ff4f8b','#2f8bff','#35b44a','#ffb01f','#8a4fe0'];
const nice=n=>({bow:'ribbon',gown:'dress',carriage:'carriage',shell:'seashell'}[n]||n);
let lastPat='';
function patternRound(L){ // {cells, hide, opts, talk, group, grid}
  const th=pick(THEMES),its=shuffle(th.i).slice(0,4),P1=n=>({k:n,s:tile(n),say:nice(n)});
  const seqOf=(unit,len)=>{const u=unit.split('').map(c=>P1(its['ABCD'.indexOf(c)]));return Array.from({length:len},(_,i)=>u[i%u.length])};
  const repeat=(units,middle)=>{let u;do{u=pick(units)}while(u===lastPat&&units.length>1);lastPat=u;const len=Math.max(6,u.length*2+1+(u.length<4?1:0)),cells=seqOf(u,len),hide=middle?int(1,len-2):len-1,used=[...new Set(cells)],o=used.length<3?[...used,P1(its[3])]:used;return{t:th.t,cells,hide,opts:o,group:u.length,talk:'What is missing?'}};
  if(L===1)return repeat(['AB','AAB','ABC']);if(L===2)return repeat(['ABB','AABB','ABC','ABAC']);if(L===3)return repeat(['AAB','ABC','ABBC','AABC'],true);
  if(L===4||L===8){const n=L===4?2:3,A=shuffle([0,1,2]),B=shuffle([0,1,2]),mk=(r,c)=>{const h=L===8?(r+c)%3:A[2],g=A[c],t=B[r];return{k:[h,g,t].join(),s:svg('0 -18 100 152',lady(h,g,t))}};
    const cells=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++)cells.push(mk(r,c));const hide=L===4?3:int(4,8),ans=cells[hide],[h,g,t]=ans.k.split(',').map(Number),v=(h,g,t)=>({k:[h,g,t].join(),s:svg('0 -18 100 152',lady(h,g,t))});
    const o=[ans,v(h,(g+1)%3,t),v(h,g,(t+1)%3),L===8?v((h+1)%3,g,t):v(h,(g+2)%3,(t+1)%3)];return{t:'#ffe3ef',cells,hide,opts:o,grid:n,talk:'Which princess is missing?',tip:'Look across each row at what is on their heads. Then look down each column at the dresses.'}}
  if(L===5){if(Math.random()<.5){const c=pick(GEMS),step=pick([1,1,2]),a=step===1?int(1,2):1,G=n=>({k:n,s:svg('0 0 100 100',(()=>{const q=n<2?1:n<=4?2:3,z=(q===1?62:96/q),rw=Math.ceil(n/q);return Array.from({length:n},(_,i)=>`<g transform="translate(${50-q*z/2+(i%q)*z+z*.04} ${50-rw*z/2+Math.floor(i/q)*z+z*.04}) scale(${z*.0092})">${gem(c)}</g>`).join('')})()),say:String(n)}),cells=[0,1,2,3,4].slice(0,step===2?4:5).map(i=>G(a+i*step)),r=a+(cells.length-1)*step;return{t:'#e5dcfb',cells,hide:cells.length-1,opts:[r,r-1,r+1].map(G),talk:'Count the jewels. How many come next?',tip:`Each box has ${step} more than the one before.`}}
    const n=pick(['fish','whale','unicorn','swan','dragon']),q=pick([90,-90]),R=a=>{a=((a%360)+360)%360;return{k:a,s:svg('0 0 100 100',`<g transform="rotate(${a} 50 50)">${TILE[n]}</g>`),say:'turn'}},cells=[0,1,2,3,4,5].map(i=>R(i*q));return{t:th.t,cells,hide:5,opts:[0,90,180,270].map(R),talk:`The ${n} keeps turning. What comes next?`,tip:'It makes a quarter turn every time.'}}
  if(L===6){const[s,lo,hi,tip]=pick([[2,1,6,'Each number is 2 more.'],[-1,8,15,'We are counting backward by 1.'],[5,5,5,'We are counting by fives.'],[10,10,10,'We are counting by tens.'],[-2,12,16,'Each number is 2 less.'],[3,1,3,'Each number is 3 more.']]),a=int(lo,hi),N=n=>({k:n,s:svg('0 0 100 100',`<text x="50" y="69" font-size="${n>99?44:58}" fill="${INK}">${n}</text>`),say:String(n)}),cells=[0,1,2,3,4].map(i=>N(a+i*s)),hide=pick([4,4,2]),r=a+hide*s;return{t:'#ffe9a8',cells,hide,opts:[...new Set([r,r+1,r-1,r+Math.abs(s)+1])].filter(n=>n>=0).slice(0,4).map(N),talk:'What number is missing?',tip}}
  const cs=shuffle(GEMS).slice(0,2),fs=shuffle(['heart','star','dia','hex','circle']).slice(0,3),X=(f,c)=>({k:f+c,s:svg('-50 -50 100 100',`<g fill="${c}">${geo(f,78,78)}</g>`+smile(0,2,1)),say:SAY[f]}),cells=[0,1,2,3,4,5,6].map(i=>X(fs[i%3],cs[i%2])),hide=pick([6,6,4]),a=[fs[hide%3],cs[hide%2]],o=cs[(hide+1)%2];
  return{t:'#e8f3ff',cells,hide,opts:[X(...a),X(a[0],o),X(fs[(hide+1)%3],a[1]),X(fs[(hide+2)%3],o)],talk:'Two patterns at once! Look at the shape and the color.',tip:'The colors take turns: one, two, one, two. The shapes go one, two, three.'};
}
function patterns(){
  const L=D.patterns.lv,R=patternRound(L),ans=R.cells[R.hide],opts=shuffle([ans,...R.opts.filter(o=>o.k!==ans.k)].filter((o,i,a)=>a.findIndex(z=>z.k===o.k)===i));
  const w=R.grid||(innerHeight>innerWidth?R.cells.length<=6?3:4:R.cells.length>8?Math.ceil(R.cells.length/2):R.cells.length);
  frame('patterns',`<div class="stage board"><div class="${R.grid?'grid':'strip'}" style="--w:${w};--t:${R.t};--ar:${R.grid?.72:1}">${R.cells.map((c,i)=>`<div class="cellp ${i===R.hide?'q':''}" data-i="${i}">${i===R.hide?'?':c.s}</div>`).join('')}</div></div><div class="tray">${opts.map(o=>`<button class="ans chunk" ${o.k===ans.k?'data-ok="1"':''} data-k="${o.k}" style="background:${R.t}" aria-label="${o.say||'choice'}">${o.s}</button>`).join('')}</div>`);
  let miss=0,over=false,run=0;prompt(intro('patterns')+R.talk);
  const cell=i=>$(`[data-i="${i}"]`),hop=i=>{const c=cell(i);c.classList.remove('hop');void c.offsetWidth;c.classList.add('hop');fx.note(R.cells[i].k===undefined?i:([...new Set(R.cells.map(c=>c.k))].indexOf(R.cells[i].k)*2+1)%11)};
  S.hint=async h=>{const me=++run;
    if(h>=3&&strike()){say('It is not that one.');return}
    if(R.tip&&(h>1||R.grid)){say(R.tip);if(R.grid)look($$('.cellp').filter((_,i)=>Math.floor(i/R.grid)===Math.floor(R.hide/R.grid)));return}
    if(h>1&&R.group){R.cells.forEach((_,i)=>cell(i).classList.add('u'+Math.floor(i/R.group)%2));say('The pattern starts again each time the frame changes color.');return}
    for(let i=0;i<R.cells.length;i++){if(me!==run||over)return;hop(i);if(i===R.hide)await wait(650);else if(R.cells[i].say)await sayHere(R.cells[i].say,900);else await wait(400)}};
  $$('.ans').forEach(b=>tap(b,async()=>{if(over||b.dataset.off)return;run++;if(!b.dataset.ok){miss++;oops(b);return}
    over=true;b.classList.add('yes');const q=cell(R.hide);q.className='cellp popin';q.style.border='5px solid #2fb457';q.innerHTML=ans.s;fx.snap();
    win('patterns',{miss,fact:'',next:patterns,pause:1500+R.cells.length*110});await wait(700);q.classList.remove('popin');for(let i=0;i<R.cells.length;i++){hop(i);await wait(120)}}));
}
