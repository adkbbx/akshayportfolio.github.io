(function () {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  // Storage can throw in private windows
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* not persisted */ } };

  // Theme
  const themeBtn = $('.theme-toggle'), themeIcon = themeBtn.querySelector('i');
  const syncIcon = () => { themeIcon.className = root.dataset.theme === 'light' ? 'bi bi-moon' : 'bi bi-sun'; };
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next; save('theme', next); syncIcon();
  });
  syncIcon();

  // Menu (phones)
  const menuBtn = $('.menu-toggle'), nav = $('#navbar');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.querySelector('i').className = open ? 'bi bi-x-lg' : 'bi bi-list';
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Scroll state: the header takes the colour of the section under it,
  // and the project nearest the reading line claims the point cloud.
  const sections = $$('main > section'), links = $$('#navbar a'), topbar = $('#topbar');
  const works = $$('.work'), stage = $('#projects [data-slot]');
  let queued = false;
  function onScroll() {
    queued = false;
    let here = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top < 90) here = s;
    if (topbar.dataset.at !== here.id) {
      topbar.dataset.at = here.id;
      links.forEach(a => a.hash === '#' + here.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    }
    const mid = innerHeight * (innerWidth <= 800 ? .74 : .5);
    let best = works[0], dist = Infinity;
    for (const w of works) {
      const r = w.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
      if (d < dist) { dist = d; best = w; }
    }
    if (!best.classList.contains('on')) {
      works.forEach(w => w.classList.toggle('on', w === best));
      stage.dataset.slot = best.dataset.shape;
    }
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  onScroll();

  // Skills: the points spell whatever you point at or type
  const speller = $('#skills [data-slot]'), input = $('#spell');
  const spell = s => { speller.dataset.slot = 'word:' + (s.trim() || '藍'); };
  $$('.skill').forEach(b => {
    const go = () => spell(b.dataset.say || b.textContent);
    ['pointerenter', 'focus', 'click'].forEach(t => b.addEventListener(t, go));
  });
  input.addEventListener('input', () => spell(input.value));

  // View counter
  fetch('https://jolly-sky-5ae9.sandhyadilip88.workers.dev/views')
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(({ views }) => { $('#view-number').textContent = Number(views).toLocaleString(); $('#view-count').hidden = false; })
    .catch(() => { /* counter is non-critical */ });
})();
