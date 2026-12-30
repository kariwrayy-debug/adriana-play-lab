/* =====================================================================
   Places: every game happens somewhere
   Each scene is 1200 x 800, fills the screen and is anchored to the floor.
   Detail stays at the edges so the middle is calm enough to play on.
   ===================================================================== */
const sCloud=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})">${form(CLOUD,c,-3,-6,.09)}</g>`;
const sTree=(x,y,k)=>treeP(x,y,k);
const sPine=(x,y,k,c='#4f9f6a')=>`<g transform="translate(${x} ${y}) scale(${k})">${form('M-9 0V-24H9V0z','#a5673f',-3,0)}${form('M-46-20Q-52-20-48-27L-8-92Q0-104 8-92L48-27Q52-20 46-20z',c,-6,-4)}${form('M-36-62Q-42-62-38-69L-7-122Q0-132 7-122L38-69Q42-62 36-62z',lt(c,.12),-6,-4)}</g>`;
const sBush=(x,y,k,c='#5fb060')=>`<g transform="translate(${x} ${y}) scale(${k})">${form('M-70 0C-86-22-66-46-44-40C-38-68 4-72 14-48C36-66 66-46 60-28C80-24 82-6 72 0z',c,-5,-7)}</g>`;
const sTuft=(x,y,c='#5b9f4b')=>line(`M${x-9} ${y-9}L${x-3} ${y}M${x} ${y-15}V${y}M${x+9} ${y-9}L${x+3} ${y}`,c,5);
const sBloom=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${line('M0 0V22','#4f9f55',5)}${[0,72,144,216,288].map(a=>flat(circ(0,-9,7),c,`transform="rotate(${a})"`)).join('')}${flat(circ(0,0,6),'#fcc441')}</g>`;
const sShroom=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${form('M-14 0C-10-12-10-22-12-30H12C10-22 10-12 14 0z','#fff0d6',-3,0)}${form('M-40-28C-40-60-18-72 0-72C18-72 40-60 40-28Q40-22 32-22H-32Q-40-22-40-28z','#ef5b4c',-4,-6)}${sip('#fff0d6',[oval(-16,-46,8,7),oval(12,-54,9,7),oval(24,-36,6,5),oval(-26,-32,4,4)])}</g>`;
const sHill=(y,h,c,x=0)=>flat(`M-20 ${y+h*.5}Q${160+x} ${y-h*.5} ${420+x} ${y+h*.15}T${860+x} ${y}T1230 ${y+h*.35}V820H-20z`,c);
const sJar=(x,y,w,h,c)=>flat(rr(x,y-h,w,h,10),'#e8f6f2')+flat(rr(x,y-h*.62,w,h*.62,10),c)+flat(rr(x+w*.12,y-h-10,w*.76,14,5),dk(c,.2))+line(`M${x+10} ${y-h+14}V${y-20}`,'#fffaf2',5,'opacity=".7"');
const sBook=(x,y,w,h,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${form(rr(0,-h,w,h,5),c,-3,0)}${line(`M${w*.28} ${-h+16}H${w*.68}M${w*.28} ${-h+26}H${w*.68}`,lt(c,.55),4)}</g>`;
const sPlank=(y,c)=>flat(`M-20 ${y}H1220V820H-20z`,c)+flat(`M-20 ${y}H1220V${y+14}H-20z`,lt(c,.28))+[0,1,2].map(i=>line(`M-20 ${y+70+i*64}H1220`,dk(c,.12),5)+[120,430,760,1080].map(x=>line(`M${x+(i%2)*150} ${y+(i?10:22)+i*64}V${y+64+i*64}`,dk(c,.12),5)).join('')).join('');
const sBunting=(y,cs,n=12)=>line(`M-20 ${y}Q300 ${y+58} 600 ${y+20}T1220 ${y}`,'#fff0d6',6)+Array.from({length:n},(_,i)=>{const x=40+i*(1120/(n-1)),t=x/1200,yy=y+Math.sin(t*Math.PI*2)*(t<.5?34:-8)+12;return `<g transform="translate(${x} ${yy}) rotate(${t<.25?6:t<.5?-5:t<.75?4:-5})">${form('M-24 0H24Q28 0 26 4L4 46Q0 52-4 46L-26 4Q-28 0-24 0z',cs[i%cs.length],-3,-4)}</g>`}).join('');
const sDots=(c,stepX,stepY,draw)=>{let s='';for(let r=0;r*stepY<840;r++)for(let q=-1;q*stepX<1240;q++)s+=draw(q*stepX+(r%2)*stepX/2,r*stepY+20,c);return s};
const sFrame=(x,y,w,h,c,inner)=>form(rr(x,y,w,h,18),c,-5,-6)+flat(rr(x+16,y+16,w-32,h-32,8),'#fff6e4')+inner;

const SCENES={
  // Math: a sunny meadow
  math:['#c9ebe4',()=>flat(circ(150,170,104),'#fff0c0')+flat(circ(150,170,78),'#ffdc7c')+sCloud(300,70,1.7,'#fffaf2')+sCloud(860,40,2.1,'#fffaf2')+sCloud(1060,190,1.2,'#eaf6ef')
    +sHill(470,120,'#b4dd9a',60)+sPine(70,560,1,'#8cc686')+sPine(150,560,.75,'#8cc686')+sPine(1130,540,1.05,'#8cc686')+sHill(560,100,'#94cd7c')
    +sTree(60,690,1.75)+sTree(1140,680,1.9)+[210,262,314].map(x=>form(rr(x,590,20,86,8),'#fff0d6',-4,-3)).join('')+flat(rr(196,612,154,14,7),'#f2dcb8')+flat(rr(196,642,154,14,7),'#f2dcb8')
    +sHill(680,60,'#7dbd67')+sBush(980,712,1.1)+[[90,742,'#f585ae'],[390,756,'#fffaf2'],[520,768,'#fbc53f'],[720,760,'#f585ae'],[900,752,'#fffaf2'],[1090,750,'#fbc53f']].map(([x,y,c])=>sBloom(x,y,c,1.15)).join('')+[[170,772],[300,784],[640,782],[830,778],[1010,784]].map(([x,y])=>sTuft(x,y)).join('')],
  // Science: a tiled potion lab
  science:['#64bfae',()=>sDots('#5ab4a3',120,70,(x,y,c)=>flat(rr(x+4,y-14,112,62,10),c))
    +[[ -10,250,290],[910,250,300],[-10,430,210],[990,430,220]].map(([x,y,w])=>form(rr(x,y,w,24,8),'#e0a163',0,-7)).join('')
    +sJar(30,250,56,86,'#f58aa9')+sJar(104,250,44,62,'#fcc441')+sJar(166,250,66,104,'#8b70cb')+sJar(944,250,64,96,'#fcc441')+sJar(1026,250,46,66,'#4aa8e8')+sJar(1092,250,58,88,'#ef7a5c')
    +sBook(28,430,34,86,'#ef5b4c')+sBook(66,430,28,72,'#fbc53f')+sBook(98,430,38,94,'#3f93d8')+sBook(142,428,30,78,'#f07ba3',7)
    +`<g transform="translate(1044 430)">${form('M-34 0L-28-40H28L34 0z','#e5735a',-4,-3)}${flat(rr(-34,-48,68,16,7),'#f29478')}${form('M-2-46C-34-60-40-100-22-120C0-104 8-76-2-46z','#5fb060',-3,-4)}${form('M2-46C34-54 48-84 38-108C12-100 0-76 2-46z','#7cc576',-3,-4)}</g>`+sJar(1106,430,52,70,'#7cc576')
    +flat('M-20 610H1220V820H-20z','#3f9488')+flat('M-20 580H1220V636H-20z','#f4dcb2')+flat('M-20 624H1220V642H-20z','#d9b784')
    +[40,330,620,910].map(x=>form(rr(x,664,250,170,16),'#56ab9c',-6,-6)+flat(rr(x+100,684,50,12,6),'#f4dcb2')).join('')],
  // Building: a workshop with a pegboard
  build:['#f3a582',()=>sDots('#e8967a',60,60,(x,y,c)=>flat(circ(x,y,5),c))
    +`<g transform="translate(76 210) rotate(-8)">${form(rr(-9,0,18,150,8),'#c98850',-4,0)}${form(rr(-44,-24,88,44,12),'#7a768f',-5,-6)}</g><g transform="translate(180 200)">${form(rr(-8,60,16,96,7),'#ef5b4c',-3,0)}${form(rr(-5,0,10,66,4),'#b9b5c8',-2,0)}</g>`
    +`<g transform="translate(1034 196)">${form('M-60 0H60Q68 0 64 8L4 96Q0 102-4 96L-64 8Q-68 0-60 0z','#fbc53f',-5,-5)}${flat('M-24 22H24L0 58z','#f3a582')}</g><g transform="translate(1140 214) rotate(10)">${form(rr(-10,40,20,110,8),'#3f93d8',-4,0)}${form(circ(0,16,34),'#b9b5c8',-4,-5)}${flat('M-12-22H12V18Q0 28-12 18z','#f3a582')}</g>`
    +form(rr(-10,440,190,22,8),'#d58a4c',0,-6)+form(rr(1020,440,200,22,8),'#d58a4c',0,-6)
    +form(rr(20,384,56,56,10),'#2aa9a6',-5,-6)+form(rr(82,384,56,56,10),'#fbc53f',-5,-6)+form(rr(50,326,56,56,10),'#ec5a8a',-5,-6)
    +form('M1050 440L1086 374Q1090 366 1094 374L1130 440z','#8b70cb',-5,-5)+form(circ(1164,412,28),'#3f93d8',-5,-6)
    +sPlank(640,'#d58f58')],
  // Patterns: a little theatre
  patterns:['#f8b3c8',()=>sDots('#f4a4bd',150,110,(x,y,c)=>flat(circ(x+40,y+30,20),c)+flat(circ(x+40,y+30,9),'#f8b3c8'))
    +flat('M-20 650H1220V820H-20z','#c98850')+flat('M-20 650H1220V668H-20z','#e2a868')+[0,1,2].map(i=>line(`M-20 ${708+i*40}H1220`,'#b5753f',5)).join('')
    +form('M-20-20H190C176 120 210 260 150 400C120 480 150 580 130 676H-20z','#d9527f',-12,0)+line('M44 0C36 220 70 400 40 660M112 0C104 200 130 380 92 660','#bd3f6c',10)
    +form('M1220-20H1010C1024 120 990 260 1050 400C1080 480 1050 580 1070 676H1220z','#d9527f',-12,0)+line('M1156 0C1164 220 1130 400 1160 660M1088 0C1096 200 1070 380 1108 660','#bd3f6c',10)
    +[...Array(9)].map((_,i)=>form(`M${i*140-30}-30H${i*140+118}V54A74 62 0 0 1 ${i*140-30} 54z`,i%2?'#ec6a94':'#e25c8a',-5,-9)).join('')+[...Array(10)].map((_,i)=>flat(circ(i*140-26,58,11),'#fcc441')).join('')
    +flat(rr(118,364,44,18,9),'#fcc441')+flat(rr(1040,364,44,18,9),'#fcc441')],
  // Trails: a storybook forest
  trail:['#bfe6cf',()=>sCloud(140,60,1.7,'#f4fbf2')+sCloud(900,70,1.9,'#f4fbf2')+sHill(420,130,'#a3d6a0',80)+[40,130,1050,1150].map((x,i)=>sPine(x,560+i%2*24,1.35+i%2*.2,'#6db387')).join('')+sHill(560,90,'#88c67c')
    +sTree(36,720,2.3)+sTree(1166,716,2.3)+sHill(660,60,'#72b563')+sShroom(150,744,1.05)+sShroom(196,762,.65)+sBush(1050,736,1)+[[90,772,'#f585ae'],[270,772,'#fbc53f'],[960,770,'#fffaf2'],[1110,776,'#f585ae']].map(([x,y,c])=>sBloom(x,y,c,1.05)).join('')+[[340,788],[620,790],[850,786]].map(([x,y])=>sTuft(x,y,'#4f9446')).join('')],
  // Bridges: a wide river valley (the banks are part of the game picture)
  bridge:['#b8e3ee',()=>flat(circ(1040,150,66),'#ffdc7c')+sCloud(150,70,2,'#fffaf2')+sCloud(560,40,1.6,'#fffaf2')+sCloud(820,150,1.2,'#e6f5f3')+flat('M-20 520L150 330Q170 310 190 330L330 480L430 390Q448 374 466 390L640 540z','#a9c9d8')+flat('M560 540L800 320Q820 302 840 320L960 430L1040 370Q1056 358 1072 370L1230 500V560z','#a9c9d8')+flat('M126 357L150 330Q170 310 190 330L214 356Q190 372 170 356Q148 372 126 357z','#f1f8f6')+flat('M774 344L800 320Q820 302 840 320L866 343Q842 362 820 344Q796 362 774 344z','#f1f8f6')+sHill(480,90,'#a8d797')+sHill(560,60,'#93cb80',90)],
  // Painting: an art studio
  paint:['#fbdccb',()=>sDots('#f7cfbb',200,150,(x,y,c)=>line(`M${x+40} ${y+60}q16-22 32 0t32 0`,c,9))
    +sFrame(28,190,150,180,'#2aa9a6',`<g transform="translate(46 214) scale(1.15)">${TILE.flower}</g>`)+sFrame(1030,180,150,150,'#8b70cb',`<g transform="translate(1056 206)">${TILE.sun}</g>`)+sFrame(1050,360,130,130,'#fbc53f',`<g transform="translate(1076 386) scale(.78)">${TILE.apple}</g>`)
    +flat('M40 470C20 440 60 410 90 430C120 400 170 430 156 460C186 480 160 516 130 504C110 530 70 520 66 500C40 506 26 486 40 470z','#f585ae')+sip('#f585ae',[circ(28,424,9),circ(176,428,7),circ(170,524,8)])
    +sPlank(660,'#e0a26c')+`<g transform="translate(90 700)">${form(rr(-34,-64,68,72,12),'#3f93d8',-6,-4)}${line('M-16-64L-26-124M4-64V-134M20-64L32-116','#d58f58',10)}${line('M-27-130l2 10M4-142v14M34-124l-3 12','#ec5a8a',15)}</g>`+`<g transform="translate(1110 700)">${form(rr(-40,-44,80,52,12),'#ef5b4c',-6,-5)}${flat(oval(0,-44,38,11),'#fcc441')}</g>`],
  // Tracing: a bright classroom
  trace:['#bfe0ee',()=>sDots('#b1d6e7',130,110,(x,y,c)=>line(`M${x+50} ${y+34}v24M${x+38} ${y+46}h24`,c,8))
    +sBunting(96,['#ef5b4c','#fbc53f','#2aa9a6','#f07ba3','#8b70cb'],11)
    +`<g transform="translate(100 520)">${line('M0 0V-26','#c98850',12)}${form(rr(-46,-8,92,18,9),'#c98850',-3,-4)}${line('M-50-140A76 76 0 0 0 48-42','#e2a868',9)}${form(circ(0,-100,58),'#5cb0e4',-6,-7)}${inside(circ(0,-100,58),flat('M-50-120Q-30-160 0-140Q10-120-14-108Q-20-84-44-92zM10-96Q36-116 60-96V-50H26Q4-70 10-96z','#7cc576'))}</g>`
    +form(rr(-10,522,230,22,8),'#e0a163',0,-6)+form(rr(1000,522,220,22,8),'#e0a163',0,-6)+sBook(1030,522,36,96,'#ec5a8a')+sBook(1072,522,30,78,'#fbc53f')+sBook(1106,522,40,104,'#2aa9a6')+sBook(1152,520,30,84,'#8b70cb',6)
    +sPlank(660,'#dba46f')],
  // Jigsaws: a cosy corner table
  jigsaw:['#a9c8ea',()=>Array.from({length:11},(_,i)=>flat(`M${i*120-30}-10H${i*120+30}V700H${i*120-30}z`,'#9fbfe4')).join('')
    +sFrame(30,170,160,140,'#ef7a5c',`<g transform="translate(66 196) scale(.88)">${TILE.fish}</g>`)+sFrame(1020,160,150,170,'#fbc53f',`<g transform="translate(1048 196) scale(.95)">${TILE.bunny}</g>`)
    +`<g transform="translate(100 640)">${line('M0 0V-150','#c98850',14)}${form('M-74-130L-46-226Q-42-236-32-236H32Q42-236 46-226L74-130Q76-120 66-120H-66Q-76-120-74-130z','#f07ba3',-7,-6)}${flat(oval(0,-2,50,12),'#c98850')}</g>`
    +`<g transform="translate(1100 640)">${form('M-46 0L-38-60H38L46 0z','#2aa9a6',-5,-4)}${[-40,-14,14,40].map((a,i)=>form('M0-56C-22-90-16-140 0-160C16-140 22-90 0-56z',i%2?'#7cc576':'#5fb060',-4,-4).replace(/^/,`<g transform="rotate(${a} 0 -50)">`)+'</g>').join('')}</g>`
    +sPlank(640,'#d08a55')],
  // Discovery book: the library
  book:['#8f74cc',()=>[150,350,550,750].map((y,r)=>flat(`M-20 ${y-170}H1220V${y}H-20z`,r%2?'#7a5fb8':'#7459b2')+Array.from({length:30},(_,i)=>{const c=['#ef5b4c','#fbc53f','#2aa9a6','#f07ba3','#3f93d8','#f58a3c'][(i*7+r*3)%6];return (i*5+r*4)%9>6?'':flat(rr(i*42-10,y-(86+(i*37+r*23)%56),34,(86+(i*37+r*23)%56),6),blend(c,'#7a5fb8',.62))}).join('')+flat(rr(-20,y,1240,24,4),'#a98bd9')+flat(`M-20 ${y+16}H1220V${y+26}H-20z`,'#684fa3')).join('')],
  // Level up: a stage full of light
  levelup:['#5b4694',()=>Array.from({length:14},(_,i)=>flat('M600 430L540-500H660z','#6a53a6',`transform="rotate(${i*360/14} 600 430)"`)).join('')+[[110,140,1.6],[260,300,1],[1060,150,1.7],[930,310,1.1],[170,540,1.2],[1070,520,1.1],[420,110,.8],[790,100,.9]].map(([x,y,k])=>starP(x,y,k)).join('')+flat('M-20 700Q600 610 1220 700V820H-20z','#4a3880')+flat('M-20 740Q600 660 1220 740V820H-20z','#3f2f70')]
};
const SCENE_OF={math:'math',science:'science',shapes:'build',build:'build',patterns:'patterns',code:'trail',trail:'trail',bridge:'bridge',paint:'paint',trace:'trace',jigsaw:'jigsaw',book:'book',levelup:'levelup'};
const sceneMemo={};
const backdrop=id=>sceneMemo[id]||(sceneMemo[id]=`<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="background:${SCENES[id][0]};width:100%;height:100%;overflow:hidden">${flat('M-900-900H2100V900H-900z',SCENES[id][0])}${SCENES[id][1]()}</svg>`);
// Puts a place behind the game. Unknown ids simply leave the plain colour showing.
function setScene(id){
  let el=document.getElementById('scene');
  if(!el){el=document.createElement('div');el.id='scene';document.body.prepend(el)}
  const s=SCENE_OF[id]||'';if(el.dataset.s===s)return;el.dataset.s=s;
  el.innerHTML=s?backdrop(s):'';if(s)document.body.style.background=SCENES[s][0];
}

