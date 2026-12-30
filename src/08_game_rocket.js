/* =====================================================================
   5. Rocket: seven trips, each to the next planet
   build the ship, fill the tank, count down, fly a mission, land
   ===================================================================== */
const TRIP=['Moon','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
const the=n=>n==='Moon'?'the Moon':n;
const LAND={Earth:['#7dbd67','#5fa856'],Moon:['#c9c5e0','#aaa6cc'],Mars:['#e0603c','#b8432a'],Jupiter:['#e8ae74','#c9824a'],Saturn:['#f0c060','#cf9238'],Uranus:['#7fd8d6','#4bb0b8'],Neptune:['#3f7bff','#2b57cc']};
const FACTS={Moon:['The Moon goes around the Earth. Astronauts have walked there!','There is no wind on the Moon, so footprints stay for a very long time.'],Mars:['Mars is red because its dirt is rusty!','Mars has the tallest volcano of any planet.'],Jupiter:['Jupiter is the biggest planet of all!','The big red spot on Jupiter is a giant storm.'],Saturn:['The rings of Saturn are made of ice and rock!','Saturn is so light for its size that it could float in a giant bathtub.'],Uranus:['Uranus is tipped over, so it rolls around the Sun on its side!','Uranus is an ice giant. It is very, very cold.'],Neptune:['Neptune is the farthest planet from the Sun!','Neptune has the fastest winds of any planet.'],Pluto:['Pluto is a tiny dwarf planet with a heart shape on it!','Pluto is smaller than our Moon.']};
const FUEL=[[6,[1,2]],[9,[1,2,3]],[12,[2,5]],[13,[2,3,5],3],[15,[1,4,10],3],[18,[3,5,10],3],[20,[2,3,5,10],4]]; // target, cans, how many cans may be used
const COUNT=[[5,1,1],[8,1,1],[10,1,1],[12,1,1],[10,2,2],[20,2,2],[50,5,5]]; // from, to, step
const MISSION=[
 {need:6,say:'Slide your finger to fly! Catch the stars!',good:()=>({star:1})},
 {need:7,rocks:.35,say:'Catch the stars, and keep away from the rocks!',good:()=>({star:1})},
 {need:7,say:'Catch only the triangles!',good:()=>({k:'tri'}),bad:()=>({k:pick(['circle','square','heart'])})},
 {need:7,rocks:.15,say:'Catch only the hexagons! They have six sides.',good:()=>({k:'hex'}),bad:()=>({k:pick(['pent','circle','dia','square'])})},
 {need:7,tag:'&gt;10',say:'Catch only the numbers bigger than 10!',good:()=>({n:int(11,20)}),bad:()=>({n:int(1,9)})},
 {need:7,rocks:.15,tag:'&lt;12',say:'Catch only the numbers smaller than 12!',good:()=>({n:int(2,11)}),bad:()=>({n:int(13,30)})},
 {need:9,order:1,rocks:.12,say:'Catch the numbers in order! Start with 1, then 2, then 3!'}];
function rocket(){
  const L=D.rocket.lv,pic=SHIPS[L-1],to=TRIP[L-1],from=L===1?'Earth':TRIP[L-2],art=artOf(pic),low=Math.max(...slotsOf(pic).map(s=>s.y+s.h/2));
  let p=0,started=0,missAll=0;const[g1,g2]=LAND[from];
  frame('rocket','<div class="stage"></div><div class="tray"></div>','--tray:31%');app.classList.add('rk');
  app.insertAdjacentHTML('afterbegin',`<canvas id="sky"></canvas><div class="ground">${svg('0 0 100 100',`<path d="M0 8Q22 0 50 5T100 4V100H0z" fill="${g1}"/><path d="M0 11Q22 3 50 8T100 7V4Q72 10 50 5T0 8z" fill="${lt(g1,.35)}"/><path d="M0 34Q30 20 62 32T100 26V100H0z" fill="${g2}"/><path d="M0 62Q36 50 70 60T100 56V100H0z" fill="${deep(g2,.4)}"/>`,'preserveAspectRatio="none"')}</div>`);
  const gr=$('.ground'),sky=$('#sky'),sc=sky.getContext('2d'),id=S.scene,DP=Math.min(devicePixelRatio||1,2),dots=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:rnd(.8,3),d:rnd(.3,1),o:rnd(0,6)}));
  const lerp=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join()})`,dark=L>1;
  onSize=()=>{sky.width=W*DP;sky.height=H*DP;sc.setTransform(DP,0,0,DP,0,0);const r=$('.stage')?.getBoundingClientRect();if(r)gr.style.height=(wide()?H*.13:H-r.bottom+r.height*.09)+'px'};onSize();
  (function draw(t){if(id!==S.scene)return;const k=dark?1:Math.min(1,p*3.2),g=sc.createLinearGradient(0,0,0,H);g.addColorStop(0,lerp([32,38,120],[13,14,54],k));g.addColorStop(.55,lerp([112,86,190],[26,26,92],k));g.addColorStop(.85,lerp([255,150,120],[42,36,120],k));sc.fillStyle=g;sc.fillRect(0,0,W,H);
    for(const s of dots){const y=((s.y+p*s.d*7)%1)*H,v=started?s.d*14:0;sc.globalAlpha=(.35+.65*k)*(.65+.35*Math.sin(t/500+s.o));sc.fillStyle='#fff6cf';sc.fillRect(s.x*W-s.r/2,y-v,s.r,s.r+v)}sc.globalAlpha=1;requestAnimationFrame(draw)})(0);
  prompt(intro('rocket')+(L===1?'':`Next stop: ${to}! `)+'First, build your ship!');
  puzzle({pic,turn:L>=4,decoys:[0,1,2,0,2,2,3][L-1],sil:L>=6,onDone:async({miss})=>{missAll+=miss;cheer(false);say(pick(['Your ship is ready!','What a beautiful ship!','Super building!']));await wait(1900);fuel()}});

  function fuel(){
    const[goal,cans,max]=FUEL[L-1],cap=goal+Math.max(...cans),h=250/cap,cc={1:'#f58a3c',2:'#ec5a8a',3:'#2aa9a6',4:'#3f93d8',5:'#7f62c0',10:'#57a95a'};let used=[],done=false;
    const sum=()=>used.reduce((a,b)=>a+b,0),tray=$('.tray');tray.className='tray';tray.innerHTML=cans.map(c=>`<button class="can" data-c="${c}" style="background:${cc[c]}" aria-label="Add ${c}">+${c}</button>`).join('');
    const show=()=>{let y=280,s='';used.forEach((c,j)=>{const t=y-c*h;s+=`<rect x="323" y="${t+1.5}" width="54" height="${c*h-3}" rx="9" fill="${dk(cc[c],.25)}"/><rect x="323" y="${t+1.5}" width="54" height="${Math.max(6,c*h-7)}" rx="9" fill="${cc[c]}"/><text x="350" y="${(y+t)/2+7}" font-size="${Math.min(24,c*h*.82)}" fill="#fffaf0">${c}</text>`;y=t});
      const gy=280-goal*h;$('.stage').innerHTML=svg('0 0 460 300',`<g transform="translate(0 ${294-low})">${art}</g><rect x="311" y="26" width="78" height="272" rx="24" fill="#c9a5dc"/><rect class="spot tank" x="315" y="22" width="70" height="264" rx="20" fill="#4a4590" stroke="#fff6e4" stroke-width="8"/>${s}<path d="M306 ${gy}H398" stroke="#fcc441" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 12"/><g transform="translate(426 ${gy})"><circle cy="4" r="29" fill="#d98a1e"/><circle r="29" fill="#fcc441"/><text y="12" font-size="34" fill="${INK}">${goal}</text></g>${max?Array.from({length:max},(_,i)=>`<circle cx="${350+(i-(max-1)/2)*18}" cy="10" r="6.500" fill="${i<used.length?'#ec5a8a':'#fff6e4'}" opacity="${i<used.length?1:.6}"/>`).join(''):''}`,'class="full"');
      $('.tank').addEventListener('pointerup',()=>{if(done||!used.length)return;used.pop();fx.pop();show()})};
    show();prompt(`Fill the tank to exactly ${goal}!${max?` You can only use ${max} cans.`:''} Tap the tank to take some out.`);
    // smallest set of cans that reaches the line from here
    const solve=(left,n)=>{if(left===0)return[];if(left<0||n===0)return null;for(const c of[...cans].reverse()){const r=solve(left-c,n-1);if(r)return[c,...r]}return null};
    S.hint=h=>{const left=goal-sum(),s=solve(left,(max||99)-used.length);if(left<0||!s){say(left<0?'That is too much. Tap the tank to take some out.':'These cans will not work out. Tap the tank to take one out.');return}
      if(h%2){say(`You have ${sum()}. You need ${left} more to get to ${goal}.`);return}look($(`[data-c="${s[0]}"]`));say(`Try adding ${s[0]}.`)};
    $$('.can').forEach(b=>tap(b,async()=>{if(done)return;const c=+b.dataset.c;if(max&&used.length>=max){oops(b,`You can only use ${max} cans. Tap the tank to take one out.`);return}if(sum()+c>cap){oops(b,'The tank is full! Tap it to take some out.');return}
      used.push(c);fx.pour();show();const t=sum();if(t===goal){done=true;S.hint=null;cheer(false);say(`${used.join(' plus ')} ${used.length>1?'makes':'is'} ${goal}! The tank is just right!`);await wait(3000);count()}
      else if(t>goal){missAll++;say(`${t}! That is too much. Tap the tank to take some out.`)}else say(String(t))}));
  }
  function count(){
    const[a,b,s]=COUNT[L-1],list=[];for(let n=a;n>=b;n-=s)list.push(n);let i=0;$('.stage').innerHTML=svg('0 0 300 300',`<g transform="translate(0 ${294-low})">${art}</g>`,'class="full"');
    const tray=$('.tray');tray.className='tray nums';let order;do{order=shuffle(list)}while(order.every((v,j)=>v===list[j]));tray.innerHTML=order.map(n=>`<button class="num" data-n="${n}">${n}</button>`).join('');
    prompt(s>1?`Count down by ${s}s! Start at ${a}.`:`Count down from ${a}! Tap the numbers in order.`);
    S.hint=()=>{look($(`.num[data-n="${list[i]}"]`));say(i?`What comes after ${list[i-1]} when we count down${s>1?' by '+s+'s':''}? It is ${list[i]}.`:`Start with the biggest number, ${a}.`)};
    $$('.num').forEach(b=>tap(b,async()=>{const n=+b.dataset.n;if(b.classList.contains('out'))return;if(n!==list[i]){missAll++;oops(b,i?`Not yet! We just said ${list[i-1]}.`:'Not yet! Which number is the biggest?');return}
      i++;b.classList.add('out');fx.tick(5-5*i/list.length);say(String(n));$$('.big').forEach(e=>e.remove());const d=document.createElement('div');d.className='big';d.textContent=n;document.body.append(d);setTimeout(()=>d.remove(),900);
      const[x,y]=toScreen($('.stage>svg'),150,292);for(let q=0;q<5+i*2;q++)add({t:'smoke',x:x+rnd(-30,30),y,vx:rnd(-160,160),vy:rnd(-30,10),r:rnd(8,18),life:rnd(.6,1.2),c:'#e9e6f5'});
      if(i===list.length){S.hint=null;await wait(900);launch()}}))
  }
  function launch(){
    const st=$('.stage>svg'),u=unit(st),[cx0,cy0]=toScreen(st,150,150+294-low),box=300*u,ship=document.createElement('div');ship.className='ship';ship.style.cssText=`width:${box}px;height:${box}px;transform:translate(${cx0-box/2}px,${cy0-box/2}px)`;
    ship.innerHTML=`<div class="rumble" style="width:100%;height:100%">${svg('0 0 300 300',`<g class="flame"><path d="M122 ${low-4}Q150 ${low+84} 178 ${low-4}z" fill="#f58a3c"/><path d="M135 ${low-4}Q150 ${low+48} 165 ${low-4}z" fill="#ffdf85"/></g>${art}`)}</div>`;
    app.append(ship);$('main').remove();const steer=document.createElement('div');steer.style.cssText='position:fixed;inset:0;z-index:10';app.append(steer);
    const M=MISSION[L-1],size=Math.min(210,Math.min(W,H)*.33),k1=size/box,items=[];let tx=W/2,x=W/2,y=cy0,sc1=1,got=0,next=1,phase='lift',t0=performance.now(),last0=t0,spawn=0,wob=0,pe=null,ang=Math.PI/2,ta=0,hintOn=0;started=1;
    say('Blast off!');fx.rocket();for(const e of ['pointerdown','pointermove'])steer.addEventListener(e,e=>{tx=e.clientX});
    const isz=Math.max(60,Math.min(W,H)*.145),icon=o=>o.rock?svg('0 0 100 100',form('M10 58C8 34 24 12 50 10C76 10 94 30 92 56C90 80 72 92 48 90C24 90 12 78 10 58z','#9a8fae',-6,-7)+flat(circ(36,38,10),'#7b7092')+flat(circ(68,60,13),'#7b7092')+flat(circ(40,70,7),'#7b7092')):o.star?svg('-50 -50 100 100',`<g transform="translate(-50 -50) scale(2.5)">${flat(STAR,'#d98a1e','transform="translate(0 1.4)"')}${flat(STAR,'#fcc441')}</g>`+smile(0,3,.9)):o.k?svg('-50 -50 100 100',`<g fill="${o.c}">${geo(o.k,80,80)}</g>`):svg('0 0 100 100',`${form(circ(50,50,46),o.c,-5,-7)}<text x="50" y="67" font-size="50" fill="#fffaf0">${o.n}</text>`);
    const good=o=>M.order?o.n===next:!!o.good;
    const bar=()=>{$('header .mid').innerHTML=`<div class="missionbar">${M.order?`<b>${Math.min(next,M.need)}</b>`:`${M.tag?`<b style="color:#cf3f74">${M.tag}</b>`:icon({...M.good(),c:'#f5ab38'})}<b>${got}/${M.need}</b>`}</div>`};
    const begin=()=>{phase='play';bar();prompt(M.say);S.hint=()=>{hintOn=performance.now()+4000;say(M.order?`Look for number ${next}.`:M.say)}};
    function drop1(){let o;const r=Math.random();if(M.order)o=r<(M.rocks||0)?{rock:1}:r<.62?{n:next}:{n:Math.max(1,next+pick([-1,1,2,3]))};else if(r<(M.rocks||0))o={rock:1};else if(M.bad&&r<.55)o=M.bad();else o={...M.good(),good:1};
      if(!o.rock&&!o.star)o.c=pick(['#ec5a8a','#3f93d8','#7f62c0','#e0702a','#17a3b4']);const e=document.createElement('div');e.className='item';e.style.cssText=`width:${isz}px;height:${isz}px;transform:translate(-300px,-300px)`;e.innerHTML=icon(o);app.append(e);items.push({...o,e,x:rnd(isz*.7,W-isz*.7),y:-isz,v:rnd(.85,1.2)*H*(.16+L*.014),w:rnd(0,6)})}
    (function fly(now){
      if(id!==S.scene)return;const dt=Math.min(.05,(now-last0)/1000),t=(now-t0)/1000;last0=now;
      if(phase==='lift'){const k=Math.min(1,Math.max(0,t-.3)/3),e=k*k*(3-2*k);p+=dt*.05*k;gr.style.transform=`translateY(${e*e*H*1.3}px)`;y=cy0+(H*.74-cy0)*e-Math.sin(k*Math.PI)*H*.1;x=cx0+(W/2-cx0)*e;sc1=1+(k1-1)*e;tx=W/2;
        if(k<.6&&Math.random()<.85)add({t:'smoke',x:x+rnd(-30,30),y:Math.min(H,y+box*.4),vx:rnd(-280,280),vy:rnd(-20,80),r:rnd(16,38),life:rnd(.8,1.6),c:pick(['#fff','#e9e6f5','#ffd9ae'])});if(k===1)begin()}
      else p+=dt*.055;
      if(phase==='play'){x+=(Math.max(size*.4,Math.min(W-size*.4,tx))-x)*Math.min(1,dt*7);spawn-=dt;if(spawn<0){spawn=1.05-L*.04;drop1()}
        for(const o of items){if(o.gone)continue;o.y+=o.v*dt;const ox=o.x+Math.sin(o.y/90+o.w)*10,hl=hintOn>now&&good(o)?1.25+Math.sin(now/110)*.12:1;o.e.style.transform=`translate(${ox-isz/2}px,${o.y-isz/2}px) scale(${hl})`;
          if(Math.hypot(ox-x,(o.y-y)*.8)<isz*.42+size*.36){o.gone=1;o.e.remove();if(good(o)){got++;fx.note(got+1);sparks(ox,o.y,10,150);if(M.order){next++;say(String(o.n))}bar();if(got>=M.need){land();break}}
            else{wob=1;fx.boop();if(!o.rock)say(M.order?`We need number ${next}.`:pick(['Not that one!','Oops, a different one!','Keep looking!']));else say(pick(['Bump!','Bonk!','Whoops, a rock!']))}}
          else if(o.y>H+isz){o.gone=1;o.e.remove()}}}
      wob=Math.max(0,wob-dt*1.6);let rot=(phase==='play'?Math.max(-16,Math.min(16,(tx-x)*.12)):0)+Math.sin(now/45)*12*wob,sx=x,sy=y,s=sc1;
      if(phase==='land'){ta+=dt;const ps=pe.offsetWidth,e=Math.min(1,ta/2.6),q=e*e*(3-2*e),py=-ps+(H*.36+ps)*q;pe.style.transform=`translate(${W/2-ps/2}px,${py-ps/2}px)`;const R=Math.min(ps*.86,W*.42),w=Math.min(1,Math.max(0,ta-1.2)/1.8),w2=w*w*(3-2*w);if(ta>3)ang+=dt*.95;sx=x+(W/2+Math.cos(ang)*R-x)*w2;sy=y+(H*.36+Math.sin(ang)*R*.8-y)*w2;s=sc1*(1-.35*w2);rot=-90*w2+(ang-Math.PI/2)*57.3;if(ta>2.8&&!pe.dataset.in){pe.dataset.in=1;arrive()}}
      ship.style.transform=`translate(${sx-box/2}px,${sy-box/2}px) rotate(${rot}deg) scale(${s})`;requestAnimationFrame(fly)})(t0);
    function land(){phase='land';S.hint=null;items.forEach(o=>o.e.remove());$('header .mid').innerHTML='';pe=document.createElement('div');pe.className='planet';pe.style.transform='translate(-999px,-999px)';pe.innerHTML=svg('0 0 160 160',planetArt(to));app.append(pe);fx.whoosh();say('Mission complete!')}
    function arrive(){found('planets',to);const tail=document.createElement('div');tail.className='tail';app.append(tail);win('rocket',{fact:`You landed on ${the(to)}! ${FACTS[to][0]}`,next:rocket,where:tail,pause:4200})}
  }
}

