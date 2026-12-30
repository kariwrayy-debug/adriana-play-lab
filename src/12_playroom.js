/* =====================================================================
   Living Playroom Home Screen (Sago Mini / Toca Boca storybook vector!)
   Cohesive warm lighting, soft drop shadows, sunlit rays, zero clutter,
   zero nested-<svg> bugs. Every toy & picture opens a real game, the
   window switches Day/Night, fairy lights toggle glow, and Pip + the
   pink Axolotl (+ unlocked Shape Picture friends!) are draggable!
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
  document.body.style.background=roomNight?'#23204a':'#fdf2e2';

  const lvBadge=(x,y,g,col)=>`
    <g class="toy-badge" transform="translate(${x} ${y})" filter="url(#softS)">
      <circle r="15" fill="${col}" stroke="#fff" stroke-width="3"/>
      <text y="6" font-size="16" font-weight="900" fill="#fff">${D[g].lv}</text>
    </g>`;

  // Unlocked friends from Shape Pictures (always show Pip + pink Axolotl!)
  const extraPool=['cat','princess','unicorn','dragon','butterfly','mermaid','swan','turtle'];
  const unlocked=extraPool.filter(n=>D.book.shapes.includes(n)).slice(0,4);
  const friendSpots=[[365,610],[475,665],[715,665],[815,610]];

  const roomSvg=`
  <svg id="room-svg" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid meet" aria-label="Adriana's Playroom">
    <defs>
      <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${roomNight?'#2e2a62':'#fff6e8'}"/>
        <stop offset="100%" stop-color="${roomNight?'#201d48':'#fde9cf'}"/>
      </linearGradient>
      <linearGradient id="wainG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${roomNight?'#3d386e':'#fffbf3'}"/>
        <stop offset="100%" stop-color="${roomNight?'#312c5c':'#f4e6d2'}"/>
      </linearGradient>
      <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${roomNight?'#101338':'#68c8ff'}"/>
        <stop offset="65%" stop-color="${roomNight?'#232563':'#a7e2ff'}"/>
        <stop offset="100%" stop-color="${roomNight?'#3b3582':'#e5f7ff'}"/>
      </linearGradient>
      <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${roomNight?'#6d4c3b':'#e7b987'}"/>
        <stop offset="100%" stop-color="${roomNight?'#4f3528':'#ce925b'}"/>
      </linearGradient>
      <linearGradient id="sunRay" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stop-color="#fff3b8" stop-opacity="${roomNight?'.0':'.34'}"/>
        <stop offset="100%" stop-color="#fff3b8" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="moonRay" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0%" stop-color="#b5d0ff" stop-opacity="${roomNight?'.18':'0'}"/>
        <stop offset="100%" stop-color="#b5d0ff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="woodShelf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d7a069"/>
        <stop offset="100%" stop-color="#b97d49"/>
      </linearGradient>
      <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffe88a" stop-opacity="${roomNight?'.62':'.32'}"/>
        <stop offset="55%" stop-color="#ffd56b" stop-opacity="${roomNight?'.22':'.08'}"/>
        <stop offset="100%" stop-color="#ffd56b" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="vignette" cx="50%" cy="46%" r="72%">
        <stop offset="55%" stop-color="#1a1230" stop-opacity="0"/>
        <stop offset="100%" stop-color="#1a1230" stop-opacity="${roomNight?'.32':'.08'}"/>
      </radialGradient>
      <filter id="softS" x="-25%" y="-25%" width="150%" height="160%">
        <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="${roomNight?'#0c0a24':'#7c5634'}" flood-opacity=".22"/>
      </filter>
      <filter id="picS" x="-15%" y="-15%" width="135%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="${roomNight?'#0c0a24':'#7c5634'}" flood-opacity=".2"/>
      </filter>
      <clipPath id="winClip">
        <path d="M500 326V180a100 100 0 0 1 200 0v146z"/>
      </clipPath>
      <clipPath id="rocketClip">
        <rect x="330" y="138" width="128" height="168" rx="14"/>
      </clipPath>
      <clipPath id="axoClip">
        <rect x="76" y="128" width="194" height="146" rx="14"/>
      </clipPath>
      <clipPath id="prinClip">
        <rect x="920" y="134" width="206" height="148" rx="16"/>
      </clipPath>
    </defs>

    <!-- === ROOM SHELL: wallpaper, stripes, crown molding, wainscoting, wood floor === -->
    <rect x="-240" y="-120" width="1680" height="630" fill="url(#wallG)"/>
    ${Array.from({length:24},(_,i)=>`<rect x="${-180+i*66}" y="-120" width="30" height="630" fill="${roomNight?'#ffffff':'#f6d4a6'}" opacity="${roomNight?'.035':'.22'}"/>`).join('')}

    <!-- Top crown molding -->
    <rect x="-240" y="-40" width="1680" height="62" fill="${roomNight?'#433d78':'#fffaf2'}"/>
    <rect x="-240" y="20" width="1680" height="8" fill="${roomNight?'#26224e':'#e7d7c3'}"/>

    <!-- Lower wainscoting wall paneling (adds cozy real-room depth!) -->
    <rect x="-240" y="422" width="1680" height="92" fill="url(#wainG)"/>
    <rect x="-240" y="416" width="1680" height="12" rx="4" fill="${roomNight?'#4f4888':'#fffdf9'}"/>
    <rect x="-240" y="428" width="1680" height="4" fill="#000" opacity=".08"/>
    ${Array.from({length:22},(_,i)=>`<line x1="${-140+i*70}" y1="432" x2="${-140+i*70}" y2="510" stroke="${roomNight?'#24204a':'#e3d3bc'}" stroke-width="2" opacity=".7"/>`).join('')}
    <!-- Baseboard -->
    <rect x="-240" y="502" width="1680" height="16" fill="${roomNight?'#4a4478':'#fffaf0'}"/>
    <rect x="-240" y="516" width="1680" height="5" fill="#000" opacity=".1"/>

    <!-- Warm honey-oak floor with subtle plank texture -->
    <rect x="-240" y="520" width="1680" height="360" fill="url(#floorG)"/>
    ${[562,612,668,728].map((y,i)=>`
      <line x1="-240" y1="${y}" x2="1440" y2="${y}" stroke="${roomNight?'#3c271e':'#b67b47'}" stroke-width="2.2" opacity=".42"/>
      <line x1="${180+i*240}" y1="${y-44}" x2="${180+i*240}" y2="${y}" stroke="${roomNight?'#3c271e':'#b67b47'}" stroke-width="2" opacity=".28"/>
      <line x1="${660+i*190}" y1="${y-44}" x2="${660+i*190}" y2="${y}" stroke="${roomNight?'#3c271e':'#b67b47'}" stroke-width="2" opacity=".25"/>
    `).join('')}

    <!-- Cozy layered scalloped plush rug (center clear for Pip & Axolotl!) -->
    <g transform="translate(600 638)" filter="url(#softS)">
      <ellipse rx="320" ry="96" fill="${roomNight?'#56438c':'#f9bfd8'}"/>
      <ellipse rx="292" ry="82" fill="none" stroke="${roomNight?'#9e87de':'#ff8fbe'}" stroke-width="7" stroke-dasharray="16 11"/>
      <ellipse rx="250" ry="66" fill="${roomNight?'#3f336e':'#fff3f8'}"/>
      <ellipse rx="194" ry="48" fill="none" stroke="${roomNight?'#70d2e2':'#8de0f5'}" stroke-width="6"/>
      <ellipse rx="140" ry="30" fill="${roomNight?'#4f4082':'#ffe9f3'}" opacity=".65"/>
    </g>

    <!-- Soft sunlight / moonlight beam pouring across the room -->
    <polygon points="500,180 700,180 860,720 350,720" fill="${roomNight?'url(#moonRay)':'url(#sunRay)'}" pointer-events="none"/>

    <!-- === CHARMING ARCHED WINDOW (tap to toggle Day / Night!) === -->
    <g class="toy" data-act="window" role="button" aria-label="Window: switch day or night">
      <path d="M484 342V180a116 116 0 0 1 232 0v162z" fill="${roomNight?'#544d8a':'#fffaf2'}" filter="url(#picS)"/>
      <g clip-path="url(#winClip)">
        <rect x="495" y="75" width="210" height="255" fill="url(#skyG)"/>
        ${roomNight
          ? `<g fill="#fff6cf">${[[526,138,3.2],[580,112,2.6],[648,128,3.6],[670,186,2.4],[548,214,2.2],[618,176,2.5],[666,246,2.2],[528,258,2.6]].map(([x,y,r],i)=>`<circle class="twinkle" style="animation-delay:${i*.25}s" cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
             <g transform="translate(566 154)"><circle r="28" fill="#ffe89e"/><circle cx="11" cy="-7" r="24" fill="#141842"/></g>`
          : `<g><circle cx="644" cy="148" r="38" fill="#ffe885" opacity=".32"/><circle cx="644" cy="148" r="26" fill="#ffc928"/></g>
             <g class="cloud-drift"><path d="M510 202a17 17 0 0 1 17-17 21 21 0 0 1 38-4 15 15 0 0 1 2 29z" fill="#fff" opacity=".95"/></g>
             <g class="cloud-drift2"><path d="M624 248a12 12 0 0 1 12-12 16 16 0 0 1 28-3 11 11 0 0 1 2 22z" fill="#fff" opacity=".9"/></g>`
        }
        <!-- Layered soft storybook hills -->
        <path d="M494 330q60-56 122-24t92-12v40H494z" fill="${roomNight?'#26465c':'#78cf69'}"/>
        <path d="M494 330q52-24 108-8t106-14v26H494z" fill="${roomNight?'#1d3647':'#5cb856'}"/>
      </g>
      <!-- Mullions & window sill -->
      <line x1="600" y1="80" x2="600" y2="328" stroke="${roomNight?'#544d8a':'#fffaf2'}" stroke-width="9"/>
      <line x1="500" y1="226" x2="700" y2="226" stroke="${roomNight?'#544d8a':'#fffaf2'}" stroke-width="9"/>
      <rect x="470" y="330" width="260" height="22" rx="11" fill="${roomNight?'#6d65a4':'#ffffff'}"/>
      <rect x="470" y="346" width="260" height="6" rx="3" fill="#000" opacity=".08"/>
      <!-- Soft gathered blush curtains -->
      <path d="M490 88q10 120-20 262h40q8-120 22-262z" fill="${roomNight?'#7b5599':'#ffbdd8'}"/>
      <path d="M500 92q8 118-16 250" stroke="#fff" stroke-width="3" opacity=".28" fill="none"/>
      <path d="M710 88q-10 120 20 262h-40q-8-120-22-262z" fill="${roomNight?'#7b5599':'#ffbdd8'}"/>
      <path d="M700 92q-8 118 16 250" stroke="#fff" stroke-width="3" opacity=".28" fill="none"/>
      <!-- Curtain rod -->
      <rect x="466" y="76" width="268" height="10" rx="5" fill="#c98f58"/>
      <circle cx="464" cy="81" r="9" fill="#e6b078"/>
      <circle cx="736" cy="81" r="9" fill="#e6b078"/>
    </g>

    <!-- Cozy pastel room title plaque centered cleanly on the top molding -->
    <g transform="translate(600 44)" filter="url(#softS)">
      <rect x="-162" y="-23" width="324" height="44" rx="22" fill="${roomNight?'#3f3875':'#ffffff'}"/>
      <text y="8" font-size="25" font-weight="900" fill="${roomNight?'#ffe88a':'#3b2f63'}" letter-spacing=".3">${KID}'s Playroom</text>
    </g>

    <!-- Draped fairy lights curving gently BELOW the crown molding, clear of frames! -->
    <g class="toy" data-act="lights" role="button" aria-label="Fairy lights">
      <path d="M58 60Q260 118 462 72" fill="none" stroke="${roomNight?'#6d6699':'#c7b5a1'}" stroke-width="3" opacity=".75"/>
      <path d="M738 72Q910 116 1055 68" fill="none" stroke="${roomNight?'#6d6699':'#c7b5a1'}" stroke-width="3" opacity=".75"/>
      ${[[120,76,'#ff8fc0'],[220,90,'#ffc928'],[320,90,'#8fe0f5'],[420,79,'#b794f4'],[790,82,'#ffc928'],[888,92,'#ff8fc0'],[988,83,'#9be88f']].map(([x,y,c])=>`
        <g transform="translate(${x} ${y})">
          ${roomLights?`<circle r="30" fill="url(#lampGlow)"/>`:''}
          <rect x="-3" y="-12" width="6" height="6" rx="1.5" fill="#9c8b78"/>
          <circle r="8.5" fill="${roomLights?c:(roomNight?'#4a476e':'#e8dfd4')}"/>
          <circle cx="-2.5" cy="-2.5" r="2.6" fill="#fff" opacity="${roomLights?'.85':'.25'}"/>
        </g>`).join('')}
    </g>

    <!-- === 1. JIGSAW PUZZLES: Framed Interlocking Axolotl Puzzle (Top Left Wall) === -->
    <g class="toy" data-hub="jigsaw" role="button" aria-label="Jigsaw puzzles">
      <rect x="64" y="116" width="218" height="170" rx="22" fill="#ff8466" filter="url(#picS)"/>
      <rect x="76" y="128" width="194" height="146" rx="14" fill="#ffeaf3"/>
      <g clip-path="url(#axoClip)">
        <circle cx="110" cy="158" r="14" fill="#dff8ff" opacity=".8"/>
        <circle cx="242" cy="166" r="10" fill="#dff8ff" opacity=".8"/>
        <g transform="translate(88 122) scale(.56)">${artOf(PICS.axolotl)}</g>
        <!-- Crisp puzzle-piece seams so she instantly recognizes it as Jigsaw Puzzles! -->
        <path d="M173 128v46c18 0 18 28 0 28v72M76 201h68c0-18 28-18 28 0h98" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".92"/>
      </g>
      <circle cx="173" cy="106" r="5" fill="#b97d49"/>
      <path d="M173 106L122 118M173 106L224 118" stroke="#d8c3ab" stroke-width="2.5"/>
      ${lvBadge(274,124,'jigsaw','#ff6446')}
    </g>

    <!-- === 2. MATH BLOCKS: Sturdy Wooden Shelf with Full-Height Numberblocks (Mid Left) === -->
    <g class="toy" data-go="math" role="button" aria-label="Math blocks">
      <g filter="url(#softS)">
        <!-- Wooden shelf + brackets -->
        <rect x="64" y="366" width="228" height="17" rx="8" fill="url(#woodShelf)"/>
        <rect x="86" y="383" width="14" height="18" rx="4" fill="#a86d3b"/>
        <rect x="256" y="383" width="14" height="18" rx="4" fill="#a86d3b"/>
      </g>
      <!-- Full-height Numberblocks waving comfortably with plenty of room above & below! -->
      <g transform="translate(94 361) scale(.39)">${tower(1)}</g>
      <g transform="translate(154 361) scale(.39)">${tower(2)}</g>
      <g transform="translate(216 361) scale(.39)">${tower(3)}</g>
      ${lvBadge(284,366,'math','#ff9f1c')}
    </g>

    <!-- === 3. ROCKET TRIP: Space Poster — rocket cleanly INSIDE frame! (Center-Left Wall) === -->
    <g class="toy" data-go="rocket" role="button" aria-label="Rocket trip">
      <rect x="318" y="126" width="152" height="192" rx="22" fill="#8b62e0" filter="url(#picS)"/>
      <g clip-path="url(#rocketClip)">
        <rect x="330" y="138" width="128" height="168" fill="#1b2059"/>
        <circle cx="348" cy="162" r="2.8" fill="#ffe88a"/>
        <circle cx="436" cy="240" r="2.5" fill="#fff"/>
        <circle cx="352" cy="276" r="2" fill="#ffe88a"/>
        <circle cx="416" cy="156" r="2" fill="#fff"/>
        <circle cx="390" cy="282" r="2" fill="#fff"/>
        <g transform="translate(390 152) scale(.35)">${planetArt('Saturn')}</g>
        <g transform="translate(332 200) rotate(-14 38 45) scale(.33)">
          <g class="bob">
            <path class="flame" d="M124 254Q150 326 176 254z" fill="#ff9d2e"/>
            ${artOf(SHIPS[0])}
          </g>
        </g>
      </g>
      ${lvBadge(462,134,'rocket','#6f42c1')}
    </g>

    <!-- === 4. DISCOVERY BOOK: Floating Shelf with Open Magic Storybook (Center-Right Wall) === -->
    <g class="toy" data-go="book" role="button" aria-label="Discovery book">
      <g filter="url(#softS)">
        <rect x="742" y="256" width="144" height="16" rx="7" fill="url(#woodShelf)"/>
        <rect x="760" y="272" width="12" height="18" rx="4" fill="#a86d3b"/>
        <rect x="856" y="272" width="12" height="18" rx="4" fill="#a86d3b"/>
      </g>
      <g transform="translate(756 164) scale(.48)" filter="url(#softS)">
        <path d="M120 50Q80 26 24 38V156Q80 144 120 168Q160 144 216 156V38Q160 26 120 50z" fill="#8a4fe0"/>
        <path d="M120 50Q80 26 32 38V148Q80 136 120 158Q160 136 208 148V38Q160 26 120 50z" fill="#fff"/>
        <path d="M120 50V158" stroke="#dfd4f5" stroke-width="5"/>
        <g transform="translate(46 66) scale(.54)">${TILE.rainbow}</g>
        <g transform="translate(136 62) scale(.38)">${planetArt('Mars')}</g>
      </g>
    </g>

    <!-- === 5. PATTERN PARADE: Pastel Princess Display Frame (Right Wall, clear of UI icons!) === -->
    <g class="toy" data-go="patterns" role="button" aria-label="Pattern parade">
      <rect x="908" y="122" width="230" height="172" rx="24" fill="#ff9cc8" filter="url(#picS)"/>
      <g clip-path="url(#prinClip)">
        <rect x="920" y="134" width="206" height="148" fill="#fff3f8"/>
        <circle cx="964" cy="176" r="24" fill="#ffe0ef" opacity=".7"/>
        <circle cx="1084" cy="172" r="28" fill="#e5f7ff" opacity=".7"/>
        <g transform="translate(928 158) scale(.62)">${lady(0,0,0)}</g>
        <g transform="translate(992 158) scale(.62)">${lady(1,1,1)}</g>
        <g transform="translate(1056 158) scale(.62)">${lady(0,0,0)}</g>
      </g>
      ${lvBadge(1130,130,'patterns','#ec4899')}
    </g>

    <!-- === 6. SCIENCE MIX: Cozy Wooden Craft & Potion Table (Lower Left) === -->
    <g class="toy" data-go="science" role="button" aria-label="Science mix">
      <g filter="url(#softS)">
        <ellipse cx="176" cy="596" rx="108" ry="18" fill="${INK}" opacity=".1"/>
        <!-- Table legs -->
        <rect x="90" y="510" width="18" height="86" rx="6" fill="#b97d49"/>
        <rect x="242" y="510" width="18" height="86" rx="6" fill="#b97d49"/>
        <rect x="68" y="486" width="214" height="24" rx="11" fill="url(#woodShelf)"/>
      </g>
      <!-- Tiny terracotta plant on left -->
      <g transform="translate(106 486)">
        <path d="M-16 -24h32l-4 24h-24z" fill="#e5805a"/>
        <rect x="-18" y="-28" width="36" height="7" rx="3.5" fill="#f09571"/>
        <path d="M0-26q-16-24 0-38q16 14 0 38z" fill="#3bb259"/>
        <path d="M-2-26q-22-8-22-26q18 4 22 26z" fill="#52c970"/>
      </g>
      <!-- Glowing bubbling teal flask (plenty of air below the shelf!) -->
      <path d="M160 426h32v20l26 36q4 7-6 7H140q-10 0-6-7l26-36z" fill="#dcf7fc" opacity=".92"/>
      <path d="M150 462h52l12 20q2 6-5 6H143q-7 0-5-6z" fill="#1cc2c7"/>
      <path d="M157 426h38" stroke="#18a399" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="164" cy="472" r="4.5" fill="#aef3f5" opacity=".8"/>
      <circle class="float-bub" cx="170" cy="414" r="7" fill="#8fe5f7"/>
      <circle class="float-bub2" cx="192" cy="404" r="5" fill="#ff9cc8"/>
      <!-- Pink & lavender mini flasks -->
      <rect x="224" y="446" width="28" height="40" rx="10" fill="#ffcee4"/>
      <rect x="224" y="460" width="28" height="26" rx="8" fill="#ff66a3"/>
      <rect x="231" y="434" width="14" height="12" rx="3" fill="#ff9cc8"/>
      ${lvBadge(274,478,'science','#14a595')}
    </g>

    <!-- === 7. COLOR-BY-NUMBER EASEL: Charming Wooden Studio Easel (Right Mid) === -->
    <g class="toy" data-go="paint" role="button" aria-label="Color by number">
      <g filter="url(#softS)">
        <ellipse cx="904" cy="586" rx="86" ry="16" fill="${INK}" opacity=".1"/>
        <!-- A-frame wooden legs -->
        <line x1="904" y1="340" x2="850" y2="582" stroke="#b97d49" stroke-width="14" stroke-linecap="round"/>
        <line x1="904" y1="340" x2="962" y2="582" stroke="#b97d49" stroke-width="14" stroke-linecap="round"/>
        <line x1="868" y1="518" x2="942" y2="518" stroke="#a66c38" stroke-width="9" stroke-linecap="round"/>
        <!-- Canvas -->
        <rect x="820" y="330" width="168" height="142" rx="16" fill="#fff"/>
        <rect x="832" y="342" width="144" height="118" rx="10" fill="#fff7fc"/>
      </g>
      <!-- Paint-by-number heart illustration -->
      <g transform="translate(832 332) scale(.48)">
        <path d="M150 226C66 184 52 94 112 94C136 94 150 116 150 116C150 116 164 94 188 94C248 94 234 184 150 226Z" fill="#ff8fbe"/>
        <circle cx="96" cy="228" r="32" fill="#88dcf5"/>
        <circle cx="204" cy="228" r="32" fill="#ffe175"/>
        <text x="150" y="168" font-size="48" font-weight="900" fill="#fff">1</text>
        <text x="96" y="242" font-size="34" font-weight="900" fill="#3b2f63">2</text>
        <text x="204" y="242" font-size="34" font-weight="900" fill="#3b2f63">3</text>
      </g>
      <!-- Tray + angled paintbrush -->
      <rect x="812" y="466" width="184" height="16" rx="8" fill="url(#woodShelf)"/>
      <g transform="translate(970 462) rotate(-24)">
        <rect x="-4" y="-34" width="8" height="34" rx="4" fill="#ff66a3"/>
        <path d="M-6-34q6-18 12 0z" fill="#2f8bff"/>
      </g>
      ${lvBadge(982,334,'paint','#ff4f8b')}
    </g>

    <!-- === 8. CODE THE PATH: Playful Unicorn Stepping Mat (Bottom Left Floor) === -->
    <g class="toy" data-go="code" role="button" aria-label="Code the path">
      <g filter="url(#softS)">
        <rect x="64" y="616" width="194" height="96" rx="30" fill="#77cc66"/>
        <rect x="74" y="626" width="174" height="76" rx="22" fill="#92de7e"/>
      </g>
      <path d="M150 666h68m-16-16l18 16-18 16" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(76 620) scale(.84)">${TILE.unicorn}</g>
      ${lvBadge(248,622,'code','#3ea34b')}
    </g>

    <!-- === 9. BRIDGE BUILDER: Wooden Arch River Bridge Toy (Bottom Right Floor) === -->
    <g class="toy" data-go="bridge" role="button" aria-label="Bridge builder">
      <ellipse cx="1064" cy="672" rx="98" ry="30" fill="#6bc8f5"/>
      <ellipse cx="1064" cy="672" rx="68" ry="18" fill="#8ce0ff" opacity=".7"/>
      <g filter="url(#softS)">
        <rect x="984" y="626" width="160" height="16" rx="6" fill="url(#woodShelf)"/>
        <path d="M1006 626l28-44l28 44zm58 0l28-44l28 44z" fill="none" stroke="#ff5c4d" stroke-width="9" stroke-linejoin="round"/>
        <rect x="1008" y="642" width="16" height="32" rx="4" fill="#98a2ba"/>
        <rect x="1104" y="642" width="16" height="32" rx="4" fill="#98a2ba"/>
      </g>
      <g transform="translate(1034 554) scale(.62)">${TILE.elephant}</g>
      ${lvBadge(1140,596,'bridge','#2f8bdb')}
    </g>

    <!-- === 10. TRACING STUDIO: Cozy Dotted Chalkboard / Crayon Board (Center-Left Wall) === -->
    <g class="toy" data-hub="trace" role="button" aria-label="Tracing studio">
      <g filter="url(#picS)">
        <rect x="320" y="362" width="142" height="114" rx="18" fill="#7ec4ff"/>
        <rect x="331" y="373" width="120" height="92" rx="12" fill="#f7fbff"/>
      </g>
      <path d="M362 444L391 388L420 444M373 424H409" fill="none" stroke="#8a4fe0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 14"/>
      <circle cx="362" cy="444" r="7" fill="#ffc928" stroke="#fff" stroke-width="2"/>
      <g transform="translate(442 448) rotate(-28)">
        <rect x="-4" y="-30" width="8" height="28" rx="3" fill="#ff66a3"/>
        <path d="M-4 0l4 9l4-9z" fill="#ffcf9e"/>
      </g>
      ${lvBadge(454,368,'trace','#2f8bff')}
    </g>

    <!-- === LIVING DRAGGABLE PLAYROOM FRIENDS (center rug!) === -->
    <g id="room-friends">
      <!-- Pink Axolotl companion -->
      <g class="doll" data-doll="axolotl" transform="translate(${roomFriendPos('axolotl',[528,632]).join(' ')})">
        <ellipse cx="0" cy="34" rx="46" ry="12" fill="${INK}" opacity=".14"/>
        <g transform="translate(-58 -76) scale(1.16)"><g class="bob">${TILE.axolotl}</g></g>
      </g>

      <!-- Pip the chick (cleanly nested <g>, centered shadow right under feet!) -->
      <g class="doll" data-doll="pip" transform="translate(${roomFriendPos('pip',[676,632]).join(' ')})">
        <ellipse cx="0" cy="34" rx="42" ry="12" fill="${INK}" opacity=".14"/>
        <g transform="translate(-54 -72) scale(.9)"><g class="bob">${pipArt(false)}</g></g>
      </g>

      <!-- Unlocked Shape Picture friends chilling on the rug! -->
      ${unlocked.map((n,i)=>{
        const p=roomFriendPos(n,friendSpots[i]);
        return `<g class="doll" data-doll="${n}" transform="translate(${p[0]} ${p[1]})">
          <ellipse cx="0" cy="30" rx="34" ry="10" fill="${INK}" opacity=".12"/>
          <g transform="translate(-42 -58) scale(.84)"><g class="bob" style="animation-delay:${i*-.5}s">${TILE[n]}</g></g>
        </g>`;
      }).join('')}
    </g>

    <!-- Soft ambient vignette -->
    <rect x="-240" y="-120" width="1680" height="1000" fill="url(#vignette)" pointer-events="none"/>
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
        const[sx,sy]=toScreen(room,x,y);sparks(sx,sy,8,65,['#fff','#ffe27a','#ff8fc0']);
      }else{
        const[sx,sy]=toScreen(room,x,y-24);
        if(key==='axolotl'){
          fx.bubbles(8,.8);
          for(let i=0;i<7;i++)add({t:'bub',x:sx+rnd(-26,26),y:sy,vx:rnd(-30,30),vy:rnd(-150,-80),r:rnd(11,20),life:2.4,c:pick(['#ff8fc0','#9fe4ff','#ffc7e1'])});
        }else if(key==='pip'){
          fx.pop();say(S.prompt);
          for(let i=0;i<6;i++)add({t:'heart',x:sx+rnd(-26,26),y:sy,vx:rnd(-35,35),vy:rnd(-190,-100),r:rnd(9,15),life:1.7,c:pick(['#ffc928','#ff8fc0','#ff4f8b'])});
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
