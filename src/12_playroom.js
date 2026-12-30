/* =====================================================================
   Living Playroom Home Screen (Toca-Boca-inspired dollhouse world!)
   Every toy, picture, and piece of furniture IS a game portal.
   Tap the window for Day/Night, tap fairy lights to glow, tap Pip or
   the Axolotl to giggle/blow bubbles, and drag unlocked friends around!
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
  clear();
  app.className='playroom';
  const wallBg=roomNight?'#262452':'#fff7ea';
  document.body.style.background=wallBg;

  const lvBadge=(x,y,g)=>`<g class="toy-badge" transform="translate(${x} ${y})">
    <circle r="16" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <text y="6" font-size="18" fill="${INK}">${D[g].lv}</text>
  </g>`;

  // Unlocked friends (always include cute axolotl + Pip! Add up to 4 more from Shape Pictures)
  const extraPool=['cat','princess','unicorn','dragon','butterfly','mermaid','swan','turtle'];
  const unlocked=extraPool.filter(n=>D.book.shapes.includes(n)).slice(0,4);
  const friendSpots=[[255,585],[360,625],[650,625],[750,585]];

  const roomSvg=`
  <svg id="room-svg" viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid meet" aria-label="Adriana's Playroom">
    <defs>
      <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${roomNight?'#2c2a63':'#fff4df'}"/>
        <stop offset="100%" stop-color="${roomNight?'#201e4a':'#ffeccf'}"/>
      </linearGradient>
      <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${roomNight?'#12133a':'#78d2ff'}"/>
        <stop offset="100%" stop-color="${roomNight?'#2d2b70':'#dff6ff'}"/>
      </linearGradient>
      <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${roomNight?'#6d4c3b':'#e6b684'}"/>
        <stop offset="100%" stop-color="${roomNight?'#56392c':'#d39a62'}"/>
      </linearGradient>
      <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffe98a" stop-opacity="${roomNight?'.45':'.22'}"/>
        <stop offset="100%" stop-color="#ffe98a" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="winClip">
        <path d="M405 245V125a95 95 0 0 1 190 0v120z"/>
      </clipPath>
    </defs>

    <!-- Wall + gentle vertical nursery stripes -->
    <rect x="-200" y="-120" width="1400" height="600" fill="url(#wallG)"/>
    ${Array.from({length:18},(_,i)=>`<rect x="${-120+i*76}" y="-120" width="32" height="600" fill="${roomNight?'#ffffff':'#ffdfb0'}" opacity="${roomNight?'.03':'.22'}"/>`).join('')}

    <!-- Baseboard trim -->
    <rect x="-200" y="452" width="1400" height="22" fill="${roomNight?'#4a4478':'#fffaf0'}"/>
    <rect x="-200" y="470" width="1400" height="6" fill="${INK}" opacity=".1"/>

    <!-- Warm wood floor + plank lines -->
    <rect x="-200" y="474" width="1400" height="360" fill="url(#floorG)"/>
    ${[515,565,620,680].map(y=>`<line x1="-200" y1="${y}" x2="1200" y2="${y}" stroke="${roomNight?'#3d281f':'#be844f'}" stroke-width="2.5" opacity=".45"/>`).join('')}

    <!-- Cozy scalloped rainbow rug -->
    <g transform="translate(500 602)">
      <ellipse rx="320" ry="96" fill="${roomNight?'#49397c':'#ffd4e6'}"/>
      <ellipse rx="292" ry="82" fill="none" stroke="${roomNight?'#8e76d6':'#ff8fc0'}" stroke-width="8" stroke-dasharray="18 10"/>
      <ellipse rx="250" ry="66" fill="${roomNight?'#3a2f66':'#fff0f7'}"/>
      <ellipse rx="190" ry="46" fill="none" stroke="${roomNight?'#6cc6d9':'#8fe0f5'}" stroke-width="7"/>
    </g>

    <!-- Soft arched window (tap for Day / Night!) -->
    <g class="toy" data-act="window" role="button" aria-label="Window: switch day or night">
      <path d="M393 255V125a107 107 0 0 1 214 0v130z" fill="${roomNight?'#56508c':'#fffaf0'}" stroke="${INK}" stroke-width="4" stroke-opacity=".14"/>
      <g clip-path="url(#winClip)">
        <rect x="405" y="25" width="190" height="225" fill="url(#skyG)"/>
        ${roomNight
          ? `<g fill="#fff6cf">${[[432,78,3],[478,56,2.5],[538,70,3.5],[562,126,2.5],[450,152,2],[512,118,2.5],[555,190,2],[430,204,2.5]].map(([x,y,r])=>`<circle class="twinkle" cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
             <g transform="translate(465 92)"><circle r="24" fill="#ffe98a"/><circle cx="10" cy="-6" r="21" fill="#18194a"/></g>`
          : `<circle cx="536" cy="96" r="26" fill="#ffc928"/><g class="cloud-drift" opacity=".95"><path d="M416 146a16 16 0 0 1 16-16 20 20 0 0 1 36-4 14 14 0 0 1 2 28z" fill="#fff"/></g><g class="cloud-drift2" opacity=".9"><path d="M518 192a12 12 0 0 1 12-12 16 16 0 0 1 28-3 11 11 0 0 1 2 22z" fill="#fff"/></g>`
        }
        <!-- Distant soft hills outside window -->
        <path d="M398 250q48-44 98-18t106-14v35H398z" fill="${roomNight?'#2b4a5e':'#7ccf6b'}"/>
      </g>
      <!-- Window mullions + sill -->
      <line x1="500" y1="30" x2="500" y2="245" stroke="${roomNight?'#56508c':'#fffaf0'}" stroke-width="8"/>
      <line x1="405" y1="158" x2="595" y2="158" stroke="${roomNight?'#56508c':'#fffaf0'}" stroke-width="8"/>
      <rect x="382" y="246" width="236" height="18" rx="9" fill="${roomNight?'#6d66a3':'#ffffff'}" stroke="${INK}" stroke-width="3" stroke-opacity=".14"/>
      <!-- Soft pastel curtains -->
      <path d="M394 40q12 110-16 226h32q6-112 20-226z" fill="${roomNight?'#6c4c8e':'#ffb6d6'}" opacity=".9"/>
      <path d="M606 40q-12 110 16 226h-32q-6-112-20-226z" fill="${roomNight?'#6c4c8e':'#ffb6d6'}" opacity=".9"/>
    </g>

    <!-- String of fairy lights across the top (tap to toggle glow!) -->
    <g class="toy" data-act="lights" role="button" aria-label="Fairy lights">
      <path d="M40 34Q260 112 500 54T960 36" fill="none" stroke="${INK}" stroke-width="3" opacity=".45"/>
      ${[[120,63,'#ff8fc0'],[235,76,'#ffc928'],[350,74,'#8fe0f5'],[465,59,'#b794f4'],[585,56,'#ffc928'],[705,68,'#ff8fc0'],[825,65,'#9be88f']].map(([x,y,c],i)=>`
        <g transform="translate(${x} ${y})">
          ${roomLights?`<circle r="28" fill="url(#lampGlow)"/>`:''}
          <circle r="9" fill="${roomLights?c:(roomNight?'#4a4870':'#e2ddd3')}" stroke="${INK}" stroke-width="2" opacity=".95"/>
          <circle cx="-2.5" cy="-2.5" r="2.5" fill="#fff" opacity="${roomLights?'.85':'.2'}"/>
        </g>`).join('')}
    </g>

    <!-- Name banner pennant above the window -->
    <g transform="translate(500 22)">
      <text font-size="28" fill="${roomNight?'#ffe27a':INK}" letter-spacing=".5">${KID}'s Playroom</text>
    </g>

    <!-- === GAME 1: MATH BLOCKS — Wooden shelf with waving Numberblocks === -->
    <g class="toy" data-go="math" role="button" aria-label="Math blocks">
      <rect x="46" y="256" width="218" height="18" rx="8" fill="#c98f58" stroke="${INK}" stroke-width="3"/>
      <rect x="64" y="274" width="14" height="22" rx="4" fill="#a8703f"/>
      <rect x="232" y="274" width="14" height="22" rx="4" fill="#a8703f"/>
      <g class="toy-inner" transform="translate(76 254) scale(.46)">${tower(1)}</g>
      <g class="toy-inner" transform="translate(130 254) scale(.46)">${tower(3)}</g>
      <g class="toy-inner" transform="translate(186 254) scale(.46)">${tower(4)}</g>
      ${lvBadge(248,252,'math')}
    </g>

    <!-- === GAME 3: SHAPE PICTURES — Framed Axolotl Art on Left Wall === -->
    <g class="toy" data-go="shapes" role="button" aria-label="Shape pictures">
      <rect x="62" y="72" width="174" height="150" rx="20" fill="#fff" stroke="#ff7757" stroke-width="11"/>
      <rect x="74" y="84" width="150" height="126" rx="12" fill="#ffe9f3"/>
      <g transform="translate(76 74) scale(.48)">${artOf(PICS.axolotl)}</g>
      <circle cx="149" cy="60" r="6" fill="${INK}"/>
      ${lvBadge(228,84,'shapes')}
    </g>

    <!-- === GAME 4: PATTERN PARADE — Princess Garland Shelf & Mirror === -->
    <g class="toy" data-go="patterns" role="button" aria-label="Pattern parade">
      <rect x="760" y="72" width="178" height="148" rx="22" fill="#fff" stroke="#ff8fc0" stroke-width="11"/>
      <rect x="772" y="84" width="154" height="124" rx="14" fill="#fff0f7"/>
      <g transform="translate(777 108) scale(.54)">${lady(0,0,0)}</g>
      <g transform="translate(822 108) scale(.54)">${lady(1,1,1)}</g>
      <g transform="translate(867 108) scale(.54)">${lady(0,0,0)}</g>
      ${lvBadge(928,84,'patterns')}
    </g>

    <!-- === GAME 5: ROCKET TRIP — Space Mobile / Launch Poster === -->
    <g class="toy" data-go="rocket" role="button" aria-label="Rocket trip">
      <rect x="266" y="74" width="112" height="132" rx="18" fill="#1d2466" stroke="#8a4fe0" stroke-width="8"/>
      <g fill="#ffe27a"><circle cx="288" cy="100" r="3"/><circle cx="354" cy="96" r="2.5"/><circle cx="352" cy="182" r="3"/><circle cx="290" cy="178" r="2"/></g>
      <g transform="translate(328 84) scale(.24)">${planetArt('Saturn')}</g>
      <g class="bob" transform="rotate(14 316 142) translate(282 102) scale(.28)"><path class="flame" d="M124 254Q150 326 176 254z" fill="#ff8a1f"/>${artOf(SHIPS[0])}</g>
      ${lvBadge(372,82,'rocket')}
    </g>

    <!-- === GAME 2: SCIENCE MIX — Bubbling Potion Table (Left) === -->
    <g class="toy" data-go="science" role="button" aria-label="Science mix">
      <rect x="52" y="424" width="188" height="22" rx="9" fill="#d9a16b" stroke="${INK}" stroke-width="3"/>
      <rect x="70" y="446" width="18" height="94" rx="6" fill="#be844f" stroke="${INK}" stroke-width="3"/>
      <rect x="204" y="446" width="18" height="94" rx="6" fill="#be844f" stroke="${INK}" stroke-width="3"/>
      <!-- Glowing turquoise beaker -->
      <path d="M108 352h36v26l26 42q4 10-8 10H90q-12 0-8-10l26-42z" fill="#dff8ff" stroke="#17a589" stroke-width="4" stroke-linejoin="round"/>
      <path d="M98 400h56l14 22q2 6-5 6H89q-7 0-5-6z" fill="#17b3c4"/>
      <circle class="float-bub" cx="120" cy="340" r="8" fill="#8fe0f5" opacity=".9"/>
      <circle class="float-bub2" cx="136" cy="322" r="5" fill="#ff8fc0" opacity=".85"/>
      <!-- Side mini bottle -->
      <rect x="180" y="384" width="28" height="42" rx="8" fill="#ffd9ec" stroke="#ff4f8b" stroke-width="3.5"/>
      <rect x="186" y="370" width="16" height="14" rx="3" fill="#ff4f8b"/>
      <!-- Tiny potted plant beside table -->
      <g transform="translate(86 424)">
        <rect x="-14" y="-22" width="28" height="22" rx="6" fill="#ff8a1f"/>
        <path d="M0-22q-16-24 0-36q16 12 0 36z" fill="#35b44a"/>
        <path d="M-2-22q-20-6-22-22q18 2 22 22z" fill="#45bd63"/>
      </g>
      ${lvBadge(228,412,'science')}
    </g>

    <!-- === NEW GAME 8: COLOR-BY-NUMBER EASEL (Right-Center) === -->
    <g class="toy" data-go="paint" role="button" aria-label="Color by number">
      <!-- Wooden easel legs -->
      <line x1="726" y1="304" x2="682" y2="544" stroke="#b97f4a" stroke-width="14" stroke-linecap="round"/>
      <line x1="726" y1="304" x2="774" y2="544" stroke="#b97f4a" stroke-width="14" stroke-linecap="round"/>
      <line x1="696" y1="456" x2="758" y2="456" stroke="#a66c38" stroke-width="10" stroke-linecap="round"/>
      <!-- Canvas board -->
      <rect x="650" y="294" width="152" height="134" rx="14" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(658 296) scale(.42)">
        <path d="M150 225C68 184 52 94 112 94C136 94 150 116 150 116C150 116 164 94 188 94C248 94 232 184 150 225Z" fill="#ff8fc0" stroke="${INK}" stroke-width="8"/>
        <circle cx="94" cy="236" r="34" fill="#8fe0f5" stroke="${INK}" stroke-width="8"/>
        <circle cx="206" cy="236" r="34" fill="#ffe27a" stroke="${INK}" stroke-width="8"/>
        <text x="150" y="168" font-size="48" fill="#fff">1</text>
        <text x="94" y="250" font-size="36" fill="${INK}">2</text>
        <text x="206" y="250" font-size="36" fill="${INK}">3</text>
      </g>
      <!-- Paintbrush & tray -->
      <rect x="644" y="424" width="164" height="14" rx="6" fill="#c98f58" stroke="${INK}" stroke-width="3"/>
      <g transform="translate(788 416) rotate(-26)">
        <rect x="-4" y="-36" width="8" height="36" rx="3" fill="#ff4f8b"/>
        <path d="M-6-36q6-18 12 0z" fill="#2f8bff"/>
      </g>
      ${lvBadge(798,302,'paint')}
    </g>

    <!-- === GAME 7: BRIDGE BUILDER — Rainbow Wooden River Bridge Toy (Right Floor) === -->
    <g class="toy" data-go="bridge" role="button" aria-label="Bridge builder">
      <ellipse cx="894" cy="542" rx="84" ry="28" fill="#63c2f5"/>
      <rect x="814" y="502" width="160" height="16" rx="6" fill="#c98a4b" stroke="${INK}" stroke-width="3"/>
      <path d="M840 502l26-44l26 44zm52 0l26-44l26 44z" fill="none" stroke="#ff4b3e" stroke-width="8" stroke-linejoin="round"/>
      <rect x="838" y="518" width="16" height="32" rx="4" fill="#8d95ab" stroke="${INK}" stroke-width="2.5"/>
      <rect x="934" y="518" width="16" height="32" rx="4" fill="#8d95ab" stroke="${INK}" stroke-width="2.5"/>
      <g transform="translate(866 430) scale(.56)">${TILE.elephant}</g>
      ${lvBadge(968,476,'bridge')}
    </g>

    <!-- === DISCOVERY BOOK — Cozy Side Table + Big Magic Book (Left-Center Back) === -->
    <g class="toy" data-go="book" role="button" aria-label="Discovery book">
      <rect x="616" y="138" width="118" height="14" rx="7" fill="#c98f58" stroke="${INK}" stroke-width="3"/>
      <g transform="translate(625 60) scale(.42)">
        <path d="M120 50Q80 26 24 38V156Q80 144 120 168Q160 144 216 156V38Q160 26 120 50z" fill="#8a4fe0" stroke="${INK}" stroke-width="8"/>
        <path d="M120 50Q80 26 32 38V148Q80 136 120 158Q160 136 208 148V38Q160 26 120 50z" fill="#fff"/>
        <path d="M120 50V158" stroke="#d8ccf0" stroke-width="6"/>
        <g transform="translate(46 66) scale(.54)">${TILE.rainbow}</g>
        <g transform="translate(136 62) scale(.38)">${planetArt('Mars')}</g>
      </g>
    </g>

    <!-- === GAME 6: CODE THE PATH — Unicorn Play Mat Button (Left Floor) === -->
    <g class="toy" data-go="code" role="button" aria-label="Code the path">
      <rect x="44" y="556" width="152" height="92" rx="26" fill="#7ccf6b" stroke="${INK}" stroke-width="4"/>
      <path d="M72 606h74m-18-18l20 18-20 18" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(60 562) scale(.76)">${TILE.unicorn}</g>
      ${lvBadge(186,562,'code')}
    </g>

    <!-- === LIVING COMPANIONS (Toca-Boca style draggable dolls!) === -->
    <g id="room-friends">
      <!-- Pink Axolotl in a cute bubble bowl / cushion -->
      <g class="doll" data-doll="axolotl" transform="translate(${roomFriendPos('axolotl',[395,545]).join(' ')})">
        <ellipse cy="34" rx="42" ry="12" fill="${INK}" opacity=".12"/>
        <g class="bob" transform="translate(-44 -48) scale(.88)">${TILE.axolotl}</g>
      </g>

      <!-- Pip the chick -->
      <g class="doll" data-doll="pip" transform="translate(${roomFriendPos('pip',[500,535]).join(' ')})">
        <ellipse cy="38" rx="40" ry="12" fill="${INK}" opacity=".12"/>
        <g class="bob" transform="translate(-46 -56) scale(.78)">${pip(false)}</g>
      </g>

      <!-- Unlocked Shape Picture friends hanging out in the room! -->
      ${unlocked.map((n,i)=>{
        const p=roomFriendPos(n,friendSpots[i]);
        return `<g class="doll" data-doll="${n}" transform="translate(${p[0]} ${p[1]})">
          <ellipse cy="32" rx="34" ry="10" fill="${INK}" opacity=".11"/>
          <g class="bob" style="animation-delay:${i*-.5}s" transform="translate(-38 -46) scale(.76)">${TILE[n]}</g>
        </g>`;
      }).join('')}
    </g>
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
  // Window: switch Day / Night
  tap($('[data-act="window"]',room),()=>{
    roomNight=!roomNight;store.set('roomNight',roomNight);
    fx.whoosh();playroom();
  });
  // Fairy lights toggle
  tap($('[data-act="lights"]',room),()=>{
    roomLights=!roomLights;store.set('roomLights',roomLights);
    fx.sparkle();playroom();
  });

  // Game toy portals
  $$('[data-go]',room).forEach(el=>{
    tap(el,()=>{
      fx.pop();
      const g=el.dataset.go;
      el.classList.remove('toy-pop');void el.getBoundingClientRect();el.classList.add('toy-pop');
      setTimeout(()=>g==='book'?book():GAMES[g].run(),140);
    });
  });

  // Draggable Toca-style room friends! Tap to giggle & blow bubbles/hearts; drag anywhere on the floor!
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
      return m?[+m[1],+m[2]]:[500,560];
    };
    doll.addEventListener('pointerdown',e=>{
      if(pid!==null)return;
      e.stopPropagation();pid=e.pointerId;moved=false;
      startPt=svgPt(e);orig=getXY();
      try{doll.setPointerCapture(pid)}catch(_){}
      room.appendChild(doll); // bring to front
    });
    doll.addEventListener('pointermove',e=>{
      if(e.pointerId!==pid)return;
      const pt=svgPt(e),dx=pt[0]-startPt[0],dy=pt[1]-startPt[1];
      if(Math.hypot(dx,dy)>8)moved=true;
      if(moved){
        const nx=Math.max(80,Math.min(920,orig[0]+dx));
        const ny=Math.max(460,Math.min(675,orig[1]+dy));
        doll.setAttribute('transform',`translate(${nx} ${ny})`);
      }
    });
    const end=e=>{
      if(e.pointerId!==pid)return;
      pid=null;
      const[x,y]=getXY();
      if(moved){
        saveRoomFriendPos(key,x,y);fx.snap();
        const[sx,sy]=toScreen(room,x,y);sparks(sx,sy,8,65,['#fff','#ffe27a','#ff8fc0']);
      }else{
        const[sx,sy]=toScreen(room,x,y-20);
        if(key==='axolotl'){
          fx.bubbles(8,.8);
          for(let i=0;i<7;i++)add({t:'bub',x:sx+rnd(-24,24),y:sy,vx:rnd(-30,30),vy:rnd(-150,-80),r:rnd(11,20),life:2.4,c:pick(['#ff8fc0','#9fe4ff','#ffc7e1'])});
        }else if(key==='pip'){
          fx.pop();say(S.prompt);
          for(let i=0;i<6;i++)add({t:'heart',x:sx+rnd(-25,25),y:sy,vx:rnd(-35,35),vy:rnd(-190,-100),r:rnd(9,15),life:1.7,c:pick(['#ffc928','#ff8fc0','#ff4f8b'])});
        }else{
          fx.note(int(0,10));
          sparks(sx,sy,10,80,['#ffe27a','#ff8fc0','#8fe0f5']);
        }
      }
    };
    doll.addEventListener('pointerup',end);
    doll.addEventListener('pointercancel',end);
  });

  S.prompt=pick([`Hi ${KID}! What do you want to play?`,`Hello ${KID}! Tap a picture to play!`,`Welcome back, ${KID}! Which game today?`]);
}

