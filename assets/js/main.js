(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  // Storage can throw in private windows
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* not persisted */ } };

  // Theme: the button names the theme you would switch to
  const themeBtn = $('.theme-toggle');
  const label = () => { themeBtn.textContent = window.__i18n.t(root.dataset.theme === 'dark' ? 'theme.light' : 'theme.dark'); };
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next; save('theme', next); label();
  });
  new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['lang'] });
  label();

  // Dock: mark the section being read
  const links = [...document.querySelectorAll('#dock a')], marks = links.map(a => $(a.hash));
  const thumb = $('#dock .thumb');
  let queued = false;
  const mark = () => {
    queued = false;
    let at = -1; marks.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) at = i; });
    // Education, certifications and tools belong to neither Work nor Projects
    if ($('#education').getBoundingClientRect().top < innerHeight * .45 && at < marks.length - 1) at = -1;
    if (innerHeight + scrollY > root.scrollHeight - 8) at = marks.length - 1;
    links.forEach((a, i) => i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    // Over the dark closing sheet the dock switches to dark glass
    const dock = $('#dock'), edge = dock.getBoundingClientRect(); dock.toggleAttribute('data-over', false);
    if ($('#contact').getBoundingClientRect().top < edge.top + edge.height / 2) dock.dataset.over = 'dark';
    // The dark pill slides from one section to the next
    thumb.style.opacity = at < 0 ? 0 : 1;
    if (at >= 0) { thumb.style.width = links[at].offsetWidth + 'px'; thumb.style.transform = `translateX(${links[at].offsetLeft}px)`; }
  };
  // Phones and tablets: the dock leaves while you read down and returns when you scroll up
  const bar = $('#dock'); let was = scrollY, hold = 0;
  bar.addEventListener('click', () => { hold = performance.now() + 1800; });
  addEventListener('scroll', () => {
    const y = scrollY, d = y - was; if (Math.abs(d) < 8) return; was = y;
    const end = innerHeight + y > root.scrollHeight - 120;
    bar.toggleAttribute('data-away', innerWidth < 900 && d > 0 && y > 160 && !end && performance.now() > hold);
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
