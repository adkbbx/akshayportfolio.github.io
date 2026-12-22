(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  // Storage can throw in private windows
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* not persisted */ } };

  // Theme: the button names the theme you would switch to
  const themeBtn = $('.theme-toggle');
  const label = () => { themeBtn.textContent = window.__i18n.t(root.dataset.theme === 'light' ? 'theme.dark' : 'theme.light'); };
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next; save('theme', next); label();
  });
  label();

  // Menu (phones)
  const menuBtn = $('.menu-toggle'), nav = $('#navbar');
  const setMenu = open => {
    nav.classList.toggle('open', open); root.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = window.__i18n.t(open ? 'nav.close' : 'nav.menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a,button')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  new MutationObserver(() => { label(); setMenu(nav.classList.contains('open')); }).observe(root, { attributes: true, attributeFilter: ['lang'] });

  // The menu can open the chat panel too
  $('#ask').addEventListener('click', () => $('#chat-toggle').click());

  // View counter
  fetch('https://jolly-sky-5ae9.sandhyadilip88.workers.dev/views')
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(({ views }) => { $('#view-number').textContent = Number(views).toLocaleString(); $('#view-count').hidden = false; })
    .catch(() => { /* counter is non-critical */ });
})();
