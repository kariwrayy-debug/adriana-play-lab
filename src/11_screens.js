/* =====================================================================
   Discovery book
   ===================================================================== */
const tellMix = m => `${m[0] === m[1] ? `${m[0]} and more ${m[0]}` : `${m[0]} and ${m[1]}`} make ${m[2]}! ${m[3]}`;
function book(tab = 'science') {
  clear(); document.body.style.background = '#8a4fe0'; app.className = 'book';
  const T = { science: [tile('steam'), MIX.map((m, i) => [i, m[2], tile(m[2]), tellMix(m)])], planets: [svg('0 0 160 160', planetArt('Saturn')), TRIP.map(n => [n, n, svg('0 0 160 160', planetArt(n)), (n === 'Moon' ? 'The Moon. ' : n + '. ') + FACTS[n].join(' ')])], shapes: [tile('castle'), Object.keys(PICS).map(n => [n, PICS[n].say, svg('0 0 300 300', artOf(PICS[n])), `You built a ${PICS[n].say} with ${PICS[n].p.length} shapes!`])] };
  app.innerHTML = `<header><button class="ico homeb" aria-label="Home">${ICON.home}</button><div class="mid"><div class="tabs">${Object.keys(T).map(t => `<button data-t="${t}" class="${t === tab ? 'sel' : ''}" aria-label="${t}">${T[t][0]}</button>`).join('')}</div></div><button class="ico pip" aria-label="Hear it again">${pip()}</button>${soundBtn()}</header><div class="scroll"><div class="shelfs">${T[tab][1].map(([k, w, s], i) => { const has = D.book[tab].includes(k); return `<button class="${has ? '' : 'un'}" data-i="${i}" aria-label="${has ? w : 'Not found yet'}">${s}<b class="word">${has ? w : '?'}</b></button>` }).join('')}</div></div>`;
  wireTop(); tap($('.homeb'), () => { fx.pop(); home() }); $$('.tabs button').forEach(b => tap(b, () => { fx.pop(); book(b.dataset.t) }));
  $$('.shelfs button').forEach(b => b.addEventListener('click', () => { const r = T[tab][1][+b.dataset.i]; if (D.book[tab].includes(r[0])) { fx.note(+b.dataset.i % 11); say(r[3]) } else { fx.boop(); say('You have not found this one yet!') } }));
  const c = D.book[tab].length; prompt(c ? `You have found ${c} ${tab === 'science' ? 'science mixes' : tab === 'planets' ? (c === 1 ? 'planet' : 'planets') : (c === 1 ? 'picture' : 'pictures')}! Tap one to hear about it.` : 'Play the games to fill up your book!');
}

/* =====================================================================
   Grown-ups page
   ===================================================================== */
function grown() {
  clear(); document.body.style.background = '#fff'; app.className = 'home'; const a = int(6, 9), b = int(6, 9); let typed = '';
  app.innerHTML = `<header><button class="ico homeb" aria-label="Home">${ICON.home}</button><div class="mid"><h1>For grown-ups</h1></div></header><div class="lockbox"><p>${a} × ${b} = <span id="typed">?</span></p><div class="keys9">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button data-k="${n}">${n}</button>`).join('')}</div></div>`;
  tap($('.homeb'), () => { fx.pop(); home() }); $$('[data-k]').forEach(k => tap(k, () => { fx.pop(); typed += k.dataset.k; $('#typed').textContent = typed; if (typed.length === 2) { if (+typed === a * b) report(); else { fx.boop(); setTimeout(() => { typed = ''; const t = $('#typed'); if (t) t.textContent = '?' }, 400) } } }));
}
function report() {
  const any = IDS.some(g => D[g].n);
  const cfg = voiceCfg();
  const vs = [...englishVoices()].filter(v => voiceScore(v) > -100).sort((a, b) => voiceScore(b) - voiceScore(a));
  const opts = vs.map(v => `<option value="${v.name.replace(/"/g, '&quot;')}" ${(cfg.name ? cfg.name === v.name : voice?.name === v.name) ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('');
  app.innerHTML = `<header><button class="ico homeb" aria-label="Home">${ICON.home}</button><div class="mid"><h1>For grown-ups</h1></div></header><div class="scroll"><div class="folk">
  <h2>Pip's voice</h2>
  <p><b>Studio voice active: ${typeof PIP_VOICE_NAME !== 'undefined' ? PIP_VOICE_NAME : 'Aoede'}</b> (real recorded clips stored offline in this app — no robotic browser speech!).</p>
  <div class="vctrl">
    <button class="plain" id="vtest">Test Pip's voice</button>
    <button class="plain ${cfg.on ? '' : 'offb'}" id="vtoggle">${cfg.on ? 'Voice: On' : 'Voice: Off'}</button>
    <button class="plain ${cfg.robot ? '' : 'offb'}" id="vrobot">${cfg.robot ? 'Device fallback: On' : 'Device fallback: Off'}</button>
  </div>
  <small style="display:block;color:#554e7d;margin-bottom:14px">With <b>Device fallback Off</b>, Pip only speaks the warm studio clips (never the robotic device voice). Turn it on if you want unrecorded dynamic questions read aloud.</small>
  <div id="vfallback" style="display:${cfg.robot ? 'block' : 'none'}">
    <div class="vctrl"><select id="vsel" aria-label="Voice">${opts || '<option value="">Device default</option>'}</select></div>
    <div class="vsliders">
      <label>Speed <span id="vrval">${Number(cfg.rate).toFixed(2)}</span><input id="vrate" type="range" min="0.80" max="1.15" step="0.02" value="${cfg.rate}"></label>
      <label>Pitch <span id="vpval">${Number(cfg.pitch).toFixed(2)}</span><input id="vpitch" type="range" min="0.85" max="1.20" step="0.02" value="${cfg.pitch}"></label>
    </div>
  </div>
  <h2>Progress</h2>
  <p>${any ? '“First try” counts rounds solved with no mistakes and no hints. Around 70 to 85% means the level is a good stretch. Above that, try moving up.' : 'Nothing played yet. Once she plays, you will see how each game is going here.'} Plus and minus change the level straight away, and progress is saved only on this device.</p>
  ${IDS.map(g => { const d = D[g], G = GAMES[g], hard = Object.entries(d.miss).sort((a, b) => b[1] - a[1]).slice(0, 5).map(e => e[0]); return `<div class="row"><div><b>${G.name}</b><small>${d.n ? `${d.n} rounds, ${Math.round(d.ok / d.n * 100)}% first try, ${d.hints} hint${d.hints === 1 ? '' : 's'}` : 'Not played yet'}</small></div><div class="step"><button data-g="${g}" data-d="-1" aria-label="${G.name} level down">−</button><span>Level ${d.lv}</span><button data-g="${g}" data-d="1" aria-label="${G.name} level up">+</button></div><small style="grid-column:1/-1">${G.teach} <b style="font-size:15px">Away from the screen:</b> ${G.real}${hard.length ? ` <b style="font-size:15px">Worth practising:</b> ${hard.join(', ')}.` : ''}</small></div>` }).join('')}
  <h2>Reset</h2><p><button class="plain" id="wipe">Erase all progress</button></p></div></div>`;
  tap($('.homeb'), () => { fx.pop(); home() });
  const saveV = () => { saveVoiceCfg(cfg); findVoice() };
  $('#vsel').addEventListener('change', e => { cfg.name = e.target.value; saveV(); say(`Hi ${KID}! Let us play!`) });
  $('#vtest').addEventListener('click', () => { fx.pop(); say(`Hi ${KID}! That was super sharp thinking! What do you want to play today?`) });
  $('#vtoggle').addEventListener('click', e => { cfg.on = !cfg.on; saveV(); if (!cfg.on) hush(); e.currentTarget.textContent = cfg.on ? 'Voice: On' : 'Voice: Off'; e.currentTarget.classList.toggle('offb', !cfg.on) });
  $('#vrobot').addEventListener('click', e => { cfg.robot = !cfg.robot; saveV(); e.currentTarget.textContent = cfg.robot ? 'Device fallback: On' : 'Device fallback: Off'; e.currentTarget.classList.toggle('offb', !cfg.robot); $('#vfallback').style.display = cfg.robot ? 'block' : 'none' });
  $('#vrate').addEventListener('input', e => { cfg.rate = +e.target.value; $('#vrval').textContent = cfg.rate.toFixed(2); saveV() });
  $('#vpitch').addEventListener('input', e => { cfg.pitch = +e.target.value; $('#vpval').textContent = cfg.pitch.toFixed(2); saveV() });
  $$('.step button').forEach(b => b.addEventListener('click', () => { const g = b.dataset.g, d = D[g], l = Math.max(1, Math.min(GAMES[g].max, d.lv + +b.dataset.d)); if (l !== d.lv) { d.lv = l; d.top = Math.max(d.top, l); d.st = 0; save() } b.parentNode.children[1].textContent = 'Level ' + l }));
  $('#wipe').addEventListener('click', e => { const b = e.currentTarget; if (b.dataset.sure) { for (const g of IDS) Object.assign(D[g], BLANK, { miss: {} }); D.book = { science: [], planets: [], shapes: [] }; save(); report() } else { b.dataset.sure = 1; b.textContent = 'Tap again to erase everything' } });
}

/* =====================================================================
   Home
   ===================================================================== */
const GAMES={
 math:{name:'Math blocks',per:5,max:12,bg:'#ffc928',run:math,teach:'Adding and taking away, from 10 up to two-digit numbers, with missing-number problems that lead into algebra.',real:'share out grapes and ask how many more make 10.',
  say:['Let us add up to 10!','Now we take away!','Bigger numbers! Adding up to 15.','Taking away from bigger numbers!','A number is hiding! Can you find it?','No blocks this time. Use your brain! Press the light bulb if you want blocks.','Taking away from big numbers, all in your head!','Hidden numbers, even trickier!','Three numbers to add!','Tens and ones!','Add, then take away!','Really big numbers!']},
 science:{name:'Science mix',per:5,max:6,bg:'#17a589',run:science,teach:'Cause and effect, changes of state, weather, plants and rocks. She predicts first, then tests.',real:'freeze a toy in ice and ask her how to get it out.',
  say:['Let us see what happens when we mix things!','Let us make weather!','Let us make things grow!','Rocks and hot, hot lava!','Let us make things people use!','Now you need more than one step! What you make goes on the shelf.']},
 shapes:{name:'Shape pictures',per:3,max:6,bg:'#ff7757',run:shapes,teach:'Matching, turning and combining 16 kinds of shape, then building from an outline alone.',real:'cut shapes from paper and build an animal together.',
  say:['Drag each shape to its place!','More shapes this time!','Watch out! Some shapes do not belong.','These shapes are turned around. Tap one to turn it!','No lines this time! Work out where each shape goes.','The biggest challenge! Turn them, and watch for extras.']},
 patterns:{name:'Pattern parade',per:5,max:8,bg:'#ff8fc0',run:patterns,teach:'Repeating, growing and turning patterns, number patterns, and grids that need two rules at once.',real:'thread beads in a pattern and let her spot your mistake.',
  say:['What comes next?','Longer patterns!','Something is missing in the middle!','Dress-up time! Find the missing princess.','These patterns grow and turn!','Number patterns!','Two patterns at the same time!','A big dress-up puzzle!']},
 rocket:{name:'Rocket trip',per:1,max:7,bg:'#1a1f5c',run:rocket,teach:'Building from shapes, making an exact total, counting backward (by 1s, 2s and 5s), and steering by a rule.',real:'count down by twos before you leave the house.',
  say:['Let us fly to the Moon!','Time to visit Mars!','We are going to giant Jupiter!','Let us see the rings of Saturn!','Off to icy Uranus!','All the way to Neptune!','The longest trip of all, to tiny Pluto!']},
 code:{name:'Code the path',per:3,max:8,bg:'#6fc35d',run:code,teach:'Planning steps in order, finding and fixing mistakes, repeating steps, and turning left or right.',real:'be the robot and let her steer you across the room.',
  say:['Tap the arrows to make a plan, then press the green button!','A longer path!','Get the jewel on the way!','A twisty path!','The times button repeats a step. Go farther with fewer steps!','Use as few steps as you can!','Now you turn left and right, just like a real robot!','Turn, walk, and find the jewel!']},
 bridge:{name:'Bridge builder',per:3,max:6,bg:'#8fd3ff',run:bridge,teach:'Real structural ideas: long spans bend, supports shorten them, triangles stiffen them, and heavier loads need more.',real:'bridge two chairs with paper, then fold the paper and test it again.',
  say:['Put planks across for the road, and posts below to hold it up!','Triangles make a bridge strong!','A heavier friend is coming!','Posts can only stand in some places.','The dragon is the heaviest of all!','Really long bridges!']},
 paint:{name:'Color by number',per:3,max:3,bg:'#ffe8f3',run:paint,teach:'Number recognition, color matching, visual scanning, and fine-motor precision.',real:'draw a simple flower with numbers 1, 2, 3 and color it together.',
  say:['Tap a color number, then tap the matching spot!','Let us paint a new friend!','Match every number to bring the picture to life!']},
 trace:{name:'Tracing studio',per:3,max:3,bg:'#eef7ff',run:()=>trace('numbers'),teach:'Pre-writing strokes, fine-motor control, and recognizing numbers, letters, and shapes.',real:'trace big letters in a tray of salt or shaving cream!',
  say:['Start at the yellow star and follow the dots!','Great tracing! Try the next one!','You are a tracing superstar!']},
 jigsaw:{name:'Jigsaw puzzles',per:3,max:4,bg:'#e8f4ff',run:()=>jigsaw(),teach:'Spatial reasoning, matching edges and curves, and part-to-whole visual thinking.',real:'do a real wooden or cardboard puzzle together and sort the corner pieces first!',
  say:['Drag each puzzle piece to its spot!','Six pieces this time!','Nine pieces! You are getting so good!','Twelve pieces! A big puzzle challenge!']}
};
function home() {
  playroom();
}
function gridHome() {
  clear(); document.body.style.background = '#fff'; app.className = 'home';
  const hill = (c, d) => `<svg class="hill" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="${d}" fill="${c}"/></svg>`, h1 = 'M0 14Q30-4 60 12T100 8V40H0z', h2 = 'M0 8Q25 22 55 8T100 12V40H0z', t = (n, x, y, s, b = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><g ${b ? 'class="bob"' : ''}>${TILE[n]}</g></g>`;
  const cards = [
    ['math', '#ffc928', hill('#f7a91c', h1), svg('0 0 240 190', [[1, 6], [4, 82], [5, 158]].map(([n, x], i) => `<g transform="translate(${x + 16} 182) scale(.780)"><g class="bob" style="animation-delay:${i * -.7}s">${tower(n)}</g></g>`).join('') + '<path d="M66 104h22M77 93v22M143 98h20M143 110h20" stroke="#fff" stroke-width="7" stroke-linecap="round"/>', 'class="art"')],
    ['science', '#17a589', hill('#0f8a72', h2), svg('0 0 240 190', t('fire', 2, 62, .95, 1) + t('water', 142, 62, .95, 1) + t('steam', 74, -4, .92) + '<path d="M120 108v32M104 124h32" stroke="#fff" stroke-width="10" stroke-linecap="round"/>', 'class="art"')],
    ['shapes', '#ff7757', hill('#e85a3c', h1), svg('0 0 300 270', `<g class="bob">${artOf(PICS.castle)}</g>`, 'class="art"')],
    ['patterns', '#ff8fc0', hill('#f06aa6', h2), svg('0 0 240 190', [[0, 0, 0], [1, 1, 1], [0, 0, 0]].map((a, i) => `<g transform="translate(${i * 78 - 2} 40) scale(.9)"><g class="bob" style="animation-delay:${i * -.6}s">${lady(...a)}</g></g>`).join(''), 'class="art"')],
    ['rocket', '#27307d', hill('#3d49a8', 'M0 20Q30 0 60 16T100 10V40H0z'), svg('0 0 240 190', `<g fill="#ffe27a"><circle cx="30" cy="40" r="4"/><circle cx="222" cy="136" r="4"/><circle cx="50" cy="112" r="3"/><circle cx="96" cy="14" r="3"/></g><g transform="translate(162 2) scale(.46)">${planetArt('Saturn')}</g><g transform="rotate(16 120 100) translate(28 4) scale(.62)"><g class="bob"><path class="flame" d="M124 254Q150 330 176 254z" fill="#ff8a1f"/>${artOf(SHIPS[0])}</g></g>`, 'class="art"')],
    ['code', '#6fc35d', hill('#55ad45', h2), svg('0 0 240 190', t('castle', 146, 8, .9) + t('unicorn', 4, 84, .98, 1) + '<path d="M108 150H190V112M172 128l18-20 18 20" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>', 'class="art"')],
    ['bridge', '#8fd3ff', hill('#2f8bdb', h1), svg('0 0 240 190', `<g transform="translate(152 40) scale(-.72 .72)">${TILE.elephant}</g><rect x="0" y="106" width="240" height="15" rx="4" fill="#c98a4b"/><path d="M60 102L90 60L120 102zM120 102L150 60L180 102z" fill="none" stroke="#ff4b3e" stroke-width="8" stroke-linejoin="round"/><rect x="52" y="121" width="17" height="60" fill="#8d95ab"/><rect x="172" y="121" width="17" height="60" fill="#8d95ab"/>`, 'class="art"')],
    ['book', '#8a4fe0', hill('#7038c8', h2), svg('0 0 240 190', '<path d="M120 50Q80 26 24 38V156Q80 144 120 168Q160 144 216 156V38Q160 26 120 50z" fill="#fff"/><path d="M120 50V168" stroke="#d8ccf0" stroke-width="6"/>' + t('rainbow', 40, 60, .62) + `<g transform="translate(136 56) scale(.42)">${planetArt('Mars')}</g>`, 'class="art"')]];
  const canFull = document.fullscreenEnabled && !navigator.standalone && innerWidth > 620;
  app.innerHTML = `<header><button class="ico pip" aria-label="Hear Pip">${pip()}</button><div class="mid"><h1>${KID}'s Play Lab</h1></div>${canFull ? `<button class="ico full" aria-label="Full screen">${ICON.full}</button>` : ''}<button class="ico gear" aria-label="For grown-ups">${ICON.gear}</button>${soundBtn()}</header>
    <div class="menu">${cards.map(c => `<button class="card" data-g="${c[0]}" aria-label="${GAMES[c[0]]?.name || 'Discovery book'}" style="background:${c[1]}">${c[2]}${c[3]}${GAMES[c[0]] ? `<b class="tag">${D[c[0]].lv}</b>` : ''}</button>`).join('')}</div>`;
  S.prompt = pick([`Hi ${KID}! What do you want to play?`, `Hello ${KID}! Tap a picture to play!`, `Welcome back, ${KID}! Which game today?`]); wireTop(); S.intro = null; tap($('.gear'), () => { fx.pop(); grown() });
  if (canFull) tap($('.full'), () => { fx.pop(); (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { }) });
  $$('.card').forEach(c => tap(c, () => { fx.pop(); const g = c.dataset.g; setTimeout(() => g === 'book' ? book() : GAMES[g].run(), 130) }));
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); if (AC) AC.suspend().catch(() => { }) } else if (AC) AC.resume().catch(() => { }) });
