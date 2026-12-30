/* =====================================================================
   8. Color-by-Number Studio (NEW!)
   Simple, joyful 4yo UX: tap a big numbered color pot, then tap any
   matching numbered spot to splash color in! Finished paintings lose
   their numbers, come alive, and bounce with sparkles/bubbles/hearts!
   ===================================================================== */
const PAINT_PICS=[
  {
    id:'axolotl',say:'axolotl',
    palette:[['#ff9ec7','pink'],['#ff4f8b','hot pink'],['#8fe0f5','blue'],['#ffe27a','yellow']],
    parts:[
      {d:'M195 190q68-30 84 6q-10 30-80 22z',c:0,lx:242,ly:196},          // tail
      {d:'M92 162q56-16 112 0q26 42-2 68q-54 14-108 0q-26-28-2-68z',c:0,lx:148,ly:196}, // body
      {d:'M112 222h24v32q-12 10-24 0z',c:1,lx:124,ly:240},               // front leg
      {d:'M164 222h24v32q-12 10-24 0z',c:1,lx:176,ly:240},               // back leg
      {d:'M88 100q-44-24-50 4q22 14 48 16z',c:1,lx:60,ly:106},           // left gill top
      {d:'M84 128q-52-8-52 14q24 12 52 6z',c:1,lx:56,ly:136},            // left gill mid
      {d:'M90 156q-42 6-38 26q22 4 44-10z',c:1,lx:68,ly:166},            // left gill bot
      {d:'M198 100q44-24 50 4q-22 14-48 16z',c:1,lx:226,ly:106},         // right gill top
      {d:'M202 128q52-8 52 14q-24 12-52 6z',c:1,lx:230,ly:136},          // right gill mid
      {d:'M196 156q42 6 38 26q-22 4-44-10z',c:1,lx:218,ly:166},          // right gill bot
      {d:'M84 134a62 50 0 1 1 124 0a62 50 0 1 1-124 0z',c:0,lx:146,ly:122}, // head
      {d:'M148 214c-20-12-22-30-8-34c8-2 10 6 10 6s4-8 10-6c14 4 12 22-12 34z',c:3,lx:149,ly:198}, // heart spot
      {d:'M40 72a18 18 0 1 1 36 0a18 18 0 1 1-36 0z',c:2,lx:58,ly:76},   // bubble 1
      {d:'M234 62a22 22 0 1 1 44 0a22 22 0 1 1-44 0z',c:2,lx:256,ly:68}, // bubble 2
      {d:'M256 118a12 12 0 1 1 24 0a12 12 0 1 1-24 0z',c:3,lx:268,ly:123} // sparkle dot
    ],
    face:eye(124,132,7)+eye(168,132,7)+cheek(110,148,7)+cheek(182,148,7)+'<path d="M134 150q12 9 24 0" stroke="#2a2350" stroke-width="4" fill="none" stroke-linecap="round"/>'
  },
  {
    id:'rocket',say:'rocket',
    palette:[['#ff4b3e','red'],['#2f8bff','blue'],['#ffe27a','yellow'],['#8fe0f5','light blue']],
    parts:[
      {d:'M150 28L198 96H102z',c:0,lx:150,ly:74},                        // nose cone
      {d:'M102 96H198V208H102z',c:1,lx:150,ly:178},                      // body
      {d:'M120 128a30 30 0 1 1 60 0a30 30 0 1 1-60 0z',c:3,lx:150,ly:133}, // window
      {d:'M102 152L58 228H102z',c:0,lx:86,ly:206},                       // left fin
      {d:'M198 152L242 228H198z',c:0,lx:214,ly:206},                     // right fin
      {d:'M118 208H182L150 278z',c:2,lx:150,ly:238},                     // flame
      {d:'M56 68l8-18l8 18l18 8l-18 8l-8 18l-8-18l-18-8z',c:2,lx:64,ly:81}, // star 1
      {d:'M234 94l7-16l7 16l16 7l-16 7l-7 16l-7-16l-16-7z',c:2,lx:241,ly:106} // star 2
    ],
    face:''
  },
  {
    id:'castle',say:'castle',
    palette:[['#ff8fc0','pink'],['#8a4fe0','purple'],['#ffe27a','yellow'],['#7ccf6b','green']],
    parts:[
      {d:'M14 238H286V278H14z',c:3,lx:150,ly:262},                       // grass
      {d:'M88 122H212V238H88z',c:0,lx:150,ly:162},                       // main wall
      {d:'M38 110H88V238H38z',c:1,lx:63,ly:182},                         // left tower
      {d:'M212 110H262V238H212z',c:1,lx:237,ly:182},                     // right tower
      {d:'M24 110L63 44L102 110z',c:2,lx:63,ly:88},                      // left roof
      {d:'M198 110L237 44L276 110z',c:2,lx:237,ly:88},                   // right roof
      {d:'M106 122L150 40L194 122z',c:1,lx:150,ly:94},                   // center roof
      {d:'M124 238v-38a26 26 0 0 1 52 0v38z',c:2,lx:150,ly:214},         // door
      {d:'M150 40V14l30 10l-30 10',c:0,lx:162,ly:29}                     // flag
    ],
    face:'<circle cx="164" cy="216" r="4" fill="#2a2350"/>'
  },
  {
    id:'butterfly',say:'butterfly',
    palette:[['#ff6fb1','pink'],['#8a4fe0','purple'],['#ffe27a','yellow'],['#8fe0f5','blue']],
    parts:[
      {d:'M146 130C96 42 18 68 42 136C52 162 98 176 146 164z',c:0,lx:86,ly:114},     // L top wing
      {d:'M154 130C204 42 282 68 258 136C248 162 202 176 154 164z',c:0,lx:214,ly:114}, // R top wing
      {d:'M146 168C94 174 44 218 78 254C106 276 140 248 148 192z',c:1,lx:102,ly:220}, // L bot wing
      {d:'M154 168C206 174 256 218 222 254C194 276 160 248 152 192z',c:1,lx:198,ly:220}, // R bot wing
      {d:'M76 116a20 20 0 1 1 40 0a20 20 0 1 1-40 0z',c:2,lx:96,ly:122},              // L top dot
      {d:'M184 116a20 20 0 1 1 40 0a20 20 0 1 1-40 0z',c:2,lx:204,ly:122},            // R top dot
      {d:'M88 214a16 16 0 1 1 32 0a16 16 0 1 1-32 0z',c:3,lx:104,ly:220},             // L bot dot
      {d:'M180 214a16 16 0 1 1 32 0a16 16 0 1 1-32 0z',c:3,lx:196,ly:220},            // R bot dot
      {d:'M138 92a12 12 0 1 1 24 0v116a12 12 0 1 1-24 0z',c:1,lx:150,ly:164}          // body
    ],
    face:'<path d="M142 84q-14-30-32-30m48 30q14-30 32-30" stroke="#2a2350" stroke-width="5" fill="none" stroke-linecap="round"/>'+eye(144,88,3.5)+eye(156,88,3.5)
  },
  {
    id:'unicorn',say:'unicorn',
    palette:[['#ffe27a','yellow'],['#ff6fb1','pink'],['#8fe0f5','blue'],['#8a4fe0','purple']],
    parts:[
      {d:'M92 78L72 16L114 66z',c:0,lx:90,ly:58},                        // horn
      {d:'M112 68q42-16 66 28q-26 16-66-28z',c:1,lx:144,ly:78},          // mane 1
      {d:'M130 98q48-4 58 46q-30 8-58-46z',c:2,lx:156,ly:122},           // mane 2
      {d:'M142 138q44 4 46 44q-32 4-46-44z',c:3,lx:164,ly:164},          // mane 3
      {d:'M64 106q-12-30 34-36q56 0 70 46q-4 46-44 76v64H96v-66q-26-26-32-84z',c:0,lx:112,ly:184}, // head/neck
      {d:'M28 118a32 24 0 1 1 64 0a32 24 0 1 1-64 0z',c:1,lx:60,ly:124}, // snout
      {d:'M198 114a22 22 0 1 1 44 0a22 22 0 1 1-44 0z',c:2,lx:220,ly:120}, // sparkle
      {d:'M212 186l8-16l8 16l16 8l-16 8l-8 16l-8-16l-16-8z',c:0,lx:220,ly:198} // star
    ],
    face:eye(88,108,6.5)+'<circle cx="48" cy="118" r="3.5" fill="#2a2350"/><path d="M46 130q8 6 16 0" stroke="#2a2350" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
  },
  {
    id:'princess',say:'princess',
    palette:[['#ffe27a','yellow'],['#ff6fb1','pink'],['#8a4fe0','purple'],['#f9cda4','peach']],
    parts:[
      {d:'M112 52L108 18L134 36L150 12L166 36L192 18L188 52z',c:0,lx:150,ly:38}, // crown
      {d:'M92 98a58 58 0 1 1 116 0v32H92z',c:2,lx:150,ly:76},                    // hair
      {d:'M112 96a38 38 0 1 1 76 0a38 38 0 1 1-76 0z',c:3,lx:150,ly:102},        // face
      {d:'M120 134h60l-8 38h-44z',c:2,lx:150,ly:156},                            // bodice
      {d:'M128 172h44l62 96H66z',c:1,lx:150,ly:234},                             // gown skirt
      {d:'M150 226c-18-12-20-28-8-32c8-2 8 6 8 6s2-8 8-6c12 4 10 20-8 32z',c:0,lx:150,ly:209} // heart gem
    ],
    face:eye(136,96,5)+eye(164,96,5)+cheek(126,108,6)+cheek(174,108,6)+grin(150,112,.9)
  }
];

let paintBag=[],paintNextIdx=null;
function paint(){
  let idx;
  if(paintNextIdx!==null){idx=paintNextIdx;paintNextIdx=null}
  else{
    if(!paintBag.length)paintBag=shuffle(PAINT_PICS.map((_,i)=>i));
    idx=D.paint.n===0?0:paintBag.pop();
  }
  const P=PAINT_PICS[idx];
  const filled=new Set();
  let cur=0,miss=0,over=false;

  frame('paint',`<div class="stage board paint-stage"></div><div class="tray paint-tray"></div>`,'--tray:25%');
  const stage=$('.stage'),tray=$('.tray');

  const drawCanvas=()=>{
    const partsSvg=P.parts.map((pt,i)=>{
      const isDone=filled.has(i);
      const isMatch=!over&&!isDone&&pt.c===cur;
      const fill=isDone?P.palette[pt.c][0]:(isMatch?'#fff9d6':'#f5f4fb');
      const stroke=isMatch?'#ffc928':INK;
      const sw=isMatch?5:3.5;
      return `<g class="p-part ${isMatch?'p-match':''}" data-i="${i}">
        <path d="${pt.d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" style="transition:fill .25s"/>
        ${isDone?'':`<text x="${pt.lx}" y="${pt.ly+7}" font-size="24" fill="${isMatch?'#e07b00':'#6e6894'}" pointer-events="none">${pt.c+1}</text>`}
      </g>`;
    }).join('');
    stage.innerHTML=svg('0 0 300 300',`<g class="paint-art ${over?'dance':''}">${partsSvg}${P.face}</g>`,'class="full"');
    $$('.p-part',stage).forEach(el=>{
      el.style.cursor='pointer';
      el.addEventListener('pointerdown',()=>tapPart(+el.dataset.i,el));
    });
  };

  const drawTray=()=>{
    tray.innerHTML=P.palette.map(([col,name],ci)=>{
      const left=P.parts.filter((pt,i)=>pt.c===ci&&!filled.has(i)).length;
      return `<button class="pot chunk ${ci===cur?'sel':''} ${left===0?'done':''}" data-c="${ci}" aria-label="${name}, number ${ci+1}" style="--pot:${col}">
        <span class="pot-dot">${ci+1}</span>
      </button>`;
    }).join('');
    $$('.pot',tray).forEach(btn=>tap(btn,()=>{
      if(over)return;
      cur=+btn.dataset.c;fx.pop();
      say(`${P.palette[cur][1]}, number ${cur+1}`);
      drawTray();drawCanvas();
    }));
  };

  const tapPart=(i,el)=>{
    if(over||filled.has(i))return;
    const pt=P.parts[i];
    if(pt.c!==cur){
      miss++;oops(el,`Try color number ${pt.c+1}!`);
      return;
    }
    filled.add(i);
    fx.note((filled.size-1)%11);
    const r=el.getBoundingClientRect();
    sparks(r.left+r.width/2,r.top+r.height/2,12,100,[P.palette[cur][0],'#fff','#ffe27a']);

    // Auto-advance to the next unfinished color so a 4yo doesn't get stuck!
    const remCur=P.parts.filter((q,qi)=>q.c===cur&&!filled.has(qi)).length;
    if(remCur===0){
      const nextColor=P.palette.findIndex((_,ci)=>P.parts.some((q,qi)=>q.c===ci&&!filled.has(qi)));
      if(nextColor>=0)cur=nextColor;
    }

    drawTray();drawCanvas();
    if(filled.size===P.parts.length){
      over=true;S.hint=null;
      found('shapes',P.id);
      drawCanvas();
      win('paint',{miss,fact:`You painted ${/^[aeiou]/i.test(P.say)?'an':'a'} ${P.say}!`,next:paint,extra:'build',pause:2400});
    }
  };

  drawTray();drawCanvas();
  prompt(intro('paint')+`Let us paint ${/^[aeiou]/i.test(P.say)?'an':'a'} ${P.say}! Match each color number.`);

  S.hint=()=>{
    if(over)return;
    const idxPart=P.parts.findIndex((pt,i)=>!filled.has(i)&&pt.c===cur);
    const fallback=idxPart>=0?idxPart:P.parts.findIndex((_,i)=>!filled.has(i));
    if(fallback<0)return;
    const need=P.parts[fallback].c;
    if(need!==cur){cur=need;drawTray();drawCanvas()}
    const el=$(`.p-part[data-i="${fallback}"]`,stage);
    if(el){look(el);hand(mid(el))}
    say(`Tap number ${need+1}!`);
  };
}

