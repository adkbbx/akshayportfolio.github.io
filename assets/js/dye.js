/* =============================================================
   Dye vat: one fixed WebGL canvas behind the whole page.
   1. Background: cloth dyed one shade deeper per section, with
      wicking edges at section boundaries and dye that follows the pointer.
   2. Point cloud: a single set of points that spring into whichever
      shape the visible [data-slot] asks for (portrait, projects, words).
   No libraries. If WebGL is missing, CSS section colours take over.
   ============================================================= */
(function () {
  'use strict';

  const root = document.documentElement;
  const canvas = document.getElementById('vat');
  const gl = canvas && canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 800px)').matches;
  const N = small ? 9000 : 20000;
  const SECTIONS = ['hero', 'about', 'projects', 'skills', 'resume', 'contact'].map(id => document.getElementById(id));

  // ── Shaders ────────────────────────────────────────────────────
  const QUAD = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const NOISE = `precision highp float;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17;}`;

  const BG = NOISE + `
    uniform vec2 res;uniform float dpr,time;uniform float edge[5];uniform vec3 ramp[7];uniform float take[6];uniform sampler2D dye;
    void main(){
      vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/dpr;
      vec3 c=ramp[0],nx=ramp[1];float k=take[0],rim=0.;
      for(int i=0;i<5;i++){
        float e=p.y-edge[i];
        if(abs(e)<150.){
          float s=float(i)*9.;
          e+=(fbm(vec2(p.x*.0055+s,s+time*.05))-.5)*150.;
          e+=(n(vec2(p.x*.11,p.y*.01+s))-.5)*26.;
        }
        float m=smoothstep(-5.,7.,e);
        rim=mix(rim,exp(-max(e,0.)/16.)*.5,m);
        c=mix(c,ramp[i+1],m);nx=mix(nx,ramp[i+2],m);k=mix(k,take[i+1],m);
      }
      float d=texture2D(dye,gl_FragCoord.xy/res).r;
      d+=(fbm(p*.012)-.5)*.35*smoothstep(.02,.3,d);
      float wash=smoothstep(.06,.5,d);
      float ring=smoothstep(.06,.16,d)*(1.-smoothstep(.16,.34,d));
      c=mix(c,nx,clamp(wash*.8+ring*.25,0.,1.)*k);
      c=mix(c,nx*.92,rim*.45);
      float w=sin(p.x*2.2)*sin(p.y*2.2)*.012+(n(vec2(p.x*.03,p.y*1.1))-.5)*.022+(n(vec2(p.x*1.1,p.y*.03))-.5)*.016;
      gl_FragColor=vec4(c+w,1.);
    }`;

  const SIM = NOISE + `
    uniform vec2 res;uniform float time,power,rad;uniform vec2 a0,a1;uniform sampler2D dye;
    void main(){
      vec2 px=1./res,u=gl_FragCoord.xy*px;
      vec2 q=u*vec2(res.x/res.y,1.)*7.;
      vec2 f=vec2(n(q+time*.13)-.5,n(q+40.-time*.11)-.5)*px*1.6;
      u-=f;
      float d=texture2D(dye,u).r*.4+(texture2D(dye,u+px*vec2(1,0)).r+texture2D(dye,u-px*vec2(1,0)).r+texture2D(dye,u+px*vec2(0,1)).r+texture2D(dye,u-px*vec2(0,1)).r)*.15;
      d=d*.992-.0012;
      vec2 g=gl_FragCoord.xy,ab=a1-a0;float t=clamp(dot(g-a0,ab)/max(dot(ab,ab),.001),0.,1.);
      float r=length(g-a0-ab*t);
      d+=power*exp(-r*r/(rad*rad));
      gl_FragColor=vec4(clamp(d,0.,1.),0.,0.,1.);
    }`;

  const PV = `precision highp float;attribute vec4 a;uniform vec2 res;uniform float dpr;uniform float edge[5];uniform float tone[6];varying float t,red;
    void main(){t=tone[0];for(int i=0;i<5;i++)t=mix(t,tone[i+1],step(edge[i],a.y));red=a.w;
      gl_Position=vec4(a.x/res.x*2.-1.,1.-a.y/res.y*2.,0.,1.);gl_PointSize=a.z*dpr+(a.z>.05?1.:0.);if(a.z<.05)gl_Position=vec4(9.);}`;
  const PF = `precision mediump float;varying float t,red;uniform vec3 ink,paper,seal;
    void main(){float r=length(gl_PointCoord-.5);float al=1.-smoothstep(.38,.5,r);if(al<.02)discard;
      gl_FragColor=vec4(mix(mix(ink,paper,t),seal,red),al);}`;

  function program(vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.bindAttribLocation(p, 0, 'a');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const cache = {};
    return { p, u: name => (name in cache ? cache[name] : (cache[name] = gl.getUniformLocation(p, name))) };
  }

  let bg, sim, pts;
  try { bg = program(QUAD, BG); sim = program(QUAD, SIM); pts = program(PV, PF); }
  catch (err) { console.warn('Dye canvas disabled:', err); return; }

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const live = new Float32Array(N * 4);
  const pbuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pbuf);
  gl.bufferData(gl.ARRAY_BUFFER, live.byteLength, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);

  // ── Sizing ─────────────────────────────────────────────────────
  let W = 0, H = 0, dpr = 1, dyeW = 0, dyeH = 0, tex = [];
  function target(w, h) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]
      .forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    return { t, f };
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w === W && h === H) return;
    W = w; H = h;
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    tex.forEach(x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); });
    dyeW = Math.ceil(W / 5); dyeH = Math.ceil(H / 5);
    tex = [target(dyeW, dyeH), target(dyeW, dyeH)];
  }

  // ── Palette (read from CSS so style.css stays the source of truth) ──
  const rgb = s => { const m = s.trim().match(/^#(..)(..)(..)$/); return m ? m.slice(1).map(x => parseInt(x, 16) / 255) : [0, 0, 0]; };
  let ramp = [], tones = [], take = [], ink, paper, seal;
  function palette() {
    const cs = getComputedStyle(root), v = k => rgb(cs.getPropertyValue(k));
    const cols = [0, 1, 2, 3, 4, 5, 6].map(i => v('--dip-' + i));
    ramp = new Float32Array(cols.flat());
    const lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11;
    tones = new Float32Array(cols.slice(0, 6).map(c => lum(c) < .5 ? 1 : 0));
    // Pointer dye may only go far enough to keep the text on top readable
    take = new Float32Array(cols.slice(0, 6).map((c, i) => Math.abs(lum(c) - lum(cols[i + 1])) > .35 ? .28 : 1));
    ink = v('--ink'); paper = v('--paper'); seal = v('--seal');
  }

  // ── Shapes: drawn on a 2D canvas, then sampled on a rotated grid ──
  const S = 440, shapeCache = {};
  const pen = document.createElement('canvas'); pen.width = pen.height = S;
  const g = pen.getContext('2d', { willReadFrequently: true });
  const FONT = '"Dela Gothic One","Hiragino Kaku Gothic StdN","Noto Sans JP",sans-serif';
  const box = (x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
  const line = (...p) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const circ = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); };
  const cut = fn => { g.save(); g.globalCompositeOperation = 'destination-out'; fn(); g.restore(); };
  const red = fn => { g.save(); g.fillStyle = g.strokeStyle = '#f00'; fn(); g.restore(); };
  const word = (s, x, y, size) => { g.font = `${size}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };

  const DRAW = {
    // Before I Call: a phone handset with a voice coming out of it
    phone() {
      g.save(); g.translate(205, 235); g.rotate(-.7);
      box(-165, -48, 330, 62, 31); g.fill();
      box(-178, -48, 100, 122, 28); g.fill(); box(78, -48, 100, 122, 28); g.fill();
      cut(() => { for (let i = 0; i < 3; i++) { circ(-150 + i * 22, 48, 6); g.fill(); circ(106 + i * 22, 48, 6); g.fill(); } });
      g.restore();
      red(() => { g.lineWidth = 17; [48, 88, 128].forEach(r => { g.beginPath(); g.arc(292, 292, r, -.55, 1.0); g.stroke(); }); });
    },
    // GTM Shortlist: a source page with one quote struck out
    quote() {
      box(70, 30, 300, 380, 18); g.fill();
      cut(() => {
        word('“', 135, 150, 170);
        [[200, 95, 130], [200, 125, 100], [105, 185, 225], [105, 215, 180], [105, 275, 225], [105, 305, 225], [105, 335, 140]]
          .forEach(([x, y, w]) => { box(x, y, w, 13, 6); g.fill(); });
      });
      red(() => { g.lineWidth = 16; g.lineCap = 'round'; line(92, 352, 345, 262); });
    },
    // Aoandon: a paper lantern with a flame
    lantern() {
      g.lineWidth = 13;
      box(120, 20, 200, 20, 6); g.fill(); box(105, 372, 230, 22, 6); g.fill();
      box(120, 394, 24, 24, 3); g.fill(); box(296, 394, 24, 24, 3); g.fill();
      g.beginPath(); g.moveTo(132, 40); g.lineTo(308, 40); g.lineTo(326, 372); g.lineTo(114, 372); g.closePath(); g.stroke();
      line(220, 40, 220, 130); g.lineWidth = 7; line(128, 122, 312, 122); line(122, 290, 318, 290);
      g.globalAlpha = .3; g.beginPath(); g.moveTo(140, 46); g.lineTo(300, 46); g.lineTo(318, 366); g.lineTo(122, 366); g.fill(); g.globalAlpha = 1;
      cut(() => { g.beginPath(); g.ellipse(220, 225, 62, 88, 0, 0, 7); g.fill(); });
      red(() => { g.beginPath(); g.moveTo(222, 145); g.bezierCurveTo(290, 215, 268, 300, 220, 300); g.bezierCurveTo(165, 300, 160, 235, 205, 205); g.bezierCurveTo(222, 190, 224, 170, 222, 145); g.fill(); });
    },
    // NapQuest: moon and sleep
    moon() {
      circ(195, 245, 165); g.fill();
      cut(() => { circ(265, 200, 140); g.fill(); });
      red(() => { word('Z', 385, 70, 100); word('Z', 305, 150, 72); word('Z', 245, 215, 50); });
    },
    // Power BI assistant: dashboard with a chat bubble
    dashboard() {
      g.lineWidth = 12; box(20, 60, 350, 270, 18); g.stroke(); line(20, 112, 370, 112);
      [70, 110, 85, 145, 120, 165].forEach((h, i) => { box(48 + i * 40, 312 - h, 27, h, 4); g.fill(); });
      cut(() => { box(215, 215, 225, 165, 30); g.fill(); });
      red(() => { box(228, 228, 200, 122, 24); g.fill(); g.beginPath(); g.moveTo(262, 340); g.lineTo(262, 396); g.lineTo(318, 345); g.fill(); });
      cut(() => { [282, 328, 374].forEach(x => { circ(x, 289, 13); g.fill(); }); });
    },
    // Anomaly detection: controller dial and a trace that spikes
    gauge() {
      g.lineWidth = 15; box(25, 25, 390, 390, 34); g.stroke();
      g.lineWidth = 24; g.beginPath(); g.arc(220, 215, 128, Math.PI, 0); g.stroke();
      g.lineWidth = 9; for (let i = 1; i < 8; i++) { const a = Math.PI + i * Math.PI / 8; line(220 + Math.cos(a) * 86, 215 + Math.sin(a) * 86, 220 + Math.cos(a) * 104, 215 + Math.sin(a) * 104); }
      circ(220, 212, 19); g.fill(); g.lineWidth = 13; g.lineCap = 'round'; line(220, 212, 288, 128);
      g.lineJoin = 'round'; line(60, 335, 120, 325, 165, 340, 215, 330);
      red(() => { line(215, 330, 245, 262, 278, 385, 300, 330); });
      line(300, 330, 340, 338, 382, 328);
    },
    // ANPR: a made-up plate inside its detection corners
    plate() {
      g.lineWidth = 15; box(30, 115, 380, 210, 22); g.stroke();
      word('横浜 500', 220, 163, 44); word('さ', 74, 255, 38); word('12-34', 246, 252, 78);
      red(() => { g.lineWidth = 17; line(8, 130, 8, 72, 70, 72); line(370, 72, 432, 72, 432, 130); line(8, 310, 8, 368, 70, 368); line(370, 368, 432, 368, 432, 310); });
    },
    // Darts: board with the landing point marked
    darts() {
      circ(210, 225, 200); g.fill();
      cut(() => { for (let i = 0; i < 20; i += 2) { const a = i * Math.PI / 10 - Math.PI / 20; g.beginPath(); g.moveTo(210, 225); g.arc(210, 225, 172, a, a + Math.PI / 10); g.fill(); } });
      g.lineWidth = 11; [172, 104].forEach(r => { circ(210, 225, r); g.stroke(); });
      cut(() => { circ(210, 225, 34); g.fill(); }); circ(210, 225, 17); g.fill();
      cut(() => { g.lineWidth = 44; g.lineCap = 'round'; line(268, 160, 405, 38); circ(268, 160, 30); g.fill(); });
      red(() => { circ(268, 160, 13); g.fill(); g.lineCap = 'round'; g.lineWidth = 7; line(268, 160, 320, 114); g.lineWidth = 19; line(318, 116, 366, 73); g.beginPath(); g.moveTo(360, 78); g.lineTo(378, 28); g.lineTo(424, 6); g.lineTo(420, 62); g.lineTo(374, 88); g.fill(); });
    },
    // Farm animal estimator: a cow and its measured length
    cow() {
      g.beginPath(); g.moveTo(70, 150);
      g.bezierCurveTo(130, 132, 230, 150, 292, 134); g.lineTo(318, 108); g.lineTo(312, 84); g.lineTo(334, 98); g.lineTo(362, 98); g.lineTo(384, 84); g.lineTo(378, 110);
      g.lineTo(424, 158); g.bezierCurveTo(432, 178, 408, 190, 388, 180); g.lineTo(352, 176); g.bezierCurveTo(342, 210, 336, 232, 318, 246);
      g.lineTo(316, 338); g.lineTo(290, 338); g.lineTo(284, 256); g.bezierCurveTo(230, 268, 180, 266, 140, 250); g.lineTo(122, 272); g.lineTo(126, 338); g.lineTo(98, 338); g.lineTo(84, 262);
      g.bezierCurveTo(62, 230, 60, 190, 62, 172); g.lineTo(44, 262); g.lineTo(32, 262); g.bezierCurveTo(34, 210, 40, 165, 70, 150); g.fill();
      box(264, 250, 22, 82, 4); g.fill(); box(134, 246, 22, 86, 4); g.fill();
      cut(() => { g.beginPath(); g.ellipse(140, 182, 36, 24, .3, 0, 7); g.fill(); g.beginPath(); g.ellipse(228, 208, 42, 26, -.3, 0, 7); g.fill(); circ(366, 134, 6); g.fill(); });
      red(() => { g.lineWidth = 11; line(44, 385, 424, 385); line(44, 362, 44, 408); line(424, 362, 424, 408); });
    }
  };

  function fitWord(s) {
    const lines = s.length > 9 && s.includes(' ') ? s.split(' ') : [s];
    g.font = `100px ${FONT}`;
    const widest = Math.max(...lines.map(l => g.measureText(l).width));
    const size = Math.min(330, 42000 / widest, 400 / lines.length);
    lines.forEach((l, i) => word(l, S / 2, S / 2 + (i - (lines.length - 1) / 2) * size * 1.1, size));
  }

  let wanted = '';
  const portrait = new Image();
  let portraitReady = false;
  portrait.onload = () => { portraitReady = true; delete shapeCache.face0; delete shapeCache.face1; wanted = ''; dirty = true; };
  portrait.src = window.__portrait || '';

  function shape(name, tone) {
    const face = name === 'face', key = face ? name + tone : name;
    if (shapeCache[key]) return shapeCache[key];
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S, S);
    g.fillStyle = g.strokeStyle = '#000'; g.lineCap = 'butt'; g.lineJoin = 'miter'; g.globalAlpha = 1;
    if (face) { if (portraitReady) g.drawImage(portrait, 0, 0, S, S); }
    else if (name.startsWith('word:')) fitWord(name.slice(5));
    else if (DRAW[name]) DRAW[name]();
    const d = g.getImageData(0, 0, S, S).data;

    let area = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 56) area++;
    const step = Math.max(Math.sqrt(area / N) * 1.01, 1.7);
    const c = Math.cos(.3), s = Math.sin(.3), out = [];
    const R = Math.ceil(S * .75 / step);
    for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) {
      const x = S / 2 + (a * c - b * s) * step, y = S / 2 + (a * s + b * c) * step;
      if (x < 0 || y < 0 || x >= S || y >= S) continue;
      const i = ((y | 0) * S + (x | 0)) * 4, al = d[i + 3] / 255;
      if (al < .22) continue;
      let size, z = 0, r = 0;
      if (face) {
        const l = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255;
        const lum = Math.pow(Math.min(1, Math.max(0, (l - .03) / .72)), .72); // open up the shadows
        size = step * 1.28 * Math.sqrt(tone ? Math.pow(lum, 1.15) : Math.pow(1 - lum, .9)) * al;
        z = Math.max(0, .5 - Math.hypot((x - S * .515) / S, (y - S * .42) / S)) * 2;
        if (size < step * .2) continue;
      } else { size = step * .86 * Math.min(1, .35 + al * .65); r = d[i] > 128 ? 1 : 0; z = r ? .9 : .35; }
      out.push([x / S - .5, y / S - .5, size / S, r, z]);
    }
    // Shuffle so neighbours scatter between shapes
    for (let i = out.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; const t = out[i]; out[i] = out[j]; out[j] = t; }
    const arr = new Float32Array(N * 5);
    for (let i = 0; i < N; i++) {
      const o = out.length ? out[i % out.length] : [0, 0, 0, 0, 0];
      arr.set(i < out.length ? o : [o[0], o[1], 0, o[3], o[4]], i * 5);
    }
    // Typed words are unlimited; keep the cache from growing forever
    const words = Object.keys(shapeCache).filter(k => k.startsWith('word:'));
    if (words.length > 40) delete shapeCache[words[0]];
    return (shapeCache[key] = arr);
  }

  // Off-stage: most points vanish, a few drift like lint in the vat
  const dust = new Float32Array(N * 5);
  for (let i = 0; i < N; i++) dust.set([Math.random() - .5, Math.random() - .5, i % 400 ? 0 : .0014 + Math.random() * .0012, 0, Math.random()], i * 5);

  // ── Simulation ─────────────────────────────────────────────────
  const arr = () => new Float32Array(N);
  const X = arr(), Y = arr(), VX = arr(), VY = arr(), SZ = arr(), RD = arr(), K = arr();
  for (let i = 0; i < N; i++) { X[i] = Math.random() - .5; Y[i] = Math.random() - .5; K[i] = .018 + Math.random() * .05; }
  const slots = [...document.querySelectorAll('[data-slot]')];
  let frame = { x: 0, y: 0, w: 1, slot: null }, goal = dust;
  const ptr = { x: -999, y: -999, px: -999, py: -999, moved: 0, down: 0 };

  addEventListener('pointermove', e => {
    if (ptr.x < -900) { ptr.px = e.clientX; ptr.py = e.clientY; }
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.moved = performance.now();
  }, { passive: true });
  addEventListener('pointerdown', e => {
    if (e.target.closest('a,button,input,#chat-panel')) return;
    ptr.x = ptr.px = e.clientX; ptr.y = ptr.py = e.clientY; ptr.moved = performance.now(); ptr.down = 1;
  }, { passive: true });
  const leave = () => { ptr.x = ptr.y = ptr.px = ptr.py = -999; };
  root.addEventListener('pointerleave', leave);
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') setTimeout(leave, 60); });
  addEventListener('pointercancel', leave);

  function pickSlot() {
    let best = null, score = .3, rect = null;
    for (const el of slots) {
      const r = el.getBoundingClientRect();
      if (!r.height) continue;
      const vis = (Math.min(r.bottom, H) - Math.max(r.top, 0)) / Math.min(r.height, H);
      if (vis > score) { score = vis; best = el; rect = r; }
    }
    return { best, rect };
  }

  const sectionTone = el => tones[SECTIONS.indexOf(el.closest('section'))] || 0;

  function step(f) {
    const { best, rect } = pickSlot();
    const nx = best ? rect.left + rect.width / 2 : W / 2, ny = best ? rect.top + rect.height / 2 : H / 2;
    const nw = best ? Math.min(rect.width, rect.height) : Math.max(W, H);
    if (best !== frame.slot || Math.abs(nw - frame.w) > 1) {
      // Re-express positions in the new slot's units so nothing jumps on screen
      const q = frame.w / nw, ox = (frame.x - nx) / nw, oy = (frame.y - ny) / nw;
      for (let i = 0; i < N; i++) { X[i] = X[i] * q + ox; Y[i] = Y[i] * q + oy; VX[i] *= q; VY[i] *= q; SZ[i] *= q; }
    }
    frame = { x: nx, y: ny, w: nw, slot: best };

    const key = best ? best.dataset.slot + sectionTone(best) : 'dust';
    if (key !== wanted) {
      goal = best ? shape(best.dataset.slot, sectionTone(best)) : dust;
      if (!still && wanted) for (let i = 0; i < N; i++) { // stir on the way
        const a = Math.atan2(Y[i], X[i]) + 1.9, p = .006 + Math.random() * .016;
        VX[i] += Math.cos(a) * p; VY[i] += Math.sin(a) * p;
      }
      wanted = key;
    }

    const w = frame.w, mx = (ptr.x - frame.x) / w, my = (ptr.y - frame.y) / w, on = ptr.x > -900 && !still;
    const R = Math.min(.17, 95 / w), R2 = R * R, damp = Math.pow(.83, f), grow = still ? 1 : 1 - Math.pow(.9, f);
    const lean = on && best ? 14 : 0, lx = Math.max(-1, Math.min(1, mx)) * lean, ly = Math.max(-1, Math.min(1, my)) * lean;
    const burst = ptr.down; ptr.down = 0;
    for (let i = 0, j = 0, o = 0; i < N; i++, j += 5, o += 4) {
      const tx = goal[j], ty = goal[j + 1];
      if (still) { X[i] = tx; Y[i] = ty; }
      else {
        VX[i] += (tx - X[i]) * K[i] * f; VY[i] += (ty - Y[i]) * K[i] * f;
        if (on) {
          const dx = X[i] - mx, dy = Y[i] - my, q = dx * dx + dy * dy;
          if (q < R2) { const p = (1 - Math.sqrt(q) / R) * .006 * f / Math.sqrt(q + 1e-5); VX[i] += dx * p; VY[i] += dy * p; }
          if (burst) { const p = .02 / (q * 9 + .25) / Math.sqrt(q + .002) * (.4 + Math.random()); VX[i] += dx * p; VY[i] += dy * p; }
        }
        VX[i] *= damp; VY[i] *= damp;
        X[i] += VX[i] * f; Y[i] += VY[i] * f;
      }
      SZ[i] += (goal[j + 2] - SZ[i]) * grow; RD[i] += (goal[j + 3] - RD[i]) * grow;
      const z = goal[j + 4];
      live[o] = frame.x + X[i] * w + lx * z; live[o + 1] = frame.y + Y[i] * w + ly * z;
      live[o + 2] = SZ[i] * w; live[o + 3] = RD[i];
    }
  }

  // ── Frame ──────────────────────────────────────────────────────
  let last = 0, wander = null, dirty = true;

  function render(now) {
    requestAnimationFrame(render);
    if (document.hidden) return;
    resize();
    if (still && !dirty) return;
    dirty = false;
    const f = Math.min((now - last) / 16.67, 2.2) || 1; last = now;
    const time = still ? 0 : now / 1000;
    const edges = new Float32Array(SECTIONS.slice(1).map(s => s.getBoundingClientRect().top));
    step(f);

    // Dye: pointer trail, or a slow stray drop when nobody is stirring
    gl.activeTexture(gl.TEXTURE0);
    gl.disable(gl.BLEND);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    if (!still) {
      let a = [0, 0], b = [0, 0], power = 0, rad = 9;
      if (now - ptr.moved < 120 && ptr.x > -900) {
        a = [ptr.px, ptr.py]; b = [ptr.x, ptr.y]; wander = null;
        power = .035 + Math.min(Math.hypot(b[0] - a[0], b[1] - a[1]) / 400, .09); rad = Math.max(9, W / 150);
      } else if (now - ptr.moved > 1600 || !ptr.moved) {
        b = [W * (.5 + .46 * Math.sin(time * .31 + 2.2)), H * (.46 + .36 * Math.sin(time * .47 + .6))];
        if (wander) { a = wander; power = .034; rad = Math.max(10, W / 95); }
        wander = b;
      }
      gl.useProgram(sim.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, tex[1].f); gl.viewport(0, 0, dyeW, dyeH); gl.bindTexture(gl.TEXTURE_2D, tex[0].t);
      gl.uniform1i(sim.u('dye'), 0); gl.uniform2f(sim.u('res'), dyeW, dyeH); gl.uniform1f(sim.u('time'), time);
      gl.uniform2f(sim.u('a0'), a[0] / 5, (H - a[1]) / 5); gl.uniform2f(sim.u('a1'), b[0] / 5, (H - b[1]) / 5);
      gl.uniform1f(sim.u('power'), power * f); gl.uniform1f(sim.u('rad'), rad);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      tex.reverse();
    }
    ptr.px = ptr.x; ptr.py = ptr.y;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(bg.p);
    gl.bindTexture(gl.TEXTURE_2D, tex[0].t); gl.uniform1i(bg.u('dye'), 0);
    gl.uniform2f(bg.u('res'), canvas.width, canvas.height); gl.uniform1f(bg.u('dpr'), dpr); gl.uniform1f(bg.u('time'), time);
    gl.uniform1fv(bg.u('edge[0]'), edges); gl.uniform3fv(bg.u('ramp[0]'), ramp); gl.uniform1fv(bg.u('take[0]'), take);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(pts.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, live); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.uniform2f(pts.u('res'), W, H); gl.uniform1f(pts.u('dpr'), dpr);
    gl.uniform1fv(pts.u('edge[0]'), edges); gl.uniform1fv(pts.u('tone[0]'), tones);
    gl.uniform3fv(pts.u('ink'), ink); gl.uniform3fv(pts.u('paper'), paper); gl.uniform3fv(pts.u('seal'), seal);
    gl.drawArrays(gl.POINTS, 0, N);
  }

  const redraw = () => { dirty = true; };
  ['scroll', 'resize', 'load'].forEach(t => addEventListener(t, redraw, { passive: true }));
  new MutationObserver(() => { palette(); redraw(); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
  slots.forEach(s => new MutationObserver(redraw).observe(s, { attributes: true }));
  canvas.addEventListener('webglcontextlost', () => root.classList.remove('gl'));

  // Words need the display face; drop anything sampled before it arrived
  if (document.fonts) document.fonts.load(`40px ${FONT}`, 'A藍横浜さ0').then(() => {
    Object.keys(shapeCache).forEach(k => { if (!k.startsWith('face')) delete shapeCache[k]; });
    if (!wanted.startsWith('face')) wanted = '';
    redraw();
  }).catch(() => {});

  palette();
  root.classList.add('gl');
  requestAnimationFrame(render);
})();
