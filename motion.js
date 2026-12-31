const PI = Math.PI;
const $ = q => document.querySelector(q);

(() => {
  const hero = $('.hero'), canvas = $('canvas'), ctx = canvas.getContext('2d');
  const body = document.body, portrait = $('.portrait');
  const control = $('#motion');
  let frameID;
  const all = q => [...document.querySelectorAll(q)];
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = x => .5 - .5 * Math.cos(PI * clamp(x));
  const mix = (a,b,p) => a + (b-a)*p;
  const black = '#08090b', blue = '#23baff';
  const points = Array.from({length:54},(_,i)=>({
    a: i*2.39996, x:(i*.618+.23)%1, y:(i*.413+.07)%1, k:.55+(i%6)*.12
  }));
  const nodes = all('header .row> :is(a,button),nav a,.copy>*,.rail>*,.hud>*,.portrait');
  const reveals = new Map();
  let elapsed=0, tick=null, width, height, running, x=0, target=0, last=0, previous=-1;
  function resize(){
    width=innerWidth; height=innerHeight;
    const d=Math.min(devicePixelRatio,2);
    canvas.width=width*d; canvas.height=height*d;
    ctx.setTransform(d,0,0,d,0,0);
    previous=-1;
  }
  function finish(){
    running=false;
    body.classList.remove('loading','building');
    hero.classList.add('finished');
    nodes.forEach(el=>el.style.removeProperty('clip-path'));
    ctx.clearRect(0,0,width,height);
  }
  function begin(manual=false){
    finish();
    if(motionOff() || (!manual && (scrollY>5 || (location.hash && location.hash!=='#top')))) return;
    running=true; elapsed=0; tick=null;
    body.classList.add('loading','building');
    nodes.forEach(el=>el.style.clipPath='inset(0 100% 0 0)');
  }
  function arrow(px,py,a,size,alpha=1){
    ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.scale(size,size);
    ctx.globalAlpha=clamp(alpha);
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-5,14);ctx.lineTo(0,11);ctx.lineTo(5,14);
    ctx.closePath();ctx.lineWidth=1.3;ctx.strokeStyle='#092537';ctx.stroke();
    ctx.fillStyle='#e4faff';ctx.fill();ctx.restore();
  }
  function box(r,p,alpha,fill=0){
    const {left:l,top:t,width:w,height:h}=r;
    if(w<1 || h<1 || alpha<=0) return;
    const b=t+h, right=l+w*p;
    ctx.save();
    ctx.globalAlpha=alpha*fill;ctx.fillStyle='#44494f';ctx.fillRect(l,t,w*p,h);
    ctx.globalAlpha=alpha;ctx.strokeStyle=blue;ctx.lineWidth=.9;
    ctx.strokeRect(l,t,w*p,h);
    for(const xx of [l,right]) for(const yy of [t,b]){
      ctx.fillStyle='white';ctx.fillRect(xx-2,yy-2,4,4);ctx.strokeRect(xx-2,yy-2,4,4);
    }
    const label=Math.round(w)+' × '+Math.round(h);
    ctx.font='bold 9px monospace';
    const len=ctx.measureText(label).width+8, cx=(l+right-len)/2;
    if(right-l>len){
      ctx.fillStyle=blue;ctx.fillRect(cx,b+2,len,13);
      ctx.fillStyle='#001622';ctx.fillText(label,cx+4,b+12);
    }
    ctx.restore();
  }
  function assemble(t){
    const spread=ease((t-2.96)/.72);
    body.style.setProperty('--spread',spread);
    body.style.setProperty('--ink',ease((t-3)/.48));
    body.style.setProperty('--mono',1-ease((t-3.53)/.56));
    body.style.setProperty('--drag',-5*(ease((t-4.96)/.65)-ease((t-5.68)/.8))+'vw');
    if(t>2.62) body.classList.remove('loading');
    const targets=[];
    nodes.forEach((el,i)=>{
      const r=el.getBoundingClientRect();
      if(!r.width) return;
      const delay=el===portrait?3.19:el.closest('header')?2.65:el.closest('.copy')?2.78+.16*(i-7):3.39+i%4*.11;
      const ink=ease((t-delay)/.54);
      el.style.clipPath=ink===1?'none':'inset(0 '+(100-ink*100)+'% 0 0)';
      const p=ease((t-1.5-i%5*.065)/.36);
      const alpha=p*(1-ease((t-delay-.33)/.49));
      box(r,p,alpha,ease((t-2.13-i%4*.08)/.48)*(1-ink)*.77);
      targets.push(r);
    });
    if(t<1.52){
      const s=Math.min(width,height)*.023*(1-ease((t-1.19)/.31));
      ctx.save();ctx.translate(width/2,height/2);ctx.scale(s,s);
      ctx.fillStyle='#ff321e';ctx.beginPath();ctx.moveTo(-1,-.66);ctx.lineTo(-.24,-.66);
      ctx.lineTo(.09,.11);ctx.lineTo(.48,-.66);ctx.lineTo(1,-.66);ctx.lineTo(.22,.84);
      ctx.lineTo(-.2,.84);ctx.fill();ctx.restore();
    }
    if(t<4.6) points.forEach(({a,x,y,k},i)=>{
      const angle=a+Math.min(1.36,t)*3.7;
      const dist=Math.min(width,height)*(.17-.095*ease((t-.48)/.78));
      const arrive=ease((t-i*.013)/.39), burst=ease((t-1.26-i%6*.035)/.53);
      const r=targets[i%targets.length], drift=ease((t-2.2-x)/1.28);
      const tx=mix(r.left+r.width*(i%2),width*x,drift);
      const ty=mix(r.top+r.height*(i%3?1:0),height*y,drift);
      const radius=i<18?dist:0;
      const px=mix(mix(-20,width/2+radius*Math.cos(angle),arrive),tx,burst);
      const py=mix(mix(height*y,height/2+radius*Math.sin(angle),arrive),ty,burst);
      arrow(px,py,angle-PI/2+burst*(5.45-angle+PI/2),k*(1.24-.45*burst),
        (i<18?1:burst)*(1-ease((t-3.22-y)/.4)));
    });
    if(t>4.48){
      const a=ease((t-4.48)/.34)*(1-ease((t-6.35)/.34));
      const r=portrait.getBoundingClientRect();
      box(r,1,a);
      ctx.fillStyle='rgba(255,60,194,'+a*.77+')';
      for(const pos of [r.left,r.right,width*.54])ctx.fillRect(pos,0,1,height);
      arrow(r.right,r.top+r.height*.46,-.65,1.28,a);
    }
    if(t>6.7)finish();
  }
  function frame(now){
    if(motionOff())return;
    frameID=requestAnimationFrame(frame);
    if(!running && !reveals.size && now-last<32 && previous===scrollY)return;
    last=now;
    if(scrollY!==previous){
      if(scrollY>5 && running)finish();
      const depth=Math.min(scrollY,hero.offsetHeight);
      hero.style.setProperty('--dy',depth*.36+'px');
      hero.style.setProperty('--py',depth*.16+'px');
      document.documentElement.style.setProperty('--progress',scrollY/Math.max(1,document.documentElement.scrollHeight-height));
      previous=scrollY;
    }
    x+=(target-x)*.08;
    hero.style.setProperty('--shift',x+'px');
    ctx.clearRect(0,0,width,height);
    // Only advance the intro on painted frames, never by the time spent in a frozen tab.
    if(document.hidden){tick=null;return}
    if(running && tick!==null)elapsed+=Math.max(0,Math.min(100,now-tick));
    tick=now;
    const t=elapsed/1000;
    if(running) assemble(t);
    if(!running || t>3.8){
      points.slice(0,width<600?8:22).forEach(({x,y,k,a})=>{
        const px=x*width+Math.sin(now*.00052+a)*33;
        const py=((y*height-now*.016*k-scrollY*.17*k)%height+height)%height;
        arrow(px,py,-.6+Math.cos(a+now*.0005)*.42,k*.76,.54*(running?ease(t-3.8):1));
      });
    }
    if(running)return;
    ctx.save();ctx.beginPath();ctx.rect(0,$('header').offsetHeight,width,height);ctx.clip();
    for(const [el,at] of reveals){
      const p=(now-at)/1250;
      if(p>=1){reveals.delete(el);continue}
      const r=el.getBoundingClientRect(), sweep=ease(p/.32), alpha=1-ease((p-.64)/.36);
      ctx.save();
      if(el.matches('.tabs button')){
        const parent=el.parentElement.getBoundingClientRect();
        ctx.beginPath();ctx.rect(parent.x-2,0,parent.width+4,height);ctx.clip();
      }
      ctx.fillStyle='rgba(8,9,11,'+(1-ease((p-.16)/.46))+')';
      ctx.fillRect(r.left,r.top,r.width,r.height);
      box(r,sweep,alpha,ease(p/.35)*(1-ease((p-.35)/.36))*.75);
      arrow(r.left+r.width*sweep,r.top+r.height*ease(p/.67),-.67,1,alpha);
      ctx.restore();
    }
    ctx.restore();
  }
  function syncMotion(manual=false){
    cancelAnimationFrame(frameID);
    finish();
    reveals.clear();
    const off=motionOff();
    document.documentElement.classList.toggle('still',off);
    $('#replay').hidden=off;
    control.hidden=false;
    control.textContent=off?'▶  Play animations':'Ⅱ';
    control.title=off?'Play animations':'Pause animations';
    control.setAttribute('aria-label',control.title);
    for(const key of ['--shift','--dy','--py'])hero.style.removeProperty(key);
    previous=-1;
    if(off)return;
    if(manual){
      window.scrollTo({top:0,behavior:'instant'});
      if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
    }
    begin(manual);
    frameID=requestAnimationFrame(frame);
  }
  control.onclick=()=>{
    motionChoice=motionOff()?'play':'pause';
    try{localStorage.setItem('portfolio.motion',motionChoice)}catch{}
    syncMotion(true);
  };
  $('#replay').onclick=()=>syncMotion(true);
  resize();syncMotion();
  addEventListener('resize',resize);
  addEventListener('pointermove',e=>target=(e.clientX/width-.5)*24);
  addEventListener('keydown',e=>{if(running && e.key==='Escape')finish()});
  addEventListener('click',e=>{if(running && e.target.closest('a, #menu'))finish()},true);
  document.addEventListener('visibilitychange',()=>{tick=null});
  addEventListener('pageshow',e=>{if(e.persisted)begin()});
  systemMotion.addEventListener('change',()=>{if(!motionChoice)syncMotion()});
  all('.rail a').forEach((a,i)=>a.onclick=()=>select(i));
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){
      const el=e.target;
      el.classList.toggle('in-view',e.isIntersecting);
      if(el===hero){
        if(!e.isIntersecting)hero.classList.remove('finished');
        continue;
      }
      if(e.isIntersecting && !motionOff())reveals.set(el,performance.now()+(el.matches('.tabs button') && width>780?[...el.parentElement.children].indexOf(el)%3*240:0));
      else reveals.delete(el);
    }
  },{rootMargin:'-65px 0px 0px'});
  addEventListener('DOMContentLoaded',()=>all('.tabs button').forEach(el=>observer.observe(el)));
  all('.hero,.block h2,.art,.detail,.split p,.entry,.links,.tags,.block>small').forEach(el=>observer.observe(el));
})();
