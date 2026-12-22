/* =============================================================
   Two hammered-iron plates that part over the portrait at the top
   of the page and close again after the credits.
   The metal (dents + forged lettering) is baked once into a normal
   map; each frame only lights it, so phones stay cool.
   Without WebGL the plates never appear and the plain page shows.
   ============================================================= */
(function () {
  'use strict';
  const root = document.documentElement, canvas = document.getElementById('iron');
  const gl = canvas && canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gates = [...document.querySelectorAll('[data-gate]')].map(el => ({ el, stage: el.firstElementChild, closing: el.dataset.gate === 'close', tex: null }));

  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const BAKE = `precision highp float;uniform vec2 size;uniform float seed;uniform sampler2D word;
    vec2 h2(vec2 p){p+=seed;p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.xx+p.yx)*p.xy*vec2(9.7,11.3));}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i).x,h2(i+vec2(1,0)).x,f.x),mix(h2(i+vec2(0,1)).x,h2(i+vec2(1,1)).x,f.x),f.y);}
    // Each hammer blow leaves a shallow bowl; neighbouring bowls meet in a soft ridge
    float blows(vec2 p){vec2 i=floor(p),f=fract(p);float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h2(i+g);vec2 d=g+o-f;s+=exp(-11.*dot(d,d));}return -log(s)/11.;}
    float txt(vec2 p){return texture2D(word,p/size).r;}
    float height(vec2 p){float t=txt(p);
      float m=blows(p/31.+n(p/90.)*.8)*15.+blows(p/74.+4.)*17.+n(p/2.2)*.32;
      return mix(m,2.+n(p/3.)*.9,smoothstep(.55,1.,t))+t*13.;}
    void main(){vec2 p=vec2(gl_FragCoord.x,gl_FragCoord.y)*size/RES;float e=.9;
      float a=height(p-vec2(e,0)),b=height(p+vec2(e,0)),c=height(p-vec2(0,e)),d=height(p+vec2(0,e));
      vec2 g=vec2(a-b,c-d)/(2.*e);
      float rust=n(p/60.)*.5+n(p/17.+9.)*.3+n(p/5.)*.2;
      gl_FragColor=vec4(clamp(g*.32+.5,0.,1.),smoothstep(.8,1.,txt(p)),rust);}`;
  const LIT = `precision highp float;uniform vec2 size;uniform float dpr,top,low,up,down;uniform vec2 light;uniform sampler2D map;
    void main(){vec2 p=vec2(gl_FragCoord.x/dpr,size.y-gl_FragCoord.y/dpr);
      if(p.y>top&&p.y<low){float s=max(exp(-(p.y-top)/20.)*.92,exp(-(low-p.y)/9.)*.6);gl_FragColor=vec4(0.,0.,0.,s);return;}
      bool upper=p.y<=top;vec2 q=p+vec2(0.,upper?up:-down);
      vec4 t=texture2D(map,vec2(q.x,q.y)/size);
      vec2 g=(t.rg-.5)/.32;vec3 N=normalize(vec3(g*.95,1.));
      float edge=upper?top-p.y:p.y-low;float lip=1.-smoothstep(0.,7.,edge);N=normalize(N+vec3(0.,upper?lip*1.3:-lip*1.3,0.));
      vec3 L=normalize(vec3(light-p,210.));float dist=length((light-p)/vec2(max(size.x,700.),size.y));
      float fall=1./(1.+dist*dist*5.5);
      float diff=max(dot(N,L),0.);vec3 Hh=normalize(L+vec3(0.,0.,1.));float nh=max(dot(N,Hh),0.);
      vec3 R=reflect(vec3(0.,0.,-1.),N);
      float sky=smoothstep(.05,.75,-R.y)*.5+smoothstep(.45,.95,R.x)*.14;
      vec3 iron=mix(vec3(.225,.245,.235),vec3(.15,.2,.165),smoothstep(.42,.72,t.a));
      iron=mix(iron,vec3(.74,.79,.74),t.b);
      vec3 c=iron*(.24+t.b*.34+diff*1.05*fall*(1.-t.b*.45))+vec3(.50,.58,.54)*sky*.34*(1.-t.b*.85)*(.35+fall*.65);
      c+=vec3(1.,.97,.9)*(pow(nh,46.)*.62+pow(nh,9.)*.12)*fall*(1.-t.b*.9);
      c*=1.-.28*smoothstep(.5,.9,t.a);
      gl_FragColor=vec4(pow(c,vec3(.9)),1.);}`;

  function program(fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    const c = {}; return { p, u: k => c[k] || (c[k] = gl.getUniformLocation(p, k)) };
  }
  const texture = () => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    return t;
  };
  let bake, lit;
  try { bake = program(BAKE.replace('RES', 'res').replace('uniform vec2 size;', 'uniform vec2 size,res;')); lit = program(LIT); } catch (e) { console.warn('Iron plates disabled:', e); return; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // ── Layout, shared with the CSS custom properties on .stage ────
  let W = 0, H = 0, dpr = 1, eye = 0, half = 0;
  const pen = document.createElement('canvas'), word = texture(), fbo = gl.createFramebuffer();

  function letter(gate) { // forged lettering, drawn as a soft-edged height map
    const ja = root.lang === 'ja', g = pen.getContext('2d');
    pen.width = Math.round(W * dpr); pen.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    const lines = (gate.closing ? (ja ? ['アクシャイは', '帰ってくる'] : ['Akshay', 'will return']) : ['Akshay', 'Dilip Kumar']);
    const face = ja && gate.closing ? '800 100px "Shippori Mincho B1",serif' : '800 100px "Grenze Gotisch",serif';
    const room = H - eye - half, foot = gate.closing ? 40 : Math.max(120, H * .17);
    const sizeOf = (s, w, h) => { g.font = face; return Math.min(w / g.measureText(s).width * 100, h); };
    const a = sizeOf(lines[0], W * .9, (room - foot) * (gate.closing ? .6 : .78)), b = Math.min(sizeOf(lines[1], W * .86, a), gate.closing ? a : a * .42);
    const total = a * .74 + b * .86, y0 = eye + half + (room - foot - total) / 2 + a * .7;
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; g.globalCompositeOperation = 'lighten';
    [[lines[0], a, y0], [lines[1], b, y0 + b * .92]].forEach(([s, size, y]) => {
      g.font = face.replace('100px', size + 'px');
      const bevel = Math.max(1.6, size * .02);
      for (let i = 7; i >= 0; i--) { const v = Math.round((1 - i / 8) * 255); g.strokeStyle = g.fillStyle = `rgb(${v},${v},${v})`; g.lineWidth = bevel * 2 * i / 7; if (i) g.strokeText(s, W / 2, y); else g.fillText(s, W / 2, y); }
    });
    g.globalCompositeOperation = 'source-over';
  }

  function forge() {
    gates.forEach((gate, i) => {
      letter(gate);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, word);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pen);
      if (gate.tex) gl.deleteTexture(gate.tex);
      gate.tex = texture();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gate.tex, 0);
      gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(bake.p); gl.bindTexture(gl.TEXTURE_2D, word);
      gl.uniform1i(bake.u('word'), 0); gl.uniform2f(bake.u('size'), W, H); gl.uniform2f(bake.u('res'), canvas.width, canvas.height); gl.uniform1f(bake.u('seed'), 3 + i * 41);
      gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    });
  }

  function measure(force) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || (!force && w === W && h === H)) return;
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, W > 900 ? 1.25 : 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const z = Math.max(1.06 * H, Math.min(W, 1.3 * H)); // same rule as .stage img
    eye = H * .4; half = z * .066;
    forge();
  }

  // ── Light: follows the pointer, otherwise drifts and swings with the scroll ──
  const aim = { x: 0, y: 0, t: -1e9 }, light = { x: 0, y: 0 };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { aim.x = e.clientX; aim.y = e.clientY; aim.t = performance.now(); } }, { passive: true });

  const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  let shown = null, first = true;
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    let live = null, open = 0;
    for (const gate of gates) {
      const r = gate.el.getBoundingClientRect(), vh = gate.stage.offsetHeight;
      const t = -r.top / (r.height - vh);
      const o = gate.closing ? 1 - smooth(t / .85) : smooth(t / .8);
      if (gate.open !== o) { gate.open = o; gate.el.style.setProperty('--open', o.toFixed(3)); gate.el.style.setProperty('--down', (o * (vh * .6)).toFixed(1) + 'px'); }
      if (o < 1 && r.bottom > vh * .4 && r.top < vh) { live = gate; open = o; }
    }
    if (live !== shown) { canvas.style.visibility = live ? 'visible' : 'hidden'; shown = live; }
    if (!live) return;
    measure();
    const up = open * (eye - half + 30), down = open * (H - eye - half + 30);
    const t = still ? 0 : now / 1000;
    const tx = now - aim.t < 2500 ? aim.x : W * (.5 + .42 * Math.sin(t * .42 + 5.4)), ty = now - aim.t < 2500 ? aim.y : H * (.5 + .22 * Math.sin(t * .31)) + open * 300;
    const k = first ? 1 : .06; first = false; light.x += (tx - light.x) * k; light.y += (ty - light.y) * k;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(lit.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, live.tex);
    gl.uniform1i(lit.u('map'), 0); gl.uniform2f(lit.u('size'), W, H); gl.uniform1f(lit.u('dpr'), dpr);
    gl.uniform1f(lit.u('top'), eye - half - up); gl.uniform1f(lit.u('low'), eye + half + down); gl.uniform1f(lit.u('up'), up); gl.uniform1f(lit.u('down'), down);
    gl.uniform2f(lit.u('light'), light.x, light.y); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  canvas.addEventListener('webglcontextlost', () => root.classList.remove('iron'));
  new MutationObserver(() => measure(true)).observe(root, { attributes: true, attributeFilter: ['lang'] });
  const start = () => { root.classList.add('iron'); measure(true); requestAnimationFrame(frame); };
  // Letters are baked into the metal, so wait for the typeface (but never for long)
  const fonts = document.fonts ? Promise.all([document.fonts.load('800 100px "Grenze Gotisch"', 'Akshay Dilip Kumar will return'), document.fonts.load('800 100px "Shippori Mincho B1"', 'アクシャイは帰ってくる')]) : Promise.resolve();
  let up = false; const once = () => { if (!up) { up = true; start(); } else measure(true); };
  fonts.then(once, once); setTimeout(() => { if (!up) once(); }, 1800);
})();
