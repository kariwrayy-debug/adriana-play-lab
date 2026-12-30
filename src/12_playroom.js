/* =====================================================================
   Living Playroom Home Screen
   One dollhouse room, full of big chunky toys. Every toy opens a real
   game, the window switches Day/Night, the fairy lights switch on and
   off, and Pip + the pink Axolotl (+ unlocked Shape Picture friends!)
   can be dragged around the rug.
   ===================================================================== */
let roomNight=store.get('roomNight',false);
let roomLights=store.get('roomLights',true);

function roomFriendPos(key,def){
  const all=store.get('roomPos',{});
  return all[key]||def;
}
function saveRoomFriendPos(key,x,y){
  const all=store.get('roomPos',{});
  all[key]=[Math.round(x),Math.round(y)];
  store.set('roomPos',all);
}

function playroom(){
  clear();setScene('');
  app.className='playroom';
  document.body.style.background=roomNight?'#4a5a86':'#8ed0c4';

  const lvBadge=(x,y,g,col)=>`<g class="toy-badge" transform="translate(${x} ${y})"><circle cy="3" r="18" fill="${dk(col,.35)}"/><circle r="18" fill="#fff6e4"/><circle r="13.500" fill="${col}"/><text y="6" font-size="17" font-weight="900" fill="#fffaf0">${D[g].lv}</text></g>`;
  const floorShade=(x,y,a,b)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#5a1f3c" opacity=".16"/>`;

  // Unlocked friends from Shape Pictures (always show Pip + pink Axolotl!)
  const extraPool=['cat','princess','unicorn','dragon','butterfly','mermaid','swan','turtle'];
  const unlocked=extraPool.filter(n=>D.book.shapes.includes(n)).slice(0,4);
  const friendSpots=[[392,604],[462,694],[742,694],[812,604]];

  /* --- the room itself --- */
  const shell=`
    <pattern id="roomPaper" width="104" height="104" patternUnits="userSpaceOnUse">${[[26,24],[78,76]].map(([x,y])=>line(`M${x} ${y+16}V${y-2}`,'#7fc4b7',5)+flat(`M${x} ${y+6}C${x-16} ${y+4} ${x-18} ${y-8} ${x-16} ${y-12}C${x-4} ${y-12} ${x+1} ${y-4} ${x} ${y+6}zM${x} ${y+2}C${x+16} ${y} ${x+18} ${y-12} ${x+16} ${y-16}C${x+4} ${y-16} ${x-1} ${y-8} ${x} ${y+2}z`,'#7fc4b7')).join('')}</pattern>
    <rect x="-1400" y="-1500" width="4000" height="2050" fill="#8ed0c4"/><rect x="-1400" y="-1500" width="4000" height="1940" fill="url(#roomPaper)"/>
    <rect x="-1400" y="436" width="4000" height="110" fill="#fbd9bd"/>${Array.from({length:44},(_,i)=>`<rect x="${-1400+i*92}" y="454" width="76" height="70" rx="12" fill="#f6cba9"/>`).join('')}
    <rect x="-1400" y="424" width="4000" height="20" rx="8" fill="#fff3dc"/><rect x="-1400" y="438" width="4000" height="7" fill="#e9c29c"/>
    <rect x="-1400" y="530" width="4000" height="20" fill="#fff3dc"/>
    <rect x="-1400" y="548" width="4000" height="1500" fill="#e39a6a"/><rect x="-1400" y="548" width="4000" height="9" fill="#c97f52"/>
    ${Array.from({length:18},(_,i)=>{const y=604+i*58+(i>3?i*4:0);return `<path d="M-1400 ${y}H2600" stroke="#d1885a" stroke-width="5"/>`+Array.from({length:14},(_,q)=>`<path d="M${-1300+q*290+(i%3)*96} ${y-(i?56:46)}V${y}" stroke="#d1885a" stroke-width="5"/>`).join('')}).join('')}
    <g transform="translate(600 652)">${Array.from({length:30},(_,i)=>{const a=i/30*Math.PI*2;return `<circle cx="${(Math.cos(a)*292).toFixed(1)}" cy="${(Math.sin(a)*82+7).toFixed(1)}" r="19" fill="#c9527c"/>`}).join('')}${Array.from({length:30},(_,i)=>{const a=i/30*Math.PI*2;return `<circle cx="${(Math.cos(a)*292).toFixed(1)}" cy="${(Math.sin(a)*82).toFixed(1)}" r="19" fill="#f07ba3"/>`}).join('')}
      <ellipse rx="292" ry="84" fill="#f07ba3"/><ellipse rx="256" ry="69" fill="#fff0d6"/><ellipse rx="222" ry="56" fill="#fbc53f"/><ellipse rx="184" ry="43" fill="#fff0d6"/><ellipse rx="148" ry="31" fill="#f8aac6"/></g>`;

  /* --- left: the big cubby shelf --- */
  const CUB='#f2ab4a';
  const shelf=`${floorShade(182,566,158,13)}${form(rr(38,132,288,432,20),CUB,-7,-5)}${flat(rr(30,120,304,26,12),dk(CUB,.2))}${flat(rr(30,116,304,24,12),lt(CUB,.18))}
    ${[[156,'#2b8a86'],[292,'#b94a6d'],[428,'#5f4696']].map(([y,c])=>flat(rr(58,y,244,118,12),dk(c,.28))+flat(rr(58,y+8,244,110,12),c)).join('')}
    <g transform="translate(76 116)">${form('M-22 0L-17-34H17L22 0z','#ef5b4c',-3,-2)}${form(rr(-22,-40,44,12,5),'#f58a7a',0,-3)}${form('M-1-38C-24-44-30-70-18-84C0-74 6-56-1-38z','#5fb060',-2,-3)}${form('M1-38C22-42 34-64 26-80C8-76-2-58 1-38z','#7cc576',-2,-3)}</g>
    ${form(rr(218,82,38,36,8),'#3f93d8',-4,-4)}${form(rr(260,82,38,36,8),'#ec5a8a',-4,-4)}${form(rr(239,46,38,36,8),'#5cb35f',-4,-4)}
    ${sBook(120,116,26,56,'#8b70cb')}${sBook(149,116,22,44,'#2aa9a6')}${sBook(174,116,26,52,'#fbc53f',5)}`;
  const mathToy=`<g class="toy" data-go="math" role="button" aria-label="Math blocks"><rect x="58" y="156" width="244" height="118" fill="#000" opacity="0"/>
      <g transform="translate(88 264) scale(.66)">${tower(1)}</g><g transform="translate(160 264) scale(.66)">${tower(2)}</g><g transform="translate(234 264) scale(.62)">${tower(3)}</g>${lvBadge(306,166,'math','#ef5b4c')}</g>`;
  const jigToy=`<g class="toy" data-hub="jigsaw" role="button" aria-label="Jigsaw puzzles"><rect x="58" y="292" width="244" height="118" fill="#000" opacity="0"/>
      ${form(rr(70,302,150,106,12),'#fff3dc',-4,-4)}${inside(rr(79,310,130,88,7),`<rect x="70" y="300" width="160" height="110" fill="#9ddbe6"/>${flat(oval(144,404,90,24),'#74c9e4')}<g transform="translate(91 304) scale(.355)">${heroArt('axolotl')}</g>`)}
      ${line('M144 310V328C156 326 156 344 144 342V360C132 358 132 376 144 374V398M79 354H98C96 342 114 342 112 354H176C174 366 192 366 190 354H209','#fffaf0',4)}
      <g transform="translate(262 372) rotate(12)">${form('M-24-22H-8C-12-38 12-38 8-22H24V-6C40-10 40 14 24 10V26H-24z','#fbc53f',-4,-4)}</g><g transform="translate(266 334) rotate(-14) scale(.62)">${form('M-24-22H-8C-12-38 12-38 8-22H24V-6C40-10 40 14 24 10V26H-24z','#5cb0e4',-4,-4)}</g>${lvBadge(306,302,'jigsaw','#3f93d8')}</g>`;
  const bookToy=`<g class="toy" data-go="book" role="button" aria-label="Discovery book"><rect x="58" y="428" width="244" height="118" fill="#000" opacity="0"/>
      ${sBook(72,546,28,92,'#ef5b4c')}${sBook(103,546,24,76,'#2aa9a6')}${sBook(130,546,30,98,'#f07ba3')}
      <g transform="translate(228 498)">${form(rr(-56,-52,112,98,10),'#7f62c0',-5,-5)}${flat('M0-44C-14-52-34-54-50-50V34C-34 30-14 32 0 40C14 32 34 30 50 34V-50C34-54 14-52 0-44z','#fff6e4')}${line('M0-42V38','#e6cda4',4)}<g transform="translate(-45 -38) scale(.4)">${TILE.rainbow}</g><g transform="translate(6 -40) scale(.24)">${planetArt('Mars')}</g>${line('M-40 14q15-4 30 1M-40 23q15-4 30 1M12 15q14-6 28-1M12 24q14-6 28-1','#dcc7a4',3.500)}</g></g>`;

  /* --- middle: chalkboard, rocket, window, toy chest --- */
  const traceToy=`<g class="toy" data-hub="trace" role="button" aria-label="Tracing studio">${form(rr(346,132,146,132,14),'#c98850',-5,-5)}${flat(rr(359,145,120,102,7),'#3a6f68')}${flat(rr(359,149,120,98,7),'#47837a')}
      ${line('M388 230L419 162L450 230M400 208H438','#fff6e4',7,'stroke-dasharray="1 13"')}${flat(circ(388,230,8),'#fbc53f')}${flat(rr(350,252,138,15,6),'#e2a868')}${flat(rr(376,245,26,8,4),'#fffaf0')}${flat(rr(410,245,20,8,4),'#f8aac6')}${flat(rr(436,245,24,8,4),'#9ddbe6')}${lvBadge(482,142,'trace','#5cb35f')}</g>`;
  const rocketToy=`<g class="toy" data-go="rocket" role="button" aria-label="Rocket trip"><rect x="336" y="300" width="160" height="260" fill="#000" opacity="0"/>${floorShade(418,566,86,12)}
      ${flat('M350 566C336 562 338 542 354 544C356 528 382 526 386 540C398 530 420 530 428 542C440 526 466 530 466 544C484 542 486 562 474 566z','#fff6e4')}
      <g transform="translate(282 302) scale(.92)"><g class="bob">${artOf(SHIPS[0])}<g transform="translate(150 130) scale(.8)">${smile(0,0,1)}</g></g></g>
      ${form(rr(346,546,144,20,8),'#6b5a8e',-3,-5)}${line('M366 556h12M392 556h12M418 556h12M444 556h12','#fcc441',6)}${lvBadge(478,330,'rocket','#7f62c0')}</g>`;
  const chest=`${floorShade(622,566,112,11)}${form(rr(520,464,204,100,16),'#ef7a5c',-6,-5)}${flat(rr(512,452,220,30,12),dk('#f29478',.2))}${flat(rr(512,448,220,28,12),'#f29478')}${starP(622,520,1.500)}
      ${form(circ(560,424,26),'#fbc53f',-4,-5)}${inside(circ(560,424,26),line('M530 410Q560 434 590 410','#ef5b4c',9))}${form('M676 448V432C660 430 654 412 664 402C656 388 676 380 682 392C690 388 700 388 708 392C714 380 734 388 726 402C736 412 730 430 714 432V448z','#c98850',-4,-4)}${eye(686,408,3.200)}${eye(704,408,3.200)}${flat(oval(695,418,8,6),'#eec39a')}${flat(oval(695,415,3,2.200),INK)}`;
  const windowToy=`<g class="toy" data-act="window" role="button" aria-label="Window: switch day or night">
      ${flat(arch(516,96,208,290),dk('#fff3dc',.18))}${flat(arch(514,90,208,288),'#fff3dc')}
      ${inside(arch(534,110,168,250),roomNight
        ?`<rect x="520" y="90" width="200" height="280" fill="#26306b"/>${flat('M520 90H720V210Q620 180 520 230z','#1e2658')}${flat(circ(574,176,27),'#ffe9ad')}${flat(circ(584,168,23),'#26306b')}${[[640,150,4],[676,196,3.2],[612,220,3],[660,248,3.6],[556,250,3],[620,132,2.6]].map(([x,y,r],i)=>`<circle class="twinkle" style="animation-delay:${i*.3}s" cx="${x}" cy="${y}" r="${r}" fill="#ffe9ad"/>`).join('')}${flat('M520 316Q570 270 626 304T720 286V370H520z','#2f5a62')}${flat('M520 340Q580 312 640 334T720 326V370H520z','#254a54')}`
        :`<rect x="520" y="90" width="200" height="280" fill="#a5dff0"/>${flat(circ(664,166,40),'#ffecb0')}${flat(circ(664,166,29),'#fcc441')}<g class="cloud-drift"><g transform="translate(536 178) scale(.62)">${form(CLOUD,'#fffaf2',-3,-6,.09)}</g></g><g class="cloud-drift2"><g transform="translate(638 232) scale(.46)">${form(CLOUD,'#fffaf2',-3,-6,.09)}</g></g>${flat('M520 316Q570 270 626 304T720 286V370H520z','#93cb80')}${flat('M520 340Q580 312 640 334T720 326V370H520z','#74b863')}<g transform="translate(574 338) scale(.5)">${treeP(0,0,1)}</g>`)}
      ${flat(rr(612,108,12,254,4),'#fff3dc')}${flat(rr(532,238,172,12,4),'#fff3dc')}
      ${form('M534 104C520 170 506 210 500 300C499 330 500 352 498 372Q498 380 506 380H544Q552 380 552 372C552 330 548 306 556 262C562 214 584 160 588 104z','#f07ba3',-7,0)}${form('M702 104C716 170 730 210 736 300C737 330 736 352 738 372Q738 380 730 380H692Q684 380 684 372C684 330 688 306 680 262C674 214 652 160 648 104z','#f07ba3',-7,0)}
      ${line('M548 130C538 190 522 250 522 360M688 130C698 190 714 250 714 360','#d9628c',6)}${flat(rr(498,262,58,14,7),'#fcc441')}${flat(rr(680,262,58,14,7),'#fcc441')}
      ${flat(rr(488,96,260,16,8),'#a5673f')}${flat(rr(488,93,260,14,7),'#c98850')}${flat(circ(488,101,12),'#fcc441')}${flat(circ(748,101,12),'#fcc441')}
      ${flat(rr(500,374,236,20,9),dk('#fff3dc',.2))}${flat(rr(500,370,236,18,9),'#fff3dc')}</g>`;

  /* --- right: theatre, potion table, easel --- */
  const patternToy=`<g class="toy" data-go="patterns" role="button" aria-label="Pattern parade">${form('M944 130Q944 118 956 118H1156Q1168 118 1168 130V286Q1168 298 1156 298H956Q944 298 944 286z','#8b70cb',-6,-6)}${flat(rr(958,132,194,152,8),'#fbd3df')}
      ${[1003,1055,1107].map(x=>flat(circ(x,184,25),'#f9c3d3')).join('')}${flat('M958 262H1152V276Q1152 284 1144 284H966Q958 284 958 276z','#e2a868')}
      <g transform="translate(966 172) scale(.74)">${lady(0,0,0)}</g><g transform="translate(1018 172) scale(.74)" class="mid-lady">${lady(1,1,1)}</g><g transform="translate(1070 172) scale(.74)">${lady(0,0,0)}</g>
      ${form('M948 126H976C978 176 968 214 958 288H948z','#ec5a8a',-4,0)}${form('M1164 126H1136C1134 176 1144 214 1154 288H1164z','#ec5a8a',-4,0)}
      ${[0,1,2,3,4,5].map(i=>form(`M${946+i*36.500} 116H${982.500+i*36.500}V136A18.250 17 0 0 1 ${946+i*36.500} 136z`,i%2?'#fcc441':'#ec5a8a',-2,-4)).join('')}${flat(rr(938,108,236,14,7),'#fcc441')}${lvBadge(1164,292,'patterns','#ec5a8a')}</g>`;
  const scienceToy=`<g class="toy" data-go="science" role="button" aria-label="Science mix"><rect x="948" y="330" width="220" height="230" fill="#000" opacity="0"/>${floorShade(1058,566,116,12)}
      ${form(rr(968,452,24,112,8),'#2aa9a6',-5,0)}${form(rr(1124,452,24,112,8),'#2aa9a6',-5,0)}${flat(rr(984,508,148,14,6),'#1f8a8a')}${form(rr(1016,474,84,34,8),'#fbc53f',-4,-4)}${flat(circ(1058,491,5),'#a5673f')}
      ${flat(rr(944,438,228,26,11),'#cfae80')}${flat(rr(944,432,228,24,11),'#fff0d6')}
      ${flat('M1040 344H1076V376L1108 420Q1113 432 1100 432H1016Q1003 432 1008 420L1040 376z','#e3f5f3')}${flat('M1026 396H1090L1108 420Q1113 432 1100 432H1016Q1003 432 1008 420z','#5cb35f')}${line('M1036 344H1080','#fffaf2',9)}${line('M1046 380L1026 408','#fffaf2',5)}${face2(1058,412,.9)}
      <circle class="float-bub" cx="1052" cy="332" r="9" fill="#9be0a0"/><circle class="float-bub2" cx="1070" cy="318" r="6.500" fill="#fcc441"/>
      ${flat(rr(962,378,34,54,10),'#e3f5f3')}${flat(rr(962,398,34,34,10),'#f07ba3')}${flat(rr(966,370,26,12,5),'#a5673f')}
      ${flat(rr(1122,366,36,66,12),'#e3f5f3')}${flat(rr(1122,388,36,44,12),'#5cb0e4')}${flat(rr(1128,358,24,12,5),'#a5673f')}${lvBadge(1166,430,'science','#2aa9a6')}</g>`;
  const paintToy=`<g class="toy" data-go="paint" role="button" aria-label="Color by number"><rect x="764" y="240" width="170" height="324" fill="#000" opacity="0"/>${floorShade(848,568,88,12)}
      ${line('M848 262V540','#a5673f',13)}${line('M836 300L786 560','#c98850',15)}${line('M860 300L910 560','#d99c64',15)}${line('M806 500H890','#a5673f',11)}
      ${form(rr(768,268,160,158,14),'#fffaf0',-5,-5,.12)}${form(circ(848,262,12),'#ef5b4c',-2,-3)}
      ${flat(heartP(846,346,3.300),'#f07ba3')}<text x="846" y="356" font-size="32" font-weight="900" fill="#fffaf0">1</text>${flat(circ(796,392,19),'#9ddbe6')}<text x="796" y="400" font-size="22" font-weight="900" fill="${INK}">2</text>${flat(circ(900,392,19),'#ffdf85')}<text x="900" y="400" font-size="22" font-weight="900" fill="${INK}">3</text>
      ${flat(rr(758,430,180,20,8),dk('#e2a868',.2))}${flat(rr(758,426,180,18,8),'#e2a868')}${[[780,'#ef5b4c'],[806,'#fbc53f'],[832,'#5cb35f']].map(([x,c])=>flat(rr(x-10,410,20,18,5),c)+flat(oval(x,411,10,3.500),lt(c,.4))).join('')}${line('M862 420L914 420','#3f93d8',8)}${line('M912 420l12 0','#ec5a8a',12)}${lvBadge(922,276,'paint','#f58a3c')}</g>`;

  /* --- on the floor --- */
  const codeToy=`<g class="toy" data-go="code" role="button" aria-label="Code the path">${form(rr(46,612,262,122,26),'#5fa856',-2,-9)}${[[62,626,0],[142,626,1],[222,626,0],[62,676,1],[142,676,0],[222,676,1]].map(([x,y,k])=>flat(rr(x,y,72,42,11),k?'#8fcc7d':'#a9dc96')).join('')}
      ${line('M226 647H270M256 634l15 13-15 13','#fffaf0',9)}${starP(258,698,.62)}<g transform="translate(58 588) scale(1.24)"><g class="bob">${TILE.unicorn}</g></g>${lvBadge(300,622,'code','#4f9f55')}</g>`;
  const bridgeToy=`<g class="toy" data-go="bridge" role="button" aria-label="Bridge builder">${form('M894 696C892 664 936 658 976 662C1040 650 1120 652 1158 668C1184 682 1180 722 1148 732C1080 744 960 744 916 732C900 726 894 712 894 696z','#4aa8e8',-2,-9)}${line('M930 706q12-8 24 0t24 0M1082 716q12-8 24 0t24 0','#a5d8f3',6)}
      ${form(rr(956,644,24,66,7),'#9a97ad',-4,0)}${form(rr(1086,644,24,66,7),'#9a97ad',-4,0)}${line('M940 640L972 594L1004 640M1062 640L1094 594L1126 640','#ef5b4c',12)}
      <g transform="translate(1090 546) scale(-1.06 1.06)">${TILE.elephant}</g>${flat(rr(900,644,268,24,9),'#a5673f')}${flat(rr(900,638,268,22,9),'#d99c64')}${line('M960 642v14M1022 642v14M1084 642v14M1140 642v14M924 642v14','#b97b45',4)}${lvBadge(1160,634,'bridge','#3f93d8')}</g>`;

  /* --- the friends --- */
  const doll=(n,def,k,art,delay='')=>`<g class="doll" data-doll="${n}" transform="translate(${roomFriendPos(n,def).join(' ')})"><ellipse cx="0" cy="35" rx="${44*k}" ry="${11*k}" fill="#5a1f3c" opacity=".18"/><g class="bob" ${delay}>${art}</g></g>`;
  const friends=`<g id="room-friends">
      ${doll('axolotl',[524,640],1.25,`<g transform="translate(-72 -100) scale(1.44)">${TILE.axolotl}</g>`)}
      ${doll('pip',[678,640],1.1,`<g transform="translate(-69 -100) scale(1.15)">${pipArt(false)}</g>`)}
      ${unlocked.map((n,i)=>doll(n,friendSpots[i],1,`<g transform="translate(-59 -78) scale(1.18)">${TILE[n]}</g>`,`style="animation-delay:${i*-.5}s"`)).join('')}
    </g>`;

  /* --- lights and the name sign stay bright at night --- */
  const bulbs=[[30,54,'#f07ba3'],[108,72,'#fcc441'],[190,80,'#8ad7ea'],[272,76,'#a98ce6'],[350,62,'#8ed97f'],[846,62,'#fcc441'],[926,76,'#f07ba3'],[1008,80,'#8ed97f'],[1090,72,'#8ad7ea'],[1168,54,'#a98ce6']];
  const lights=`<g class="toy" data-act="lights" role="button" aria-label="Fairy lights">${line('M-260 -40Q-60 34 30 42T200 66T412 34M788 34Q900 66 1000 66T1170 42T1460 -40','#5b3f74',4.500)}
      ${bulbs.map(([x,y,c])=>`<g transform="translate(${x} ${y})">${roomLights?`<circle r="${roomNight?46:26}" fill="url(#lampGlow)"/>`:''}${flat(rr(-6,-17,12,10,3),'#5b3f74')}${form('M0-10C10-10 14 0 10 9C7 16 3 20 0 20C-3 20-7 16-10 9C-14 0-10-10 0-10z',roomLights?c:'#cfc3c0',-2,-3)}${line('M-5 0q0-4 3-5',roomLights?'#fffaf0':'#e6deda',3)}</g>`).join('')}</g>`;
  const title=letters(`${KID}'s Playroom`,{k:.6,paint:['#ef5b4c','#f3a62f','#2aa9a6','#ec5a8a','#7f62c0','#5cb35f']});
  const sign=`${line('M470-60V14M730-60V14','#a5673f',6)}${form(rr(600-title.w/2-34,6,title.w+68,68,22),'#fff3dc',-3,-7,.2)}${flat(circ(600-title.w/2-14,38,5),'#c98850')}${flat(circ(600+title.w/2+14,38,5),'#c98850')}<g transform="translate(${600-title.w/2} 17)">${title.g}</g>`;

  const roomSvg=`
  <svg id="room-svg" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid meet" aria-label="${KID}'s Playroom">
    <defs><radialGradient id="lampGlow"><stop offset="0%" stop-color="#fff0b0" stop-opacity="${roomNight?'.75':'.5'}"/><stop offset="100%" stop-color="#fff0b0" stop-opacity="0"/></radialGradient></defs>
    ${shell}${shelf}${mathToy}${jigToy}${bookToy}${traceToy}${rocketToy}${chest}${patternToy}${scienceToy}${paintToy}${codeToy}${bridgeToy}
    ${roomNight?'<rect x="-1400" y="-1500" width="4000" height="3600" fill="#262a72" opacity=".46" pointer-events="none"/>':flat('M500 600L700 600L800 760H420z','#fff6c8','opacity=".2" pointer-events="none"')}
    ${windowToy}${lights}${sign}${friends}
  </svg>`;

  app.innerHTML=`
    <div class="room-wrap ${roomNight?'night':''}">
      ${roomSvg}
      <div class="room-ui">
        <button class="ico gear" aria-label="For grown-ups">${ICON.gear}</button>
        ${soundBtn()}
      </div>
    </div>`;

  wireTop();
  tap($('.gear'),()=>{fx.pop();grown()});

  const room=$('#room-svg');
  tap($('[data-act="window"]',room),()=>{
    roomNight=!roomNight;store.set('roomNight',roomNight);
    fx.whoosh();playroom();
  });
  tap($('[data-act="lights"]',room),()=>{
    roomLights=!roomLights;store.set('roomLights',roomLights);
    fx.sparkle();playroom();
  });

  $$('[data-go],[data-hub]',room).forEach(el=>{
    tap(el,()=>{
      fx.pop();
      const g=el.dataset.hub||el.dataset.go;
      el.classList.remove('toy-pop');void el.getBoundingClientRect();el.classList.add('toy-pop');
      const mapHub={rocket:'build',shapes:'build',code:'trail'};
      const dest=mapHub[g]||g;
      setTimeout(()=>dest==='book'?book():(HUBS[dest]?openHub(dest):GAMES[dest].run()),140);
    });
  });

  $$('.doll',room).forEach(doll=>{
    const key=doll.dataset.doll;
    let pid=null,startPt=null,orig=null,moved=false;
    const svgPt=e=>{
      const r=room.getBoundingClientRect(),vb=room.viewBox.baseVal;
      const sc=Math.min(r.width/vb.width,r.height/vb.height);
      const ox=r.left+(r.width-vb.width*sc)/2,oy=r.top+(r.height-vb.height*sc)/2;
      return[(e.clientX-ox)/sc,(e.clientY-oy)/sc];
    };
    const getXY=()=>{
      const m=doll.getAttribute('transform').match(/translate\(([-\d.]+)\s+([-\d.]+)\)/);
      return m?[+m[1],+m[2]]:[600,620];
    };
    doll.addEventListener('pointerdown',e=>{
      if(pid!==null)return;
      e.stopPropagation();pid=e.pointerId;moved=false;
      startPt=svgPt(e);orig=getXY();
      try{doll.setPointerCapture(pid)}catch(_){}
      $('#room-friends',room).appendChild(doll);
    });
    doll.addEventListener('pointermove',e=>{
      if(e.pointerId!==pid)return;
      const pt=svgPt(e),dx=pt[0]-startPt[0],dy=pt[1]-startPt[1];
      if(Math.hypot(dx,dy)>8)moved=true;
      if(moved){
        const nx=Math.max(120,Math.min(1080,orig[0]+dx));
        const ny=Math.max(480,Math.min(705,orig[1]+dy));
        doll.setAttribute('transform',`translate(${nx} ${ny})`);
      }
    });
    const end=e=>{
      if(e.pointerId!==pid)return;
      pid=null;
      const[x,y]=getXY();
      if(moved){
        saveRoomFriendPos(key,x,y);fx.snap();
        const[sx,sy]=toScreen(room,x,y);sparks(sx,sy,8,65,['#fff','#ffdf85','#f8a3c0']);
      }else{
        const[sx,sy]=toScreen(room,x,y-24);
        if(key==='axolotl'){
          fx.bubbles(8,.8);
          for(let i=0;i<7;i++)add({t:'bub',x:sx+rnd(-26,26),y:sy,vx:rnd(-30,30),vy:rnd(-150,-80),r:rnd(11,20),life:2.4,c:pick(['#f8a3c0','#a9e0ee','#ffc7e1'])});
        }else if(key==='pip'){
          fx.pop();say(S.prompt);
          for(let i=0;i<6;i++)add({t:'heart',x:sx+rnd(-26,26),y:sy,vx:rnd(-35,35),vy:rnd(-190,-100),r:rnd(9,15),life:1.7,c:pick(['#f9bd3a','#f8a3c0','#ec5a8a'])});
        }else{
          fx.note(int(0,10));
          sparks(sx,sy,10,80,['#ffdf85','#f8a3c0','#9ddbe6']);
        }
      }
    };
    doll.addEventListener('pointerup',end);
    doll.addEventListener('pointercancel',end);
  });

  S.prompt=pick([`Hi ${KID}! What do you want to play?`,`Hello ${KID}! Tap a picture to play!`,`Welcome back, ${KID}! Which game today?`]);
}
