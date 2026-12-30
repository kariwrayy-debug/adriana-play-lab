/* =====================================================================
   Pictures: the drawing kit
   One look everywhere: chunky rounded forms, no outlines, no blur, and a
   single flat band of darker colour on the lower right of every shape.
   ===================================================================== */
const svg=(vb,inner,a='')=>`<svg viewBox="${vb}" ${a} aria-hidden="true">${inner}</svg>`;

// Colour: dk = the same paint in shade (leans plum), lt = the same paint in light (leans cream)
const hx=c=>{c=c.slice(1);if(c.length===3)c=[...c].map(q=>q+q).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const blend=(a,b,k)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const dk=(c,k=.18)=>blend(c,'#5a1f5c',k), lt=(c,k=.35)=>blend(c,'#fffaf0',k);

// Paths for common solids
const circ=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`;
const oval=(x,y,a,b)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0z`;
const rr=(x,y,w,h,r)=>`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const arch=(x,y,w,h)=>`M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}z`;

// flat = one paint, line = a fat crayon stroke, form = a solid with its shade band
const flat=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`;
const line=(d,c,w=6,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const clipKey=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return'f'+h.toString(36)};
const form=(d,c,x=-4,y=-5,k=.17)=>{const i=clipKey(d);return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${dk(c,k)}"/><g clip-path="url(#${i})"><path d="${d}" transform="translate(${x} ${y})" fill="${c}"/></g>`};
// paint something only inside a shape
const inside=(d,inner)=>{const i=clipKey(d);return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${inner}</g>`};
const mirror=(w,inner)=>`<g transform="translate(${w} 0) scale(-1 1)">${inner}</g>`;

/* Faces */
const smile=(x,y,k=1,shut=false,ink=INK)=>`<g transform="translate(${x} ${y}) scale(${k})">${shut
  ?line('M-17-3q5 6 10 0M7-3q5 6 10 0',ink,3.6)
  :`<ellipse cx="-10.500" cy="-3.500" rx="7.800" ry="8.800" fill="#fffaf2"/><ellipse cx="10.500" cy="-3.500" rx="7.800" ry="8.800" fill="#fffaf2"/><ellipse cx="-9" cy="-2.800" rx="4.800" ry="5.900" fill="${ink}"/><ellipse cx="9" cy="-2.800" rx="4.800" ry="5.900" fill="${ink}"/><circle cx="-7.500" cy="-5.200" r="1.800" fill="#fff"/><circle cx="10.500" cy="-5.200" r="1.800" fill="#fff"/>`}
  <path d="M-7 8.500Q0 11 7 8.500Q6.500 17 0 17Q-6.500 17-7 8.500z" fill="#6d2440" stroke="#6d2440" stroke-width="1.500" stroke-linejoin="round"/><path d="M-4 14.500Q0 11.600 4 14.500Q2.500 16.600 0 16.600Q-2.500 16.600-4 14.500z" fill="#ff8791"/></g>`;
const eye=(x,y,r=6)=>`<ellipse cx="${x}" cy="${y}" rx="${r*.86}" ry="${r}" fill="${INK}"/><circle cx="${x+r*.28}" cy="${y-r*.4}" r="${r*.32}" fill="#fff"/>`;
const lash=(x,y,r,s=1)=>line(`M${x+s*r*.7} ${y-r*.75}l${s*r*.55} ${-r*.45}M${x+s*r*.95} ${y-r*.3}l${s*r*.62} ${-r*.18}`,INK,r*.3);
const grin=(x,y,k=1)=>line(`M${x-8*k} ${y}q${8*k} ${9*k} ${16*k} 0`,INK,4*k);
const laugh=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12-2Q0 3 12-2Q12 13 0 13Q-12 13-12-2z" fill="#6d2440" stroke="#6d2440" stroke-width="2.500" stroke-linejoin="round"/><path d="M-7 9Q0 3.500 7 9Q4.500 12.800 0 12.800Q-4.500 12.800-7 9z" fill="#ff8791"/></g>`;
const cheek=(x,y,r=7)=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.15}" ry="${r*.82}" fill="#ff6f7d" opacity=".5"/>`;

/* Pip the chick: still round, still in goggles */
const pipArt=(up)=>`
  ${line('M46 104v10M74 104v10','#e5793a',9)}${line('M37 116h15M68 116h15','#e5793a',7)}
  ${up?form('M24 66C8 58 0 38 6 20C8 14 15 14 18 20C24 32 34 40 38 54z','#f0a236')+form('M96 66C112 58 120 38 114 20C112 14 105 14 102 20C96 32 86 40 82 54z','#f0a236')
      :form('M18 58C6 66 2 82 8 94C11 99 17 98 20 94L30 76z','#f0a236')+form('M102 58C114 66 118 82 112 94C109 99 103 98 100 94L90 76z','#f0a236')}
  ${form('M56 26C44 20 41 8 49 3C55 3 59 8 60 13C63 4 72 1 78 6C77 16 72 23 65 27z','#f0a236',-2,-3)}
  ${form('M60 19C91 19 108 43 108 69C108 96 90 111 60 111C30 111 12 96 12 69C12 43 29 19 60 19z','#ffcb45',-5,-6)}
  <ellipse cx="59" cy="97" rx="27" ry="11" fill="#ffe39c"/>
  ${line('M13 55Q60 43 107 55','#5b3f74',9)}
  ${flat(circ(41,57,20.5),'#1f8a8a')}${flat(circ(79,57,20.5),'#1f8a8a')}${flat(circ(40,55.5,19),'#36bab3')}${flat(circ(78,55.500,19),'#36bab3')}
  ${flat(circ(41,57,13.5),'#eefaf4')}${flat(circ(79,57,13.5),'#eefaf4')}
  <ellipse cx="44" cy="58" rx="7" ry="8.200" fill="${INK}"/><ellipse cx="76" cy="58" rx="7" ry="8.200" fill="${INK}"/><circle cx="46.500" cy="54.500" r="2.700" fill="#fff"/><circle cx="78.500" cy="54.500" r="2.700" fill="#fff"/>
  ${up?`<path d="M49 78Q60 74 71 78Q70 95 60 97Q50 95 49 78z" fill="#a83c33"/><path d="M55 90q5-4 10 0q-2 6-5 6.500q-3-.5-5-6.500z" fill="#ff8791"/>`:''}
  ${form('M47 77C52 68 68 68 73 77C71 '+(up?'81 65 81 60 81C55 81 49 81':'86 64 91 60 91C56 91 49 86')+' 47 77z','#ee7f3c',-2,-3)}
  ${cheek(25,79,6.500)}${cheek(95,79,6.500)}`;
const pip=(up)=>svg('0 0 120 120',pipArt(up));

/* Buttons */
const STAR='M20 4.500Q21.500 4.500 22.400 6.400L26 13.700L34 14.900Q37.600 15.500 35 18.200L29.300 23.900L30.600 31.900Q31.100 35.400 28 33.800L20 29.700L12 33.800Q8.900 35.400 9.400 31.900L10.700 23.900L5 18.200Q2.400 15.500 6 14.900L14 13.700L17.600 6.400Q18.500 4.500 20 4.500z';
const starSvg=(on)=>svg('0 0 40 40',on?flat(STAR,'#d98a1e','transform="translate(0 2.500)"')+flat(STAR,'#fcc441')+line('M13.500 18.500l4-1.200 1.500-3.500','#ffe9a6',2.600):flat(STAR,'#e6d3b4'),on?'class="on"':'');
const ICON={
  home:svg('0 0 60 60',`${flat(rr(41,10,8,16,2),'#b8623c')}${form('M12 28H48V48Q48 53 43 53H17Q12 53 12 48z','#fff3dc',-3,-3)}${form(arch(24,35,13,18),'#2aa9a6',-2,-2)}${form('M27 8Q30 5.500 33 8L55 26.500Q57.500 30 54 31.500H6Q2.500 30 5 26.500z','#ef5b4c',-2,-3)}`),
  sound:m=>svg('0 0 60 60',`${form('M7 24Q7 21 10 21H18L31 10Q35 7.500 35 12V48Q35 52.500 31 50L18 39H10Q7 39 7 36z',m?'#a99bb0':'#ec5a8a',-3,-3)}${m?line('M43 23l12 14M55 23L43 37','#ef5b4c',6.500):line('M43 23q6 7 0 14M50 16q12 14 0 28','#7f62c0',5.600)}`),
  full:svg('0 0 60 60',line('M10 22V10h12M38 10h12v12M50 38v12H38M22 50H10V38','#7f62c0',7.500)),
  hint:svg('0 0 60 60',`${flat(rr(21,42,18,12,5),'#7f62c0')}${line('M22 48h16','#65499f',3)}${form('M30 4C43 4 50 13 50 23C50 33 42 36 40 44H20C18 36 10 33 10 23C10 13 17 4 30 4z','#ffd75c',-3,-3)}${line('M18 22q1-8 8-10','#fff3c4',4.500)}${line('M24 27l6 5 6-5M30 32v10','#e58a2c',4)}`),
  close:svg('0 0 60 60',line('M17 17l26 26M43 17L17 43','#ef5b4c',11)),
  lock:svg('0 0 60 60',`<g opacity=".75">${line('M19 28v-7a11 11 0 0 1 22 0v7','#fff3dc',6.500)}${form(rr(11,26,38,28,9),'#fff3dc',-3,-3)}${flat(circ(30,38,4.500),'#7a62a4')}${flat(rr(28,39,4,8,2),'#7a62a4')}</g>`),
  play:svg('0 0 60 60',flat('M18 13Q18 7 23.500 10L48 25.500Q53 30 48 34.500L23.500 50Q18 53 18 47z','#fffaf0')),
  mix:svg('0 0 60 60',`${line('M37 24L47 6','#ffdf85',7.500)}${flat('M9 25H51Q50 53 30 53Q10 53 9 25z','#fffaf0')}${flat(rr(5,20,50,9,4.500),'#ffe6ec')}${flat(circ(24,38,4),'#ec5a8a')}${flat(circ(35,43,3),'#2aa9a6')}${flat(circ(36,34,2.500),'#f9bd3a')}`),
  gear:svg('0 0 60 60',`<g fill="#6f8fb5">${[0,45,90,135].map(a=>`<rect x="24" y="4" width="12" height="52" rx="5" transform="rotate(${a} 30 30)"/>`).join('')}</g>${flat(circ(30,30,17.5),'#8aaad0')}${flat(circ(30,30,7.500),'#fff6e4')}`),
  next:svg('0 0 100 70',flat('M12 26H54V14Q54 6 61 11L89 31Q94 35 89 39L61 59Q54 64 54 56V44H12Q6 44 6 38V32Q6 26 12 26z','#fffaf0'))
};

/* Block people: soft cubes stacked in columns of five */
const BC=['','#ef5b4c','#f58a3c','#fbc53f','#5cb35f','#3f93d8','#7f62c0','#f48fb4','#2aa9a6','#4a4a9e','#a5673f'];
const U=44, cols=n=>Math.ceil(n/5);
const cell=(x,y,c,face)=>`<rect x="${x+1}" y="${y+1}" width="${U-2}" height="${U-2}" rx="11" fill="${dk(c,.24)}"/><rect x="${x+1}" y="${y+1}" width="${U-2}" height="${U-8}" rx="11" fill="${c}"/>${line(`M${x+8} ${y+13}q0-5.500 5.500-5.500h4`,lt(c,.5),3.600)}${face?`${cheek(x+7.500,y+U/2+7,4)}${cheek(x+U-7.500,y+U/2+7,4)}${smile(x+U/2,y+U/2-2,.88)}`:''}`;
const hole=(x,y,c)=>`<rect x="${x+4}" y="${y+4}" width="${U-8}" height="${U-8}" rx="10" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-opacity=".55" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="6 8"/>`;
const pos=(i)=>[Math.floor(i/5)*U,-(i%5+1)*U];
// Waving arms at the top of each side, boots at the bottom
const limbsArt=(w,yL,yR,cL,cR)=>`${line(`M6 ${yL}q-16-1-17-16`,dk(cL,.24),8)}${line(`M${w-6} ${yR}q16-1 17-16`,dk(cR,.24),8)}${flat(circ(-11.500,yL-18,7.500),cL)}${flat(circ(w+11.500,yR-18,7.500),cR)}
  ${line(`M${w/2-11} -4v8M${w/2+11} -4v8`,dk(cL,.34),8)}${flat(`M${w/2-22} 11q0-9 9-9h7v9z`,INK,'stroke="'+INK+'" stroke-width="2.500" stroke-linejoin="round"')}${flat(`M${w/2+22} 11q0-9-9-9h-7v9z`,INK,'stroke="'+INK+'" stroke-width="2.500" stroke-linejoin="round"')}`;
// Draws n blocks standing on y=0 from x=0. gone = how many have been taken away.
function tower(n,{gone=0,tag='',limbs=true,pop=false}={}){
  const c=BC[(n-1)%10+1],keep=n-gone,w=cols(n)*U,top=Math.min(keep,5)-1;let s='';
  if(limbs&&keep>0){
    const faceRows=Math.min(keep,5),rightRows=keep>5?Math.min(keep-5,5):faceRows;
    s+=limbsArt(w,-(faceRows-0.5)*U+4,-(rightRows-0.5)*U+4,c,c);
  }
  for(let i=0;i<n;i++){const[x,y]=pos(i);
    s+=i<keep?`<g ${tag?`data-b="${tag}${i}"`:''} class="${pop?'popin':''}" ${pop?`style="animation-delay:${i*90}ms"`:''}><g>${cell(x,y,c,i===top)}</g></g>`:hole(x,y,c)}
  return s;
}

function planetArt(n){ // in a 160 box
  const ball=(c,x='',r=58)=>form(circ(80,80,r),c,-r*.16,-r*.18,.2)+inside(circ(80,80,r-.5),x),
    face=(x,y,k)=>cheek(x-21*k,y+7*k,6*k)+cheek(x+21*k,y+7*k,6*k)+smile(x,y,k);
  return {
    Moon:()=>ball('#efe6ee',[[48,48,12],[112,112,15],[54,120,8],[112,46,8],[30,88,7]].map(([x,y,r])=>flat(circ(x,y,r),'#d3c5d8')+flat(circ(x+r*.18,y+r*.2,r*.78),'#e2d6e4')).join(''),52)+face(80,80,1.6),
    Mars:()=>ball('#ee6f4b',flat('M20 48Q50 34 78 46T140 40V28H20z','#d95538')+flat('M20 118Q56 104 92 118T146 110V142H20z','#d95538')+flat(circ(112,58,8),'#d95538'),50)+face(80,80,1.6),
    Jupiter:()=>ball('#f6cb95',flat('M8 46Q50 56 80 48T152 52V68Q110 72 80 66T8 64z','#e79c66')+flat('M8 102Q46 94 84 104T152 98V116Q110 122 76 116T8 118z','#e79c66')+flat(oval(114,110,15,9),'#cf5b3c'),66)+face(78,82,1.8),
    Saturn:()=>`<g transform="rotate(-12 80 80)">${line('M22 86Q-6 66 34 60M126 60Q166 66 138 86','#d9743f',14)}</g>`+ball('#ffd275',flat('M20 50Q80 66 140 50V40H20z','#f0b451'),50)+`<g transform="rotate(-12 80 80)">${line('M22 86Q80 128 138 86','#d9743f',14)}${line('M26 84Q80 123 134 84','#f79a5c',8)}</g>`+face(80,70,1.45),
    Uranus:()=>line('M50 14Q34 80 66 146','#5cb9c0',9,'transform="rotate(6 80 80)"')+ball('#92dedb',flat('M20 56Q80 72 140 56V46Q80 60 20 46z','#b9eee7'),54)+line('M58 18Q46 80 74 142','#d5f6ef',6,'transform="rotate(6 80 80)"')+face(88,80,1.55),
    Pluto:()=>ball('#ead2ba',flat('M84 124C42 100 54 68 82 88C104 66 130 94 84 124z','#fff4e2'),44)+face(80,68,1.3),
    Neptune:()=>ball('#4b86dc',flat('M20 60Q60 72 96 58T144 62V50Q110 48 80 54T20 48z','#6ea5ec')+line('M40 116q18 7 38 0M92 124q12 4 24-3','#8fc0f5',6),54)+face(80,82,1.6)
  }[n]();
}

/* Hand-cut lettering for signs: every letter is a few fat crayon strokes, so no font file is needed */
const GLYPH={A:[48,'M5 66L24 4L43 66M12 46H36'],B:[43,'M7 4V66H22Q38 66 38 50Q38 35 20 35M7 4H20Q35 4 35 19Q35 35 20 35H7'],C:[45,'M41 15Q35 4 25 4Q7 4 7 35Q7 66 25 66Q35 66 41 55'],D:[46,'M7 4V66H18Q41 66 41 35Q41 4 18 4z'],E:[40,'M35 4H7V66H35M7 35H30'],F:[38,'M35 4H7V66M7 35H29'],G:[48,'M41 15Q35 4 25 4Q7 4 7 35Q7 66 25 66Q42 66 42 41H28'],H:[47,'M7 4V66M40 4V66M7 35H40'],I:[17,'M8 4V66'],J:[36,'M29 4V48Q29 66 17 66Q6 66 5 53'],K:[43,'M7 4V66M37 4L9 38M18 30L38 66'],L:[36,'M7 4V66H32'],M:[57,'M7 66V4L28 40L50 4V66'],N:[47,'M7 66V4L40 66V4'],O:[53,'M27 4Q7 4 7 35Q7 66 27 66Q46 66 46 35Q46 4 27 4z'],P:[42,'M7 66V4H21Q38 4 38 21Q38 39 21 39H7'],Q:[53,'M27 4Q7 4 7 35Q7 66 27 66Q46 66 46 35Q46 4 27 4zM33 51L46 68'],R:[43,'M7 66V4H21Q37 4 37 20Q37 38 21 38H7M23 38L38 66'],S:[43,'M37 14Q32 4 22 4Q8 4 8 19Q8 31 22 35Q38 39 38 51Q38 66 22 66Q11 66 6 55'],T:[45,'M5 4H41M23 4V66'],U:[47,'M7 4V44Q7 66 23 66Q40 66 40 44V4'],V:[45,'M5 4L23 66L41 4'],W:[64,'M5 4L18 66L32 24L46 66L59 4'],X:[44,'M6 4L38 66M38 4L6 66'],Y:[44,'M5 4L22 36L39 4M22 36V66'],Z:[42,'M6 4H37L6 66H38'],
 a:[40,'M34 30V66M34 47Q34 29 20 29Q7 29 7 47Q7 66 20 66Q34 66 34 47'],b:[40,'M7 4V66M7 47Q7 29 20 29Q34 29 34 47Q34 66 20 66Q7 66 7 47'],c:[35,'M31 35Q27 29 20 29Q7 29 7 47Q7 66 20 66Q27 66 31 60'],d:[40,'M34 4V66M34 47Q34 29 20 29Q7 29 7 47Q7 66 20 66Q34 66 34 47'],e:[40,'M7 47H33Q34 29 20 29Q7 29 7 47Q7 66 21 66Q29 66 33 59'],f:[28,'M27 6Q14 2 14 18V66M5 31H25'],g:[40,'M34 30V70Q34 86 20 86Q11 86 8 80M34 47Q34 29 20 29Q7 29 7 47Q7 64 20 64Q34 64 34 47'],h:[39,'M7 4V66M7 47Q8 29 20 29Q32 29 32 45V66'],i:[16,'M8 31V66M8 11V12'],j:[20,'M12 31V74Q12 86 3 86M12 11V12'],k:[34,'M7 4V66M29 31L9 50M16 44L31 66'],l:[16,'M8 4V66'],m:[57,'M7 30V66M7 45Q8 29 18 29Q28 29 28 45V66M28 45Q30 29 40 29Q50 29 50 45V66'],n:[39,'M7 30V66M7 47Q8 29 20 29Q32 29 32 45V66'],o:[41,'M21 29Q7 29 7 47Q7 66 21 66Q34 66 34 47Q34 29 21 29z'],p:[40,'M7 30V86M7 47Q7 29 20 29Q34 29 34 47Q34 66 20 66Q7 66 7 47'],q:[40,'M34 30V86M34 47Q34 29 20 29Q7 29 7 47Q7 66 20 66Q34 66 34 47'],r:[27,'M7 30V66M7 47Q9 29 24 30'],s:[35,'M29 34Q25 29 18 29Q8 29 8 38Q8 45 18 47Q29 49 29 57Q29 66 18 66Q9 66 6 60'],t:[29,'M13 13V54Q13 66 25 65M4 31H25'],u:[39,'M7 30V50Q7 66 18 66Q32 66 32 49M32 30V66'],v:[37,'M5 30L19 66L32 30'],w:[52,'M5 30L16 66L26 38L36 66L47 30'],x:[36,'M6 30L30 66M30 30L6 66'],y:[38,'M6 30L20 62M33 30L20 66Q14 86 5 85'],z:[34,'M6 30H29L6 66H30'],
 0:[42,'M21 4Q6 4 6 35Q6 66 21 66Q36 66 36 35Q36 4 21 4z'],1:[26,'M5 16L17 4V66'],2:[42,'M7 18Q9 4 21 4Q36 4 36 19Q36 32 7 66H37'],3:[41,'M7 11Q12 4 21 4Q35 4 35 18Q35 33 18 33Q36 33 36 50Q36 66 21 66Q9 66 5 56'],4:[44,'M30 66V4L5 47H40'],5:[41,'M34 4H10L8 32Q36 24 36 46Q36 66 20 66Q9 66 5 57'],6:[41,'M31 6Q7 14 7 45Q7 66 21 66Q35 66 35 47Q35 30 21 30Q9 30 7 45'],7:[40,'M5 4H36L16 66'],8:[42,'M21 33Q8 30 8 18Q8 4 21 4Q34 4 34 18Q34 30 21 33Q6 37 6 51Q6 66 21 66Q36 66 36 51Q36 37 21 33z'],9:[41,'M10 64Q34 56 34 25Q34 4 20 4Q6 4 6 23Q6 40 20 40Q32 40 34 25'],
 '&':[48,'M42 66L13 24Q8 4 21 4Q33 4 31 17Q28 28 14 37Q5 46 8 56Q12 66 22 66Q38 66 41 42'],"'":[14,'M8 4L7 16'],'·':[20,'M10 38V39'],'-':[26,'M6 40H20'],'!':[16,'M8 4V46M8 64V65'],' ':[20,'']};
// paint = one colour or a list to cycle through. Returns the drawing and its width.
function letters(text,{k=1,paint=INK,shade='',w=12.5,wob=true}={}){
  const pal=[].concat(paint);let x=0,i=0,lo='',hi='';
  for(const ch of String(text)){const g=GLYPH[ch]||GLYPH['·'],c=pal[i%pal.length],t=`transform="translate(${x} ${wob?[0,2,-1.5,1,-2,1.5][i%6]:0}) rotate(${wob?[-2,1.5,-1,2.500,-1.500,1][i%6]:0} ${g[0]/2} 35)"`;
    if(g[1]){if(shade!==null)lo+=line(g[1],shade||dk(c,.3),w,t);hi+=line(g[1],c,w,t);i++}x+=g[0]+5}
  return{w:(x-5)*k,g:`<g transform="scale(${k})"><g transform="translate(0 6)">${lo}</g>${hi}</g>`};
}
const lettering=(text,o={})=>{const L=letters(text,{...o,k:1});return `<svg class="letters" viewBox="-8 -8 ${L.w+16} 104" role="img" aria-label="${text}">${L.g}</svg>`};

