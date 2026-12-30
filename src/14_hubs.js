/* =====================================================================
   Theme Picker Hubs: Tap any station in the Playroom -> pick a theme!
   Big, joyful, zero-reading picture cards designed for 4-year-old fingers.
   ===================================================================== */
function hubScreen(title,bg,cards,promptText=''){
  clear();
  document.body.style.background=bg;
  app.className='hub';
  const cols=cards.length<=3?cards.length:cards.length===4?2:3;
  app.innerHTML=`
    <header>
      <button class="ico homeb" aria-label="Home">${ICON.home}</button>
      <div class="mid"><h1>${title}</h1></div>
      <button class="ico pip" aria-label="Hear it again">${pip()}</button>
      ${soundBtn()}
    </header>
    <div class="hub-grid" style="--hcols:${cols}">
      ${cards.map((c,i)=>`
        <button class="hub-card chunk popin" data-i="${i}" style="background:${c.bg};animation-delay:${i*55}ms" aria-label="${c.label}">
          <div class="hub-art">${c.art}</div>
          <b class="hub-label" style="color:${c.ink||INK}">${c.label}</b>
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

const HUBS={
  build(){
    hubScreen('Build & Go','#fff4df',[
      {label:'Space Mission',bg:'#262d73',ink:'#fff',
        art:svg('0 0 220 180',`<circle cx="38" cy="40" r="4" fill="#ffe88a"/><circle cx="186" cy="140" r="3" fill="#fff"/><g transform="translate(132 10) scale(.48)">${planetArt('Saturn')}</g><g transform="translate(30 22) rotate(-12 46 60) scale(.52)"><path class="flame" d="M124 254Q150 326 176 254z" fill="#ff9d2e"/>${artOf(SHIPS[0])}</g>`),
        go:()=>rocket()},
      {label:'Axolotl Pond',bg:'#ffe4f1',
        art:svg('0 0 300 280',`<g transform="translate(0 0)">${artOf(PICS.axolotl)}</g>`),
        go:()=>shapesThemed('pond',['axolotl','fish','whale','turtle','mermaid','swan'])},
      {label:'Princess Kingdom',bg:'#f3e6ff',
        art:svg('0 0 300 280',artOf(PICS.castle)),
        go:()=>shapesThemed('kingdom',['princess','castle','carriage','unicorn','dragon'])},
      {label:'Animals & Sky',bg:'#dff6e8',
        art:svg('0 0 300 280',artOf(PICS.butterfly)),
        go:()=>shapesThemed('animals',['cat','elephant','butterfly','airplane','boat'])}
    ],'Pick an adventure to build!');
  },

  paint(){
    hubScreen('Paint Studio','#ffeaf4',PAINT_PICS.map(p=>({
      label:p.say[0].toUpperCase()+p.say.slice(1),
      bg:'#fff',
      art:svg('0 0 300 300',p.parts.map(pt=>`<path d="${pt.d}" fill="${p.palette[pt.c][0]}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`).join('')+p.face),
      go:()=>paintCanvasLaunch(p.id)
    })),'Pick a picture to paint!');
  },

  trace(){
    hubScreen('Tracing Studio','#eef7ff',[
      {label:'Numbers',bg:'#fff3cf',
        art:svg('0 0 200 180',`<text x="100" y="136" font-size="138" font-weight="900" fill="#ff9f1c" stroke="#fff" stroke-width="10" paint-order="stroke">3</text><circle cx="62" cy="48" r="10" fill="#ff4f8b"/><circle cx="144" cy="138" r="8" fill="#17b3c4"/>`),
        go:()=>trace('numbers')},
      {label:'Letters',bg:'#efe6ff',
        art:svg('0 0 200 180',`<text x="100" y="136" font-size="138" font-weight="900" fill="#8a4fe0" stroke="#fff" stroke-width="10" paint-order="stroke">A</text><circle cx="146" cy="48" r="9" fill="#ffc928"/>`),
        go:()=>trace('letters')},
      {label:'Shapes & Friends',bg:'#ffe6f2',
        art:svg('0 0 300 280',`<g transform="translate(0 0)">${artOf(PICS.axolotl)}</g>`),
        go:()=>trace('shapes')}
    ],'Pick what you want to trace!');
  },

  jigsaw(){
    clear();
    document.body.style.background='#e8f4ff';
    app.className='hub';
    const pieces=[4,6,9,12][D.jigsaw.lv-1]||4;
    app.innerHTML=`
      <header>
        <button class="ico homeb" aria-label="Home">${ICON.home}</button>
        <div class="mid"><h1>Animal Puzzles</h1></div>
        <button class="lvl" aria-label="Level ${D.jigsaw.lv}"><b>${D.jigsaw.lv}</b><i>${pieces}🧩</i></button>
        <button class="ico pip" aria-label="Hear it again">${pip()}</button>
        ${soundBtn()}
      </header>
      <div class="scroll"><div class="hub-grid jig-hub-grid">
        ${JIGSAW_SCENES.map((sc,i)=>{
          const done=D.book.jigsaw.includes(sc.id);
          return `<button class="hub-card chunk popin" data-id="${sc.id}" style="background:${sc.bg};animation-delay:${i*40}ms" aria-label="${sc.say}">
            ${done?'<span class="hub-done" aria-hidden="true">★</span>':''}
            <div class="hub-art">${svg('0 0 300 300',sc.art)}</div>
            <b class="hub-label">${sc.say}</b>
          </button>`;
        }).join('')}
      </div></div>`;
    wireTop();
    tap($('.homeb'),()=>{fx.pop();home()});
    tap($('.lvl'),()=>{fx.pop();levelMap('jigsaw')});
    $$('.hub-card').forEach(el=>tap(el,()=>{
      fx.pop();
      const id=el.dataset.id;
      setTimeout(()=>jigsaw(id),110);
    }));
    S.prompt='Pick an animal puzzle!';
  },

  trail(){
    hubScreen('Trails & Bridges','#e8f7e4',[
      {label:'Unicorn Trail',bg:'#d9f5d2',
        art:svg('0 0 220 180',`<g transform="translate(10 26) scale(1.25)">${TILE.unicorn}</g><path d="M138 96h58m-16-16l18 16-18 16" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`),
        go:()=>codeQuestLaunch(1)},
      {label:'River Bridge',bg:'#d9f0ff',
        art:svg('0 0 240 190',`<ellipse cx="120" cy="156" rx="95" ry="24" fill="#63c2f5"/><rect x="24" y="112" width="192" height="16" rx="5" fill="#c98a4b"/><path d="M56 112l30-46l30 46zm62 0l30-46l30 46z" fill="none" stroke="#ff4b3e" stroke-width="9" stroke-linejoin="round"/><rect x="52" y="128" width="18" height="32" rx="4" fill="#8d95ab"/><rect x="170" y="128" width="18" height="32" rx="4" fill="#8d95ab"/><g transform="translate(88 30) scale(.72)">${TILE.elephant}</g>`),
        go:()=>bridge()},
      {label:'Ladybug Garden',bg:'#ffe9ef',
        art:svg('0 0 220 180',`<g transform="translate(46 28) scale(1.1)">${TILE.flower}</g><g transform="translate(110 88) scale(1.1)"><ellipse rx="22" ry="26" fill="#ff4b3e"/><circle cy="-22" r="11" fill="${INK}"/><circle cx="-9" cy="2" r="4.5" fill="${INK}"/><circle cx="9" cy="4" r="4.5" fill="${INK}"/><circle cx="-4" cy="15" r="4" fill="${INK}"/></g>`),
        go:()=>codeQuestLaunch(7)}
    ],'Pick a trail adventure!');
  },

  math(){
    hubScreen('Math Meadow','#fff3cf',[
      {label:'Add Together',bg:'#ffe48a',
        art:svg('0 0 240 180',`<g transform="translate(36 168) scale(.56)">${tower(2)}</g><text x="120" y="126" font-size="70" fill="${INK}">+</text><g transform="translate(152 168) scale(.56)">${tower(3)}</g>`),
        go:()=>mathModeLaunch(1)},
      {label:'Pop Away',bg:'#ffdcd4',
        art:svg('0 0 240 180',`<g transform="translate(42 168) scale(.56)">${tower(4,{gone:1})}</g><text x="130" y="126" font-size="74" fill="#ff4b3e">−</text><g transform="translate(160 168) scale(.56)">${tower(1)}</g>`),
        go:()=>mathModeLaunch(2)},
      {label:'Hidden Number',bg:'#e6dcff',
        art:svg('0 0 240 180',`<g transform="translate(30 168) scale(.52)">${tower(2)}</g><text x="108" y="124" font-size="56" fill="${INK}">+</text><rect x="132" y="64" width="76" height="82" rx="18" fill="#fff" stroke="#8a4fe0" stroke-width="5" stroke-dasharray="10 7"/><text x="170" y="124" font-size="56" fill="#8a4fe0">?</text>`),
        go:()=>mathModeLaunch(5)},
      {label:'Tens & Ones',bg:'#d9f4e4',
        art:svg('0 0 200 180',`<g transform="translate(52 152) scale(1.1)">${placeTower(23).svg}</g>`),
        go:()=>mathModeLaunch(10)}
    ],'Pick your math play!');
  },

  science(){
    hubScreen('Potion Lab','#dff7f1',[
      {label:'Mix Basics',bg:'#e6f7ff',
        art:svg('0 0 220 180',`<g transform="translate(10 42) scale(1.0)">${TILE.fire}</g><text x="110" y="114" font-size="52" fill="${INK}">+</text><g transform="translate(118 42) scale(1.0)">${TILE.water}</g>`),
        go:()=>scienceLabLaunch(1)},
      {label:'Weather & Rainbows',bg:'#fff4d4',
        art:svg('0 0 200 180',`<g transform="translate(26 16) scale(1.5)">${TILE.rainbow}</g>`),
        go:()=>scienceLabLaunch(2)},
      {label:'Magic Garden',bg:'#e2f7df',
        art:svg('0 0 200 180',`<g transform="translate(28 16) scale(1.45)">${TILE.flower}</g>`),
        go:()=>scienceLabLaunch(3)},
      {label:'Lava & Castles',bg:'#ffe7df',
        art:svg('0 0 200 180',`<g transform="translate(28 16) scale(1.45)">${TILE.volcano}</g>`),
        go:()=>scienceLabLaunch(4)}
    ],'Pick a potion lab!');
  },

  patterns(){
    hubScreen('Pattern Parade','#ffeaf3',[
      {label:'Axolotl & Ocean',bg:'#dff6ff',
        art:svg('0 0 240 160',`<g transform="translate(4 28) scale(1.05)">${TILE.axolotl}</g><g transform="translate(122 28) scale(1.05)">${TILE.fish}</g>`),
        go:()=>patternLaunch(1)},
      {label:'Princess Dress-Up',bg:'#ffe0ef',
        art:svg('0 0 240 160',`<g transform="translate(14 14) scale(.92)">${lady(0,0,0)}</g><g transform="translate(124 14) scale(.92)">${lady(1,1,1)}</g>`),
        go:()=>patternLaunch(4)},
      {label:'Magic Patterns',bg:'#eee4ff',
        art:svg('0 0 240 160',`<g transform="translate(10 26) scale(1.05)">${TILE.unicorn}</g><g transform="translate(124 26) scale(1.05)">${TILE.crown}</g>`),
        go:()=>patternLaunch(3)},
      {label:'Jewels & Numbers',bg:'#fff4d1',
        art:svg('0 0 240 160',`<g transform="translate(16 32) scale(.95)">${gem('#ff4f8b')}</g><text x="172" y="108" font-size="78" font-weight="900" fill="#8a4fe0">5</text>`),
        go:()=>patternLaunch(6)}
    ],'Pick a parade theme!');
  }
};

function openHub(id){
  if(HUBS[id])HUBS[id]();
  else if(id==='book')book();
  else if(GAMES[id])GAMES[id].run();
}
