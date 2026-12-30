/* =====================================================================
   9. Tracing Studio (NEW!)
   Trace Numbers (1-10), Letters (A-Z, starting with A for Adriana!),
   and cute Shapes & Animals (Heart, Star, Circle, Triangle, Axolotl!).
   Silky rainbow finger-crayon trail, pulsing start star, forgiving
   checkpoints for 4-year-old fingers, and celebration fill-in!
   ===================================================================== */
const TRACE_SETS={
  numbers:[
    {k:'1',say:'one',col:'#ef5b4c',pts:[[150,56],[150,244]]},
    {k:'2',say:'two',col:'#f58a3c',pts:[[94,104],[108,66],[150,54],[192,68],[204,106],[184,150],[126,204],[88,242],[214,242]]},
    {k:'3',say:'three',col:'#f9bd3a',pts:[[96,86],[132,56],[180,58],[206,90],[194,128],[150,144],[198,162],[210,204],[182,238],[128,244],[92,216]]},
    {k:'4',say:'four',col:'#57a95a',pts:[[182,244],[182,56],[82,184],[222,184]]},
    {k:'5',say:'five',col:'#3f93d8',pts:[[202,60],[108,60],[102,140],[148,128],[194,142],[208,186],[186,230],[136,244],[94,222]]},
    {k:'6',say:'six',col:'#7f62c0',pts:[[194,68],[150,56],[106,86],[92,150],[104,218],[150,244],[196,220],[204,174],[170,142],[120,146],[96,176]]},
    {k:'7',say:'seven',col:'#ec5a8a',pts:[[86,62],[214,62],[168,148],[126,244]]},
    {k:'8',say:'eight',col:'#2aa9a6',pts:[[150,144],[110,120],[104,80],[150,54],[196,80],[190,120],[150,144],[100,174],[98,218],[150,246],[202,218],[200,174],[150,144]]},
    {k:'9',say:'nine',col:'#e0702a',pts:[[200,120],[176,148],[126,148],[98,118],[104,76],[150,54],[194,74],[206,120],[198,196],[172,238],[122,242]]},
    {k:'10',say:'ten',col:'#ec5a8a',pts:[[96,62],[96,242]],pts2:[[188,58],[146,84],[138,150],[146,216],[188,242],[230,216],[238,150],[230,84],[188,58]]}
  ],
  letters:[
    {k:'A',say:'A is for Adriana!',col:'#ec5a8a',pts:[[76,244],[150,56],[224,244]],pts2:[[104,180],[196,180]]},
    {k:'B',say:'B',col:'#3f93d8',pts:[[96,56],[96,244],[174,244],[208,216],[208,176],[172,148],[96,148]],pts2:[[96,56],[168,56],[200,82],[200,120],[168,148]]},
    {k:'C',say:'C',col:'#f58a3c',pts:[[214,88],[172,56],[118,64],[84,114],[84,186],[118,236],[172,244],[214,212]]},
    {k:'D',say:'D',col:'#57a95a',pts:[[94,56],[94,244],[164,244],[210,204],[216,150],[210,96],[164,56],[94,56]]},
    {k:'E',say:'E',col:'#7f62c0',pts:[[206,58],[96,58],[96,242],[206,242]],pts2:[[96,150],[186,150]]},
    {k:'L',say:'L',col:'#2aa9a6',pts:[[102,56],[102,242],[212,242]]},
    {k:'M',say:'M',col:'#ef5b4c',pts:[[66,244],[78,58],[150,178],[222,58],[234,244]]},
    {k:'O',say:'O',col:'#f9bd3a',pts:[[150,54],[94,86],[76,150],[94,214],[150,246],[206,214],[224,150],[206,86],[150,54]]},
    {k:'P',say:'P',col:'#ec5a8a',pts:[[98,244],[98,58],[174,58],[210,88],[210,130],[174,160],[98,160]]},
    {k:'R',say:'R',col:'#3f93d8',pts:[[94,244],[94,58],[168,58],[204,88],[204,126],[168,156],[94,156]],pts2:[[154,156],[212,244]]},
    {k:'S',say:'S',col:'#7f62c0',pts:[[204,84],[166,56],[114,62],[92,98],[114,134],[186,162],[210,200],[184,238],[128,244],[88,214]]}
  ],
  shapes:[
    {k:'Heart',say:'heart',col:'#ec5a8a',fill:'#f7a6c4',pts:[[150,248],[84,186],[58,128],[84,74],[126,72],[150,112],[174,72],[216,74],[242,128],[216,186],[150,248]]},
    {k:'Circle',say:'circle',col:'#2aa9a6',fill:'#9ddbe6',pts:[[150,52],[212,72],[246,128],[236,192],[188,238],[120,244],[68,204],[54,138],[84,78],[150,52]]},
    {k:'Triangle',say:'triangle',col:'#f58a3c',fill:'#ffd166',pts:[[150,52],[244,234],[56,234],[150,52]]},
    {k:'Square',say:'square',col:'#7f62c0',fill:'#c9a8ff',pts:[[66,66],[234,66],[234,234],[66,234],[66,66]]},
    {k:'Star',say:'star',col:'#f9bd3a',fill:'#ffe67a',pts:[[150,42],[176,112],[250,116],[192,162],[212,234],[150,192],[88,234],[108,162],[50,116],[124,112],[150,42]]},
    {k:'Axolotl',say:'axolotl',col:'#e85f93',fill:'#ffc7e1',extra:eye(118,144,8)+eye(182,144,8)+cheek(102,162,8)+cheek(198,162,8)+'<path d="M132 168q18 12 36 0" stroke="#3b2a45" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M74 114q-34-18-38 4q18 12 38 14m-4 20q-38-6-36 12q20 8 40 2m152-52q34-18 38 4q-18 12-38 14m4 20q38-6 36 12q-20 8-40 2" stroke="#e85f93" stroke-width="10" fill="none" stroke-linecap="round"/>',pts:[[150,76],[208,92],[232,144],[214,202],[150,224],[86,202],[68,144],[92,92],[150,76]]}
  ]
};

const traceIdx={numbers:0,letters:0,shapes:0};
const RAINBOW=['#ef5b4c','#f58a3c','#f9bd3a','#57a95a','#3f93d8','#7f62c0','#ec5a8a'];

function samplePolyline(pts,spacing=16){
  const out=[];
  for(let i=0;i<pts.length-1;i++){
    const[x0,y0]=pts[i],[x1,y1]=pts[i+1];
    const dist=Math.hypot(x1-x0,y1-y0);
    const steps=Math.max(1,Math.ceil(dist/spacing));
    for(let s=0;s<steps;s++){
      const t=s/steps;
      out.push([x0+(x1-x0)*t,y0+(y1-y0)*t]);
    }
  }
  out.push(pts[pts.length-1]);
  return out;
}

function trace(mode='numbers'){
  const list=TRACE_SETS[mode]||TRACE_SETS.numbers;
  const idx=traceIdx[mode]%list.length;
  const item=list[idx];
  const strokes=[item.pts,...(item.pts2?[item.pts2]:[])];
  const pathStr=pts=>'M'+pts.map(p=>p.join(' ')).join('L');
  const checks=strokes.flatMap(s=>samplePolyline(s,20));
  const hit=new Array(checks.length).fill(false);
  let drawing=false,drawn='',segColIdx=0,done=false;

  frame('trace',`<div class="stage board trace-stage"></div><div class="tray trace-tray"></div>`,'--tray:18%');
  const stage=$('.stage'),tray=$('.tray');

  const renderTray=()=>{
    tray.innerHTML=`
      <button class="chunk trace-redo" aria-label="Try again">${svg('0 0 60 60','<path d="M44 22a16 16 0 1 0 3 14" fill="none" stroke="#ef7a5c" stroke-width="8.5" stroke-linecap="round"/><path d="M48 9v17H31z" fill="#ef7a5c" stroke="#ef7a5c" stroke-width="4" stroke-linejoin="round"/>')}</button>
      <div class="trace-label">${item.k}</div>
      <button class="chunk trace-skip" aria-label="Next">${ICON.next}</button>`;
    tap($('.trace-redo',tray),()=>{fx.pop();trace(mode)});
    tap($('.trace-skip',tray),()=>{fx.pop();traceIdx[mode]=(idx+1)%list.length;trace(mode)});
  };

  const drawBoard=()=>{
    const guides=strokes.map(s=>`<path d="${pathStr(s)}" fill="none" stroke="#f1dfc3" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/><path d="${pathStr(s)}" fill="none" stroke="#c9a878" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    const start=strokes[0][0];
    const startStar=`<g class="pulse" transform="translate(${start[0]} ${start[1]})"><circle r="22" fill="#fff6e4"/><circle r="22" fill="none" stroke="#ec5a8a" stroke-width="4"/>${starP(0,1,.86)}</g>`;
    const fillLayer=done&&item.fill?`<path class="popin" d="${pathStr(item.pts)}Z" fill="${item.fill}" stroke="${item.col}" stroke-width="10" stroke-linejoin="round"/>${item.extra||''}`:'';
    const doneStroke=done&&!item.fill?strokes.map(s=>`<path class="popin" d="${pathStr(s)}" fill="none" stroke="${item.col}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>`).join(''):'';
    stage.innerHTML=svg('0 0 300 300',`<g class="trace-wrap ${done?'dance':''}">${guides}${fillLayer}${doneStroke}<g id="trace-ink">${drawn}</g>${done?'':startStar}</g>`,'class="full"');
  };

  const svgPt=(e)=>{
    const sv=$('.stage>svg');if(!sv)return null;
    const r=sv.getBoundingClientRect(),vb=sv.viewBox.baseVal;
    const sc=Math.min(r.width/vb.width,r.height/vb.height);
    const ox=r.left+(r.width-vb.width*sc)/2,oy=r.top+(r.height-vb.height*sc)/2;
    return[(e.clientX-ox)/sc,(e.clientY-oy)/sc];
  };

  let lastP=null;
  const inkAt=(e)=>{
    const p=svgPt(e);if(!p||done)return;
    let matched=false;
    for(let i=0;i<checks.length;i++){
      if(!hit[i]&&Math.hypot(checks[i][0]-p[0],checks[i][1]-p[1])<30){
        hit[i]=true;matched=true;
      }
    }
    if(lastP&&Math.hypot(p[0]-lastP[0],p[1]-lastP[1])<85){
      const col=RAINBOW[segColIdx++%RAINBOW.length];
      drawn+=`<line x1="${lastP[0].toFixed(1)}" y1="${lastP[1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="${col}" stroke-width="22" stroke-linecap="round"/>`;
      const layer=$('#trace-ink',stage);
      if(layer)layer.innerHTML=drawn;
    }
    if(matched){
      sparks(e.clientX,e.clientY,3,45,[RAINBOW[segColIdx%RAINBOW.length],'#fff','#ffdf85']);
    }
    lastP=p;
    const pct=hit.filter(Boolean).length/hit.length;
    if(pct>=0.78&&!done){
      done=true;drawing=false;S.hint=null;
      fx.sparkle();drawBoard();
      win('trace',{miss:0,fact:`You traced ${item.say}!`,next:()=>{traceIdx[mode]=(idx+1)%list.length;trace(mode)},extra:'build',pause:1800});
    }
  };

  stage.addEventListener('pointerdown',e=>{if(done)return;drawing=true;lastP=svgPt(e);fx.pop();inkAt(e)});
  stage.addEventListener('pointermove',e=>{if(drawing)inkAt(e)});
  stage.addEventListener('pointerup',()=>{drawing=false;lastP=null});
  stage.addEventListener('pointercancel',()=>{drawing=false;lastP=null});

  renderTray();drawBoard();
  prompt(intro('trace')+`Trace ${item.say}! Start at the yellow star.`);

  S.hint=()=>{
    if(done)return;
    const nextIdx=hit.findIndex(v=>!v);
    if(nextIdx<0)return;
    const sv=$('.stage>svg');
    const pt=checks[nextIdx],endPt=checks[Math.min(checks.length-1,nextIdx+4)];
    hand(toScreen(sv,pt[0],pt[1]),toScreen(sv,endPt[0],endPt[1]));
    say('Follow the dots!');
  };
}

