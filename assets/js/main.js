(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  // Dock: mark the section being read
  const links = [...document.querySelectorAll('#dock a')], marks = links.map(a => $(a.hash));
  const thumb = $('#dock .thumb');
  let queued = false;
  const mark = () => {
    queued = false;
    let at = -1, best = -1e9; marks.forEach((s, i) => { const t = s.getBoundingClientRect().top; if (t < innerHeight * .45 && t > best) { best = t; at = i; } });
    // Education, certifications and tools belong to neither Work nor Projects
    if ($('#education').getBoundingClientRect().top < innerHeight * .45 && at >= 0 && marks[at].id !== 'contact') at = -1;
    if (innerHeight + scrollY > root.scrollHeight - 8) at = marks.findIndex(m => m.id === 'contact');
    links.forEach((a, i) => i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    // The dark pill slides from one section to the next
    thumb.style.opacity = at < 0 ? 0 : 1;
    if (at >= 0) { thumb.style.width = links[at].offsetWidth + 'px'; thumb.style.transform = `translateX(${links[at].offsetLeft}px)`; }
  };
  // The dock leaves while you read down and returns when you scroll up
  const bar = $('#dock'), wide = matchMedia('(min-width: 900px)'); let was = scrollY, hold = 0;
  // On wide screens the cover has its own menu, so the dock waits below it
  const cover = () => { if (scrollY < (wide.matches ? innerHeight * .6 : 160)) bar.toggleAttribute('data-away', wide.matches); };
  addEventListener('scroll', cover, { passive: true }); addEventListener('resize', cover); cover();
  bar.addEventListener('click', () => { hold = performance.now() + 1800; });
  addEventListener('scroll', () => {
    const y = scrollY, d = y - was; if (Math.abs(d) < 8) return; was = y;
    const end = innerHeight + y > root.scrollHeight - 120;
    bar.toggleAttribute('data-away', (d > 0 && y > 160 && !end && performance.now() > hold) || (wide.matches && y < innerHeight * .6));
  }, { passive: true });
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener('resize', mark);
  new MutationObserver(() => requestAnimationFrame(mark)).observe(root, { attributes: true, attributeFilter: ['lang'] });
  if (document.fonts) document.fonts.ready.then(mark);
  mark();

  // View counter
  fetch('https://jolly-sky-5ae9.sandhyadilip88.workers.dev/views')
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(({ views }) => { $('#view-number').textContent = Number(views).toLocaleString(); $('#view-count').hidden = false; })
    .catch(() => { /* counter is non-critical */ });
})();
