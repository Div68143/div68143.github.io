const {sin,cos,PI}=Math;
const $ = q=>document.querySelector(q);
(()=>{
 const hero=$('.hero'),canvas=$('canvas'),ctx=canvas.getContext('2d'),btn=$('#motion');
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,x=0,dx=0,w,h,last=0;
 const sparks=Array.from({length:90},()=>[Math.random(),Math.random(),.3+Math.random()*1.4]);
 function render(dt){
  x+=(dx-x)*.08;
  hero.style.setProperty('--shift',x+'px');
  hero.style.setProperty('--dy',scrollY*.26+'px');
  hero.style.setProperty('--py',scrollY*.12+'px');
  ctx.clearRect(0,0,w,h);
  for(const s of sparks){
   const k=s[2];s[1]=(s[1]+1-dt*k*.000047)%1;
   ctx.fillStyle=k>1.3?'#ff4c35bb':'#fff8';
   ctx.fillRect(s[0]*w+x*k*2,s[1]*h,k,2*k);
  }
 }
 new ResizeObserver(()=>{w=canvas.width=hero.clientWidth;h=canvas.height=hero.clientHeight;render(0)}).observe(hero);
 hero.onpointermove=e=>dx=(e.clientX/w-.5)*22;
 function loop(t){if(!paused&&scrollY<h+80&&t-last>20){render(Math.min(50,t-last));last=t}requestAnimationFrame(loop)}
 function label(){btn.textContent=paused?'Play':'II';btn.setAttribute('aria-label',paused?'Play animation':'Pause animation')}
 btn.onclick=()=>{paused=!paused;document.body.classList.toggle('paused',paused);label()};
 label();requestAnimationFrame(loop);
 document.querySelectorAll('.rail a').forEach((a,i)=>a.onclick=()=>select(i))
})();
