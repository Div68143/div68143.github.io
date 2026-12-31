const PI = Math.PI;
const $ = q => document.querySelector(q);

(() => {
  const hero = $('.hero'), canvas = $('canvas'), ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sparks = Array.from({length: 108}, () => ({
    x: Math.random(), y: Math.random(), depth: .4 + Math.random() * 1.4
  }));
  let x = 0, target = 0, last = 0, previousY = -1, width, height;
  function resize() {
    width = canvas.width = innerWidth;
    height = canvas.height = innerHeight;
    previousY = -1;
  }
  resize();
  addEventListener('resize', resize);
  addEventListener('pointermove', e => target = (e.clientX / width - .5) * 24);
  function frame(t) {
    requestAnimationFrame(frame);
    if (reduced.matches || (t - last < 24 && previousY === scrollY)) return;
    const delta = Math.min(50, t - last);
    last = t;
    x += (target - x) * .08;
    if (scrollY !== previousY) {
      const depth = Math.min(scrollY, hero.offsetHeight);
      hero.style.setProperty('--dy', depth * .36 + 'px');
      hero.style.setProperty('--py', depth * .16 + 'px');
      document.documentElement.style.setProperty('--progress',
        scrollY / Math.max(1, document.documentElement.scrollHeight - height));
      previousY = scrollY;
    }
    hero.style.setProperty('--shift', x + 'px');
    ctx.clearRect(0, 0, width, height);
    for (const p of sparks) {
      const k = p.depth;
      p.y = (p.y + 1 - delta * k * .00005) % 1;
      const y = (p.y * height - scrollY * k * .18) % height;
      ctx.fillStyle = k > 1.38 ? '#ff493da0' : '#ffffff70';
      ctx.fillRect(p.x * width + x * k * 2, y < 0 ? y + height : y, k, 2 * k);
    }
  }
  requestAnimationFrame(frame);
  document.querySelectorAll('.rail a').forEach((a,i) => a.onclick = () => select(i));

  // Re-arm entrances on every exit, including return from browser history.
  hero.classList.add('in-view');
  const entrances = document.querySelectorAll('.hero,.block h2,.tabs,#showcase,.split p,.entry,.links,.tags');
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle('in-view', e.isIntersecting);
  }, {rootMargin:'-65px 0px 0px'});
  entrances.forEach(el => observer.observe(el));
  function replay() {
    document.querySelectorAll('.in-view').forEach(el => {
      for (const a of el.getAnimations({subtree:true})) {
        if (a instanceof CSSAnimation && a.effect.getTiming().iterations === 1 &&
            !a.timeline?.source && a.timeline === document.timeline) {
          a.currentTime = 0;
          a.play();
        }
      }
    });
  }
  addEventListener('pageshow', e => { if (e.persisted) replay(); });
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
    const destination = $(a.hash);
    if (destination && Math.abs(destination.getBoundingClientRect().top - (a.hash==='#top'?0:72)) < 12) replay();
  }));
})();
