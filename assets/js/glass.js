/* =============================================================
   One pane of ribbed glass over the opening screen.
   The photo and the hero text are painted into a texture at the
   exact spot the DOM puts them, then seen through a real lens:
   ribs and bevel bend the light, and each colour bends a little
   differently, which is where the only colour in the hero comes from.
   Without WebGL the ordinary photo and text stay visible.
   ============================================================= */
(function () {
  'use strict';
  const root = document.documentElement, hero = document.getElementById('hero'), canvas = document.getElementById('glass');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl || !window.__photo) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;
    uniform vec2 size,at,box;uniform float dpr,turn,rib,dark;uniform sampler2D scene;
    float sd(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
    vec3 see(vec2 p){return texture2D(scene,clamp(p/size,.001,.999)).rgb;}
    void main(){
      vec2 p=vec2(gl_FragCoord.x,size.y*dpr-gl_FragCoord.y)/dpr;
      float cs=cos(turn),sn=sin(turn);mat2 R=mat2(cs,-sn,sn,cs);
      vec2 q=R*(p-at);float r=26.,d=sd(q,box,r);
      vec3 bare=see(p);
      if(d>-1.){
        vec3 c=bare;
        float s=sd(R*(p-at-vec2(10.,26.)),box,r);
        c*=1.-(.30+dark*.25)*exp(-max(s,0.)/26.)*smoothstep(-40.,10.,s+30.);
        bare=c;if(d>.6){gl_FragColor=vec4(c,1.);return;}
      }
      vec2 e=vec2(1.,0.);
      vec2 g=normalize(vec2(sd(q+e.xy,box,r)-sd(q-e.xy,box,r),sd(q+e.yx,box,r)-sd(q-e.yx,box,r))+1e-5);
      float bevel=pow(1.-clamp(-d/20.,0.,1.),2.2);
      float flat_=smoothstep(10.,24.,-d);
      float f=fract(q.x/rib)-.5;
      float lens=f*2.;                                   // slope across one rib
      vec2 bend=vec2(-lens*rib*1.05*flat_,0.)-g*bevel*46.;
      vec3 c=vec3(0.);
      for(int i=0;i<5;i++){                              // spread the spectrum
        float t=float(i)/4.;vec2 o=bend*(.86+t*.34);
        vec3 k=vec3(max(0.,1.-t*2.2)+.0,max(0.,1.-abs(t-.5)*2.6),max(0.,t*2.2-1.2));
        c+=see(p+(o*R))*k;
      }
      c/=vec3(1.45,1.7,1.45);
      vec2 L=normalize(vec2(-.55,-.83))*R;
      float lit=dot(g,normalize(vec2(-.55,-.83)));
      c=mix(c,vec3(1.),.045+.035*(1.-dark));
      c+=flat_*(pow(max(0.,1.-abs(f+.27)*5.),3.)*.13-pow(max(0.,1.-abs(abs(f)-.5)*9.),2.)*.10);
      float rim=1.-smoothstep(0.,1.6,-d);
      c+=rim*(.28+.55*max(lit,0.)+.28*max(-lit,0.));
      c+=bevel*max(lit,0.)*.16-bevel*max(-lit,0.)*.07;
      gl_FragColor=vec4(mix(bare,c,clamp(.5-d,0.,1.)),1.);
    }`;
  let P;
  try {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); gl.useProgram(p);
    P = k => gl.getUniformLocation(p, k);
  } catch (e) { console.warn('Glass disabled:', e); return; }
  const U = {}; ['size', 'at', 'box', 'dpr', 'turn', 'rib', 'dark', 'scene'].forEach(k => { U[k] = P(k); });
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));

  // ── Paint the hero into the texture, reading positions from the DOM ──
  const photo = new Image(), pen = document.createElement('canvas');
  const frame = hero.querySelector('.photo'), words = [...hero.querySelectorAll('[data-ink]')];
  let W = 0, H = 0, dpr = 1;

  function paint() {
    W = hero.clientWidth; H = hero.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = pen.width = Math.round(W * dpr); canvas.height = pen.height = Math.round(H * dpr);
    const g = pen.getContext('2d'), o = hero.getBoundingClientRect(), css = getComputedStyle(root);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = css.getPropertyValue('--ground').trim(); g.fillRect(0, 0, W, H);
    const f = frame.getBoundingClientRect(), side = Math.max(f.width, f.height), [px, py] = [.5, .3];
    g.save(); g.beginPath(); g.rect(f.left - o.left, f.top - o.top, f.width, f.height); g.clip(); g.imageSmoothingQuality = 'high';
    g.drawImage(photo, f.left - o.left + (f.width - side) * px, f.top - o.top + (f.height - side) * py, side, side); g.restore();
    g.fillStyle = css.getPropertyValue('--ink').trim(); g.textBaseline = 'alphabetic';
    words.forEach(el => {
      const cs = getComputedStyle(el), range = document.createRange(), text = el.firstChild;
      if (!text || !text.length) return;
      g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      const m = g.measureText('x'), asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
      // Walk the characters so wrapped lines land where the browser wrapped them
      let line = '', top = null, left = 0, high = 0;
      const flush = () => { if (line.trim()) g.fillText(line.trimEnd(), left - o.left, top - o.top + (high - asc - desc) / 2 + asc); };
      for (let i = 0; i < text.length; i++) {
        range.setStart(text, i); range.setEnd(text, i + 1); const r = range.getBoundingClientRect();
        if (!r.width) { line += text.data[i]; continue; }
        if (top === null || Math.abs(r.top - top) > r.height * .5) { flush(); line = ''; top = r.top; left = r.left; high = r.height; }
        line += text.data[i];
      }
      flush();
    });
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pen);
  }

  // ── The pane: a heavy object on a spring ───────────────────────
  const pane = { x: 0, y: 0, vx: 0, vy: 0, turn: .16 }, hand = { x: 0, y: 0, on: false, t: -1e9 };
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); hand.x = e.clientX - r.left; hand.y = e.clientY - r.top; hand.t = performance.now(); hand.on = true; }, { passive: true });
  hero.addEventListener('pointerleave', () => { hand.on = false; });
  let last = 0, ready = false, seen = true;
  new IntersectionObserver(es => { seen = es[0].isIntersecting; }).observe(hero);

  const rest = () => { const f = frame.getBoundingClientRect(), o = hero.getBoundingClientRect(), wide = W >= 800; return wide ? { x: f.left - o.left + f.width * .2, y: H * .5 } : { x: W * .69, y: f.height * .63 }; };
  function draw(now) {
    requestAnimationFrame(draw);
    if (!ready || !seen || document.hidden) return;
    const dt = Math.min((now - last) / 16.7, 2) || 1; last = now;
    const wide = W >= 800, home = rest(), away = Math.min(1, Math.max(0, scrollY / H));
    const bx = wide ? Math.min(W * .115, 190) : W * .235, by = wide ? H * .33 : Math.min(H * .235, 190);
    let tx = home.x, ty = home.y;
    if (!still) {
      tx += Math.sin(now / 2600) * (wide ? 26 : 16); ty += Math.cos(now / 3100) * 14;
      if (hand.on && (wide || now - hand.t < 1500)) { tx = hand.x; ty = home.y + (hand.y - home.y) * .45; }
      ty += away * H * .32; // it lags behind the page as you scroll away
    }
    if (still) { pane.x = tx; pane.y = ty; } else {
      pane.vx = (pane.vx + (tx - pane.x) * .012 * dt) * Math.pow(.86, dt); pane.vy = (pane.vy + (ty - pane.y) * .012 * dt) * Math.pow(.86, dt);
      pane.x += pane.vx * dt; pane.y += pane.vy * dt;
      const lean = .16 + Math.max(-.3, Math.min(.3, pane.vx * .02)) - away * .5; pane.turn += (lean - pane.turn) * .08 * dt;
    }
    gl.uniform2f(U.size, W, H); gl.uniform1f(U.dpr, dpr); gl.uniform2f(U.at, pane.x, pane.y); gl.uniform2f(U.box, bx, by); gl.uniform1f(U.turn, pane.turn);
    gl.uniform1f(U.rib, wide ? 34 : 23); gl.uniform1f(U.dark, root.dataset.theme === 'dark' ? 1 : 0); gl.uniform1i(U.scene, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const again = () => { if (ready) paint(); };
  new ResizeObserver(again).observe(hero);
  new MutationObserver(() => requestAnimationFrame(again)).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
  canvas.addEventListener('webglcontextlost', () => root.classList.remove('glass'));
  photo.onload = () => {
    root.classList.add('glass'); ready = true; paint(); const h = rest(); pane.x = h.x + W * .3; pane.y = h.y; requestAnimationFrame(draw);
    if (document.fonts) document.fonts.ready.then(again);
  };
  photo.src = window.__photo;
})();
