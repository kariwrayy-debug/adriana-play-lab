/* =====================================================================
   Pictures
   ===================================================================== */
const svg=(vb,inner,a='')=>`<svg viewBox="${vb}" ${a} aria-hidden="true">${inner}</svg>`;
const smile=(x,y,k=1,shut=false,ink=INK)=>`<g transform="translate(${x} ${y}) scale(${k})">${shut
  ?`<path d="M-17-3q5 6 10 0M7-3q5 6 10 0" stroke="${ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`
  :`<circle cx="-10" cy="-3" r="7" fill="#fff"/><circle cx="10" cy="-3" r="7" fill="#fff"/><circle cx="-9" cy="-2.5" r="4" fill="${ink}"/><circle cx="9" cy="-2.5" r="4" fill="${ink}"/><circle cx="-7.6" cy="-4.2" r="1.4" fill="#fff"/><circle cx="10.4" cy="-4.2" r="1.4" fill="#fff"/>`}
  <path d="M-6 8q6 6 12 0" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;
const pipArt=(up)=>`
  <path d="M46 104v10M74 104v10" stroke="#f0862a" stroke-width="7" stroke-linecap="round"/>
  <path d="${up?'M22 66Q0 40 8 22Q26 34 34 56':'M18 60Q4 76 14 92Q28 86 32 72'}" fill="#f5b21a"/><path d="${up?'M98 66Q120 40 112 22Q94 34 86 56':'M102 60Q116 76 106 92Q92 86 88 72'}" fill="#f5b21a"/>
  <path d="M54 22q-6-14 4-16q0 6 4 8q4-9 11-5q-6 5-7 13z" fill="#f5b21a"/>
  <circle cx="60" cy="64" r="45" fill="#ffd437"/><path d="M60 109a45 45 0 0 0 45-45q-14 34-58 43q6 2 13 2z" fill="#f5b21a"/>
  <path d="M16 52h88" stroke="#2a2350" stroke-width="7"/>
  <circle cx="42" cy="54" r="17" fill="#d6f6ff" stroke="#17b3c4" stroke-width="6"/><circle cx="78" cy="54" r="17" fill="#d6f6ff" stroke="#17b3c4" stroke-width="6"/>
  <circle cx="44" cy="55" r="7.5" fill="${INK}"/><circle cx="76" cy="55" r="7.5" fill="${INK}"/><circle cx="46.500" cy="52" r="2.6" fill="#fff"/><circle cx="78.500" cy="52" r="2.6" fill="#fff"/>
  ${up?'<path d="M48 74h24l-12 18z" fill="#c4501c"/>':''}<path d="M48 74q12-9 24 0l-12 ${up?3:11}z" fill="#f0862a"/>
  <circle cx="28" cy="78" r="6" fill="#ff9d76"/><circle cx="92" cy="78" r="6" fill="#ff9d76"/>`;
const pip=(up)=>svg('0 0 120 120',pipArt(up));
const starSvg=(on)=>svg('0 0 40 40',`<path d="M20 5l4.600 9.400 10.400 1.400-7.600 7.200 1.900 10.300-9.300-5-9.300 5 1.900-10.300-7.600-7.200 10.400-1.400z" fill="${on?'#fff':'none'}" stroke="${on?'#fff':'rgba(42,35,80,.35)'}" stroke-width="4" stroke-linejoin="round"/>${on?`<path d="M20 5l4.600 9.400 10.400 1.400-7.600 7.200 1.900 10.300-9.300-5-9.300 5 1.900-10.300-7.600-7.200 10.400-1.400z" fill="#ff4f8b"/>`:''}`,on?'class="on"':'');
const ICON={
  home:svg('0 0 60 60','<path d="M8 30L30 9l22 21" fill="none" stroke="#ff4b3e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 31v22h32V31L30 16z" fill="#ffc928"/><rect x="24" y="36" width="12" height="17" rx="3" fill="#2a2350"/>'),
  sound:m=>svg('0 0 60 60',`<path d="M8 22h11l15-13v42L19 38H8z" fill="#2a2350" stroke="#2a2350" stroke-width="4" stroke-linejoin="round"/>${m?'<path d="M42 22l14 16M56 22L42 38" stroke="#ff4b3e" stroke-width="7" stroke-linecap="round"/>':'<path d="M42 21q7 9 0 18M49 13q14 17 0 34" fill="none" stroke="#17b3c4" stroke-width="6" stroke-linecap="round"/>'}`),
  full:svg('0 0 60 60','<path d="M10 22V10h12M38 10h12v12M50 38v12H38M22 50H10V38" fill="none" stroke="#2a2350" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'),
  hint:svg('0 0 60 60','<path d="M30 5a19 19 0 0 0-11 34q3 3 3 7h16q0-4 3-7A19 19 0 0 0 30 5z" fill="#fff" stroke="#2a2350" stroke-width="5" stroke-linejoin="round"/><path d="M23 52h14" stroke="#2a2350" stroke-width="6" stroke-linecap="round"/><path d="M24 25l6 5 6-5M30 30v12" stroke="#ff8a1f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  close:svg('0 0 60 60','<path d="M16 16l28 28M44 16L16 44" stroke="#ff4b3e" stroke-width="10" stroke-linecap="round"/>'),
  lock:svg('0 0 60 60','<path d="M19 28v-8a11 11 0 0 1 22 0v8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="6"/><rect x="12" y="27" width="36" height="26" rx="7" fill="#fff" opacity=".6"/>'),
  play:svg('0 0 60 60','<path d="M18 12L48 30L18 48z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>'),
  mix:svg('0 0 60 60','<path d="M12 26h36l-4 22q-1 5-6 5H22q-5 0-6-5z" fill="#fff"/><path d="M8 26h44" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M34 22L44 5" stroke="#ffe27a" stroke-width="7" stroke-linecap="round"/><circle cx="25" cy="38" r="4" fill="#ff4f8b"/><circle cx="35" cy="43" r="3" fill="#ff4f8b"/>'),
  gear:svg('0 0 60 60',`<g fill="#7d8bb8"><circle cx="30" cy="30" r="17"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="25" y="5" width="10" height="13" rx="3" transform="rotate(${a} 30 30)"/>`).join('')}</g><circle cx="30" cy="30" r="8" fill="#fff"/>`),
  next:svg('0 0 100 70','<path d="M14 35h62M54 10l28 25-28 25" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>')
};

/* Block people: Numberblocks-style characters in columns of five */
const BC=['','#f2453d','#ff8a1f','#ffcf26','#35b44a','#2f8bff','#8a4fe0','#ff7ab8','#0fb3a8','#3f3d9e','#a85a32'];
const U=44, cols=n=>Math.ceil(n/5);
const cell=(x,y,c,face)=>`<rect x="${x+1}" y="${y+1}" width="${U-2}" height="${U-2}" rx="9" fill="${c}"/><path d="M${x+1} ${y+U-13}v3a9 9 0 0 0 9 9h${U-20}a9 9 0 0 0 9-9v-3a9 9 0 0 1-9 5h-${U-20}a9 9 0 0 1-9-5z" fill="#000" opacity=".16"/><rect x="${x+7}" y="${y+5}" width="${U-22}" height="5" rx="2.500" fill="#fff" opacity=".45"/>${face?`<circle cx="${x+9}" cy="${y+U/2+7}" r="3.6" fill="#ff9bb5" opacity=".75"/><circle cx="${x+U-9}" cy="${y+U/2+7}" r="3.6" fill="#ff9bb5" opacity=".75"/>${smile(x+U/2,y+U/2+1,.82)}`:''}`;
const hole=(x,y,c)=>`<rect x="${x+4}" y="${y+4}" width="${U-8}" height="${U-8}" rx="8" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-opacity=".5" stroke-width="3" stroke-dasharray="7 6"/>`;
const pos=(i)=>[Math.floor(i/5)*U,-(i%5+1)*U];
// Draws n blocks standing on y=0 from x=0. gone = how many have been taken away.
function tower(n,{gone=0,tag='',limbs=true,pop=false}={}){
  const c=BC[(n-1)%10+1],keep=n-gone,w=cols(n)*U,top=Math.min(keep,5)-1;let s='';
  if(limbs&&keep>0){
    const faceRows=Math.min(keep,5),rightRows=keep>5?Math.min(keep-5,5):faceRows;
    const armYL=-(faceRows-0.5)*U+4;
    const armYR=-(rightRows-0.5)*U+4;
    // Cute rounded Numberblocks-style arms waving near the top block!
    s+=`<path d="M2 ${armYL}q-13-2-14-16" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-12" cy="${armYL-16}" r="5" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
    s+=`<path d="M${w-2} ${armYR}q13-2 14-16" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${w+12}" cy="${armYR-16}" r="5" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
    // Sturdy legs & little boots at the bottom
    const lx=w/2-11,rx=w/2+11;
    s+=`<path d="M${lx} -2v9M${rx} -2v9" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    s+=`<rect x="${lx-9}" y="4" width="13" height="7" rx="3.5" fill="${INK}"/><rect x="${rx-4}" y="4" width="13" height="7" rx="3.5" fill="${INK}"/>`;
  }
  for(let i=0;i<n;i++){const[x,y]=pos(i);
    s+=i<keep?`<g ${tag?`data-b="${tag}${i}"`:''} class="${pop?'popin':''}" ${pop?`style="animation-delay:${i*90}ms"`:''}><g>${cell(x,y,c,i===top)}</g></g>`:hole(x,y,c)}
  return s;
}

function planetArt(n){ // in a 160 box
  const ball=(c,d,x='',r=58)=>`<circle cx="80" cy="80" r="${r}" fill="${c}"/>${x}<path d="M${80+r*.5} ${80-r*.866}A${r} ${r} 0 0 1 ${80-r*.6} ${80+r*.8}A${r*1.15} ${r*1.15} 0 0 0 ${80+r*.5} ${80-r*.866}z" fill="${d}" opacity=".5"/>`;
  return {
    Moon:()=>ball('#e9e6f5','#aaa6cc','<g fill="#c9c5e0"><circle cx="50" cy="52" r="10"/><circle cx="104" cy="110" r="13"/><circle cx="60" cy="116" r="7"/><circle cx="106" cy="44" r="6"/></g>',52)+smile(80,80,1.7),
    Mars:()=>ball('#f0643c','#a8331c','<g fill="#d04a26"><ellipse cx="54" cy="46" rx="15" ry="8"/><ellipse cx="108" cy="114" rx="16" ry="9"/></g>',50)+smile(80,80,1.7),
    Jupiter:()=>ball('#f5c48c','#b5743c','<g fill="#dd935a"><path d="M20 52q60 10 120 0l3 14q-63 10-126 0zM17 100q63-10 126 0l-6 14q-57-8-114 0z"/></g><ellipse cx="112" cy="107" rx="13" ry="8" fill="#c9502e"/>',66)+smile(80,82,1.9),
    Saturn:()=>`<path d="M22 100Q-14 76 30 66" stroke="#e8894a" stroke-width="13" fill="none" stroke-linecap="round" transform="rotate(-8 80 80)"/>`+ball('#ffd06a','#c98426','<path d="M36 60q44 8 88 0" stroke="#f0ae44" stroke-width="8" fill="none"/>',50)+`<path d="M24 74Q-16 96 30 106 80 116 130 106 176 96 136 74" stroke="#ff9d5c" stroke-width="11" fill="none" stroke-linecap="round" transform="rotate(-8 80 80)"/>`+smile(80,74,1.5),
    Uranus:()=>ball('#8be6e4','#3a9fb0','<path d="M30 62q50 10 100 0" stroke="#b8f4f0" stroke-width="7" fill="none"/>',54)+`<path d="M66 18Q50 80 82 142" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none" transform="translate(-28 0) rotate(8 80 80)"/>`+smile(84,80,1.7),
    Pluto:()=>ball('#e6d3bf','#a98a74','<path d="M84 118C48 98 58 70 82 86C100 66 124 90 84 118z" fill="#fff6ea"/>',44)+smile(80,70,1.4),
    Neptune:()=>ball('#3f7bff','#1d3aa8','<path d="M26 66q30 9 56 0M74 112q28 8 52-3" stroke="#7fb0ff" stroke-width="7" fill="none" stroke-linecap="round"/>',54)+smile(80,82,1.7)
  }[n]();
}
/* =====================================================================
   Shapes, and the pictures made from them
   ===================================================================== */
const SAY={circle:'circle',oval:'oval',square:'square',rect:'rectangle',tri:'triangle',rtri:'right triangle',rtril:'right triangle',semi:'half circle',quarter:'quarter circle',dia:'diamond',trap:'trapezoid',hex:'hexagon',pent:'pentagon',star:'star',heart:'heart',para:'parallelogram'};
const poly=(w,h,pts)=>`<path d="M${pts.map(([x,y])=>`${(x*w/2).toFixed(1)} ${(y*h/2).toFixed(1)}`).join('L')}z" stroke-linejoin="round"/>`;
function geo(k,w,h){const a=w/2,b=h/2;switch(k){
  case 'circle':case 'oval':return `<ellipse rx="${a}" ry="${b}"/>`;
  case 'square':case 'rect':return `<rect x="${-a}" y="${-b}" width="${w}" height="${h}" rx="4"/>`;
  case 'tri':return poly(w,h,[[0,-1],[1,1],[-1,1]]);
  case 'rtri':return poly(w,h,[[-1,-1],[1,1],[-1,1]]);
  case 'rtril':return poly(w,h,[[1,-1],[1,1],[-1,1]]);
  case 'semi':return `<path d="M${-a} ${b}A${a} ${h} 0 0 1 ${a} ${b}z" stroke-linejoin="round"/>`;
  case 'quarter':return `<path d="M${-a} ${-b}A${w} ${h} 0 0 1 ${a} ${b}H${-a}z" stroke-linejoin="round"/>`;
  case 'dia':return poly(w,h,[[0,-1],[1,0],[0,1],[-1,0]]);
  case 'trap':return poly(w,h,[[-.6,-1],[.6,-1],[1,1],[-1,1]]);
  case 'para':return poly(w,h,[[-.5,-1],[1,-1],[.5,1],[-1,1]]);
  case 'hex':return poly(w,h,[[-.5,-1],[.5,-1],[1,0],[.5,1],[-.5,1],[-1,0]]);
  case 'pent':return poly(w,h,[[0,-1],[1,-.24],[.62,1],[-.62,1],[-1,-.24]]);
  case 'star':return poly(w,h,[0,1,2,3,4,5,6,7,8,9].map(i=>{const r=i%2?.45:1,t=-Math.PI/2+i*Math.PI/5;return[Math.cos(t)*r*1.05,Math.sin(t)*r*1.05]}));
  case 'heart':return `<path d="M0 ${b}C${-w*.75} ${-b*.1} ${-a*.75} ${-b*1.35} 0 ${-b*.5}C${a*.75} ${-b*1.35} ${w*.75} ${-b*.1} 0 ${b}z" stroke-linejoin="round"/>`;
}}
// quarter-turns after which a shape looks the same again
const symm=(k,w,h)=>k==='circle'?1:k==='square'||(k==='dia'&&w===h)?90:['rect','oval','dia','para','hex'].includes(k)?180:360;
const bit=(s,extra)=>`<g transform="translate(${s.x} ${s.y}) rotate(${s.r})" ${extra||`fill="${s.c}"`}>${geo(s.k,s.w,s.h)}</g>`;
const slotsOf=pic=>pic.p.map((s,i)=>({i,k:s[0],x:s[1],y:s[2],w:s[3],h:s[4],r:s[5]||0,c:s[6],inner:!!s[7]}));
const eye=(x,y,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x+r*.35}" cy="${y-r*.4}" r="${r*.35}" fill="#fff"/>`;
const grin=(x,y,k=1)=>`<path d="M${x-8*k} ${y}q${8*k} ${9*k} ${16*k} 0" fill="none" stroke="${INK}" stroke-width="${4*k}" stroke-linecap="round"/>`;
const cheek=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff6f8e" opacity=".55"/>`;
// Each piece: shape, x, y, width, height, turn, colour, 1 = sits on top of another piece
const PICS={
fish:{say:'fish',p:[['tri',240,158,96,78,-90,'#ff8a1f'],['semi',138,95,84,42,0,'#ff8a1f'],['oval',140,158,170,112,0,'#ffc928'],['tri',150,222,54,40,180,'#ff8a1f'],['rect',160,158,26,92,0,'#fff3c4',1],['circle',96,142,36,36,0,'#ffffff',1],['circle',36,84,34,34,0,'#8fe0f5']],d:eye(92,144,10)+grin(80,178,1.2)},
boat:{say:'sailboat',p:[['circle',250,56,64,64,0,'#ffc928'],['rect',150,132,18,160,0,'#a8683c'],['rtri',212,132,96,130,0,'#ff4f8b'],['rtril',98,146,74,102,0,'#8a4fe0'],['tri',126,42,34,42,-90,'#ff8a1f'],['trap',150,240,230,62,180,'#2f8bff']],d:'<g fill="#fff"><circle cx="100" cy="238" r="9"/><circle cx="150" cy="238" r="9"/><circle cx="200" cy="238" r="9"/></g>'},
cat:{say:'cat',p:[['oval',238,214,32,112,24,'#e08a3c'],['oval',150,214,124,140,0,'#ffab52'],['tri',108,60,52,54,-18,'#ffab52'],['tri',192,60,52,54,18,'#ffab52'],['circle',150,110,122,122,0,'#ffbd70'],['oval',118,278,54,30,0,'#fff1dd'],['oval',182,278,54,30,0,'#fff1dd'],['heart',150,206,44,40,0,'#ff4f8b',1]],d:eye(126,104,8)+eye(174,104,8)+'<path d="M144 121h12l-6 7z" fill="#ff4f8b"/><path d="M150 128q-9 11-18 3M150 128q9 11 18 3M84 116l-24-5M84 128l-24 4M216 116l24-5M216 128l24 4" stroke="#2a2350" stroke-width="3.5" fill="none" stroke-linecap="round"/>'},
castle:{say:'castle',p:[['square',150,206,130,130,0,'#ffb3d1'],['rect',58,196,64,150,0,'#d9a5f2'],['rect',242,196,64,150,0,'#d9a5f2'],['tri',58,86,86,70,0,'#8a4fe0'],['tri',242,86,86,70,0,'#8a4fe0'],['trap',150,122,110,40,0,'#ff8fbf'],['tri',150,70,74,64,0,'#ff4f8b'],['semi',150,240,58,62,0,'#7a3f9e',1],['dia',58,172,32,44,0,'#ffe27a',1],['dia',242,172,32,44,0,'#ffe27a',1]],d:'<path d="M150 38V14l24 9-24 9" fill="#ffc928" stroke="#ffc928" stroke-width="4" stroke-linejoin="round"/><circle cx="164" cy="246" r="4" fill="#ffe27a"/>'},
butterfly:{say:'butterfly',p:[['oval',84,112,128,96,28,'#ff6fb1'],['oval',216,112,128,96,-28,'#ff6fb1'],['circle',100,214,88,88,0,'#8a4fe0'],['circle',200,214,88,88,0,'#8a4fe0'],['oval',150,168,32,160,0,'#3f3d9e'],['circle',150,78,50,50,0,'#5a56c4'],['heart',80,112,46,42,0,'#ffe27a',1],['heart',220,112,46,42,0,'#ffe27a',1],['circle',98,218,34,34,0,'#8fe0f5',1],['circle',202,218,34,34,0,'#8fe0f5',1]],d:'<path d="M140 56Q130 30 112 28M160 56Q170 30 188 28" stroke="#3f3d9e" stroke-width="6" fill="none" stroke-linecap="round"/>'+`<g fill="#fff"><circle cx="141" cy="76" r="8"/><circle cx="159" cy="76" r="8"/></g>`+eye(142,77,5)+eye(158,77,5)+'<path d="M143 89q7 6 14 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'},
airplane:{say:'airplane',p:[['rtri',56,108,58,70,0,'#ff4b3e'],['oval',152,162,240,80,0,'#ffffff'],['para',166,216,120,56,180,'#2f8bff'],['para',176,110,80,34,0,'#7fb8ff'],['semi',246,142,52,30,0,'#8fe0f5',1],['circle',112,152,28,28,0,'#ffc928',1],['circle',152,152,28,28,0,'#ffc928',1],['circle',192,152,28,28,0,'#ffc928',1],['oval',278,162,18,96,0,'#ff8a1f']],d:grin(238,180,1.2)},
princess:{say:'princess',p:[['oval',150,104,108,124,0,'#7a4a21'],['oval',94,176,26,88,38,'#f3b98a'],['oval',206,176,26,88,-38,'#f3b98a'],['tri',150,216,176,152,0,'#ff6fb1'],['trap',150,152,64,42,180,'#ff4f8b'],['circle',150,96,76,76,0,'#f9cda4'],['semi',150,68,84,36,0,'#7a4a21'],['pent',150,34,50,38,0,'#ffc928'],['heart',150,232,48,44,0,'#ffe27a',1],['trap',150,282,190,22,0,'#ffd1e6']],d:eye(136,98,5)+eye(164,98,5)+cheek(126,110)+cheek(174,110)+grin(150,112,.9)+'<circle cx="150" cy="34" r="6" fill="#ff4f8b"/>'},
elephant:{say:'elephant',p:[['rtri',266,160,30,54,0,'#7c8fd0'],['rect',126,244,42,74,0,'#8fa2e0'],['rect',216,244,42,74,0,'#8fa2e0'],['oval',176,168,180,130,0,'#9db0ec'],['rect',38,186,32,120,8,'#8fa2e0'],['circle',78,122,112,112,0,'#b0c1f5'],['semi',128,118,92,58,90,'#ff9ec4'],['quarter',70,186,34,34,0,'#ffffff'],['trap',182,102,96,28,0,'#ffc928'],['tri',182,70,42,38,0,'#ff4f8b']],d:eye(66,114,8)+cheek(84,146,9)+'<path d="M106 278h40M196 278h40" stroke="#fff" stroke-width="5" stroke-dasharray="8 6"/>'},
unicorn:{say:'unicorn',p:[['oval',262,192,36,104,-24,'#ff8fc0'],['rect',116,248,30,82,0,'#eadcf7'],['rect',208,248,30,82,0,'#eadcf7'],['oval',166,186,160,90,0,'#ffffff'],['para',104,142,86,86,0,'#ffffff'],['oval',72,104,96,56,-22,'#ffffff'],['tri',84,34,28,66,-8,'#ffc928'],['tri',112,66,28,38,14,'#eadcf7'],['circle',140,86,44,44,0,'#8a4fe0'],['circle',152,122,44,44,0,'#ff6fb1'],['circle',158,156,40,40,0,'#17b3c4'],['star',190,190,44,44,0,'#ffe27a',1]],d:eye(74,96,7)+cheek(66,118,8)+'<circle cx="36" cy="112" r="3.500" fill="#2a2350"/><path d="M34 126q8 6 16 0" stroke="#2a2350" stroke-width="3.500" fill="none" stroke-linecap="round"/>'},
whale:{say:'whale',p:[['oval',222,86,72,34,28,'#2f6fe0'],['oval',276,86,72,34,-28,'#2f6fe0'],['quarter',232,150,58,110,90,'#3f85f5'],['semi',134,190,220,130,0,'#3f85f5'],['trap',134,262,220,30,180,'#d9ecff'],['tri',160,226,54,42,180,'#2f6fe0',1],['circle',70,196,36,36,0,'#ffffff',1],['oval',92,82,26,64,-24,'#8fe0f5'],['oval',132,82,26,64,24,'#8fe0f5']],d:eye(68,198,9)+grin(66,234,1.4)+cheek(98,220,9)},
swan:{say:'swan',p:[['rtri',262,172,54,66,0,'#eadcf7'],['semi',160,232,196,92,180,'#ffffff'],['rect',84,160,32,124,0,'#ffffff'],['circle',80,96,60,60,0,'#ffffff'],['tri',36,102,28,42,-90,'#ff8a1f'],['quarter',178,170,112,78,0,'#d7c3f0'],['trap',84,58,42,24,180,'#ffc928'],['heart',158,232,42,38,0,'#ff8fc0',1]],d:eye(74,92,6)+'<path d="M30 284q18-12 36 0t36 0 36 0 36 0 36 0 36 0 36 0" stroke="#2f8bff" stroke-width="8" fill="none" stroke-linecap="round"/>'},
turtle:{say:'turtle',p:[['tri',38,220,34,42,-90,'#7ccf6b'],['rect',94,244,44,54,0,'#7ccf6b'],['rect',196,244,44,54,0,'#7ccf6b'],['circle',262,176,70,70,0,'#93de82'],['semi',146,166,200,120,0,'#2a9d5a'],['rect',146,230,210,24,0,'#ffc928'],['hex',146,146,56,48,0,'#8fe0a0',1],['hex',90,188,48,42,0,'#c9f2a8',1],['hex',202,188,48,42,0,'#c9f2a8',1]],d:eye(272,168,7)+grin(270,188)+cheek(250,188,7)},
dragon:{say:'dragon',p:[['tri',262,214,56,120,112,'#6c49c9'],['tri',196,92,110,110,24,'#ff8fc0'],['rect',132,250,38,62,0,'#7d5be0'],['rect',200,250,38,62,0,'#7d5be0'],['oval',164,194,150,106,0,'#8f6cf0'],['oval',158,212,84,58,0,'#ffe27a',1],['para',90,146,84,88,0,'#8f6cf0'],['oval',66,92,104,66,-10,'#a488fa'],['tri',92,44,26,42,14,'#ffc928'],['tri',62,40,26,42,-6,'#ffc928'],['dia',130,108,28,40,0,'#ff8fc0'],['circle',74,82,30,30,0,'#ffffff',1]],d:eye(72,83,8)+grin(48,108,1.1)+'<circle cx="24" cy="92" r="3.500" fill="#2a2350"/>'},
mermaid:{say:'mermaid',p:[['oval',150,108,120,140,0,'#e0483c'],['oval',98,170,24,82,36,'#c98a5c'],['oval',202,170,24,82,-36,'#c98a5c'],['rect',150,160,54,54,0,'#c98a5c'],['circle',150,92,78,78,0,'#dba072'],['semi',150,60,86,36,0,'#e0483c'],['tri',150,222,76,100,180,'#17b3c4'],['oval',118,280,76,32,-26,'#0fa08f'],['oval',182,280,76,32,26,'#0fa08f'],['trap',150,150,60,26,180,'#8a4fe0',1],['star',188,58,40,40,0,'#ffc928',1]],d:eye(136,94,5)+eye(164,94,5)+cheek(126,107)+cheek(174,107)+grin(150,108,.9)+'<path d="M134 196q8 8 16 0t16 0M140 214q5 6 10 0t10 0" stroke="#8fe8e0" stroke-width="4" fill="none" stroke-linecap="round"/>'},
carriage:{say:'royal carriage',p:[['circle',150,146,170,170,0,'#ff8a1f'],['oval',150,146,76,170,0,'#ffa84d',1],['semi',150,120,70,54,0,'#bfeaff',1],['rect',150,182,70,62,0,'#ffd9ae',1],['trap',150,60,96,26,0,'#ffc928'],['pent',150,30,46,38,0,'#ff4f8b'],['circle',78,246,86,86,0,'#8a4fe0'],['circle',222,246,86,86,0,'#8a4fe0'],['star',78,246,42,42,0,'#ffe27a',1],['star',222,246,42,42,0,'#ffe27a',1]],d:'<circle cx="172" cy="182" r="5" fill="#a8551c"/>'+smile(150,130,.9)},
axolotl:{say:'axolotl',p:[['oval',232,190,104,42,-16,'#ff9ec7'],['oval',158,196,120,66,0,'#ffb8d9'],['oval',124,238,24,42,10,'#ff9ec7'],['oval',178,238,24,42,-10,'#ff9ec7'],['oval',74,104,54,22,-32,'#ff5da2'],['oval',60,132,58,22,-6,'#ff4f8b'],['oval',72,162,54,22,24,'#ff5da2'],['oval',196,104,54,22,32,'#ff5da2'],['oval',210,132,58,22,6,'#ff4f8b'],['oval',198,162,54,22,-24,'#ff5da2'],['oval',135,134,118,96,0,'#ffc7e1'],['heart',166,196,30,26,0,'#ff5da2',1]],d:eye(110,128,8)+eye(160,128,8)+cheek(96,146,8)+cheek(174,146,8)+'<path d="M120 148q15 11 30 0" stroke="#2a2350" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M242 182q20-12 30 2" stroke="#ff5da2" stroke-width="5" fill="none" stroke-linecap="round"/>'}
};
/* Seven spaceships, one for each trip */
const fins=(y,w,h,c,x=0)=>[['rtril',150-x-w/2,y,w,h,0,c],['rtri',150+x+w/2,y,w,h,0,c]];
const SHIPS=[
 {p:[['tri',150,50,88,70,0,'#ff4b3e'],['square',150,129,88,88,0,'#ffffff'],['rect',150,199,88,52,0,'#ffc928'],...fins(196,42,72,'#ff4b3e',44),['trap',150,240,56,30,0,'#5d6699'],['circle',150,128,46,46,0,'#8fe0f5',1]]},
 {p:[['semi',150,50,96,62,0,'#8a4fe0'],['square',150,129,96,96,0,'#ffffff'],['trap',150,204,120,54,0,'#17b3c4'],...fins(208,40,64,'#8a4fe0',58),['trap',150,246,62,28,0,'#5d6699'],['hex',150,122,54,48,0,'#ffc928',1],['rect',150,164,70,14,0,'#ff4f8b',1],['tri',150,16,16,22,0,'#ff4f8b']].slice(0,8)},
 {p:[['tri',150,42,76,64,0,'#ff8a1f'],['rect',150,104,76,60,0,'#ffffff'],['rect',150,190,76,112,0,'#2f8bff'],['oval',84,178,40,120,0,'#ffc928'],['oval',216,178,40,120,0,'#ffc928'],['tri',84,248,40,26,0,'#5d6699'],['tri',216,248,40,26,0,'#5d6699'],['trap',150,260,52,28,0,'#5d6699'],['circle',150,104,42,42,0,'#8fe0f5',1],['star',150,184,50,50,0,'#ffe27a',1]]},
 {p:[['tri',150,38,64,56,0,'#ff4f8b'],['trap',150,92,104,52,0,'#ffffff'],['square',150,170,104,104,0,'#ffffff'],['para',72,206,64,62,0,'#17b3c4'],['para',228,206,64,62,0,'#17b3c4'],['trap',118,238,40,32,0,'#5d6699'],['trap',182,238,40,32,0,'#5d6699'],['semi',150,92,44,30,0,'#8fe0f5',1],['heart',150,166,50,46,0,'#ff4f8b',1],['dia',114,196,24,32,0,'#ffc928',1],['dia',186,196,24,32,0,'#ffc928',1]]},
 {p:[['semi',150,86,120,80,0,'#8fe0f5'],['oval',150,146,250,66,0,'#8a4fe0'],['trap',150,196,150,44,180,'#5d3db8'],['circle',62,146,34,34,0,'#ffc928',1],['circle',121,154,34,34,0,'#ff4f8b',1],['circle',179,154,34,34,0,'#ffc928',1],['circle',238,146,34,34,0,'#ff4f8b',1],['tri',104,238,34,46,0,'#ff8a1f'],['tri',196,238,34,46,0,'#ff8a1f'],['pent',150,240,42,42,0,'#ff8a1f'],['circle',150,30,30,30,0,'#ff4b3e'],['hex',150,90,48,42,0,'#7ccf6b',1]]},
 {p:[['tri',150,36,60,60,0,'#2f8bff'],['hex',150,100,110,72,0,'#ffffff'],['rect',150,178,70,84,0,'#ffc928'],...fins(176,56,86,'#2f8bff',35),['rect',66,190,24,92,0,'#ff4f8b'],['rect',234,190,24,92,0,'#ff4f8b'],['tri',66,130,24,30,0,'#8a4fe0'],['tri',234,130,24,30,0,'#8a4fe0'],['trap',150,236,56,32,0,'#5d6699'],['circle',150,100,46,46,0,'#8fe0f5',1],['quarter',134,176,32,32,-90,'#ff8a1f',1],['quarter',166,176,32,32,0,'#ff8a1f',1]]},
 {p:[['tri',150,34,56,56,0,'#ffc928'],['trap',150,82,90,40,0,'#ff4f8b'],['square',150,147,90,90,0,'#ffffff'],['trap',150,212,126,40,0,'#8a4fe0'],['quarter',84,150,84,40,-90,'#17b3c4'],['quarter',216,150,40,84,0,'#17b3c4'],['oval',52,196,30,90,0,'#ff8a1f'],['oval',248,196,30,90,0,'#ff8a1f'],['trap',112,248,40,32,0,'#5d6699'],['trap',188,248,40,32,0,'#5d6699'],['pent',150,140,56,54,0,'#8fe0f5',1],['star',116,212,28,28,0,'#ffe27a',1],['star',184,212,28,28,0,'#ffe27a',1],['para',150,180,60,14,0,'#ff8a1f',1]].slice(0,13)}
];
const artOf=pic=>slotsOf(pic).map(s=>bit(s)).join('')+(pic.d||'');

/* Small pictures on a 100 x 100 tile */
const cloudP=(c,y=0)=>`<path transform="translate(0 ${y})" d="M26 66a17 17 0 0 1 1-34 23 23 0 0 1 43-6 18 18 0 0 1 6 40z" fill="${c}"/>`;
const flake=(x,y,r,c)=>`<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="${r*.22}" stroke-linecap="round">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 ${-r}V${r}M${-r*.3} ${-r*.8}L0 ${-r*.5}L${r*.3} ${-r*.8}M${-r*.3} ${r*.8}L0 ${r*.5}L${r*.3} ${r*.8}" fill="none"/>`).join('')}</g>`;
const flame=(k=1,x=50,y=92)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C-34 0-36-32-20-50C-18-40-12-38-10-42C-14-62 0-76 8-82C6-66 32-52 30-24C28-6 14 0 0 0z" fill="#ff5a2e"/><path d="M0 0C-20 0-20-20-9-32C-7-26-3-26-1-30C2-38 4-42 6-46C8-34 19-28 17-14C15-3 8 0 0 0z" fill="#ffc928"/></g>`;
const treeP=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 0V-34H6V0z" fill="#9a5c32"/><circle cy="-52" r="26" fill="#35a853"/><circle cx="-18" cy="-38" r="17" fill="#2f9a4b"/><circle cx="18" cy="-38" r="17" fill="#45bd63"/></g>`;
const hillP=c=>`<path d="M6 84Q14 46 34 48Q48 26 64 44Q88 46 94 84z" fill="${c}"/>`;
const drops=(c,a)=>a.map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0-9Q7 1 7 5A7 7 0 0 1-7 5Q-7 1 0-9z" fill="${c}"/>`).join('');
const rockP=(c1,c2)=>`<path d="M12 80L20 46L44 24L74 32L90 60L84 80z" fill="${c1}" stroke="${c1}" stroke-width="8" stroke-linejoin="round"/><path d="M44 24L50 52L20 46M50 52L84 80M50 52L74 32" stroke="${c2}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
const heap=(c,c2,dots)=>`<path d="M6 84Q26 74 38 46Q50 28 62 46Q74 74 94 84z" fill="${c}"/>${dots.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c2}"/>`).join('')}`;
const TILE={
water:`<path d="M50 6Q86 48 86 64A36 32 0 0 1 14 64Q14 48 50 6z" fill="#2f9bff"/><path d="M28 62a22 20 0 0 0 16 20" stroke="#bfe6ff" stroke-width="7" fill="none" stroke-linecap="round"/>`,
fire:flame(1.08),
dirt:hillP('#8a5a34')+'<g fill="#6b4224"><circle cx="34" cy="64" r="5"/><circle cx="56" cy="56" r="4"/><circle cx="70" cy="70" r="6"/><circle cx="48" cy="76" r="4"/></g>',
air:'<g fill="none" stroke="#6fb7dd" stroke-width="9" stroke-linecap="round"><path d="M8 38H60a13 13 0 1 0-12-17"/><path d="M16 56H80a12 12 0 1 1-11 17"/><path d="M8 74H44a9 9 0 1 1-8 13"/></g>',
cold:flake(50,50,42,'#4bb4f0'),
sun:`<g stroke="#ff9d1f" stroke-width="8" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a} 50 50)" d="M50 4v10"/>`).join('')}</g><circle cx="50" cy="50" r="27" fill="#ffc928"/>`+smile(50,50,1),
mud:'<path d="M6 74Q4 58 24 56Q30 40 50 44Q74 36 80 54Q98 58 94 74Q88 88 50 88Q10 88 6 74z" fill="#7a4a28"/><path d="M22 66q14-8 28 0t28 0" stroke="#a87146" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="38" cy="32" r="7" fill="#7a4a28"/><circle cx="62" cy="24" r="5" fill="#7a4a28"/>',
steam:'<g fill="none" stroke="#a9b8d8" stroke-width="10" stroke-linecap="round"><path d="M26 66q-12-14 0-28t0-28M50 66q-12-14 0-28t0-28M74 66q-12-14 0-28t0-28"/></g><path d="M12 76h76q-4 16-22 16H34q-18 0-22-16z" fill="#ff5a4d"/>',
ice:'<path d="M18 34L50 18L84 34V72L50 90L18 72z" fill="#9fe0fb"/><path d="M18 34L50 50V90L18 72z" fill="#6cc6f0"/><path d="M18 34L50 18L84 34L50 50z" fill="#d9f5ff"/><path d="M60 58l12-6M60 70l8-4" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
waves:'<path d="M4 88V58Q18 26 42 30Q60 34 56 50Q48 42 42 50Q42 66 62 62Q82 58 96 46V88z" fill="#2f8bff"/><path d="M42 30Q60 34 56 50Q48 42 42 50" fill="#fff"/><path d="M12 76q12-9 24 0t24 0 24 0" stroke="#bfe0ff" stroke-width="5" fill="none" stroke-linecap="round"/>',
bonfire:flame(.62,26,78)+flame(.62,74,78)+flame(1,50,80)+'<path d="M16 76L84 92M84 76L16 92" stroke="#8a5230" stroke-width="11" stroke-linecap="round"/>',
dust:'<g fill="#d8b48a"><circle cx="30" cy="58" r="20"/><circle cx="54" cy="46" r="24"/><circle cx="74" cy="62" r="18"/><circle cx="48" cy="70" r="18"/></g><g fill="#a97b4e"><circle cx="20" cy="30" r="4"/><circle cx="80" cy="28" r="5"/><circle cx="50" cy="56" r="4"/><circle cx="66" cy="70" r="4"/><circle cx="32" cy="64" r="4"/><circle cx="92" cy="50" r="3"/></g>',
cloud:cloudP('#a9c4ea',6)+cloudP('#dce9fb',0),
rain:cloudP('#8b9cc4',-8)+drops('#2f9bff',[[28,72],[50,82],[72,72],[40,92],[62,94]]),
snow:heap('#e4f2ff','#fff',[])+flake(24,28,12,'#6fc3f2')+flake(72,22,14,'#6fc3f2')+'<path d="M34 62q14-8 26 2" stroke="#b9d9f2" stroke-width="5" fill="none" stroke-linecap="round"/>',
rainbow:`<g fill="none" stroke-width="8">${['#ff4b3e','#ff8a1f','#ffd12e','#35b44a','#2f8bff','#8a4fe0'].map((c,i)=>`<path d="M${8+i*7} 78A${42-i*7} ${46-i*7} 0 0 1 ${92-i*7} 78" stroke="${c}"/>`).join('')}</g><g fill="#fff" stroke="#cfe0f7" stroke-width="2"><path d="M4 86a9 9 0 0 1 4-16 11 11 0 0 1 20 2 8 8 0 0 1 0 14z"/><path d="M70 86a9 9 0 0 1 4-16 11 11 0 0 1 20 2 8 8 0 0 1 0 14z"/></g>`,
snowman:'<circle cx="50" cy="70" r="25" fill="#e4f2ff"/><circle cx="50" cy="36" r="18" fill="#f3f9ff"/><path d="M34 22h32M40 22V6h20v16z" fill="#2a2350" stroke="#2a2350" stroke-width="4" stroke-linejoin="round"/><path d="M36 50q14 8 28 0" stroke="#ff4f8b" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="44" cy="33" r="3" fill="#2a2350"/><circle cx="56" cy="33" r="3" fill="#2a2350"/><path d="M50 38l16 4-16 3z" fill="#ff8a1f"/><circle cx="50" cy="66" r="3.500" fill="#2a2350"/><circle cx="50" cy="78" r="3.500" fill="#2a2350"/><path d="M26 64L6 50M74 64l20-14" stroke="#8a5230" stroke-width="5" stroke-linecap="round"/>',
seed:'<path d="M50 10Q84 40 74 70Q66 92 50 92Q34 92 26 70Q16 40 50 10z" fill="#c98a4b"/><path d="M50 22Q34 48 42 78" stroke="#f1c890" stroke-width="7" fill="none" stroke-linecap="round"/>',
sprout:'<path d="M10 90Q14 70 50 70T90 90z" fill="#8a5a34"/><path d="M50 74V44" stroke="#35a853" stroke-width="8" stroke-linecap="round"/><path d="M50 48Q18 48 16 18Q48 16 50 48z" fill="#45bd63"/><path d="M50 48Q82 46 84 20Q54 18 50 48z" fill="#2f9a4b"/>',
flower:`<path d="M50 94V52" stroke="#35a853" stroke-width="7"/><path d="M50 82Q28 82 24 64Q46 62 50 82z" fill="#45bd63"/>${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a} 50 38)" cx="50" cy="19" rx="13" ry="17" fill="#ff6fb1"/>`).join('')}<circle cx="50" cy="38" r="12" fill="#ffc928"/>`,
tree:treeP(50,94,1.1),
apple:'<path d="M50 32Q26 18 14 40Q8 66 30 88Q40 94 50 88Q60 94 70 88Q92 66 86 40Q74 18 50 32z" fill="#ec3b34"/><path d="M50 32Q48 18 56 8" stroke="#8a5230" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M56 20Q70 4 84 14Q74 28 56 20z" fill="#35a853"/><path d="M26 46q-4 12 4 22" stroke="#ff9a94" stroke-width="7" fill="none" stroke-linecap="round"/>',
forest:treeP(24,84,.8)+treeP(78,84,.8)+treeP(50,96,1),
rock:rockP('#8d95ab','#b9c0d2'),
lava:'<path d="M4 70Q10 50 34 54Q40 34 60 42Q86 40 96 66Q98 90 50 90Q4 90 4 70z" fill="#e8341c"/><path d="M18 70q16-10 32 0t32-2" stroke="#ffc928" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="42" cy="26" r="7" fill="#ff7a2e"/><circle cx="64" cy="18" r="5" fill="#ff7a2e"/>',
sand:heap('#f3cf86','#d9a850',[[40,68,3],[52,56,3],[62,72,3],[30,78,3],[74,78,3],[50,78,3]]),
volcano:'<path d="M4 92L36 40H64L96 92z" fill="#7a5548"/><path d="M36 40H64L70 52Q62 66 56 52Q50 80 44 54Q36 62 32 48z" fill="#ff5a2e"/><path d="M50 40Q44 20 30 16M50 40V8M50 40Q58 20 72 16" stroke="#ffb01f" stroke-width="8" fill="none" stroke-linecap="round"/>',
brick:'<rect x="8" y="30" width="84" height="46" rx="6" fill="#d2553a"/><path d="M8 66v4a6 6 0 0 0 6 6h72a6 6 0 0 0 6-6v-4z" fill="#a83d27"/><g fill="#a83d27"><circle cx="30" cy="48" r="7"/><circle cx="50" cy="48" r="7"/><circle cx="70" cy="48" r="7"/></g>',
glass:'<path d="M22 12H78L70 90H30z" fill="#c9f0fb"/><path d="M25 40H75L70 90H30z" fill="#7fd3f5"/><path d="M34 22l4 56" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M22 12H78" stroke="#8ec9de" stroke-width="6" stroke-linecap="round"/>',
salt:'<path d="M28 34H72L80 86Q80 92 74 92H26Q20 92 20 86z" fill="#e4eefb"/><path d="M28 34Q28 12 50 12T72 34z" fill="#7d8bb8"/><g fill="#fff"><circle cx="42" cy="24" r="3"/><circle cx="50" cy="20" r="3"/><circle cx="58" cy="24" r="3"/></g><g fill="#9fb4d8"><rect x="36" y="54" width="9" height="9" rx="2"/><rect x="52" y="62" width="9" height="9" rx="2"/><rect x="42" y="74" width="9" height="9" rx="2"/><rect x="58" y="78" width="8" height="8" rx="2"/></g>',
sandcastle:'<g fill="#f0c674"><rect x="14" y="44" width="24" height="46"/><rect x="62" y="44" width="24" height="46"/><rect x="34" y="54" width="32" height="36"/><path d="M12 44V34h7v5h5v-5h6v5h4v-5h6v10zM60 44V34h7v5h5v-5h6v5h4v-5h6v10z"/></g><path d="M42 90V76a8 8 0 0 1 16 0v14z" fill="#b98535"/><path d="M50 54V22l18 7-18 7" fill="#ff4f8b" stroke="#ff4f8b" stroke-width="4" stroke-linejoin="round"/><path d="M4 92h92" stroke="#d9a850" stroke-width="7" stroke-linecap="round"/>',
sea:'<rect x="6" y="14" width="88" height="76" rx="16" fill="#1f78d8"/><path d="M6 40q11-9 22 0t22 0 22 0 22 0V74a16 16 0 0 1-16 16H22A16 16 0 0 1 6 74z" fill="#3f9df5"/><path d="M30 66q14-14 30 0l12-9v18l-12-9q-16 14-30 0z" fill="#ffc928"/><circle cx="39" cy="64" r="3" fill="#2a2350"/>',
ash:heap('#7c7f90','#55586b',[[42,66,4],[58,60,3],[52,76,4],[34,80,3],[70,80,3]])+'<path d="M50 28q-8-8 0-14t0-10" stroke="#b6b9c9" stroke-width="6" fill="none" stroke-linecap="round"/>',
crown:'<path d="M12 78L8 30L32 50L50 18L68 50L92 30L88 78z" fill="#ffc928" stroke="#ffc928" stroke-width="6" stroke-linejoin="round"/><rect x="12" y="70" width="76" height="14" rx="5" fill="#f0a312"/><circle cx="50" cy="18" r="7" fill="#ff4f8b"/><circle cx="8" cy="30" r="6" fill="#17b3c4"/><circle cx="92" cy="30" r="6" fill="#17b3c4"/><circle cx="50" cy="60" r="7" fill="#ff4f8b"/>',
wand:'<path d="M20 90L56 46" stroke="#8a4fe0" stroke-width="9" stroke-linecap="round"/><g transform="translate(62 36) rotate(12)" fill="#ffc928" stroke="#ffc928" stroke-width="6">'+geo('star',56,56)+'</g><circle cx="22" cy="28" r="4" fill="#ff6fb1"/><circle cx="86" cy="74" r="5" fill="#17b3c4"/><circle cx="32" cy="12" r="3" fill="#17b3c4"/>',
slipper:'<path d="M8 38Q22 70 58 74L92 78Q96 90 84 90H56Q30 90 20 70V90H10z" fill="#9fdcf7" stroke="#6cc0e6" stroke-width="4" stroke-linejoin="round"/><g transform="translate(72 74)" fill="#ff4f8b">'+geo('heart',20,18)+'</g><path d="M22 56q14 16 34 20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>',
bow:'<path d="M50 50Q22 18 10 28Q4 50 10 72Q22 82 50 50z" fill="#ff6fb1"/><path d="M50 50Q78 18 90 28Q96 50 90 72Q78 82 50 50z" fill="#ff6fb1"/><path d="M46 54L30 92M54 54L70 92" stroke="#ff4f8b" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="50" r="13" fill="#d62f72"/>',
gown:'<path d="M36 10L42 22H58L64 10L68 44L90 88Q50 100 10 88L32 44z" fill="#8a4fe0" stroke="#8a4fe0" stroke-width="5" stroke-linejoin="round"/><path d="M32 46h36" stroke="#ffc928" stroke-width="8"/><path d="M14 86q9 8 18 0 9 8 18 0 9 8 18 0 9 8 18 0" stroke="#e0c8ff" stroke-width="5" fill="none"/>',
shell:'<path d="M50 88L10 44Q14 12 50 12T90 44z" fill="#ffa9c9" stroke="#ffa9c9" stroke-width="6" stroke-linejoin="round"/><path d="M50 84L26 24M50 84V16M50 84L74 24M50 84L14 42M50 84L86 42" stroke="#f06a9d" stroke-width="5" stroke-linecap="round"/><path d="M34 90h32" stroke="#f06a9d" stroke-width="9" stroke-linecap="round"/>',
starfish:'<g transform="translate(50 52)" fill="#ff8a1f" stroke="#ff8a1f" stroke-width="10">'+geo('star',78,78)+'</g>'+smile(50,52,.9),
octopus:'<path d="M20 50Q18 12 50 12T80 50V64H20z" fill="#a05cf0"/><path d="M24 60q-2 22-14 26M38 62q0 20-6 28M62 62q0 20 6 28M76 60q2 22 14 26" stroke="#a05cf0" stroke-width="11" fill="none" stroke-linecap="round"/>'+smile(50,42,1.25),
bunny:'<ellipse cx="36" cy="26" rx="10" ry="24" fill="#f4e6ee"/><ellipse cx="64" cy="26" rx="10" ry="24" fill="#f4e6ee"/><ellipse cx="36" cy="28" rx="5" ry="16" fill="#ffb3d1"/><ellipse cx="64" cy="28" rx="5" ry="16" fill="#ffb3d1"/><circle cx="50" cy="64" r="30" fill="#fff" stroke="#f4e6ee" stroke-width="3"/>'+smile(50,62,1.1)+'<circle cx="28" cy="72" r="5" fill="#ffb3d1"/><circle cx="72" cy="72" r="5" fill="#ffb3d1"/>'
};
for(const n of ['fish','cat','castle','butterfly','unicorn','whale','swan','turtle','dragon','mermaid','carriage','elephant','princess','axolotl'])TILE[n]=`<g transform="scale(.333)">${artOf(PICS[n])}</g>`;
const gem=(c)=>`<path d="M28 18H72L92 44L50 90L8 44z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><path d="M8 44H92L50 90z" fill="#000" opacity=".12"/><path d="M28 18L34 44L50 90L66 44L72 18M34 44L50 18L66 44" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
const tile=(n,a='')=>svg('0 0 100 100',TILE[n],a);
// A dress-up princess: hair, gown and headpiece can each change
const HAIR=['#5a3418','#f2b632','#d9472f'],GOWN=['#ff4f8b','#2f8bff','#35b44a'],SKIN=['#f9cda4','#c98a5c','#8a5636'];
function lady(h,g,t){const hc=HAIR[h],gc=GOWN[g];return `<path d="M22 46Q18 14 50 14T78 46Q82 70 72 78H28Q18 70 22 46z" fill="${hc}"/><path d="M42 66h16l24 56Q50 134 18 122z" fill="${gc}"/><path d="M40 72L22 96M60 72L78 96" stroke="${SKIN[h]}" stroke-width="8" stroke-linecap="round"/><path d="M38 66h24l4 22H34z" fill="${gc}"/><path d="M34 90h32" stroke="#fff" stroke-opacity=".7" stroke-width="5"/><path d="M20 120q7.500 6 15 0t15 0 15 0 15 0" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none"/><circle cx="50" cy="44" r="21" fill="${SKIN[h]}"/><path d="M29 40Q32 22 50 22T71 40Q58 38 50 28Q42 38 29 40z" fill="${hc}"/>${eye(43,45,3.2)}${eye(57,45,3.2)}<path d="M45 54q5 4 10 0" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>${
  t===0?'<path d="M34 22L32 4L42 13L50 1L58 13L68 4L66 22z" fill="#ffc928" stroke="#ffc928" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="14" r="3.500" fill="#ff4f8b"/>'
  :t===1?'<path d="M50 14Q34 0 30 8T36 24Q42 24 50 14Q66 0 70 8T64 24Q58 24 50 14z" fill="#8a4fe0"/><circle cx="50" cy="15" r="5" fill="#ffc928"/>'
  :'<path d="M34 22L52-14L66 22z" fill="#17b3c4" stroke="#17b3c4" stroke-width="3" stroke-linejoin="round"/><path d="M52-12Q74-8 78 16" stroke="#ffd1e6" stroke-width="5" fill="none" stroke-linecap="round"/>'}`}
