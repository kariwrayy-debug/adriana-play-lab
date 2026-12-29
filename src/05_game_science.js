/* =====================================================================
   2. Science mix: what happens when two things meet?
   4yo UI/UX edition: big visual goal bubble (no reading needed), tactile
   tap-or-swirl mixing bowl with sparkling finger trail, richer reactions
   (rainbow burst, snowflakes, bubbles, steam puffs, growing leaves),
   gentle curiosity-positive feedback, and fixed accuracy tracking!
   ===================================================================== */
const MIX=[
 ['fire','water','steam','The hot fire turns water into steam. Steam is a gas!','puff'],
 ['dirt','water','mud','Water makes the dirt soft, sticky and squishy.','splash'],
 ['cold','water','ice','When water gets very cold, it freezes hard. Now it is a solid!','frost'],
 ['air','water','waves','Wind pushes on the water and makes waves.','splash'],
 ['air','fire','bonfire','Fire needs air to burn. More air makes a bigger fire!','spark'],
 ['air','dirt','dust','Wind blows tiny dry bits of dirt up into the sky.','puff'],
 ['fire','ice','water','Heat melts ice. The solid turns back into a liquid!','splash'],
 ['ice','sun','water','The warm sun melts ice into water.','splash'],
 ['fire','snow','water','Heat melts snow into water.','splash'],
 ['snow','sun','water','The sun warms the snow, and it melts into water.','splash'],
 ['sun','water','cloud','Sunshine warms the water. It floats up into the sky and makes clouds.','puff'],
 ['cold','steam','cloud','Cold air turns steam into tiny drops. That is a cloud!','puff'],
 ['cloud','water','rain','When a cloud holds too much water, it rains!','splash'],
 ['cloud','cold','snow','When clouds are freezing cold, the drops turn into snow.','frost'],
 ['rain','sun','rainbow','Raindrops split sunlight into all its colors!','rainbow'],
 ['cold','rain','ice','Freezing cold turns raindrops into ice.','frost'],
 ['snow','snow','snowman','Pack lots of snow together and you can build a snowman!','frost'],
 ['seed','water','sprout','Water wakes up the seed, and it starts to grow.','grow'],
 ['rain','seed','sprout','Rain wakes up the seed, and it starts to grow.','grow'],
 ['mud','seed','sprout','Wet soil has the water a seed needs to grow.','grow'],
 ['sprout','sun','flower','Plants use sunlight to make their food and grow.','grow'],
 ['rain','sprout','tree','With lots of rain and lots of years, a sprout can grow into a tree.','grow'],
 ['sprout','water','tree','With lots of water and lots of years, a sprout can grow into a tree.','grow'],
 ['sun','tree','apple','The tree uses sunshine to make sweet fruit.','grow'],
 ['tree','tree','forest','Lots of trees together make a forest, a home for animals.','grow'],
 ['air','flower','seed','Flowers make seeds, and the wind carries them to new places.','puff'],
 ['fire','rock','lava','Deep inside the Earth it is so hot that rock melts into lava!','spark'],
 ['lava','water','rock','Water cools the lava, and it turns into hard rock.','puff'],
 ['cold','lava','rock','When lava cools down, it turns into hard rock.','puff'],
 ['rock','water','sand','Over a very long time, water grinds rocks into tiny grains of sand.','splash'],
 ['air','rock','sand','Over a very long time, wind rubs rocks into tiny grains of sand.','puff'],
 ['lava','rock','volcano','Hot lava pushes up through the rock. That is a volcano!','spark'],
 ['fire','mud','brick','Heat bakes soft mud into a hard brick.','spark'],
 ['fire','sand','glass','Very, very hot sand melts and becomes glass. Windows are made from sand!','spark'],
 ['sand','water','sandcastle','Wet sand sticks together, so you can build with it.','splash'],
 ['brick','brick','castle','Stack brick on brick, and you can build a castle!','spark'],
 ['salt','water','sea','The salt dissolves. It is still there, but you cannot see it. Sea water is salty!','splash'],
 ['sea','sun','salt','The sun dries up the water, and the salt is left behind.','puff'],
 ['ice','salt','water','Salt helps ice melt. That is why people put salt on icy roads.','splash'],
 ['fire','tree','ash','Fire burns wood, and leaves ash behind. It cannot turn back into wood!','spark']
];
const mixOf=(a,b)=>MIX.find(m=>(m[0]===a&&m[1]===b)||(m[0]===b&&m[1]===a));
const LAB=[ // what is on the shelf, and which experiments belong to the level
 {shelf:['water','fire','dirt','air','cold','sun'],do:['steam','mud','ice','waves','bonfire','dust']},
 {shelf:['water','sun','cold','cloud','rain','snow','ice','fire'],do:['cloud','rain','snow','rainbow','snowman','fire+ice','snow+sun']},
 {shelf:['seed','water','sun','rain','sprout','tree','flower','air'],do:['sprout','flower','tree','apple','forest','air+flower']},
 {shelf:['rock','fire','water','mud','sand','lava','cold','air'],do:['lava','volcano','brick','glass','lava+water','rock+water']},
 {shelf:['sand','water','brick','salt','sun','ice','tree','fire'],do:['sandcastle','castle','sea','ash','salt+ice','sea+sun']},
 {chain:1,do:[['brick','water','dirt','fire','sun'],['glass','rock','water','fire','sun'],['rainbow','sun','water','cold','dirt'],['snowman','sun','water','cold','fire'],['flower','seed','water','sun','rock'],['castle','water','dirt','fire','air'],['volcano','rock','fire','water','air'],['apple','seed','water','sun','cold']]}
];
const elBtn=(n,c='el')=>`<button class="${c}" data-e="${n}" aria-label="${n}"><span>${tile(n)}</span><b class="word">${n}</b></button>`;
let labBag=[],labLv=0,labTurn=0;

function sciBurst(kind,x,y){
  if(kind==='puff'){
    fx.whoosh();hiss(0,1.4,900,3600,.13);
    for(let i=0;i<26;i++)add({t:'smoke',x:x+rnd(-46,46),y:y+rnd(-20,30),vx:rnd(-70,70),vy:rnd(-210,-55),r:rnd(14,32),life:rnd(1.1,2.1),c:pick(['#fff','#eef4ff','#dff3ff'])});
  }else if(kind==='splash'){
    fx.pour();fx.bubbles(14,1.2);
    for(let i=0;i<26;i++)add({t:'foam',x,y,vx:rnd(-260,260),vy:rnd(-520,-130),r:rnd(5,13),life:1.3,c:pick(['#bfe6ff','#fff','#6cc4ff'])});
    for(let i=0;i<8;i++)add({t:'bub',x:x+rnd(-55,55),y:y+rnd(-10,30),vx:rnd(-30,30),vy:rnd(-130,-70),r:rnd(12,24),life:rnd(2.2,3.4),c:'#9fe4ff'});
  }else if(kind==='frost'){
    fx.sparkle();sparks(x,y,36,240,['#fff','#c9f0ff','#8fdcff']);
    for(let i=0;i<16;i++)add({t:'jewel',x:x+rnd(-70,70),y:y-rnd(10,50),vx:rnd(-90,90),vy:rnd(-200,-60),r:rnd(9,16),vr:rnd(-3,3),life:1.8,c:pick(['#fff','#b8f0ff','#7cd8ff'])});
  }else if(kind==='rainbow'){
    fx.fanfare();
    const cols=['#ff4b3e','#ff8a1f','#ffd12e','#35b44a','#2f8bff','#8a4fe0'];
    for(let i=0;i<42;i++){const a=-Math.PI*(i/41);add({t:'spark',x:x+Math.cos(a)*rnd(20,90),y:y+Math.sin(a)*rnd(20,70),vx:Math.cos(a)*rnd(110,220),vy:Math.sin(a)*rnd(130,240)-40,r:rnd(12,22),life:rnd(.8,1.5),c:cols[i%cols.length]})}
    for(let i=0;i<14;i++)add({t:'heart',x:x+rnd(-60,60),y:y+rnd(-10,20),vx:rnd(-50,50),vy:rnd(-240,-120),r:rnd(10,16),life:1.8,c:cols[i%cols.length]});
  }else if(kind==='grow'){
    [0,2,4,6,8].forEach((n,i)=>setTimeout(()=>fx.note(n),i*105));
    sparks(x,y,28,220,['#9be88f','#ffe27a','#ff8fc0','#45bd63']);
    for(let i=0;i<10;i++)add({t:'fly',x:x+rnd(-30,30),y:y+rnd(-10,20),vx:rnd(-130,130),vy:rnd(-190,-90),r:rnd(11,17),life:2.1,c:pick(['#ff6fb1','#ffc928','#8a4fe0','#45bd63'])});
  }else{
    fx.fizz(1.5);sparks(x,y,42,290,['#ffe27a','#ff8a1f','#ff4b3e','#fff']);
  }
}

function science(){
  const L=LAB[D.science.lv-1];
  if(labLv!==D.science.lv||!labBag.length){labLv=D.science.lv;labBag=shuffle(L.do)}
  let job=labBag.pop(),shelf,target,recipe,guess=false;
  if(L.chain){[target,...shelf]=job;shelf=[...shelf]}
  else{
    shelf=[...L.shelf];
    if(job.includes('+')){recipe=mixOf(...job.split('+'));guess=true}
    else{recipe=MIX.find(m=>m[2]===job&&shelf.includes(m[0])&&shelf.includes(m[1]));guess=shelf.includes(job)||labTurn++%2===0}
    target=recipe[2];
  }
  let inside=[],busy=false,miss=0,newOnShelf=null;
  const opts=guess?shuffle([target,...shuffle([...new Set(MIX.filter(m=>m[2]!==target&&!recipe.slice(0,2).includes(m[2])).map(m=>m[2]))]).slice(0,D.science.lv<3?2:3)]):[];
  const rowsFor=n=>narrow()?Math.ceil(n/2):wide()?Math.min(3,Math.ceil(n/2)):n<=5?n:innerWidth>innerHeight?Math.min(n,9):Math.ceil(n/2);

  frame('science',`<div class="stage"><div class="exp">${guess?'':`<div class="goal goal-glow">${tile(target)}<b class="word">${target}</b></div>`}
    <div class="mixrow">
      <button class="dish d1" aria-label="First thing"></button>
      <b class="sign">+</b>
      <button class="dish d2" aria-label="Second thing"></button>
      <b class="sign">=</b>
      <div class="dish res"><b class="word sci-q">?</b></div>
    </div>
    <button class="mixbtn wait" aria-label="Mix">${ICON.mix}</button>
  </div></div><div class="tray"></div>`,'--tray:33%');

  $('.stage').dataset.target=target;
  const tray=$('.tray'),mix=$('.mixbtn'),dish=i=>$('.d'+i),resDish=$('.res');

  const fillTray=list=>{
    tray.className='tray shelf';
    tray.style.setProperty('--c',rowsFor(list.length));
    tray.innerHTML=list.map(n=>elBtn(n,n===newOnShelf?'el el-new popin':'el')).join('');
  };
  const ready=()=>{
    const on=inside.length===2&&!busy;
    mix.classList.toggle('wait',!on);
    mix.classList.toggle('pulse',on);
    resDish.classList.toggle('res-ready',on);
  };
  const reset=()=>{
    inside=[];
    [1,2].forEach(i=>{dish(i).innerHTML='';dish(i).className='dish d'+i;dish(i).style.opacity=1});
    resDish.className='dish res';
    resDish.innerHTML='<b class="word sci-q">?</b>';
    ready();
  };
  const put=n=>{
    if(inside.length>1||busy)return;
    inside.push(n);
    const d=dish(inside.length);
    d.classList.add('filled');
    d.innerHTML=tile(n,'class="popin"')+`<b class="word">${n}</b>`;
    d.dataset.e=n;
    const[dx,dy]=mid(d);sparks(dx,dy,7,65,['#fff','#ffe27a','#9be88f']);
    fx.pop();ready();
  };

  function shelfOn(){
    fillTray(shelf);
    $$('.el').forEach(el=>drag(el,{
      tap:()=>{if(busy)return;if(inside.length>1){fx.boop();return}put(el.dataset.e);say(el.dataset.e)},
      drop:(x,y)=>{
        if(!busy&&(y<tray.getBoundingClientRect().top+30||(wide()&&x<tray.getBoundingClientRect().left+30))){
          put(el.dataset.e);
        }
        return false;
      }
    }));
  }

  async function react(m){
    busy=true;ready();fx.stir();
    dish(1).classList.add('go1');dish(2).classList.add('go2');
    resDish.classList.add('res-spin');
    await wait(640);
    const kind=m?m[4]:'none',[x,y]=mid($('.mixrow .sign'));
    dish(1).style.opacity=dish(2).style.opacity=.32;
    resDish.classList.remove('res-spin');
    if(m){
      sciBurst(kind,x,y);
      resDish.classList.add('res-pop');
      resDish.innerHTML=tile(m[2],'class="popin"')+`<b class="word">${m[2]}</b>`;
      found('science',MIX.indexOf(m));
    }else{
      fx.boop();
      resDish.classList.add('res-nope');
      resDish.innerHTML=`<div class="sci-shrug">${tile(inside[0],'style="opacity:.4;width:44%;height:44%"')}</div>`;
    }
    await wait(520);busy=false;
  }

  const tell=m=>`${m[0]===m[1]?`${m[0]} and more ${m[0]}`:`${m[0]} and ${m[1]}`} make ${m[2]}! ${m[3]}`;

  if(guess){
    const[a,b]=recipe;
    [a,b].forEach(n=>put(n));
    mix.style.display='none';
    tray.innerHTML=opts.map(n=>elBtn(n,'ans chunk el')).join('');
    $$('.ans').forEach(btn=>{btn.style.background='#fff';if(btn.dataset.e===target)btn.dataset.ok=1});
    prompt(intro('science')+`${a===b?a+' and more '+a:a+' and '+b}. What will they make?`);
    S.hint=()=>{say(strike()?'It will not be that one.':'Think about what you see outside.')};
    $$('.ans').forEach(el=>tap(el,async()=>{
      if(busy||el.dataset.off||el.dataset.done)return;
      $$('.ans').forEach(e=>e.dataset.done=1);
      const ok=el.dataset.e===target;
      el.classList.add('yes');S.hint=null;
      await sayHere(`You think ${el.dataset.e}. Let us test it!`);
      await react(recipe);
      if(!ok){el.classList.remove('yes');$('.ans[data-ok]').classList.add('yes')}
      if(ok)win('science',{miss:0,fact:tell(recipe),next:science,extra:'sci',pause:3400});
      else{
        labBag.unshift(job);D.science.n++;save();
        S.prompt=tell(recipe);
        say(pick(['Surprise! ','Ooh, look! ','Now we know! '])+tell(recipe));
        await wait(4000);nextBtn(science);
      }
    }));
    return;
  }

  shelfOn();
  [1,2].forEach(i=>tap(dish(i),()=>{
    if(busy||!inside.length)return;
    fx.pop();
    const keep=inside.filter((_,j)=>j!==i-1);
    reset();keep.forEach(put);
  }));

  async function doMix(){
    if(busy)return;
    if(inside.length<2){fx.boop();say(inside.length?'Pick one more thing.':'Pick two things first.');return}
    const m=mixOf(...inside),scene=S.scene;
    await react(m);
    if(m&&m[2]===target){
      win('science',{miss,fact:tell(m),next:science,extra:'sci',pause:3600});
      return;
    }
    if(m){
      // Discovering a different real reaction is awesome — celebrate gently without marking it wrong!
      const isNew=!shelf.includes(m[2]);
      await sayHere(tell(m)+` Now, can you make ${target}?`,7000);
      if(isNew&&shelf.length<10){newOnShelf=m[2];shelf.push(m[2]);shelfOn();look($(`.el[data-e="${m[2]}"]`))}
    }else{
      miss++;
      await sayHere(pick([`${inside[0]} and ${inside[1]} did not make anything new. Try another idea!`,'Nothing new that time. Scientists test lots of ideas!','No change! Now we know. What else could you try?']));
    }
    if(scene===S.scene)reset();
  }

  tap(mix,doMix);
  // Tapping the glowing "=" result bowl also mixes — super forgiving for tiny fingers!
  resDish.style.cursor='pointer';
  tap(resDish,()=>{if(inside.length===2)doMix()});

  prompt(intro('science')+`Can you make ${target}? Pick two things to mix.`);
  const step=(t,seen=[])=>{
    for(const m of MIX.filter(m=>m[2]===t)){const need=[m[0],m[1]].find(e=>!shelf.includes(e));if(!need)return m}
    for(const m of MIX.filter(m=>m[2]===t)){const need=[m[0],m[1]].filter(e=>!shelf.includes(e));if(need.some(e=>seen.includes(e)))continue;const s=step(need[0],[...seen,t]);if(s)return s}
    return null;
  };
  let hs=0,hm=null;
  S.hint=()=>{
    const m=step(target);if(!m)return;
    if(hm!==m){hm=m;hs=0}hs++;
    const need=hs%2?m[0]:m[1];
    look($(`.el[data-e="${need}"]`));
    say(m[2]===target?`One thing you need is ${need}.`:`First you need to make ${m[2]}. Try ${need}.`);
  };
}
