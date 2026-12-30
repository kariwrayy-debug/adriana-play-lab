/* =====================================================================
   Progress: saved on this device
   ===================================================================== */
const KID='Adriana';
const BLANK={lv:1,top:1,st:0,n:0,ok:0,hints:0,miss:{}};
const D=store.get('save',{});
const IDS=['math','science','shapes','patterns','rocket','code','bridge','paint','trace','jigsaw'];
for(const g of IDS)D[g]=Object.assign({},BLANK,{miss:{}},D[g]);
D.book=Object.assign({science:[],planets:[],shapes:[],jigsaw:[]},D.book);
const save=()=>store.set('save',D);
const found=(tab,n)=>{if(!D.book[tab].includes(n)){D.book[tab].push(n);save();return true}return false};

/* Words come out of a shuffled bag, so nothing repeats until every line has been used */
const BAGS={
 yes:['You worked that out!','That took real thinking!','You looked so carefully!','Your brain is growing!','What a clever plan!','You did it all by yourself!','Fantastic focus!','You really thought about that one!','Bingo! You cracked it!','Yes! That is exactly right!','Look at you go!','You make tricky things look easy!','High five!','That was super sharp thinking!','Ta-da! You solved it!','Nicely done, problem solver!','Whoa, you are on a roll!','You did not rush. Smart!','Excellent work, engineer!','You should feel proud of that!',`Way to go, ${KID}!`,`${KID}, that was brilliant thinking!`,`I knew you could work it out, ${KID}!`,'Wonderful! What will you solve next?','Yippee! Another one done!','Marvelous! You used your eyes and your brain!'],
 kept:['You kept trying, and you got it!','You did not give up! That is how scientists learn.','Mistakes help us learn, and you learned it!','You tried a new way, and it worked!','That was a tricky one, and you stuck with it!','You fixed it! That is what engineers do.','Good thinking again! You found it!',`${KID}, you are so determined!`,'First try, second try, hooray!'],
 no:['Not that one. Try again!','Hmm, not quite. Have another go!','Good try! Something else fits better.','Almost! Look again.','Not yet! What else could it be?','Oops! Try a different one.','So close! Keep thinking.','That is not it, but you can do this!','Nice idea! Try another.'],
 up:['Level up! You are ready for something trickier!','Woo hoo! A brand new level!','You finished the whole level! Amazing work!',`${KID} moves up a level! Hooray!`,'All the stars! Time for a bigger challenge!','You practised, and now you are even stronger! Next level!','Wow! You unlocked a new level!'],
 sci:['Scientists would be proud of you!','What a discovery!','Real scientists test their ideas, just like you!','Your experiment worked!','You found out something new!'],
 build:['That is a masterpiece!','You are a super builder!','Every piece is in the right place!','Look what you made!','It came to life!'],
 code:['Your code works!','You told it exactly what to do!','What a great programmer!','You planned every step!','No bugs! Your program ran perfectly!'],
 bridge:['Your bridge is strong!','It held! Great engineering!','Safe and sound on the other side!','You designed that so well!','Solid as a rock!']
};
const bags={};
function bag(k){let b=bags[k]||(bags[k]={left:[],last:''});if(!b.left.length){b.left=shuffle(BAGS[k]);if(b.left[0]===b.last)b.left.push(b.left.shift())}return b.last=b.left.shift()}

/* Celebrations: seven looks and five tunes, also dealt from a bag */
BAGS.party=['confetti','stars','balloons','butterflies','hearts','fireworks','jewels'];BAGS.tune=[0,1,2,3,4];
const TUNES=[[523,659,784,1047],[784,659,784,1047,1319],[392,523,659,523,784],[523,587,659,784,880,1047],[659,784,988,784,1319]];
function cheer(big){
  const T=TUNES[bag('tune')];if(big)fx.fanfare();else T.forEach((f,i)=>{tone(f,f,i*.1,.5,.24,'triangle');tone(f*2,f*2,i*.1,.3,.06)});
  const go=k=>{const n=(a)=>Math.ceil(a*(calm?.2:big?1.7:1)*Math.min(1,Math.max(.5,W*H/7e5))), // fewer pieces on small screens
   x=()=>rnd(W*.05,W*.95);
    if(k==='confetti')for(let i=0;i<n(75);i++){const L=i%2;add({t:'conf',x:L?W*.06:W*.94,y:H*.62,vx:(L?1:-1)*rnd(60,W*.62),vy:rnd(-740,-260),r:rnd(6,11),vr:rnd(-6,6),life:rnd(2.2,3.8),c:pick(CONF)})}
    if(k==='stars')for(let i=0;i<n(9);i++)add({t:'star',x:x(),y:rnd(-H*.4,-20),vx:rnd(-60,60),r:rnd(18,32)*(W>700?1.4:1),vr:rnd(-2,2),life:rnd(3,4.2),c:pick(['#f9bd3a','#ffd95a','#f8a3c0'])});
    if(k==='balloons')for(let i=0;i<n(12);i++)add({t:'balloon',x:x(),y:H+rnd(20,85),vy:rnd(-330,-190),r:rnd(24,40),life:5,c:pick(CONF)});
    if(k==='butterflies')for(let i=0;i<n(12);i++)add({t:'fly',x:rnd(-10,W*.3),y:rnd(H*.3,H*.95),vx:rnd(120,260),vy:rnd(-160,-50),r:rnd(16,28),life:4,c:pick(['#f585ae','#7f62c0','#2aa9a6','#f58a3c'])});
    if(k==='hearts')for(let i=0;i<n(22);i++)add({t:'heart',x:x(),y:H+rnd(0,80),vy:rnd(-420,-200),r:rnd(14,28),life:rnd(2.6,4),c:pick(['#ec5a8a','#f8a3c0','#ef5b4c','#c06cf0'])});
    if(k==='jewels')for(let i=0;i<n(24);i++)add({t:'jewel',x:x(),y:rnd(-H*.6,-20),vy:rnd(60,160),r:rnd(13,24),vr:rnd(-2,2),life:4,c:pick(['#ec5a8a','#3f93d8','#7f62c0','#2aa9a6','#f9bd3a'])});
    if(k==='fireworks')for(let b=0;b<(big?7:4);b++)setTimeout(()=>{const X=rnd(W*.15,W*.85),Y=rnd(H*.12,H*.5),c=pick(CONF);tone(rnd(200,300),60,0,.3,.14);for(let i=0;i<(calm?6:22);i++){const a=i/22*6.28;add({t:'spark',x:X,y:Y,vx:Math.cos(a)*rnd(120,230),vy:Math.sin(a)*rnd(120,230),r:rnd(9,20),life:rnd(.7,1.2),c:i%3?c:'#ffdf85'})}},b*330);
  };
  go(bag('party'));if(big)go(bag('party'));
  $('#pipjump')?.remove();const d=document.createElement('div');d.id='pipjump';d.style[pick(['left','right'])]='2%';d.innerHTML=pip(true);document.body.append(d);setTimeout(()=>d.remove(),2600);
}

/* =====================================================================
   Frame, hint button, levels
   ===================================================================== */
let onSize=()=>{};addEventListener('resize',()=>{size();onSize()});
const soundBtn=()=>`<button class="ico mute" aria-label="${S.muted?'Turn sound on':'Turn sound off'}">${ICON.sound(S.muted)}</button>`;
function wireTop(){
  tap($('.mute'),()=>{S.muted=!S.muted;store.set('muted',S.muted);if(S.muted)hush();if(master)master.gain.value=S.muted?0:.55;const b=$('.mute');b.innerHTML=ICON.sound(S.muted);b.setAttribute('aria-label',S.muted?'Turn sound on':'Turn sound off');fx.pop()});
  $$('.pip').forEach(b=>tap(b,()=>{fx.pop();say(S.prompt)}));
}
function clear(){S.scene++;S.hint=null;S.hintN=0;hush();onSize=()=>{};$('#pipjump')?.remove();$('#hand')?.remove();$$('.big,.over').forEach(e=>e.remove());P=P.filter(p=>!['bub','smoke'].includes(p.t))}
const stars=(g,n=D[g].st)=>Array.from({length:GAMES[g].per},(_,i)=>starSvg(i<n)).join('');
// Hints only ever come from this button. The first press is a nudge; more presses help more.
function frame(g,main,css=''){
  clear();const G=GAMES[g];document.body.style.background=G.bg;setScene(g);app.className=g;
  app.innerHTML=`<header><button class="ico homeb" aria-label="Home">${ICON.home}</button><button class="lvl" aria-label="Level ${D[g].lv}"><b>${D[g].lv}</b><i>${stars(g)}</i></button><div class="mid"></div><button class="ico hint" aria-label="Hint">${ICON.hint}</button><button class="ico pip" aria-label="Hear it again">${pip()}</button>${soundBtn()}</header><main style="${css}">${main}</main>`;
  $$('header .on').forEach(e=>e.classList.remove('on'));
  wireTop();tap($('.homeb'),()=>{fx.pop();home()});tap($('.lvl'),()=>{fx.pop();levelMap(g)});
  tap($('.hint'),()=>{if(!S.hint){fx.pop();return}fx.sparkle();D[g].hints++;save();S.hint(++S.hintN)});
}
function levelMap(g){
  hush();const o=document.createElement('div');o.className='over';const G=GAMES[g];
  o.innerHTML=`<button class="ico" aria-label="Close">${ICON.close}</button><div class="lvls">${Array.from({length:G.max},(_,i)=>{const open=i<D[g].top;return `<button class="${open?'':'lock'} ${i+1===D[g].lv?'now':''}" data-l="${i+1}" aria-label="Level ${i+1}${open?'':', locked'}">${open?(g==='rocket'?svg('0 0 160 160',planetArt(TRIP[i])):i+1):ICON.lock}</button>`}).join('')}</div>`;
  document.body.append(o);tap($('.ico',o),()=>{fx.pop();o.remove()});
  $$('.lvls button',o).forEach(b=>tap(b,()=>{const l=+b.dataset.l;if(l>D[g].top){fx.boop();say('That level is locked. Win more stars to open it!');return}fx.pop();if(l!==D[g].lv){D[g].lv=l;D[g].st=0;save()}S.intro=null;G.run()}));
}
// The first time a level opens, Pip says what is new about it.
function intro(g){const k=g+D[g].lv;if(S.intro===k)return '';S.intro=k;return GAMES[g].say[D[g].lv-1]+' '}
function nextBtn(fn,where=$('.tray')){where.className=where.classList.contains('tail')?'tail':'tray';where.removeAttribute('style');where.innerHTML=`<button class="next chunk" aria-label="Next">${ICON.next}</button>`;tap($('.next',where),()=>{fx.pop();fn()})}
/* Finishing a round. A star is earned unless it took three tries or more on a quick question,
   so lucky tapping does not open the next level. */
async function win(g,{miss=0,fact='',key='',next,extra='yes',pause=1700,where}){
  const d=D[g],G=GAMES[g];S.hint=null;d.n++;if(!miss&&!S.hintN)d.ok++;else if(key)d.miss[key]=(d.miss[key]||0)+1;
  const earned=miss<2||G.per<5;let up=false,from=d.lv;
  if(earned&&++d.st>=G.per){up=true;$('.lvl i').innerHTML=stars(g,G.per);d.st=0;if(d.lv<G.max){d.lv++;d.top=Math.max(d.top,d.lv)}}else $('.lvl i').innerHTML=stars(g);
  $$('header .on').slice(0,-1).forEach(e=>e.classList.remove('on'));save();cheer(up);
  const line=miss?bag('kept'):bag(extra!=='yes'&&Math.random()<.5?extra:'yes');
  S.prompt=fact||line;say(`${fact} ${line}${earned?'':' Let us try one more like that.'}`);
  await wait(pause);nextBtn(up?()=>levelUp(g,from,next):next,where||$('.tray'));
}
function levelUp(g,from,next){
  const max=from>=GAMES[g].max;clear();setScene('levelup');app.className='lu';
  app.innerHTML=`<header><button class="ico homeb" aria-label="Home">${ICON.home}</button><div class="mid"></div><button class="ico pip" aria-label="Hear it again">${pip()}</button>${soundBtn()}</header><div class="up"><div class="badge">${svg('0 0 40 40',flat(STAR,'#d98a1e','transform="translate(0 2)"')+flat(STAR,'#fcc441'))}<b>${max?svg('0 0 100 100',TILE.crown):from+1}</b></div><div class="tray"></div></div>`;
  wireTop();tap($('.homeb'),()=>{fx.pop();home()});cheer(true);
  S.prompt=max?`${KID}, you finished every level of this game! You are a champion! Keep playing for fun, or try another game!`:bag('up');say(S.prompt);
  nextBtn(next,$('.up .tray'));
}
const oops=(el,words)=>{fx.boop();if(el){el.classList.remove('no');void el.offsetWidth;el.classList.add('no');setTimeout(()=>el.classList.remove('no'),500)}say(words||bag('no'))};
const look=els=>[].concat(els).forEach(e=>{if(!e)return;e.classList.remove('look');void e.getBoundingClientRect();e.classList.add('look');setTimeout(()=>e.classList.remove('look'),3300)});
const strike=()=>{const w=$$('.ans').filter(b=>b.dataset.ok!=='1'&&!b.dataset.off);if(w.length<2)return false;const b=pick(w);b.dataset.off=1;b.classList.add('off');return true};
const narrow=()=>innerWidth<=620&&innerHeight>innerWidth, wide=()=>innerWidth>innerHeight&&innerHeight<=560;
