/* Everything that moves, and answers to a cursor or a fingertip.
   Cover:   a fingerprint pressed into the orange, lit and scanned by the pointer
   Rakuten: scroll catches the cards, the pointer is a torch that finds the missed ones
   Quest:   scroll turns the wafer, the pointer bends its light
   SOHGA:   scroll sends the traffic past, the pointer reads the plate
   Every canvas matches the screen pixel for pixel, up to the size of the render. */
(function () {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  if (still) { document.querySelectorAll('.show').forEach(s => s.classList.add('still')); return; }
  const SPOTS = {"cards":{"l":[[0.014,0.723,1],[0.075,0.715,0],[0.135,0.706,1],[0.193,0.698,1],[0.249,0.69,0],[0.304,0.682,0],[0.358,0.674,1],[0.41,0.667,0],[0.461,0.66,0],[0.51,0.652,1],[0.559,0.646,1],[0.606,0.639,0],[0.653,0.632,0],[0.698,0.626,1],[0.742,0.62,1],[0.785,0.613,1],[0.827,0.607,1],[0.868,0.602,1],[0.909,0.596,0],[0.948,0.59,1],[0.042,0.663,0],[0.097,0.655,1],[0.15,0.648,1],[0.203,0.642,0],[0.254,0.635,0],[0.304,0.628,1],[0.353,0.622,1],[0.401,0.616,1],[0.448,0.61,1],[0.493,0.604,1],[0.538,0.598,1],[0.581,0.593,1],[0.624,0.587,1],[0.666,0.582,1],[0.707,0.576,1],[0.747,0.571,1],[0.786,0.566,1],[0.825,0.561,1],[0.862,0.556,0],[0.899,0.551,1],[0.064,0.612,1],[0.114,0.606,1],[0.163,0.601,1],[0.211,0.595,1],[0.258,0.589,1],[0.304,0.584,1],[0.349,0.578,1],[0.393,0.573,1],[0.436,0.568,1],[0.478,0.563,1],[0.52,0.558,0],[0.56,0.553,1],[0.6,0.548,1],[0.639,0.544,1],[0.677,0.539,1],[0.714,0.535,1],[0.751,0.53,1],[0.787,0.526,0],[0.822,0.522,1],[0.857,0.518,0],[0.083,0.57,0],[0.129,0.565,1],[0.174,0.56,1],[0.218,0.555,1],[0.262,0.55,1],[0.304,0.546,0],[0.346,0.541,1],[0.387,0.537,0],[0.427,0.532,0],[0.466,0.528,1],[0.504,0.524,1],[0.542,0.519,0],[0.579,0.515,1],[0.616,0.511,1],[0.651,0.507,1],[0.686,0.504,0],[0.721,0.5,0],[0.755,0.496,1],[0.788,0.492,0],[0.821,0.489,1],[0.1,0.534,0],[0.142,0.53,1],[0.184,0.525,1],[0.225,0.521,1],[0.265,0.517,1],[0.304,0.513,0],[0.343,0.509,1],[0.381,0.505,1],[0.418,0.501,1],[0.455,0.498,1],[0.491,0.494,1],[0.526,0.49,1],[0.561,0.487,0],[0.595,0.483,0],[0.629,0.48,1],[0.662,0.476,0],[0.694,0.473,0],[0.726,0.47,1],[0.758,0.467,1],[0.789,0.463,0]],"p":[[0.178,0.786,1],[0.265,0.78,0],[0.35,0.774,1],[0.434,0.768,1],[0.517,0.762,0],[0.598,0.756,0],[0.679,0.75,1],[0.758,0.744,0],[0.837,0.739,0],[0.914,0.733,1],[0.185,0.733,1],[0.266,0.727,0],[0.346,0.722,0],[0.425,0.716,1],[0.503,0.711,1],[0.58,0.706,1],[0.656,0.701,1],[0.731,0.696,1],[0.805,0.691,0],[0.878,0.685,1],[0.19,0.685,0],[0.267,0.68,1],[0.342,0.676,1],[0.417,0.671,0],[0.491,0.666,0],[0.563,0.661,1],[0.635,0.657,1],[0.706,0.652,1],[0.776,0.648,1],[0.845,0.643,1],[0.196,0.643,1],[0.268,0.639,1],[0.339,0.634,1],[0.41,0.63,1],[0.48,0.626,1],[0.548,0.622,1],[0.617,0.618,1],[0.684,0.613,1],[0.75,0.609,0],[0.816,0.605,1],[0.2,0.605,1],[0.269,0.601,1],[0.336,0.597,1],[0.403,0.594,1],[0.47,0.59,1],[0.535,0.586,1],[0.6,0.582,1],[0.664,0.579,1],[0.728,0.575,1],[0.79,0.571,1],[0.204,0.571,0],[0.269,0.568,1],[0.334,0.564,1],[0.398,0.561,1],[0.461,0.557,1],[0.523,0.554,1],[0.585,0.55,1],[0.646,0.547,0],[0.707,0.544,1],[0.766,0.54,0],[0.208,0.54,0],[0.27,0.537,1],[0.332,0.534,1],[0.392,0.531,1],[0.453,0.527,1],[0.512,0.524,0],[0.571,0.521,1],[0.63,0.518,0],[0.688,0.515,0],[0.745,0.512,1],[0.211,0.512,1],[0.271,0.509,0],[0.329,0.506,1],[0.388,0.503,1],[0.445,0.5,1],[0.502,0.497,0],[0.559,0.495,0],[0.615,0.492,1],[0.67,0.489,0],[0.725,0.486,1],[0.214,0.486,0],[0.271,0.484,1],[0.328,0.481,1],[0.383,0.478,1],[0.438,0.476,1],[0.493,0.473,0],[0.547,0.47,1],[0.601,0.468,1],[0.654,0.465,1],[0.707,0.463,1],[0.217,0.463,1],[0.272,0.46,1],[0.326,0.458,0],[0.379,0.455,0],[0.432,0.453,1],[0.485,0.45,0],[0.537,0.448,0],[0.588,0.446,1],[0.639,0.443,1],[0.69,0.441,0]]},"plate":{"l":[[0.541,0.565],[0.945,0.57],[0.946,0.963],[0.533,0.906]],"p":[[0.264,0.498],[0.759,0.504],[0.753,0.726],[0.256,0.706]]}}; // where each card and the plate land in the frame, with 1 for a caught card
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
        say(best && r.hover > .5 ? best[2] ? 'tag.caught' : 'tag.missed' : '', r.x + 16, r.y - 62);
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
