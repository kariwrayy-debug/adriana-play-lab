/* =====================================================================
   Small tools
   ===================================================================== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'), INK='#3b2a45';
const rnd=(a,b)=>a+Math.random()*(b-a), int=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[int(0,a.length-1)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k,d){try{const v=localStorage.getItem('playlab.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
             set(k,v){try{localStorage.setItem('playlab.'+k,JSON.stringify(v))}catch(e){}}};
const S={scene:0,muted:store.get('muted',false),prompt:'',hint:null,hintN:0,intro:null};

// Waiting is tied to the current screen: if she leaves, nothing left over can fire.
const wait=ms=>{const id=S.scene;return new Promise(ok=>setTimeout(()=>{if(id===S.scene)ok()},ms))};

/* =====================================================================
   Sound: everything is synthesised with Web Audio
   ===================================================================== */
let AC=null,master,noiseBuf;
function wake(){
  if(!AC){
    const C=window.AudioContext||window.webkitAudioContext; if(!C)return;
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} // play even if the iPhone ring switch is on silent
    AC=new C();
    const comp=AC.createDynamicsCompressor(); comp.connect(AC.destination);
    master=AC.createGain(); master.gain.value=S.muted?0:.55; master.connect(comp);
    noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);
    const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  }
  if(AC.state!=='running')AC.resume().catch(()=>{});
}
for(const e of ['pointerup','touchend','click','keydown'])addEventListener(e,wake,{capture:true,passive:true});

function tone(f0,f1,at,dur,vol=.3,type='sine'){
  if(!AC||S.muted)return;
  const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();
  o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g).connect(master);o.start(t);o.stop(t+dur+.03);
}
function hiss(at,dur,f0,f1,vol=.2,type='bandpass',q=1){
  if(!AC||S.muted)return;
  const t=AC.currentTime+at,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=noiseBuf;s.loop=true;f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.15,dur/4));g.gain.setValueAtTime(vol,t+dur*.6);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f).connect(g).connect(master);s.start(t);s.stop(t+dur+.05);
}
const SCALE=[262,294,330,392,440,523,587,659,784,880,1047];
const fx={
  pop(){tone(320,760,0,.1,.32)},
  boop(){tone(330,262,0,.2,.2);tone(262,220,.17,.26,.16)},
  note(i){const f=SCALE[i%SCALE.length];tone(f,f,0,.35,.28,'triangle');tone(f*2,f*2,0,.16,.07)},
  snap(){hiss(0,.05,2500,1200,.3);tone(520,1040,.02,.14,.3,'triangle')},
  chime(){[523,659,784,1047].forEach((f,i)=>{tone(f,f,i*.09,.5,.24,'triangle');tone(f*2,f*2,i*.09,.3,.06)})},
  fanfare(){[[523,0],[523,.14],[523,.28],[698,.42],[659,.62],[698,.76],[784,.9],[1047,1.1]].forEach(([f,t])=>{tone(f,f,t,.42,.22,'triangle');tone(f*1.5,f*1.5,t,.32,.08)});fx.sparkle(1.1)},
  sparkle(at=0){for(let i=0;i<12;i++){const f=rnd(1400,3400);tone(f,f*1.1,at+i*.07,.25,.06)}},
  pour(){for(let i=0;i<7;i++)tone(rnd(240,380),rnd(520,760),i*.09,.1,.16);hiss(0,.7,900,1700,.07)},
  shaker(){for(let i=0;i<5;i++)hiss(i*.13,.09,5200,6500,.16)},
  stir(){for(let i=0;i<8;i++)tone(i%2?1250:1050,i%2?1200:1000,i*.17,.09,.07,'triangle')},
  bubbles(n=14,s=1.8){for(let i=0;i<n;i++){const f=rnd(280,800);tone(f,f*rnd(1.6,2.3),rnd(0,s),.09,.15)}},
  fizz(s=2.6){hiss(0,s,3200,6800,.17,'highpass');fx.bubbles(30,s);tone(90,190,0,.6,.22)},
  robot(){[440,660,550,880,740,1100].forEach((f,i)=>tone(f,f,i*.1,.085,.09,'square'))},
  tick(n){const f=360+(5-n)*70;tone(f,f,0,.28,.3,'triangle');tone(f*2,f*2,0,.12,.08)},
  rocket(){hiss(0,7,130,620,.65,'lowpass');hiss(.1,4,500,2400,.1);tone(55,150,0,3.5,.32,'sawtooth')},
  whoosh(){hiss(0,.5,500,2600,.14)}
};

/* Pip's voice: studio Aoede MP3 clips via Web Audio (offline-ready, silent-switch safe)
   with optional browser speech fallback (OFF by default — zero creepy robot!). */
const synth=window.speechSynthesis; let voice=null,utter=null,sayId=0,primed=false;
let activeSrc=null;const clipCache=new Map();
const voiceCfg=()=>Object.assign({name:'',rate:0.98,pitch:1.0,on:true,robot:false},store.get('voice',{}));
const saveVoiceCfg=c=>store.set('voice',c);
const normPhrase=t=>String(t||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
const englishVoices=()=>(synth&&synth.getVoices()||[]).filter(v=>/^en/i.test(v.lang));
const voiceScore=v=>{
  const n=v.name||'';let sc=0;
  if(/premium|natural|neural/i.test(n))sc+=100;
  if(/enhanced/i.test(n))sc+=80;
  if(/Ava|Zoe|Nicky|Allison|Samantha|Google US English|Karen|Moira|Tessa|Serena/i.test(n))sc+=40;
  if(/en-US/i.test(v.lang))sc+=10;
  if(/Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Ralph|Junior|Kathy|Princess/i.test(n))sc-=200;
  return sc;
};
const findVoice=()=>{
  const v=englishVoices();if(!v.length){voice=null;return}
  const cfg=voiceCfg();
  if(cfg.name){const picked=v.find(x=>x.name===cfg.name);if(picked){voice=picked;return}}
  voice=[...v].sort((a,b)=>voiceScore(b)-voiceScore(a))[0]||null;
};
if(synth){findVoice();if(synth.addEventListener)synth.addEventListener('voiceschanged',findVoice)}
addEventListener('touchend',()=>{if(primed||!synth)return;primed=true;if(!synth.speaking&&!synth.pending){const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}},{capture:true,passive:true});

function hush(){
  sayId++;
  if(activeSrc){try{activeSrc.stop()}catch(_){}activeSrc=null}
  if(synth)synth.cancel();
  $$('.pip').forEach(p=>p.classList.remove('talk'));
}

// Find exact clip or matching sentence clips inside a multi-sentence phrase
function findStudioClips(text){
  if(typeof VOICE_MAP==='undefined'||!VOICE_MAP)return [];
  const exact=VOICE_MAP[normPhrase(text)];
  if(exact)return [exact];
  const parts=String(text||'').match(/[^.!?]+[.!?]*/g)||[];
  const hits=[];
  for(const part of parts){
    const k=normPhrase(part);
    if(k&&VOICE_MAP[k])hits.push(VOICE_MAP[k]);
  }
  return hits;
}

async function decodeClip(url){
  if(clipCache.has(url))return clipCache.get(url);
  wake();if(!AC)return null;
  const p=fetch(url).then(r=>r.ok?r.arrayBuffer():null).then(b=>b?AC.decodeAudioData(b):null).catch(()=>{clipCache.delete(url);return null});
  clipCache.set(url,p);return p;
}

function playOneClip(url,id){
  return new Promise(async ok=>{
    const buf=await decodeClip(url);
    if(!buf||id!==sayId||S.muted||!AC){ok(false);return}
    try{
      if(AC.state!=='running')await AC.resume().catch(()=>{});
      if(id!==sayId){ok(false);return}
      const src=AC.createBufferSource();
      src.buffer=buf;src.connect(master||AC.destination);
      activeSrc=src;
      src.onended=()=>{if(activeSrc===src)activeSrc=null;ok(true)};
      src.start(0);
    }catch(_){ok(false)}
  });
}

// Speaks via studio Aoede MP3 clips first; falls back to device voice only if enabled in Grown-ups.
function say(text,max=6000){
  hush(); const id=sayId; const cfg=voiceCfg();
  return new Promise(async ok=>{
    const min=Math.min(max,350+text.length*45);
    if(S.muted||!cfg.on){setTimeout(ok,Math.min(min,1400));return}
    const clips=findStudioClips(text);
    if(clips.length){
      $$('.pip').forEach(p=>p.classList.add('talk'));
      for(const url of clips){
        if(id!==sayId)break;
        await playOneClip(url,id);
      }
      if(id===sayId)$$('.pip').forEach(p=>p.classList.remove('talk'));
      ok();return;
    }
    if(!cfg.robot||!synth){setTimeout(ok,Math.min(min,1500));return}
    let done=false;const end=()=>{if(done)return;done=true;if(id===sayId)$$('.pip').forEach(p=>p.classList.remove('talk'));ok()};
    setTimeout(()=>{ if(id!==sayId)return end();
      findVoice();
      utter=new SpeechSynthesisUtterance(text);utter.lang=voice?.lang||'en-US';if(voice)utter.voice=voice;
      utter.rate=Math.max(0.75,Math.min(1.25,+cfg.rate||0.98));
      utter.pitch=Math.max(0.8,Math.min(1.25,+cfg.pitch||1.0));
      utter.onend=utter.onerror=end;$$('.pip').forEach(p=>p.classList.add('talk'));synth.speak(utter)},70);
    setTimeout(end,Math.max(min+500,Math.min(max,min*2.2)));
  });
}
const sayHere=async(t,m)=>{const id=S.scene;await say(t,m);if(id!==S.scene)await new Promise(()=>{})};
const prompt=t=>{S.prompt=t;return say(t)};

/* =====================================================================
   Particles on one Retina canvas
   ===================================================================== */
const cv=$('#fx'),cx=cv.getContext('2d');let W=0,H=0,P=[],ticking=false,last=0;
function size(){const d=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
size();
const CONF=['#ef5b4c','#f9bd3a','#3f93d8','#57a95a','#f585ae','#2aa9a6','#f58a3c'];
function add(p){if(P.length>420)return;P.push(Object.assign({vx:0,vy:0,r:8,life:1,age:0,rot:0,vr:0,c:'#fff'},p));if(!ticking){ticking=true;last=performance.now();requestAnimationFrame(step)}}
function starPath(c,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.52:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath()}
function step(t){
  const dt=Math.min(.04,(t-last)/1000);last=t;cx.clearRect(0,0,W,H);
  P=P.filter(p=>{p.age+=dt;return p.age<p.life&&p.y<H+90});
  for(const p of P){
    const k=p.age/p.life;let a=k>.75?(1-k)*4:1;
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
    cx.save();
    if(p.t==='conf'){p.vy+=520*dt;p.vx*=.985;if(p.vy>230)p.vy=230;p.x+=Math.sin(p.age*5+p.r)*1.1;
      cx.globalAlpha=a;cx.translate(p.x,p.y);cx.rotate(p.rot);cx.scale(1,Math.cos(p.age*7+p.r));cx.fillStyle=p.c;cx.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2)}
    else if(p.t==='star'){p.vy+=1250*dt;if(p.y>H-p.r&&p.vy>0){p.y=H-p.r;p.vy*=-.72}
      cx.globalAlpha=a;cx.translate(p.x,p.y);cx.rotate(p.rot);cx.lineJoin='round';cx.fillStyle=cx.strokeStyle=p.c;cx.lineWidth=p.r*.3;starPath(cx,p.r);cx.stroke();cx.fill();
      cx.fillStyle=INK;for(const s of [-1,1]){cx.beginPath();cx.arc(s*p.r*.26,-p.r*.06,p.r*.1,0,7);cx.fill()}
      cx.strokeStyle=INK;cx.lineWidth=p.r*.09;cx.lineCap='round';cx.beginPath();cx.arc(0,p.r*.08,p.r*.2,.3,2.84);cx.stroke()}
    else if(p.t==='heart'){p.x+=Math.sin(p.age*4+p.r)*1.2;cx.globalAlpha=a;cx.translate(p.x,p.y);cx.fillStyle=p.c;const r=p.r;cx.beginPath();cx.moveTo(0,r);cx.bezierCurveTo(-r*1.6,-r*.1,-r*.8,-r*1.3,0,-r*.45);cx.bezierCurveTo(r*.8,-r*1.3,r*1.6,-r*.1,0,r);cx.fill()}
    else if(p.t==='balloon'){p.x+=Math.sin(p.age*2+p.r)*.8;if(p.y<-90)p.age=p.life;cx.globalAlpha=1;cx.translate(p.x,p.y);cx.strokeStyle='rgba(59,42,69,.5)';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,p.r*1.2);cx.quadraticCurveTo(8,p.r*1.8,0,p.r*2.5);cx.stroke();cx.fillStyle=p.c;cx.beginPath();cx.ellipse(0,0,p.r,p.r*1.2,0,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.ellipse(-p.r*.35,-p.r*.5,p.r*.16,p.r*.3,.5,0,7);cx.fill()}
    else if(p.t==='fly'){p.y+=Math.sin(p.age*5+p.r)*2;cx.globalAlpha=a;cx.translate(p.x,p.y);cx.rotate(.35);const w=.35+.65*Math.abs(Math.sin(p.age*11+p.r));cx.fillStyle=p.c;for(const s of[-1,1]){cx.beginPath();cx.ellipse(s*p.r*.62*w,-p.r*.3,p.r*.62*w,p.r*.6,0,0,7);cx.ellipse(s*p.r*.45*w,p.r*.45,p.r*.42*w,p.r*.42,0,0,7);cx.fill()}cx.fillStyle=INK;cx.fillRect(-p.r*.08,-p.r*.6,p.r*.16,p.r*1.3)}
    else if(p.t==='jewel'){p.vy=Math.min(300,p.vy+260*dt);cx.globalAlpha=a;cx.translate(p.x,p.y);cx.rotate(p.rot*.4);const r=p.r;cx.fillStyle=p.c;cx.beginPath();cx.moveTo(-r*.55,-r*.8);cx.lineTo(r*.55,-r*.8);cx.lineTo(r,-r*.2);cx.lineTo(0,r);cx.lineTo(-r,-r*.2);cx.fill();cx.fillStyle='rgba(255,255,255,.4)';cx.beginPath();cx.moveTo(-r*.55,-r*.8);cx.lineTo(r*.55,-r*.8);cx.lineTo(0,-r*.2);cx.fill()}
    else if(p.t==='bub'){p.vy=Math.max(p.vy-40*dt,-170);p.x+=Math.sin(p.age*3+p.r)*.7;
      cx.globalAlpha=a;cx.translate(p.x,p.y);cx.beginPath();cx.arc(0,0,p.r,0,7);cx.globalAlpha=a*.3;cx.fillStyle=p.c;cx.fill();cx.globalAlpha=a;cx.lineWidth=2.5;cx.strokeStyle='#fff';cx.stroke();
      cx.beginPath();cx.arc(-p.r*.34,-p.r*.36,p.r*.2,0,7);cx.fillStyle='#fff';cx.fill()}
    else if(p.t==='foam'){p.vy+=620*dt;cx.globalAlpha=a;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}
    else if(p.t==='smoke'){const r=p.r*(1+k*2.2);p.vx*=.97;cx.globalAlpha=(1-k)*.85;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,r,0,7);cx.fill()}
    else if(p.t==='spark'){const r=p.r*Math.sin(Math.PI*k);cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillStyle=p.c;cx.beginPath();
      for(let i=0;i<8;i++){const q=i%2?r*.28:r,b=i*Math.PI/4;cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.fill()}
    cx.restore();
  }
  if(P.length)requestAnimationFrame(step);else{ticking=false;cx.clearRect(0,0,W,H)}
}
const sparks=(x,y,n=12,sp=110,cols=['#fff','#f9bd3a','#f585ae'])=>{for(let i=0;i<n;i++)add({t:'spark',x:x+rnd(-sp,sp)*.4,y:y+rnd(-sp,sp)*.4,vx:rnd(-sp,sp),vy:rnd(-sp,sp),r:rnd(8,20),life:rnd(.5,1.1),vr:rnd(-3,3),c:pick(cols)})};
// Soap bubbles can be popped with a finger.
addEventListener('pointerdown',e=>{const b=P.find(p=>p.t==='bub'&&Math.hypot(p.x-e.clientX,p.y-e.clientY)<p.r+16);if(b){b.age=b.life;fx.pop();sparks(b.x,b.y,6,70)}},{passive:true});

/* =====================================================================
   Touch: forgiving taps and drags
   ===================================================================== */
for(const e of ['gesturestart','gesturechange','gestureend','contextmenu','selectstart','dragstart','dblclick'])document.addEventListener(e,x=>x.preventDefault());
document.addEventListener('touchmove',e=>{if(!e.target.closest?.('.scroll'))e.preventDefault()},{passive:false}); // only lists may scroll

function tap(el,fn){ // a small slide of the finger still counts as a tap
  let id=null;
  el.addEventListener('pointerdown',e=>{if(id!==null)return;id=e.pointerId;try{el.setPointerCapture(id)}catch(_){}el.classList.add('down')});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;el.classList.remove('down');const r=el.getBoundingClientRect(),m=30;
    if(e.clientX>r.left-m&&e.clientX<r.right+m&&e.clientY>r.top-m&&e.clientY<r.bottom+m)fn(e)});
  el.addEventListener('pointercancel',e=>{if(e.pointerId===id){id=null;el.classList.remove('down')}});
  el.addEventListener('click',e=>{if(e.detail===0)fn(e)}); // keyboard and VoiceOver
}
const mid=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
// Where a point of a picture is on the glass (worked out by hand: Safari's getScreenCTM is unreliable with CSS transforms).
const unit=svg=>{const r=svg.getBoundingClientRect(),v=svg.viewBox.baseVal;return Math.min(r.width/v.width,r.height/v.height)};
const toScreen=(svg,x,y)=>{const r=svg.getBoundingClientRect(),v=svg.viewBox.baseVal,k=unit(svg);return[r.left+r.width/2+(x-v.x-v.width/2)*k,r.top+r.height/2+(y-v.y-v.height/2)*k]};
const pieceUnit=el=>{const b=el.firstElementChild,v=$('svg',b).viewBox.baseVal;return Math.min((b.offsetWidth-12)/v.width,(b.offsetHeight-12)/v.height)}; // resting size, even mid-drag

function drag(el,{grow=()=>1,tap:onTap,drop}){ // drop(x,y) returns true if it kept the piece
  const b=el.firstElementChild;let id=null,x0,y0,dx=0,dy=0,k=1,moved=false;
  el.addEventListener('pointerdown',e=>{if(id!==null||el.dataset.off)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;dx=dy=0;moved=false;k=grow();
    try{el.setPointerCapture(id)}catch(_){}el.classList.add('held');b.style.transition='transform .12s';b.style.transform='scale(1.08)';fx.pop()});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;dx=e.clientX-x0;dy=e.clientY-y0;if(Math.hypot(dx,dy)>14)moved=true;
    if(moved){b.style.transition='none';b.style.transform=`translate(${dx}px,${dy}px) scale(${k})`}});
  const back=()=>{b.style.transition='transform .4s cubic-bezier(.3,1.3,.5,1)';b.style.transform='';el.classList.remove('held')};
  el.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;
    if(!moved){back();onTap&&onTap();return}
    const [cx0,cy0]=mid(el); if(!drop(cx0+dx,cy0+dy))back();else el.classList.remove('held')});
  el.addEventListener('pointercancel',e=>{if(e.pointerId===id){id=null;back()}});
  el.addEventListener('click',e=>{if(e.detail===0&&!el.dataset.off)onTap&&onTap()});
}
async function flyTo(el,x,y,k,ms=280){const b=el.firstElementChild,[a,c]=mid(el);el.classList.add('held');b.style.transition=`transform ${ms}ms cubic-bezier(.3,1.1,.5,1)`;b.style.transform=`translate(${x-a}px,${y-c}px) scale(${k})`;await wait(ms)}

// The helping hand, shown only when a hint asks for it.
function hand(from,to){
  $('#hand')?.remove();const h=document.createElement('div');h.id='hand';
  h.innerHTML='<svg viewBox="0 0 100 120"><path d="M36 60V18a11 11 0 0 1 22 0v32l22 5c9 2 13 9 12 18l-4 24c-2 11-9 17-20 17H50c-8 0-13-3-18-10L12 78c-5-8 5-17 13-11z" fill="#a5673f" transform="translate(0 5)"/><path d="M36 60V18a11 11 0 0 1 22 0v32l22 5c9 2 13 9 12 18l-4 24c-2 11-9 17-20 17H50c-8 0-13-3-18-10L12 78c-5-8 5-17 13-11z" fill="#fff6e4"/><path d="M58 52v16M70 56v13" stroke="#e2c9a0" stroke-width="5" stroke-linecap="round"/><rect x="38" y="11" width="18" height="15" rx="8" fill="#f8aebf"/></svg>';
  document.body.append(h);const w=h.offsetWidth*.46,at=(p,s)=>({transform:`translate(${p[0]-w}px,${p[1]-8}px) scale(${s})`});
  to=to||from;const a=h.animate([{...at(from,1),opacity:0},{...at(from,1),opacity:1,offset:.15},{...at(from,.82),offset:.3},{...at(to,.82),offset:.75},{...at(to,1),opacity:1,offset:.88},{...at(to,1),opacity:0}],{duration:to===from?1500:2300,iterations:2,easing:'ease-in-out'});
  a.onfinish=()=>h.remove();
}

