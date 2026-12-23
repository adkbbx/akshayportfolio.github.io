/* The rendered scenes. Reels follow the scroll; the storm of cards on the
   cover plays on its own. Every canvas matches the screen pixel for pixel,
   up to the size of the render, so nothing is stretched. */
(function () {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  const pad = i => String(i).padStart(2, '0'), clamp = v => Math.min(1, Math.max(0, v));
  const fit = (c, max) => { const k = Math.min(window.devicePixelRatio || 1, max / c.clientWidth); c.width = Math.round(c.clientWidth * k); c.height = Math.round(c.clientHeight * k); };
  const load = (url, done) => { const im = new Image(); im.decoding = 'async'; im.src = url; im.decode().then(() => done(im)).catch(() => done(null)); };
  if (still) { document.querySelectorAll('.show').forEach(s => s.classList.add('still')); return; }

  // Reels
  const reels = [...document.querySelectorAll('.reel')].map(box => {
    const n = +box.dataset.frames, r = { box, n, at: 0, imgs: [], shape: '' }, c = box.appendChild(document.createElement('canvas')), g = c.getContext('2d');
    const near = i => { for (let d = 0; d < n; d++) { if (r.imgs[i - d]) return r.imgs[i - d]; if (r.imgs[i + d]) return r.imgs[i + d]; } };
    const put = (im, a) => { const s = Math.max(c.width / im.width, c.height / im.height), w = im.width * s, h = im.height * s; g.globalAlpha = a; const L = r.shape === 'l', drop = L && box.dataset.reel === 'cards' ? .13 : 0, side = L && box.dataset.reel === 'wafer' ? .15 : 0; /* room for the words */ g.drawImage(im, (c.width - w) / 2 + side * w, c.height - h * (1 - drop), w, h); };
    r.draw = () => { const f = r.at * (n - 1), i = Math.floor(f), a = near(i); if (!a) return; g.globalAlpha = 1; g.fillStyle = '#050303'; g.fillRect(0, 0, c.width, c.height); put(a, 1); const step = r.shape === 'l' ? 1 : 2, i0 = i - i % step, b = r.imgs[Math.min(n - 1, i0 + step)], t = (f - i0) / step; if (b && b !== a && t > .02) put(b, Math.min(1, t)); };
    r.size = () => { const shape = innerWidth >= 900 ? 'l' : 'p'; if (shape !== r.shape) { r.shape = shape; r.imgs = []; r.on = false; } fit(c, shape === 'l' ? 2560 : 1170); r.draw(); };
    r.load = () => { if (r.on) return; r.on = true; const mine = r.imgs, order = [...Array(n).keys()].filter(i => r.shape === 'l' || i % 2 === 0 || i === n - 1).sort((a, b) => (a % 4 ? 1 : 0) - (b % 4 ? 1 : 0) || a - b); let k = 0; const pull = () => { if (k >= order.length || r.imgs !== mine) return; const i = order[k++]; load(`assets/img/show/${box.dataset.reel}-${r.shape}-${pad(i)}.webp`, im => { if (im && r.imgs === mine) { mine[i] = im; wake(); } pull(); }); }; for (let j = 0; j < 4; j++) pull(); };
    return r;
  });
  let raf = 0; const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const tick = () => {
    raf = 0; let again = false;
    reels.forEach(r => {
      const b = r.box.closest('.show').getBoundingClientRect(), p = r.box.getBoundingClientRect(), H = innerHeight;
      if (b.top < H * 1.8 && b.bottom > -H * .8) r.load(); else if (r.on && (b.top > H * 3 || b.bottom < -H * 2)) { r.imgs = []; r.on = false; }
      if (b.top > H || b.bottom < 0) return;
      // Pinned scenes run while they are pinned; on phones they run as they cross the screen
      const goal = b.height > H * 1.3 ? clamp(-b.top / (b.height - H) * 1.15) : clamp((H * .92 - p.top) / (H * .75));
      r.at += (goal - r.at) * .16; if (Math.abs(goal - r.at) > .0008) again = true; else r.at = goal; r.draw();
    }); if (again) wake();
  };

  // The storm
  const c = document.getElementById('storm'), g = c.getContext('2d'), N = 48, imgs = [], small = innerWidth < 900; let seen = true, count = 0, last = 0, f = 0;
  const play = now => { if (!seen) return; requestAnimationFrame(play); if (count < N || now - last < 1000 / 24) return; last = now; f = (f + 1) % N; g.clearRect(0, 0, c.width, c.height); g.drawImage(imgs[f], 0, 0, c.width, c.height); };
  const first = () => { if (imgs[0]) { g.clearRect(0, 0, c.width, c.height); g.drawImage(imgs[f] || imgs[0], 0, 0, c.width, c.height); } };
  const size = () => { fit(c, small ? 960 : 1600); first(); reels.forEach(r => r.size()); wake(); };
  let k = 0; const pull = () => { if (k >= N) return; const i = k++; load(`assets/img/show/${small ? 'stormp' : 'storm'}-${pad(i)}.webp`, im => { if (im) { imgs[i] = im; count++; if (!i) first(); if (count === N) requestAnimationFrame(play); } pull(); }); };
  new IntersectionObserver(e => { const s = e[0].isIntersecting; if (s && !seen) { seen = s; requestAnimationFrame(play); } seen = s; }).observe(c);
  size(); pull(); addEventListener('load', () => { for (let j = 0; j < 5; j++) pull(); });
  let was = innerWidth; addEventListener('resize', () => { if (innerWidth !== was || innerWidth >= 900) { was = innerWidth; size(); } });
  addEventListener('scroll', wake, { passive: true });
})();
