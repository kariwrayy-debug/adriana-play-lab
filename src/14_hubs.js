/* =====================================================================
   Theme Picker Hubs: Tap any station in the Playroom -> pick a theme!
   Big, joyful, zero-reading picture cards designed for 4-year-old fingers.
   ===================================================================== */
const deep=(c,k)=>'#'+hx(c).map(v=>Math.round(255*(v/255)**(1+k)).toString(16).padStart(2,'0')).join(''); // same hue, richer
function hubScreen(title,bg,cards,promptText=''){
  clear();
  document.body.style.background=bg;
  app.className='hub';
  const cols=cards.length<=3?cards.length:cards.length===4?2:3;
  app.innerHTML=`
    <header>
      <button class="ico homeb" aria-label="Home">${ICON.home}</button>
      <div class="mid"><h1 class="signboard">${lettering(title,{paint:['#ef5b4c','#f3a62f','#2aa9a6','#ec5a8a','#7f62c0','#5cb35f']})}</h1></div>
      <button class="ico pip" aria-label="Hear it again">${pip()}</button>
      ${soundBtn()}
    </header>
    <div class="hub-grid ${cards.length<=3?'few':''}" style="--hcols:${cols}">
      ${cards.map((c,i)=>`
        <button class="hub-card chunk popin" data-i="${i}" style="background:${c.bg};--edge:${deep(c.bg,1.35)};animation-delay:${i*55}ms" aria-label="${c.label}">
          <svg class="hub-hill" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14Q26-6 54 9T100 6V40H0z" fill="${deep(c.bg,.35)}"/><path d="M0 26Q30 12 62 22T100 20V40H0z" fill="${deep(c.bg,.7)}"/></svg>
          <div class="hub-art">${c.art}</div>
          <b class="hub-label">${c.label}</b>
        </button>`).join('')}
    </div>`;
  wireTop();
  tap($('.homeb'),()=>{fx.pop();home()});
  $$('.hub-card').forEach(el=>tap(el,()=>{
    fx.pop();
    const card=cards[+el.dataset.i];
    setTimeout(()=>card.go(),110);
  }));
  if(promptText){S.prompt=promptText;}
}

/* Helper to launch Shape Pictures filtered to a chosen theme */
let shapeThemeFilter=null;
function shapesThemed(themeKey,pool){
  shapeThemeFilter={key:themeKey,pool};
  shapeLv=-1;
  shapeBag=shuffle([...pool]);
  shapes();
}

/* Helper to launch Math Blocks focused on a chosen mode */
function mathModeLaunch(lv){
  D.math.lv=lv;D.math.top=Math.max(D.math.top,lv);D.math.st=0;save();
  S.intro=null;
  math();
}

/* Helper to launch Science Mix focused on a chosen experiment lab */
function scienceLabLaunch(lv){
  D.science.lv=lv;D.science.top=Math.max(D.science.top,lv);D.science.st=0;save();
  labLv=0;labBag=[];S.intro=null;
  science();
}

/* Helper to launch Pattern Parade focused on a chosen theme/level */
function patternLaunch(lv){
  D.patterns.lv=lv;D.patterns.top=Math.max(D.patterns.top,lv);D.patterns.st=0;save();
  S.intro=null;
  patterns();
}

/* Helper to launch Color-by-Number on a specific canvas */
function paintCanvasLaunch(picId){
  const idx=PAINT_PICS.findIndex(p=>p.id===picId);
  paintNextIdx=idx>=0?idx:0;
  paint();
}

/* Helper to launch Code the Path on a chosen quest level */
function codeQuestLaunch(lv){
  D.code.lv=lv;D.code.top=Math.max(D.code.top,lv);D.code.st=0;save();
  S.intro=null;
  code();
}

// Chunky hand-made characters for the cards, centred on cx with their feet on y
const bigType=(s,cx,y,k,c)=>{const L=letters(s,{k,paint:c,wob:false});return `<g transform="translate(${cx-L.w/2} ${y-70*k})">${L.g}</g>`};
const jigFrame=id=>svg('-16 -16 332 336',flat(rr(-14,-6,328,326,34),'#a5673f')+flat(rr(-14,-14,328,326,34),'#fff6e4')+inside(rr(0,0,300,298,22),JIGSAW_SCENES.find(s=>s.id===id).art)+line('M150 0V100C174 92 174 132 150 124V298M0 150H84C76 126 118 126 110 150H190C182 174 224 174 216 150H300','#fffaf0',5,'opacity=".85"'));
const PAINT_CARD={axolotl:'#a9dff0',rocket:'#cdbdf2',castle:'#a9dff0',butterfly:'#cfe9b8',unicorn:'#ffc9b0',princess:'#9fdcd2'};
const HUBS={
  build(){
    hubScreen('Build & Go','#fff4df',[
      {label:'Space Mission',bg:'#262d73',ink:'#fff',
        art:svg('0 0 220 180',`${starP(26,34,.5)}${starP(196,140,.4)}${starP(34,140,.32)}<g transform="translate(132 10) scale(.48)">${planetArt('Saturn')}</g><g transform="translate(30 22) rotate(-12 46 60) scale(.52)"><path class="flame" d="M124 254Q150 326 176 254z" fill="#f59a3c"/>${artOf(SHIPS[0])}${smile(150,132,.8)}</g>`),
        go:()=>rocket()},
      {label:'Axolotl Pond',bg:'#8fd6e6',
        art:svg('0 0 300 280',`<g transform="translate(0 0)">${heroArt('axolotl')}</g>`),
        go:()=>shapesThemed('pond',['axolotl','fish','whale','turtle','mermaid','swan'])},
      {label:'Princess Kingdom',bg:'#ffd98a',
        art:svg('0 0 300 280',heroArt('castle')),
        go:()=>shapesThemed('kingdom',['princess','castle','carriage','unicorn','dragon'])},
      {label:'Animals & Sky',bg:'#b5e0a0',
        art:svg('0 0 300 280',heroArt('butterfly')),
        go:()=>shapesThemed('animals',['cat','elephant','butterfly','airplane','boat'])}
    ],'Pick an adventure to build!');
  },

  paint(){
    hubScreen('Paint Studio','#ffeaf4',PAINT_PICS.map(p=>({
      label:p.say[0].toUpperCase()+p.say.slice(1),
      bg:PAINT_CARD[p.id]||'#ffe08a',
      art:svg('0 0 300 300',p.parts.map(pt=>`<path d="${pt.d}" fill="${p.palette[pt.c][0]}" stroke="#5b3f74" stroke-width="4.5" stroke-linejoin="round"/>`).join('')+p.face+(p.done||'')),
      go:()=>paintCanvasLaunch(p.id)
    })),'Pick a picture to paint!');
  },

  trace(){
    hubScreen('Tracing Studio','#eef7ff',[
      {label:'Numbers',bg:'#fff0c4',
        art:svg('0 0 200 180',bigType('1',44,146,1.35,'#ec5a8a')+bigType('2',100,140,1.6,'#f3a62f')+bigType('3',160,146,1.35,'#2aa9a6')),
        go:()=>trace('numbers')},
      {label:'Letters',bg:'#cfe9b8',
        art:svg('0 0 200 180',bigType('A',42,146,1.35,'#7f62c0')+bigType('B',102,140,1.6,'#ec5a8a')+bigType('C',162,146,1.35,'#5cb35f')),
        go:()=>trace('letters')},
      {label:'Shapes & Friends',bg:'#8fd6e6',
        art:svg('0 0 300 280',`<g transform="translate(0 0)">${heroArt('axolotl')}</g>`),
        go:()=>trace('shapes')}
    ],'Pick what you want to trace!');
  },

  jigsaw(){
    const pieces=[4,6,9,12][D.jigsaw.lv-1]||4;
    hubScreen(`Jigsaw Puzzles · ${pieces} pcs`,'#e8f4ff',[
      {label:'Animal Friends',bg:'#f8aac6',
        art:jigFrame('axolotl'),
        go:()=>jigsawStart('animals')},
      {label:'Space Adventures',bg:'#232973',ink:'#fff',
        art:jigFrame('moon'),
        go:()=>jigsawStart('space')},
      {label:'Princess Kingdom',bg:'#ffd98a',
        art:jigFrame('castle'),
        go:()=>jigsawStart('kingdom')}
    ],'Pick a puzzle theme!');
  },

  trail(){
    hubScreen('Trails & Bridges','#e8f7e4',[
      {label:'Unicorn Trail',bg:'#f8aac6',
        art:svg('0 0 220 180',`<g transform="translate(10 26) scale(1.25)">${TILE.unicorn}</g>${line('M144 100h48m-17-17l18 17-18 17','#fffaf0',14)}`),
        go:()=>codeQuestLaunch(1)},
      {label:'River Bridge',bg:'#ffd98a',
        art:svg('0 0 240 190',`${form(oval(120,158,108,24),'#4aa8e8',0,-6)}${form(rr(50,122,20,44,6),'#9a97ad',-3,0)}${form(rr(170,122,20,44,6),'#9a97ad',-3,0)}${line('M32 112L62 70L92 112M148 112L178 70L208 112','#ef5b4c',11)}<g transform="translate(70 12) scale(1.02)">${TILE.elephant}</g>${flat(rr(14,114,212,20,8),'#a5673f')}${flat(rr(14,109,212,19,8),'#d99c64')}`),
        go:()=>bridge()},
      {label:'Ladybug Garden',bg:'#9fdcd2',
        art:svg('0 0 220 180',`<g transform="translate(16 26) scale(1.25)">${TILE.flower}</g><g transform="translate(150 112) rotate(-24) scale(1.25)">${ladybugArt}</g>`),
        go:()=>codeQuestLaunch(7)}
    ],'Pick a trail adventure!');
  },

  math(){
    hubScreen('Math Meadow','#fff3cf',[
      {label:'Add Together',bg:'#ffd667',
        art:svg('0 0 240 180',`<g transform="translate(30 172) scale(1)">${tower(2)}</g>${line('M104 122H132M118 108V136','#d9603f',11)}<g transform="translate(166 172) scale(1)">${tower(3)}</g>`),
        go:()=>mathModeLaunch(1)},
      {label:'Pop Away',bg:'#f9b7a4',
        art:svg('0 0 240 180',`<g transform="translate(36 172) scale(.92)">${tower(4,{gone:1})}</g>${line('M106 122H134','#d9483a',12)}<g transform="translate(166 172) scale(1)">${tower(1)}</g>`),
        go:()=>mathModeLaunch(2)},
      {label:'Hidden Number',bg:'#cdbdf2',
        art:svg('0 0 240 180',`<g transform="translate(26 172) scale(1)">${tower(2)}</g>${line('M96 122H122M109 109V135','#7f62c0',10)}${form(rr(138,62,82,88,20),'#a98ce6',-5,-7)}<text x="177" y="124" font-size="60" fill="#fff6e4">?</text>`),
        go:()=>mathModeLaunch(5)},
      {label:'Tens & Ones',bg:'#8fd6e6',
        art:svg('0 0 200 180',`<g transform="translate(46 172) scale(1.28)">${placeTower(23).svg}</g>`),
        go:()=>mathModeLaunch(10)}
    ],'Pick your math play!');
  },

  science(){
    hubScreen('Potion Lab','#dff7f1',[
      {label:'Mix Basics',bg:'#a98ce6',
        art:svg('0 0 220 180',`<g transform="translate(10 42) scale(1.0)">${TILE.fire}</g>${line('M100 92H122M111 81V103','#fff6e4',9)}<g transform="translate(118 42) scale(1.0)">${TILE.water}</g>`),
        go:()=>scienceLabLaunch(1)},
      {label:'Weather & Rainbows',bg:'#a9dff0',
        art:svg('0 0 200 180',`<g transform="translate(26 16) scale(1.5)">${TILE.rainbow}</g>`),
        go:()=>scienceLabLaunch(2)},
      {label:'Magic Garden',bg:'#ffe08a',
        art:svg('0 0 200 180',`<g transform="translate(28 16) scale(1.45)">${TILE.flower}</g>`),
        go:()=>scienceLabLaunch(3)},
      {label:'Lava & Castles',bg:'#f9b7a4',
        art:svg('0 0 200 180',`<g transform="translate(28 16) scale(1.45)">${TILE.volcano}</g>`),
        go:()=>scienceLabLaunch(4)}
    ],'Pick a potion lab!');
  },

  patterns(){
    hubScreen('Pattern Parade','#ffeaf3',[
      {label:'Axolotl & Ocean',bg:'#8fd6e6',
        art:svg('0 0 240 160',`<g transform="translate(4 28) scale(1.05)">${TILE.axolotl}</g><g transform="translate(122 28) scale(1.05)">${TILE.fish}</g>`),
        go:()=>patternLaunch(1)},
      {label:'Princess Dress-Up',bg:'#ffe08a',
        art:svg('0 0 240 160',`<g transform="translate(14 14) scale(.92)">${lady(0,0,0)}</g><g transform="translate(124 14) scale(.92)">${lady(1,1,1)}</g>`),
        go:()=>patternLaunch(4)},
      {label:'Magic Patterns',bg:'#b7a0e8',
        art:svg('0 0 240 160',`<g transform="translate(10 26) scale(1.05)">${TILE.unicorn}</g><g transform="translate(124 26) scale(1.05)">${TILE.crown}</g>`),
        go:()=>patternLaunch(3)},
      {label:'Jewels & Numbers',bg:'#b5e0a0',
        art:svg('0 0 240 160',`<g transform="translate(16 32) scale(.95)">${gem('#ec5a8a')}</g>${bigType('5',180,122,1.25,'#7f62c0')}`),
        go:()=>patternLaunch(6)}
    ],'Pick a parade theme!');
  }
};

function openHub(id){
  if(HUBS[id]){setScene(id);HUBS[id]()}
  else if(id==='book')book();
  else if(GAMES[id])GAMES[id].run();
}
