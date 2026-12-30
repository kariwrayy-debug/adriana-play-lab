/* =====================================================================
   8. Color-by-Number Studio (NEW!)
   Simple, joyful 4yo UX: tap a big numbered color pot, then tap any
   matching numbered spot to splash color in! Finished paintings lose
   their numbers, come alive, and bounce with sparkles/bubbles/hearts!
   ===================================================================== */
// Each part: outline d, colour number c, and where its number sits (lx, ly).
const ringD=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1-${2*r} 0z`;
const starD=(x,y,r)=>'M'+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.56:r;return `${(x+Math.cos(a)*q).toFixed(1)} ${(y+Math.sin(a)*q).toFixed(1)}`}).join('L')+'z';
const flipD=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>`${+(300-x).toFixed(1)} ${y}`); // only for paths written with absolute points
const pairOf=(d,c,lx,ly)=>[{d,c,lx,ly},{d:flipD(d),c,lx:300-lx,ly}];
const PAINT_PICS=[
  {
    id:'axolotl',say:'axolotl',
    palette:[['#ffb0cc','pink'],['#ec5a8a','hot pink'],['#8fd6e6','blue'],['#ffdf85','yellow']],
    parts:[
      {d:'M186 232C222 240 262 232 280 200C290 178 272 160 254 172C236 186 218 190 190 184z',c:0,lx:242,ly:214}, // tail
      ...pairOf('M96 84C76 80 60 62 56 46C52 32 34 34 32 50C30 70 52 100 82 108z',1,52,64),      // top gills
      ...pairOf('M70 118C50 118 36 108 26 98C14 90 2 104 10 118C20 136 48 146 72 142z',1,36,121), // middle gills
      ...pairOf('M84 150C66 152 50 162 38 172C28 182 36 198 52 194C72 190 92 180 100 168z',1,58,177), // lower gills
      {d:'M102 188C92 230 98 276 150 276C202 276 208 230 198 188z',c:0,lx:111,ly:236},           // body
      {d:ringD(150,238,26),c:3,lx:150,ly:239},                                                   // tummy
      ...pairOf('M98 276C98 260 140 260 140 276C140 292 98 292 98 276z',1,119,276),              // feet
      {d:'M150 52C212 52 244 86 244 128C244 172 208 200 150 200C92 200 56 172 56 128C56 86 88 52 150 52z',c:0,lx:150,ly:90}, // head
      {d:ringD(38,238,22),c:2,lx:38,ly:239},{d:ringD(68,276,15),c:2,lx:68,ly:276},{d:ringD(266,266,20),c:2,lx:266,ly:267} // bubbles
    ],
    face:eye(104,128,12)+eye(196,128,12)+cheek(80,152,13)+cheek(220,152,13)+laugh(150,146,1.15)
  },
  {
    id:'rocket',say:'rocket',
    palette:[['#ef5b4c','red'],['#3f93d8','blue'],['#ffdf85','yellow'],['#9ddbe6','light blue']],
    parts:[
      {d:'M120 228C108 262 134 270 150 296C166 270 192 262 180 228z',c:2,lx:150,ly:256},          // flame
      ...pairOf('M110 152C72 168 54 204 56 242C58 252 66 252 72 246C84 234 98 228 114 228z',0,84,212), // fins
      {d:'M150 22C192 60 208 120 196 206C194 232 188 238 176 238L124 238C112 238 106 232 104 206C92 120 108 60 150 22z',c:1,lx:150,ly:207}, // body
      {d:'M150 22C174 44 188 70 195 100C166 90 134 90 105 100C112 70 126 44 150 22z',c:0,lx:150,ly:72}, // nose
      {d:ringD(150,142,32),c:3,lx:150,ly:143},                                                    // window
      {d:starD(50,72,30),c:2,lx:50,ly:73},{d:starD(250,96,27),c:2,lx:250,ly:97},                  // stars
      {d:ringD(254,34,20),c:3,lx:254,ly:35},{d:ringD(40,150,18),c:0,lx:40,ly:151}                 // little moons
    ],
    face:'',done:smile(150,140,1.25)
  },
  {
    id:'castle',say:'castle',
    palette:[['#f8a3c0','pink'],['#a98ce6','purple'],['#ffdf85','yellow'],['#8ccc7c','green']],
    parts:[
      {d:'M118 88H182V160H118z',c:1,lx:150,ly:124},                                               // middle tower
      {d:'M76 282V144H98V156H122V144H178V156H202V144H224V282z',c:0,lx:150,ly:180},                // wall
      {d:'M30 114H94V282H30z',c:1,lx:62,ly:216},{d:'M206 114H270V282H206z',c:1,lx:238,ly:216},    // side towers
      {d:'M47 184V156a15 15 0 0 1 30 0V184z',c:2,lx:62,ly:163},{d:'M223 184V156a15 15 0 0 1 30 0V184z',c:2,lx:238,ly:163}, // windows
      ...pairOf('M14 118L56 42C60 34 64 34 68 42L110 118C112 122 110 124 104 124L20 124C14 124 12 122 14 118z',0,62,96), // side roofs
      {d:'M106 94L144 24C148 16 152 16 156 24L194 94C196 98 194 100 188 100L112 100C106 100 104 98 106 94z',c:2,lx:150,ly:74}, // middle roof
      {d:'M118 276V228a32 32 0 0 1 64 0V276z',c:1,lx:150,ly:232},                                 // door
      {d:'M8 292C4 254 40 246 62 262C90 246 122 252 150 264C178 252 210 246 238 262C260 246 296 254 292 292z',c:3,lx:150,ly:279} // garden
    ],
    face:'<circle cx="170" cy="240" r="4.500" fill="#3b2a45"/>'
  },
  {
    id:'butterfly',say:'butterfly',
    palette:[['#f585ae','pink'],['#a98ce6','purple'],['#ffdf85','yellow'],['#8fd6e6','blue']],
    parts:[
      ...pairOf('M148 132C128 52 50 26 22 70C4 116 48 166 148 164z',0,44,92),                      // top wings
      ...pairOf('M146 164C92 156 44 186 56 230C68 268 128 258 150 196z',1,118,190),                // bottom wings
      ...pairOf(heartP(90,110,2),2,90,109),                                                        // hearts
      ...pairOf('M74 222C74 194 118 194 118 222C118 250 74 250 74 222z',3,96,223),                 // spots
      {d:'M150 46C172 46 189 63 189 85C189 100 181 111 170 118V230C170 256 130 256 130 230V118C119 111 111 100 111 85C111 63 128 46 150 46z',c:1,lx:150,ly:176} // body
    ],
    face:line('M138 50Q132 26 108 24M162 50Q168 26 192 24',INK,5)+flat(circ(106,24,7),INK)+flat(circ(194,24,7),INK)+smile(150,84,1.35)+cheek(121,95,7)+cheek(179,95,7)
  },
  {
    id:'unicorn',say:'unicorn',
    palette:[['#ffdf85','yellow'],['#f585ae','pink'],['#a9dff0','blue'],['#a98ce6','purple']],
    parts:[
      {d:'M232 168C274 154 294 190 286 226C280 256 252 264 244 248C242 228 238 212 220 202z',c:3,lx:262,ly:206}, // tail
      {d:'M108 150C140 136 226 140 244 172C258 200 252 226 248 262C247 270 244 274 238 274L222 274C214 274 212 270 212 262V246C190 252 160 252 144 246V262C144 270 142 274 134 274L116 274C108 274 106 270 106 262L98 200z',c:2,lx:170,ly:228}, // body
      {d:'M102 254H148V264Q147 278 134 278H116Q103 278 102 264z',c:3,lx:125,ly:265},{d:'M208 254H252V264Q251 278 238 278H222Q209 278 208 264z',c:3,lx:230,ly:265}, // hooves
      {d:'M92 60C130 48 166 78 166 122C166 164 154 206 130 212C108 214 98 192 96 168C66 176 28 166 22 140C18 116 34 102 56 98C58 78 72 66 92 60z',c:2,lx:122,ly:158}, // head
      {d:'M56 98C72 112 78 150 64 171C42 169 26 158 22 140C18 116 34 102 56 98z',c:1,lx:54,ly:128}, // nose
      {d:'M80 68L70 10C70 0 78 0 84 8L116 56z',c:0,lx:86,ly:46},                                    // horn
      {d:ringD(164,168,23),c:1,lx:164,ly:169},{d:ringD(176,134,25),c:0,lx:177,ly:135},{d:ringD(168,97,27),c:3,lx:169,ly:98},{d:ringD(138,66,27),c:1,lx:138,ly:67}, // mane
      {d:starD(214,196,26),c:0,lx:214,ly:197}                                                       // star
    ],
    face:eye(92,112,11)+lash(92,112,11)+cheek(88,140,10)+flat(oval(34,130,4,5),INK)+line('M34 151q10 7 20 0',INK,4.5)
  },
  {
    id:'princess',say:'princess',
    palette:[['#ffdf85','yellow'],['#f585ae','pink'],['#a98ce6','purple'],['#f9cda4','peach']],
    parts:[
      {d:'M150 34C214 34 232 78 226 126C224 158 240 180 222 202C206 214 188 206 184 190L116 190C112 206 94 214 78 202C60 180 76 158 74 126C68 78 86 34 150 34z',c:2,lx:86,ly:180}, // hair
      {d:'M126 172L174 172C182 172 184 182 186 190L228 264C234 278 226 286 212 286L88 286C74 286 66 278 72 264L114 190C116 182 118 172 126 172z',c:1,lx:104,ly:246}, // gown
      {d:'M72 264Q84 250 98 262T124 262T150 262T176 262T202 262Q216 250 228 264C234 278 226 288 212 288H88C74 288 66 278 72 264z',c:2,lx:150,ly:276}, // hem
      {d:ringD(110,194,19),c:2,lx:110,ly:195},{d:ringD(190,194,19),c:2,lx:190,ly:195},              // sleeves
      {d:heartP(150,228,1.8),c:0,lx:150,ly:227},                                                    // heart
      {d:'M150 58C194 58 208 88 208 118C208 152 182 174 150 174C118 174 92 152 92 118C92 88 106 58 150 58z',c:3,lx:150,ly:114}, // face
      {d:'M86 116C78 70 108 44 150 44C192 44 222 70 214 116C194 108 178 92 170 74C156 98 122 112 86 116z',c:2,lx:122,ly:84}, // fringe
      {d:'M110 60L102 24C101 16 106 16 110 20L128 32L144 10C148 4 152 4 156 10L172 32L190 20C194 16 199 16 198 24L190 60Q150 46 110 60z',c:0,lx:150,ly:36} // crown
    ],
    face:eye(122,128,9)+lash(122,128,9,-1)+eye(178,128,9)+lash(178,128,9)+cheek(110,146,8)+cheek(190,146,8)+laugh(150,148,.85)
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
      const fill=isDone?P.palette[pt.c][0]:(isMatch?'#fff4cc':'#fffdf8');
      const stroke=isMatch?'#f3a62f':'#5b3f74';
      const sw=isMatch?5.5:4.5;
      return `<g class="p-part ${isMatch?'p-match':''}" data-i="${i}">
        <path d="${pt.d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" style="transition:fill .25s"/>
        ${isDone?'':`<text x="${pt.lx}" y="${pt.ly+7}" font-size="24" fill="${isMatch?'#c9680a':'#8d7a99'}" pointer-events="none">${pt.c+1}</text>`}
      </g>`;
    }).join('');
    stage.innerHTML=svg('0 0 300 300',`<g class="paint-art ${over?'dance':''}">${partsSvg}${P.face}${over&&P.done||''}</g>`,'class="full"');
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
    sparks(r.left+r.width/2,r.top+r.height/2,12,100,[P.palette[cur][0],'#fff','#ffdf85']);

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

