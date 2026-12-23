/* The sun on the wall. Each stop on the page owns a short run of rendered
   frames; scrolling plays them and dissolves one stop into the next. */
(function () {
  'use strict';
  const COUNT = { hero: 24, am: 8, rk: 18, qg: 18, sg: 18, pm: 12, bye: 14 };
  const root = document.documentElement, wall = document.getElementById('wall');
  const canvas = wall.appendChild(document.createElement('canvas')), ctx = canvas.getContext('2d');
  const stops = [...document.querySelectorAll('[data-day]')].map(el => ({ el, id: el.dataset.day,
    // Where the section's top edge is, in screens, when it starts and finishes dissolving in.
    // The goodnight waits for the last list to leave.
    from: el.dataset.day === 'bye' ? .3 : .8, to: el.dataset.day === 'bye' ? .04 : .4 }));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = x => x * x * (3 - 2 * x);

  let raise = 0; // short phones: the name moves up the wall to leave room for the portrait
  let shape, step, W, H, frames = {}, base = {}, started = false;
  const src = (id, i) => `assets/img/day/${shape}/${id}-${String(i).padStart(2, '0')}.webp`;
  // Small screens move the light over fewer pixels, so every other frame is enough
  const list = id => { const n = COUNT[id]; if (still) return [n >> 1]; const a = []; for (let i = 0; i < n; i += step) a.push(i); if (a[a.length - 1] !== n - 1) a.push(n - 1); return a; };
  const load = id => {
    if (frames[id]) return; const nums = list(id), set = frames[id] = nums.map(() => null);
    // Ends and middle first, so there is always something close to show
    const order = nums.map((_, k) => k).sort((a, b) => (a % 4 ? 1 : 0) - (b % 4 ? 1 : 0) || a - b);
    let next = 0; const pull = () => {
      if (next >= order.length || frames[id] !== set) return; const k = order[next++], im = new Image();
      im.decoding = 'async'; im.src = src(id, nums[k]);
      im.decode().then(() => { if (frames[id] !== set) return; set[k] = im; wake(); }).catch(() => {}).then(pull);
    }; for (let c = 0; c < 4; c++) pull();
  };
  // One frame of every stop is fetched first and never dropped, so a slow
  // connection can show less motion but never the wrong number
  const anchor = () => stops.forEach(({ id }) => { const im = new Image(), b = base; im.src = src(id, id === 'hero' ? 14 : COUNT[id] - 1); im.decode().then(() => { b[id] = im; if (stops.every(s => b[s.id])) root.dataset.lit = ''; wake(); }).catch(() => {}); });
  // Hold this stop and its neighbours; let the rest go so phones keep their memory
  const keep = at => { stops.forEach((s, i) => { if (Math.abs(i - at) <= 1) load(s.id); else delete frames[s.id]; }); };

  const near = (set, k) => { for (let d = 0; d < set.length; d++) { if (set[k - d]) return set[k - d]; if (set[k + d]) return set[k + d]; } return null; };
  const put = (im, a, lift = 0) => { if (!im || a <= 0) return false; ctx.globalAlpha = a; const h = canvas.width * im.naturalHeight / im.naturalWidth, s = Math.max(1, canvas.height / h), w = canvas.width * s; ctx.drawImage(im, (canvas.width - w) / 2, -lift * w, w, h * s); return true; };
  const paint = (id, p, a) => {
    const set = frames[id] || [], f = p * Math.max(0, set.length - 1), k = Math.floor(f), A = near(set, k) || base[id]; const lift = id === 'hero' && shape === 'p' ? raise : 0; if (!put(A, a, lift)) return false;
    const B = set[k + 1]; if (B && B !== A && f - k > .01) put(B, a * (f - k), lift); return true;
  };

  const cover = document.getElementById('hero'); let faded = 0;
  let at = -1, shown = null, raf = 0, dawn = still ? 1 : 0, t0 = 0;
  const measure = () => {
    const y = scrollY; stops.forEach(s => { s.top = s.el.getBoundingClientRect().top + y; });
  };
  const target = () => {
    const y = scrollY; let i = 0; stops.forEach((s, k) => { if (s.top - y < H * s.from) i = k; });
    const s = stops[i], next = stops[i + 1], from = i ? s.top - H * s.from : 0, to = next ? next.top - H * next.to : root.scrollHeight - H;
    return { i, p: clamp((y - from) / Math.max(1, to - from)), mix: i ? ease(clamp((H * s.from - (s.top - y)) / (H * (s.from - s.to)))) : 1, y };
  };
  const tick = now => {
    raf = 0; const g = target();
    if (g.i !== at) { at = g.i; keep(at); }
    // The first seconds: the sun comes up over the name
    if (dawn < 1) { if (!started && paint('hero', 0, 1)) { started = true; t0 = now; } if (started) dawn = clamp((now - t0) / 3000); if (g.i > 0) dawn = 1; }
    const light = 1 - Math.pow(1 - dawn, 3); root.style.setProperty('--sun', light.toFixed(3));
    const goal = g.i + g.p; shown = shown === null || still || Math.abs(shown - goal) > 1.2 ? goal : shown + (goal - shown) * .16;
    if (Math.abs(shown - goal) < .0006) shown = goal;
    const p = clamp(shown - g.i), prev = stops[g.i - 1];
    let drawn = g.mix < 1 && prev && paint(prev.id, 1, 1), mix = g.mix;
    // Word to word goes by way of the bare wall, so two words never overlap
    if (drawn && base.am && /qg|sg/.test(stops[g.i].id)) { put(base.am, clamp(mix * 2)); mix = clamp(mix * 2 - 1); }
    drawn = paint(stops[g.i].id, stops[g.i].id === 'hero' ? .6 * light + .4 * p : p, mix) || drawn;
    if (!drawn && g.i) { ctx.globalAlpha = 1; ctx.fillStyle = '#566479'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    // The lists are read by moonlight, turned down so the small print stays clear
    const dim = stops[g.i].id === 'pm' ? g.mix : prev && prev.id === 'pm' ? 1 - g.mix : 0;
    if (dim) { ctx.globalAlpha = dim * .42; ctx.fillStyle = '#080c18'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    ctx.globalAlpha = 1;
    // The portrait holds its place on the wall and dissolves with the name
    const gone = clamp((g.y / H - .12) / .5); if (gone !== faded) { faded = gone; cover.style.opacity = 1 - gone; cover.style.visibility = gone === 1 ? 'hidden' : ''; }
    root.dataset.time = /pm|bye/.test(stops[g.i].id) && g.mix > .5 || /pm|bye/.test(prev ? prev.id : '') ? 'night' : 'day';
    if (dawn < 1 || shown !== goal) wake();
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const size = () => {
    const w = innerWidth, h = wall.offsetHeight, sh = innerWidth / innerHeight >= 1.25 ? 'l' : 'p';
    if (sh !== shape) { shape = sh; step = sh === 'p' ? 2 : 1; frames = {}; base = {}; at = -1; anchor(); }
    W = w; H = innerHeight; const k = Math.min(window.devicePixelRatio || 1, (sh === 'l' ? 1600 : 828) / w);
    canvas.width = Math.round(w * k); canvas.height = Math.round(h * k); const foot = Math.min(.58 * w, Math.max(.3 * w, cover.offsetHeight - 536)); raise = .58 - foot / w; cover.style.setProperty('--foot', sh === 'p' ? foot + 'px' : ''); measure(); wake();
  };
  let last = 0; addEventListener('resize', () => { if (innerWidth !== last || innerWidth > 900) { last = innerWidth; size(); } else { H = innerHeight; measure(); wake(); } });
  addEventListener('scroll', wake, { passive: true });
  new ResizeObserver(() => { measure(); wake(); }).observe(document.querySelector('main'));
  last = innerWidth; size();
})();
