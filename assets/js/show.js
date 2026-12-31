/* Everything that moves, and answers to a cursor or a fingertip.
   Cover:   a fingerprint pressed into the orange, lit and scanned by the pointer
   Rakuten: scroll picks out the fraud, the pointer is a torch that shows who is genuine
   Quest:   scroll turns the wafer, the pointer bends its light
   SOHGA:   scroll sends the traffic past, the pointer reads the plate
   Every canvas matches the screen pixel for pixel, up to the size of the render. */
(function () {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  if (still) { document.querySelectorAll('.show').forEach(s => s.classList.add('still')); return; }
  document.querySelectorAll('.show').forEach(s => s.classList.add('live'));
  const SPOTS = {"cards":{"l":[[0.0143,0.7233,0],[0.0753,0.7146,1],[0.1348,0.7061,0],[0.1927,0.6978,0],[0.2491,0.6898,0],[0.3041,0.682,0],[0.3576,0.6743,0],[0.4099,0.6669,0],[0.4608,0.6596,0],[0.5105,0.6525,0],[0.559,0.6456,1],[0.6063,0.6389,0],[0.6526,0.6323,0],[0.6977,0.6258,0],[0.7418,0.6196,0],[0.785,0.6134,0],[0.8271,0.6074,1],[0.8683,0.6015,0],[0.9086,0.5958,0],[0.9481,0.5902,0],[0.0416,0.6626,0],[0.0967,0.6555,0],[0.1504,0.6485,0],[0.2029,0.6417,0],[0.2541,0.635,0],[0.3041,0.6285,1],[0.353,0.6222,0],[0.4008,0.616,0],[0.4475,0.6099,0],[0.4931,0.604,0],[0.5377,0.5982,0],[0.5814,0.5925,0],[0.6241,0.5869,0],[0.6659,0.5815,1],[0.7068,0.5762,0],[0.7469,0.571,0],[0.7861,0.5659,0],[0.8246,0.5609,0],[0.8622,0.556,0],[0.8991,0.5512,0],[0.0642,0.6124,0],[0.1144,0.6064,0],[0.1634,0.6006,0],[0.2114,0.5948,0],[0.2583,0.5892,0],[0.3042,0.5838,0],[0.3491,0.5784,0],[0.3931,0.5732,0],[0.4362,0.568,0],[0.4784,0.563,1],[0.5198,0.558,0],[0.5603,0.5532,0],[0.6,0.5485,0],[0.6389,0.5438,0],[0.677,0.5393,0],[0.7144,0.5348,0],[0.7511,0.5304,0],[0.7871,0.5261,0],[0.8224,0.5219,0],[0.8571,0.5178,1],[0.0832,0.5701,0],[0.1293,0.5651,1],[0.1744,0.5601,0],[0.2185,0.5552,0],[0.2618,0.5504,0],[0.3042,0.5458,0],[0.3458,0.5412,0],[0.3866,0.5367,0],[0.4266,0.5322,0],[0.4659,0.5279,0],[0.5044,0.5237,0],[0.5421,0.5195,0],[0.5792,0.5154,0],[0.6156,0.5114,1],[0.6513,0.5074,0],[0.6864,0.5036,0],[0.7209,0.4998,1],[0.7547,0.496,0],[0.788,0.4924,0],[0.8206,0.4888,0],[0.0995,0.5341,0],[0.142,0.5297,0],[0.1837,0.5254,0],[0.2247,0.5212,0],[0.2649,0.5171,1],[0.3043,0.5131,0],[0.343,0.5091,0],[0.381,0.5052,0],[0.4183,0.5013,1],[0.455,0.4976,0],[0.491,0.4939,0],[0.5264,0.4903,0],[0.5612,0.4867,0],[0.5954,0.4832,0],[0.6289,0.4797,0],[0.662,0.4763,0],[0.6944,0.473,0],[0.7264,0.4697,0],[0.7578,0.4665,0],[0.7887,0.4633,1]],"p":[[0.1782,0.7862,0],[0.2647,0.78,1],[0.3499,0.7738,0],[0.4339,0.7677,0],[0.5168,0.7617,0],[0.5984,0.7558,0],[0.679,0.7499,0],[0.7585,0.7442,0],[0.8368,0.7385,0],[0.9141,0.7329,0],[0.1847,0.7327,0],[0.2658,0.7272,0],[0.3459,0.7217,0],[0.4249,0.7163,1],[0.5029,0.711,0],[0.5798,0.7058,0],[0.6558,0.7006,0],[0.7307,0.6955,0],[0.8047,0.6905,0],[0.8778,0.6855,0],[0.1904,0.6853,0],[0.2669,0.6804,1],[0.3424,0.6756,0],[0.4169,0.6708,0],[0.4906,0.666,0],[0.5633,0.6614,1],[0.6351,0.6568,0],[0.7061,0.6522,0],[0.7761,0.6477,0],[0.8454,0.6433,0],[0.1955,0.6431,0],[0.2678,0.6387,0],[0.3392,0.6344,0],[0.4098,0.6301,1],[0.4796,0.6259,0],[0.5485,0.6217,0],[0.6166,0.6175,0],[0.684,0.6134,0],[0.7505,0.6094,0],[0.8163,0.6054,0],[0.2001,0.6053,0],[0.2686,0.6013,0],[0.3364,0.5974,0],[0.4034,0.5936,0],[0.4697,0.5897,0],[0.5352,0.586,0],[0.6,0.5822,0],[0.6641,0.5785,0],[0.7275,0.5749,0],[0.7902,0.5713,1],[0.2042,0.5712,0],[0.2693,0.5676,0],[0.3338,0.564,0],[0.3976,0.5606,0],[0.4607,0.5571,0],[0.5232,0.5537,0],[0.5849,0.5503,0],[0.6461,0.5469,1],[0.7066,0.5436,0],[0.7664,0.5403,0],[0.2079,0.5402,0],[0.27,0.537,1],[0.3315,0.5338,0],[0.3924,0.5306,0],[0.4526,0.5274,0],[0.5122,0.5243,0],[0.5712,0.5212,0],[0.6297,0.5182,0],[0.6875,0.5152,0],[0.7448,0.5122,0],[0.2113,0.5121,0],[0.2706,0.5091,0],[0.3294,0.5062,0],[0.3876,0.5033,0],[0.4452,0.5004,0],[0.5022,0.4975,0],[0.5588,0.4947,1],[0.6147,0.4919,0],[0.6702,0.4892,1],[0.7251,0.4864,0],[0.2144,0.4863,0],[0.2712,0.4836,1],[0.3275,0.4809,0],[0.3832,0.4783,0],[0.4384,0.4756,1],[0.4931,0.473,0],[0.5473,0.4704,0],[0.601,0.4678,0],[0.6542,0.4653,0],[0.7069,0.4628,0],[0.2173,0.4627,0],[0.2717,0.4602,0],[0.3257,0.4577,0],[0.3792,0.4553,0],[0.4322,0.4528,0],[0.4847,0.4504,0],[0.5368,0.448,0],[0.5884,0.4457,0],[0.6395,0.4433,0],[0.6902,0.441,1]]},"plate":{"l":[[0.541,0.565],[0.945,0.57],[0.946,0.963],[0.533,0.906]],"p":[[0.264,0.498],[0.759,0.504],[0.753,0.726],[0.256,0.706]]}}; // where each card and the plate land in the frame, with 1 for a fraud card
  const pad = i => String(i).padStart(2, '0'), clamp = v => Math.min(1, Math.max(0, v)), touch = matchMedia('(hover: none)').matches;
  const load = (url, done) => { const im = new Image(); im.decoding = 'async'; im.src = url; im.decode().then(() => done(im)).catch(() => done(null)); };

  /* ── The fingerprint ─────────────────────────────────────── */
  (function () {
    const c = document.getElementById('print'), box = c.parentElement, gl = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return c.remove();
    const T = 14, vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', fs = `precision highp float;
      uniform sampler2D t; uniform vec2 res, mid, size, lamp; uniform float dpr, safe, top, most, calm; uniform vec3 trail[${T}];
      float H(vec2 p) { vec2 u = (p - mid) / size + .5; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) return 0.; return texture2D(t, u).r; }
      void main() {
        vec2 p = vec2(gl_FragCoord.x, res.y * dpr - gl_FragCoord.y) / dpr; float h = H(p), e = 1.2;
        vec2 g = vec2(H(p + vec2(e, 0.)) - H(p - vec2(e, 0.)), H(p + vec2(0., e)) - H(p - vec2(0., e)));
        float open = safe > 0. ? smoothstep(safe + 6., safe - 80., p.y) * smoothstep(top, top + 44., p.y) : 0., s = 0.;
        for (int i = 0; i < ${T}; i++) s = max(s, trail[i].z * smoothstep(135., 20., distance(p, trail[i].xy)));
        s *= max(open, most); float rise = mix(calm, 1., open) * (1. + s * .8);
        vec3 N = normalize(vec3(-g * 1.5 * rise, 1.)), L = normalize(vec3(lamp - p, 260.)), Q = normalize(L + vec3(0., 0., 1.));
        float d = clamp(dot(N, L) / max(L.z, .16), .5, 1.6), shine = max(0., pow(max(dot(N, Q), 0.), 42.) - pow(Q.z, 42.));
        vec3 orange = vec3(1., .353, .149), ink = vec3(.086, .039, .02);
        vec3 col = orange * mix(1., d, .5 * rise) + vec3(1., .86, .74) * shine * .34 * rise;
        col = mix(col, ink + vec3(1., .72, .56) * (shine * .9 + max(0., d - 1.) * .16), s * smoothstep(.34, .62, h));
        gl_FragColor = vec4(col, 1.);
      }`;
    const sh = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return c.remove(); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), at = { res: U('res'), mid: U('mid'), size: U('size'), lamp: U('lamp'), dpr: U('dpr'), safe: U('safe'), top: U('top'), most: U('most'), calm: U('calm'), trail: U('trail') };
    let w = 0, h = 0, m = [0, 0], z = [1, 1], lamp = [0, 0], ready = false, seen = true, busy = false, last = -9e9, t0 = 0, drop = 0; const pts = Array.from({ length: T }, () => [0, 0, 0]);
    const size = () => {
      w = box.clientWidth; h = box.clientHeight; const k = Math.min(devicePixelRatio || 1, 2); c.width = Math.round(w * k); c.height = Math.round(h * k); gl.viewport(0, 0, c.width, c.height);
      const wide = innerWidth >= 900, H = wide ? h * .98 : Math.max(h * 1.12, w * 1.15); z = [H * 1100 / 1400, H]; m = wide ? [w * .64, h * .37] : [w * .82, h * .5];
      const first = box.querySelector('h1').getBoundingClientRect().top - box.getBoundingClientRect().top;
      gl.uniform2f(at.res, w, h); gl.uniform2f(at.mid, ...m); gl.uniform2f(at.size, ...z); gl.uniform1f(at.dpr, k); gl.uniform1f(at.safe, wide ? first : 0); gl.uniform1f(at.top, document.getElementById('menu').getBoundingClientRect().bottom - box.getBoundingClientRect().top - 6); gl.uniform1f(at.most, wide ? 0 : .05); gl.uniform1f(at.calm, wide ? .5 : .3); if (!lamp[0]) lamp = [w * .2, h * .1]; wake();
    };
    const mark = (x, y, p) => { const q = pts[drop = (drop + 1) % T]; q[0] = x; q[1] = y; q[2] = p; };
    let want = null, step = 0;
    const move = e => { const b = c.getBoundingClientRect(); want = [e.clientX - b.left, e.clientY - b.top]; last = performance.now(); wake(); };
    const frame = now => {
      busy = false; if (!seen || !ready) return; if (!t0) t0 = now; const free = now - last > 2600, a = (now - t0) / 1000;
      // Left alone, it scans itself in slow loops around the core
      const aim = free || !want ? [m[0] + Math.sin(a * .7) * z[0] * .27, m[1] - z[1] * .04 + Math.sin(a * 1.13 + 1) * z[1] * .2] : want, r = free ? .05 : .2;
      const ox = lamp[0], oy = lamp[1]; lamp[0] += (aim[0] - ox) * r; lamp[1] += (aim[1] - oy) * r; step += Math.hypot(lamp[0] - ox, lamp[1] - oy);
      pts.forEach(p => { p[2] *= .965; }); if (step > 16 || now % 200 < 17) { mark(lamp[0], lamp[1], 1); step = 0; }
      gl.uniform2f(at.lamp, lamp[0], lamp[1]); gl.uniform3fv(at.trail, pts.flat()); gl.drawArrays(gl.TRIANGLES, 0, 3); wake();
    };
    const wake = () => { if (!busy && seen && ready) { busy = true; requestAnimationFrame(frame); } };
    load(window.PRINT, im => { if (!im) return c.remove(); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); ready = true; size(); c.classList.add('on'); });
    const hero = box.closest('section'); hero.addEventListener('pointermove', move, { passive: true }); hero.addEventListener('pointerdown', move, { passive: true });
    new ResizeObserver(() => { if (ready) size(); }).observe(box); new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(c);
    c.addEventListener('webglcontextlost', () => { ready = false; c.classList.remove('on'); });
  })();

  /* ── The rendered scenes ─────────────────────────────────── */
  const reels = [...document.querySelectorAll('.reel')].map(box => {
    const id = box.dataset.reel, n = +box.dataset.frames, r = { box, n, id, at: 0, imgs: [], shape: '', hover: 0, over: false, x: 0, y: 0, tx: 0, ty: 0, read: 0 };
    const c = box.appendChild(document.createElement('canvas')), g = c.getContext('2d'), tag = box.appendChild(document.createElement('span')); tag.className = 'tag'; tag.setAttribute('aria-hidden', 'true');
    const lens = document.createElement('canvas'), lg = lens.getContext('2d'); let k = 1, lit = null;
    const near = i => { for (let d = 0; d < n; d++) { if (r.imgs[i - d]) return r.imgs[i - d]; if (r.imgs[i + d]) return r.imgs[i + d]; } };
    // Where the picture sits. On wide screens its subject always starts below the words,
    // whatever the window height; SPAN is the band of the frame the subject fills
    const words = box.closest('.show').querySelector('.claim .lead'), SPAN = { cards: [.45, .84], plate: [.545, .975] }[id]; let floor = 0;
    const measure = () => { floor = r.shape === 'l' && SPAN ? words.getBoundingClientRect().bottom - words.closest('.claim').getBoundingClientRect().top + 28 : 0; };
    const place = im => {
      const s = Math.max(c.width / im.width, c.height / im.height); let w = im.width * s, h = im.height * s; if (r.shape !== 'l') return [(c.width - w) / 2, c.height - h, w, h]; if (!SPAN) return [(c.width - w) / 2 + .15 * w, c.height - h, w, h];
      const top = floor * k, fits = Math.min(h, Math.max(h * .45, (c.height - top) / (SPAN[1] - SPAN[0]))); w *= fits / h; h = fits;
      return [id === 'plate' ? c.width - w : (c.width - w) / 2, Math.max(c.height - h, top - SPAN[0] * h), w, h];
    };
    // A picture smaller than the window melts into the dark instead of ending
    const melt = im => { const [x, , w] = place(im); if (x < 2) return; const e = w * .16; for (const [a, b] of [[x, x + e], [x + w, x + w - e]]) { if (a > c.width - 2 && b < a) continue; const q = g.createLinearGradient(a, 0, b, 0); q.addColorStop(0, '#050303'); q.addColorStop(1, 'rgba(5,3,3,0)'); g.globalAlpha = 1; g.fillStyle = q; g.fillRect(Math.min(a, b) - 1, 0, e + 2, c.height); } };
    const put = (im, a) => { g.globalAlpha = a; g.drawImage(im, ...place(im)); };
    const say = (key, x, y) => { tag.textContent = key ? window.__i18n.t(key) : ''; tag.style.opacity = key ? 1 : 0; if (key) tag.style.transform = `translate(${Math.min(Math.max(8, x), box.clientWidth - tag.offsetWidth - 8)}px, ${y}px)`; };
    r.draw = () => {
      const f = r.at * (n - 1), i = Math.floor(f), a = near(i); if (!a) return; g.globalAlpha = 1; g.fillStyle = '#050303'; g.fillRect(0, 0, c.width, c.height); put(a, 1);
      const step = r.shape === 'l' ? 1 : 2, i0 = i - i % step, b = r.imgs[Math.min(n - 1, i0 + step)], t = (f - i0) / step; if (b && b !== a && t > .02) put(b, Math.min(1, t)); if (r.shape === 'l' && SPAN) melt(a);
      const [X, Y, w, h] = place(a), x = r.x * k, y = r.y * k;
      if (id === 'cards') {
        if (lit && r.hover > .01) {
          const R = (r.shape === 'l' ? 210 : 120) * k; lens.width = lens.height = Math.round(R * 2); const q = lg.createRadialGradient(R, R, R * .35, R, R, R); q.addColorStop(0, '#000'); q.addColorStop(1, 'transparent');
          lg.drawImage(lit, X - x + R, Y - y + R, w, h); lg.globalCompositeOperation = 'destination-in'; lg.fillStyle = q; lg.fillRect(0, 0, R * 2, R * 2); lg.globalCompositeOperation = 'source-over'; g.globalAlpha = r.hover; g.drawImage(lens, x - R, y - R);
        }
        let best = null, far = (r.shape === 'l' ? .028 : .05) * w; for (const s of SPOTS.cards[r.shape]) { const d = Math.hypot(X + s[0] * w - x, (Y + s[1] * h - y) * 1.3); if (d < far) { far = d; best = s; } }
        say(best && r.hover > .5 ? best[2] ? 'tag.fraud' : 'tag.genuine' : '', r.x + 16, r.y - 62);
      }
      if (id === 'plate') {
        const s = SPOTS.plate[r.shape], xs = s.map(q => X + q[0] * w), ys = s.map(q => Y + q[1] * h), l = Math.min(...xs), R = Math.max(...xs), t1 = Math.min(...ys), b1 = Math.max(...ys);
        r.hit = r.over && x > l && x < R && y > t1 && y < b1; const e = 1 - Math.pow(1 - r.read, 3);
        if (r.read > .01) {
          const o = (14 + 70 * (1 - e)) * k, A = l - o, B = t1 - o, C = R + o, D = b1 + o, q = (R - l) * .1; g.globalAlpha = Math.min(1, r.read * 2); g.strokeStyle = '#ff5a26'; g.lineWidth = 4 * k; g.beginPath();
          for (const [px, py, sx, sy] of [[A, B, 1, 1], [C, B, -1, 1], [C, D, -1, -1], [A, D, 1, -1]]) { g.moveTo(px + q * sx, py); g.lineTo(px, py); g.lineTo(px, py + q * sy); } g.stroke();
          if (r.read < 1 && r.hit) { g.globalAlpha = .9; g.fillStyle = '#ff5a26'; g.fillRect(l + (R - l) * r.read, t1, 3 * k, b1 - t1); }
        }
        say(r.read > .96 && r.hit ? 'tag.read' : '', r.shape === 'l' ? R / k + 14 - tag.offsetWidth : l / k - 14, t1 / k - 58);
      }
    };
    r.size = () => { const shape = innerWidth >= 900 ? 'l' : 'p'; if (shape !== r.shape) { r.shape = shape; r.imgs = []; r.on = false; lit = null; } k = Math.min(devicePixelRatio || 1, (shape === 'l' ? 2560 : 1170) / c.clientWidth); c.width = Math.round(c.clientWidth * k); c.height = Math.round(c.clientHeight * k); measure(); r.draw(); };
    r.load = () => {
      if (r.on) return; r.on = true; const mine = r.imgs, order = [...Array(n).keys()].filter(i => r.shape === 'l' || i % 2 === 0 || i === n - 1).sort((a, b) => (a % 4 ? 1 : 0) - (b % 4 ? 1 : 0) || a - b); let j = 0;
      const pull = () => { if (j >= order.length || r.imgs !== mine) return; const i = order[j++]; load(`assets/img/show/${id}-${r.shape}-${pad(i)}.webp`, im => { if (im && r.imgs === mine) { mine[i] = im; wake(); } pull(); }); }; for (let q = 0; q < 4; q++) pull();
      if (id === 'cards') load(`assets/img/show/cards-lit-${r.shape}.webp`, im => { if (r.imgs === mine) { lit = im; wake(); } });
    };
    // The words sit over the picture, so the whole scene listens
    const show = box.closest('.show'), point = e => { const b = box.getBoundingClientRect(); r.tx = e.clientX - b.left; r.ty = e.clientY - b.top; const inside = r.ty >= 0 && r.ty <= b.height; if (!r.over && inside) { r.x = r.tx; r.y = r.ty; } r.over = inside; r.when = performance.now(); wake(); };
    show.addEventListener('pointermove', point, { passive: true }); show.addEventListener('pointerdown', point, { passive: true }); show.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { r.over = false; wake(); } });
    return r;
  });
  let raf = 0; const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const tick = now => {
    raf = 0; let again = false;
    reels.forEach(r => {
      const b = r.box.closest('.show').getBoundingClientRect(), p = r.box.getBoundingClientRect(), H = innerHeight;
      if (b.top < H * 1.8 && b.bottom > -H * .8) r.load(); else if (r.on && (b.top > H * 3 || b.bottom < -H * 2)) { r.imgs = []; r.on = false; }
      if (b.top > H || b.bottom < 0) return;
      let goal = b.height > H * 1.3 ? clamp(-b.top / (b.height - H) * 1.15) : clamp((H * .92 - p.top) / (H * .75));
      if (r.id === 'wafer' && r.over) goal = clamp(goal * .5 + r.tx / r.box.clientWidth * .5);
      // A tap lingers for a while, a cursor stays until it leaves
      if (touch && r.over && now - r.when > 4000) r.over = false;
      const near = (key, to, by) => { r[key] += (to - r[key]) * by; if (Math.abs(to - r[key]) > .001) again = true; else r[key] = to; };
      near('at', goal, r.id === 'wafer' && r.over ? .09 : .16); near('hover', r.over ? 1 : 0, .14); near('x', r.tx, .3); near('y', r.ty, .3);
      if (r.id === 'plate') { const d = r.hit ? .045 : -.06, v = clamp(r.read + d); if (v !== r.read) { r.read = v; again = true; } }
      r.draw(); if (touch && r.over) again = true;
    }); if (again) wake();
  };
  const size = () => { reels.forEach(r => r.size()); wake(); }; size();
  new MutationObserver(() => requestAnimationFrame(size)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (document.fonts) document.fonts.ready.then(size);
  let was = innerWidth; addEventListener('resize', () => { if (innerWidth !== was || innerWidth >= 900) { was = innerWidth; size(); } });
  addEventListener('scroll', wake, { passive: true });
})();
