/* =====================================================================
   6. Coding: plan every step, press go, fix the bugs
   ===================================================================== */
const CODE=[
 {n:4,b:3,len:[3,4]},{n:4,b:5,len:[5,6]},{n:5,b:6,len:[5,8],gem:1},{n:5,b:9,len:[8,11],gem:1},
 {n:5,b:5,len:[3,4],multi:1,spare:1},{n:6,b:9,len:[4,6],multi:1,gem:1,spare:0},{n:4,b:3,len:[4,6],turn:1},{n:5,b:7,len:[6,9],turn:1,gem:1}];
const DIR=[[0,-1],[1,0],[0,1],[-1,0]],ARW=['up','right','down','left'];
const arrow=(d,c=INK)=>svg('0 0 60 60',`<g transform="rotate(${d*90} 30 30)"><path d="M30 52V14M12 30L30 11l18 19" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`);
const bend=(s)=>svg('0 0 60 60',`<g ${s<0?'transform="translate(60 0) scale(-1 1)"':''}><path d="M14 52V34a14 14 0 0 1 14-14h16" fill="none" stroke="#8a4fe0" stroke-width="10" stroke-linecap="round"/><path d="M38 6l16 14-16 14z" fill="#8a4fe0" stroke="#8a4fe0" stroke-width="4" stroke-linejoin="round"/></g>`);
function code(){
  const C=CODE[D.code.lv-1],n=C.n,ops=C.turn?['L','F','R']:C.multi?[0,1,2,3].flatMap(d=>[1,2,3].map(k=>({d,k}))):[0,1,2,3].map(d=>({d,k:1}));
  let walls,start,goal,gemAt,path;const free=(x,y)=>x>=0&&y>=0&&x<n&&y<n&&!walls.has(x+','+y);
  function move(op,s){ // returns the squares visited, or stops at a bump
    if(op==='L')return{s:{...s,h:(s.h+3)%4},go:[]};if(op==='R')return{s:{...s,h:(s.h+1)%4},go:[]};
    const d=op==='F'?s.h:op.d,k=op==='F'?1:op.k,go=[];let{x,y,g}=s;for(let i=0;i<k;i++){const a=x+DIR[d][0],b=y+DIR[d][1];if(!free(a,b))return{s:{...s,x,y,g},go,bump:d};x=a;y=b;if(gemAt&&x===gemAt[0]&&y===gemAt[1])g=1;go.push({x,y,g,d})}return{s:{...s,x,y,g},go}}
  const won=s=>s.x===goal[0]&&s.y===goal[1]&&(s.g||!gemAt);
  function solve(s0){const key=s=>[s.x,s.y,C.turn?s.h:0,s.g].join(),q=[[s0,[]]],seen=new Set([key(s0)]);while(q.length){const[s,p]=q.shift();if(won(s))return p;for(const o of ops){const r=move(o,s);if(r.bump!==undefined)continue;const k=key(r.s);if(!seen.has(k)){seen.add(k);q.push([r.s,[...p,o]])}}}return null}
  let tries=0;do{const cells=shuffle(Array.from({length:n*n},(_,i)=>[i%n,Math.floor(i/n)]));walls=new Set(cells.slice(0,C.b).map(String));start=cells[C.b];goal=cells[C.b+1];gemAt=C.gem?cells[C.b+2]:null;path=solve({x:start[0],y:start[1],h:0,g:0})}while((!path||path.length<C.len[0]||path.length>C.len[1])&&++tries<4000);
  const s0={x:start[0],y:start[1],h:0,g:0},max=C.spare!==undefined?path.length+C.spare:Math.min(14,path.length+3),T=60;
  const bug=`<g transform="translate(30 30)"><ellipse rx="19" ry="22" cy="3" fill="#ff4b3e"/><path d="M0-14V25" stroke="${INK}" stroke-width="3"/><circle cx="-9" cy="2" r="4" fill="${INK}"/><circle cx="9" cy="2" r="4" fill="${INK}"/><circle cx="-7" cy="14" r="3.500" fill="${INK}"/><circle cx="7" cy="14" r="3.500" fill="${INK}"/><circle cy="-17" r="10" fill="${INK}"/><circle cx="-4" cy="-20" r="3" fill="#fff"/><circle cx="4" cy="-20" r="3" fill="#fff"/><path d="M-5-26l-5-6M5-26l5-6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
  const at=(x,y,t,k=1)=>`<g transform="translate(${x*T+T*(1-k)/2} ${y*T+T*(1-k)/2}) scale(${k*T/100})">${t}</g>`;let g='';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)g+=`<rect x="${x*T+1.5}" y="${y*T+1.5}" width="${T-3}" height="${T-3}" rx="11" fill="${(x+y)%2?'#c5efae':'#d8f6c6'}"/>`;
  [...walls].forEach((w,i)=>{const[x,y]=w.split(',').map(Number);g+=i%3===2?`<rect x="${x*T+5}" y="${y*T+8}" width="50" height="44" rx="20" fill="#4cbdf5"/><path d="M${x*T+16} ${y*T+30}q7-6 14 0t14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`:at(x,y,TILE[i%3?'rock':'tree'],.9)});
  g+=at(goal[0],goal[1],C.turn?TILE.flower:TILE.castle,.96)+(gemAt?`<g class="gem">${at(gemAt[0],gemAt[1],gem('#ff4f8b'),.6)}</g>`:'')+`<g class="dots"></g><g class="hero" style="transition:transform .32s">${C.turn?`<g class="face" style="transform-origin:30px 30px;transition:transform .3s">${bug}</g>`:`<g class="face"><g transform="scale(.6)">${TILE.unicorn}</g></g>`}</g>`;
  frame('code',`<div class="stage">${svg(`-4 -4 ${n*T+8} ${n*T+8}`,`<rect x="-4" y="-4" width="${n*T+8}" height="${n*T+8}" rx="16" fill="#8fd47a"/>`+g,'class="full"')}</div><div class="tray"><div class="pad"><div class="prog"></div><div class="keys"></div></div></div>`,`--tray:${narrow()?38:34}%`);
  let prog=[],busy=false,miss=0,k=1,over=false;const hero=$('.hero'),face=$('.hero .face');
  const set=(s,d)=>{hero.style.transform=`translate(${s.x*T}px,${s.y*T}px)`;if(C.turn)face.style.transform=`rotate(${s.a??s.h*90}deg)`;else if(d===1)face.setAttribute('transform','translate(60 0) scale(-1 1)');else if(d===3)face.removeAttribute('transform')};set(s0);
  const pic=o=>o==='F'?arrow(0):o==='L'?bend(-1):o==='R'?bend(1):arrow(o.d)+(o.k>1?`<em>×${o.k}</em>`:'');
  const show=(run=-1,bad=-1)=>{$('.prog').innerHTML=Array.from({length:max},(_,i)=>prog[i]!==undefined?`<button class="cmd ${i===run?'run':''} ${i===bad?'bad':''}" data-i="${i}" aria-label="Step ${i+1}">${pic(prog[i])}</button>`:'<span class="cmd empty"></span>').join('');$$('.prog button').forEach(b=>tap(b,()=>{if(busy)return;prog.splice(+b.dataset.i,1);fx.pop();show()}))};
  const keys=C.turn?[['L','Turn left',bend(-1)],['F','Forward',arrow(0)],['R','Turn right',bend(1)]]:[3,0,2,1].map(d=>[d,ARW[d],arrow(d)]);
  $('.keys').innerHTML=keys.map(([v,a,i])=>`<button class="key chunk" data-v="${v}" aria-label="${a}">${i}</button>`).join('')+(C.multi?`<button class="key chunk x" aria-label="Repeat">×1</button>`:'')+`<button class="key chunk go" aria-label="Go">${ICON.play}</button>`;show();
  const push=v=>{if(busy||over)return;if(prog.length>=max){fx.boop();say('Your program is full. Tap a step to take it out.');return}prog.push(C.turn?v:{d:+v,k});fx.note(prog.length%11);say(C.turn?{L:'Turn left',F:'Forward',R:'Turn right'}[v]:ARW[v]+(k>1?` ${k} times`:''));if(k>1){k=1;$('.key.x').textContent='×1'}show()};
  $$('.key[data-v]').forEach(b=>tap(b,()=>push(b.dataset.v)));if(C.multi)tap($('.key.x'),()=>{k=k%3+1;$('.key.x').textContent='×'+k;fx.pop();say(k===1?'one time':`${k} times`)});
  prompt(intro('code')+(C.turn?`Help the ladybug get to the flower${gemAt?', and pick up the jewel first':''}!`:`Help the unicorn get to the castle${gemAt?', and pick up the jewel first':''}!`));
  S.hint=h=>{if(busy)return;let s=s0,bad=-1;prog.some((o,i)=>{const r=move(o,s);if(r.bump!==undefined){bad=i;return true}s=r.s});if(bad>=0){look($(`.cmd[data-i="${bad}"]`));say('This step bumps into something. Tap it to take it out.');return}
    const left=solve(s);if(!left)return;if(C.spare!==undefined&&prog.length+left.length>max){say(`That way needs too many steps. ${C.multi?'Use the times button to go farther with one step.':'Try a shorter way.'}`);return}
    if(h===1){let c=s,d='';for(const o of left){const r=move(o,c);r.go.forEach(q=>d+=`<circle cx="${q.x*T+30}" cy="${q.y*T+30}" r="7" fill="#ff4f8b"/>`);c=r.s}$('.dots').innerHTML=d;setTimeout(()=>{const e=$('.dots');if(e)e.innerHTML=''},4500);say('Here is one way to go. Can you make the steps?');return}
    const o=left[0];look(C.turn?$(`.key[data-v="${o}"]`):[$(`.key[data-v="${o.d}"]`),o.k>1&&$('.key.x')].filter(Boolean));say(C.turn?'Try this step next.':`Next, go ${ARW[o.d]}${o.k>1?` ${o.k} times`:''}.`)};
  tap($('.go'),async()=>{
    if(busy||over)return;if(!prog.length){fx.boop();say('Add some steps first.');return}busy=true;let s={...s0},a=0;
    for(let i=0;i<prog.length;i++){show(i);const r=move(prog[i],s);if(prog[i]==='L'||prog[i]==='R'){a+=prog[i]==='L'?-90:90;s=r.s;set({...s,a});fx.tick(2);await wait(420);continue}
      for(const q of r.go){set({...q,a},q.d);fx.note((q.x+q.y)%11);if(q.g&&!s.g&&gemAt&&$('.gem')){$('.gem').remove();fx.sparkle();sparks(...toScreen($('.stage>svg'),q.x*T+30,q.y*T+30),10,120)}s={...s,x:q.x,y:q.y,g:q.g};await wait(380);if(won(s)){over=true;S.hint=null;face.classList.add('dance');win('code',{miss,next:code,extra:'code',pause:2000,fact:C.turn?'The ladybug found the flower!':'The unicorn made it to the castle!'});return}}
      if(r.bump!==undefined){const[dx,dy]=DIR[r.bump];hero.style.transform=`translate(${s.x*T+dx*16}px,${s.y*T+dy*16}px)`;fx.boop();await wait(260);show(-1,i);miss++;await sayHere(pick(['Bump! Something is in the way. Can you fix that step?','Oops, a bug in the code! Which step should change?','Bonk! Programmers fix bugs like this all the time.']),4500);break}}
    if(s.x===goal[0]&&s.y===goal[1]&&gemAt&&!s.g){miss++;await sayHere('You made it, but the jewel got left behind! Get the jewel first.',4000)}
    else if(!$('.cmd.bad')){miss++;await sayHere(pick(['Not there yet! What step comes next?','So far so good! Add more steps.','Keep going! You need a few more steps.']),3500)}
    if(gemAt&&!$('.gem'))$('.dots').insertAdjacentHTML('beforebegin',`<g class="gem">${at(gemAt[0],gemAt[1],gem('#ff4f8b'),.6)}</g>`);set(s0,3);const bad=$('.cmd.bad');busy=false;if(!bad)show()});
}

