// Жива чашка кави: рідина рахується на відеокарті, назва «намальована» пінкою.
// makeCup(canvas, { text, family, bg, drink, layout }) повертає null, якщо WebGL2 недоступний.
window.DRINKS = {
  "Капучино": { dark: "#5a2a12", mid: "#a9602a", halo: "#d99d62", milk: "#fff6e8" },
  "Флет-вайт": { dark: "#2a1209", mid: "#6b3216", halo: "#a8642f", milk: "#fbeedb" },
  "Айс-матча": { dark: "#4b6a17", mid: "#83a63a", halo: "#b7cd74", milk: "#fbfaec" }
};

window.makeCup = function (canvas, opts) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;

  const VS = `#version 300 es
in vec2 a; out vec2 uv; void main(){ uv=a*.5+.5; gl_Position=vec4(a,0.,1.); }`;
  const head = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uV,uP,uD,uArt; uniform vec2 uT; uniform float uDt;
`;
  const src = {
    // Швидкість: перенесення, тертя, стінка чашки
    advect: `void main(){ vec2 v=texture(uV,uv-uDt*texture(uV,uv).xy).xy*exp(-uDt*.9);
      o=vec4(v*(1.-smoothstep(.44,.49,length(uv-.5))),0.,1.); }`,
    splat: `uniform vec2 uAt,uDir; void main(){ vec2 d=uv-uAt; o=vec4(texture(uV,uv).xy+uDir*exp(-dot(d,d)/.0045),0.,1.); }`,
    diverge: `void main(){ float l=texture(uV,uv-vec2(uT.x,0.)).x,r=texture(uV,uv+vec2(uT.x,0.)).x,b=texture(uV,uv-vec2(0.,uT.y)).y,t=texture(uV,uv+vec2(0.,uT.y)).y;
      o=vec4(.5*(r-l+t-b),0.,0.,1.); }`,
    jacobi: `void main(){ float l=texture(uP,uv-vec2(uT.x,0.)).x,r=texture(uP,uv+vec2(uT.x,0.)).x,b=texture(uP,uv-vec2(0.,uT.y)).x,t=texture(uP,uv+vec2(0.,uT.y)).x;
      o=vec4((l+r+b+t-texture(uD,uv).x)*.25,0.,0.,1.); }`,
    project: `void main(){ float l=texture(uP,uv-vec2(uT.x,0.)).x,r=texture(uP,uv+vec2(uT.x,0.)).x,b=texture(uP,uv-vec2(0.,uT.y)).x,t=texture(uP,uv+vec2(0.,uT.y)).x;
      o=vec4(texture(uV,uv).xy-.5*vec2(r-l,t-b),0.,1.); }`,
    // Зміщення: звідки сюди припливла пінка. Поступово повертається до нуля, і назва складається знову.
    shift: `uniform float uBack; void main(){ vec2 p=uv-uDt*texture(uV,uv).xy; o=vec4((p-uv+texture(uD,p).xy)*exp(-uDt*uBack),0.,1.); }`,
    draw: `uniform vec2 uC; uniform float uR,uTwist,uPour,uTime,uHandle; uniform float uFest; uniform vec3 uShell,uBg,uDark,uMid,uHalo,uMilk;
      float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*ns(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
      mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
      const vec2 L=vec2(-.62,.78);
      vec2 flow(vec2 p){ vec2 q=p+2.*texture(uD,p*.5+.5).xy; float r=length(q);
        q=rot(uTwist*pow(max(0.,1.-r),1.25))*q;
        return q+.0035*vec2(sin(q.y*7.+uTime*.9),sin(q.x*6.+uTime*.7)); }
      float art(vec2 q,float lod){ return textureLod(uArt,q*.5+.5,lod).r; }
      void main(){
        vec2 f=gl_FragCoord.xy, p=(f-uC)/uR; float r=length(p), aa=1.4/uR; vec2 n=p/max(r,1e-4);
        vec3 col=uBg*(1.06+.12*dot(p,L)/(1.+r));
        if(uFest>.5&&r>1.05){ // Розмиті вогники на тлі
          for(int i=0;i<22;i++){ float I=float(i); vec2 bp=(vec2(h21(vec2(I,1.7)),h21(vec2(I,8.3)))-.5)*vec2(5.4,3.6)+vec2(-.7,.1); float br=.035+.085*h21(vec2(I,4.1)), bd=length(p-bp); if(bd>br) continue;
            col+=mix(vec3(1.,.56,.2),vec3(1.,.36,.14),step(.6,h21(vec2(I,2.2))))*(.10+.12*pow(sin(uTime*(.35+.4*h21(vec2(I,6.)))+I),2.))*smoothstep(br,br*.6,bd)*(.65+.5*smoothstep(br*.5,br*.95,bd)); }
        }
        vec2 s=p-vec2(.2,-.26); col*=1.-.42*smoothstep(1.42,.72,length(s));
        // Ручка
        vec2 hd=vec2(cos(uHandle),sin(uHandle)), hp=vec2(dot(p,hd),dot(p,vec2(-hd.y,hd.x)));
        float hw=.105+.02*smoothstep(1.35,1.6,hp.x), ha=max(abs(hp.y)-hw,hp.x-1.5), hr=length(vec2(max(hp.x-1.42,0.),hp.y));
        float hdl=smoothstep(aa,-aa,hp.x>1.42?hr-hw:ha)*step(0.,hp.x);
        float across=clamp(hp.y/hw,-1.,1.); vec2 hn=vec2(-hd.y,hd.x)*across;
        col=mix(col,(uShell*(.84+.3*dot(hn,L))+uFest*.4*pow(max(0.,1.-abs(across-.45)*2.6),3.))*(1.-.35*smoothstep(1.32,1.1,hp.x)),hdl);
        // Кольоровий бік чашки
        float side=length(p-vec2(.035,-.055)); col=mix(col,uShell*(.62+.3*dot(n,L)),uFest*smoothstep(1.125+aa,1.125-aa,side));
        // Вінця
        float rim=smoothstep(1.115+aa,1.115-aa,r), k=clamp((r-1.055)/.06,-1.,1.), li=dot(n,L)*k;
        vec3 cer=vec3(.985,.972,.95)*(.87+.15*li)+.35*pow(max(li,0.),14.);
        col=mix(col,cer,rim);
        // Внутрішня стінка
        float wall=smoothstep(.998+aa,.998-aa,r); col=mix(col,mix(uMid,vec3(.95,.92,.88),.62)*(.74-.24*dot(n,L)),wall);
        if(r<.985){
          vec2 q=flow(p); float rq=length(q);
          float n1=fbm(q*4.5+3.), n2=fbm(q*15.+n1*2.);
          float rev=smoothstep(uPour*1.35,uPour*1.35-.3,rq+.35*(n1-.5)), m=smoothstep(.3,.7,art(q,0.))*rev, b=art(q,4.5)*rev;
          vec3 c=mix(uDark,uMid,.35+.85*n1+.25*(n2-.5));
          c=mix(c,uHalo,clamp(b*.95+.28*smoothstep(.55,.8,n2),0.,.85));
          c=mix(c,uDark,.55*smoothstep(.72,.97,r)*(1.-m));
          c=mix(c,uHalo,.75*smoothstep(.935,.965,r+.02*(n2-.5))*(1.-m));
          // Бульбашки біля стінки
          vec2 g=q*46.,ci=floor(g); float hh=h21(ci); float bd=length(fract(g)-.5-.25*(vec2(h21(ci+7.),h21(ci+3.))-.5)), br=.12+.28*hh;
          float bub=step(.62,hh)*smoothstep(.70,.93,r)*(1.-m); c=mix(c,uHalo*1.12,bub*.55*smoothstep(.07,.0,abs(bd-br)));
          c=mix(c,uMilk*(.95+.09*n2),m);
          // Об'єм пінки та блиск
          float e=.012; float hx=art(q+vec2(e,0.),2.5)-art(q-vec2(e,0.),2.5), hy=art(q+vec2(0.,e),2.5)-art(q-vec2(0.,e),2.5);
          vec2 grad=vec2(hx,hy)*rev+.35*texture(uV,p*.5+.5).xy; c*=1.-.16*dot(grad,L);
          c+=.1*pow(max(0.,dot(n,-L)),6.)*smoothstep(.8,.96,r);
          c*=1.-.38*smoothstep(.7,1.02,length(p-vec2(.13,-.16)*-1.*.9))*max(0.,dot(n,L));
          col=mix(col,c,smoothstep(.965+aa,.965-aa,r));
        }
        // Пара
        if(r<1.15){ vec2 sp=p*vec2(1.5,.9)+vec2(0.,-uTime*.13); float st=fbm(sp+1.6*vec2(fbm(sp*1.3+uTime*.05),fbm(sp*1.1-4.)));
        col=mix(col,vec3(1.),.16*smoothstep(.52,.85,st)*smoothstep(1.15,.2,r)); }
        o=vec4(col+(h21(f)-.5)*.012,1.);
      }`
  };
  const compile = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
  const vs = compile(gl.VERTEX_SHADER, VS), prog = {};
  for (const [name, code] of Object.entries(src)) {
    const p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, head + code)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('cup:', name, gl.getProgramInfoLog(p)); return null; }
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    prog[name] = { p, u };
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const target = n => {
    const tex = gl.createTexture(), fb = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, n, n, 0, gl.RGBA, gl.HALF_FLOAT, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fb, n };
  };
  const pair = n => { const x = { a: target(n), b: target(n), swap() { [x.a, x.b] = [x.b, x.a]; } }; return x; };
  const V = pair(128), P = pair(128), D = pair(256), DIV = target(128);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return null;

  const units = { uV: 0, uP: 1, uD: 2, uArt: 3 };
  const pass = (name, tex, vals, out) => {
    const { p, u } = prog[name];
    gl.useProgram(p);
    for (const [k, x] of Object.entries(tex)) { gl.activeTexture(gl.TEXTURE0 + units[k]); gl.bindTexture(gl.TEXTURE_2D, x); if (u[k]) gl.uniform1i(u[k], units[k]); }
    for (const [k, x] of Object.entries(vals)) if (u[k]) Array.isArray(x) ? gl[`uniform${x.length}f`](u[k], ...x) : gl.uniform1f(u[k], x);
    gl.bindFramebuffer(gl.FRAMEBUFFER, out ? out.fb : null);
    gl.viewport(0, 0, out ? out.n : canvas.width, out ? out.n : canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Малюнок пінкою: назва та вигнуті «пелюстки» над і під нею
  const artTex = gl.createTexture();
  function drawArt(text) {
    const N = 1024, cv = document.createElement('canvas'), g = cv.getContext('2d'), H = N / 2;
    cv.width = cv.height = N; g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.translate(H, H); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineJoin = 'round';
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const words = text.trim().split(/\s+/), font = s => `${opts.weight || 800} ${s}px "${opts.family}", system-ui, sans-serif`;
    // Найбільший кегль, за якого всі рядки влазять у коло
    const fit = lines => {
      for (let s = 300; s > 30; s -= 4) {
        g.font = font(s); const lh = s * .98, top = -lines.length * lh / 2;
        if (lines.every((l, i) => Math.hypot(g.measureText(l).width / 2, Math.max(Math.abs(top + i * lh + s * .12), Math.abs(top + (i + 1) * lh - s * .1))) < (opts.wreath ? 322 : 425))) return { s, lh, top, lines };
      }
      return { s: 30, lh: 30, top: -15, lines };
    };
    let best = fit([words.join(' ')]);
    for (let i = 1; i < words.length; i++) { const f = fit([words.slice(0, i).join(' '), words.slice(i).join(' ')]); if (f.s > best.s) best = f; }
    if (words.length === 3) { const f = fit(words); if (f.s > best.s) best = f; }
    g.font = font(best.s); g.lineWidth = best.s * (opts.wreath ? .01 : .035);
    best.lines.forEach((l, i) => { const y = best.top + i * best.lh + best.s * .83; g.fillText(l, 0, y); g.strokeText(l, 0, y); });
    const half = best.lines.length * best.lh / 2;
    // Хвилі пінки закручуються навколо назви: верхні та нижні симетричні відносно центру
    const edge = half + 24;
    if (opts.wreath) {
      // Різдвяний вінок: гілочки, ягоди та бант
      const R = 398; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
      for (let i = 0; i < 46; i++) {
        const an = i / 46 * Math.PI * 2, dir = an + Math.PI / 2;
        for (const [sd, ln] of [[1, 60], [-1, 54]]) {
          g.save(); g.translate(R * Math.cos(an), R * Math.sin(an)); g.rotate(dir + sd * -.72); g.beginPath(); g.moveTo(0, 0);
          g.quadraticCurveTo(ln * .45, -13, ln, 0); g.quadraticCurveTo(ln * .45, 13, 0, 0); g.fill(); g.restore();
        }
      }
      const dot = (x, y, q) => { g.fillStyle = '#000'; g.beginPath(); g.arc(x, y, q + 7, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
      for (let i = 0; i < 9; i++) if (i !== 4) { const an = Math.PI * (-.5 + (i + .5) * 2 / 9) + Math.PI; dot(R * Math.cos(an), R * Math.sin(an), 13); }
      const bow = grow => { for (const m of [1, -1]) {
        g.beginPath(); g.moveTo(0, R - 14); g.bezierCurveTo(m * 40, R - 80, m * 118, R - 76, m * 108, R - 22); g.bezierCurveTo(m * 100, R + 26, m * 40, R + 16, 0, R - 14); g.fill(); if (grow) g.stroke();
        g.beginPath(); g.moveTo(0, R - 10); g.lineTo(m * 78, R + 48); g.lineTo(m * 42, R + 58); g.closePath(); g.fill(); if (grow) g.stroke(); } };
      g.fillStyle = g.strokeStyle = '#000'; g.lineWidth = 16; bow(true); g.fillStyle = g.strokeStyle = '#fff'; bow(false); dot(0, R - 12, 17);
    } else for (let i = 0, R = 440; R > edge + 34; R -= 50, i++) {
      const a0 = Math.asin(Math.min(1, edge / R)), from = a0 + (i ? .03 : -.12), to = Math.PI - a0 - .16 - i * .1, th = 19 - i * .8;
      if (to - from < .35) break;
      for (const turn of [0, Math.PI]) {
        const out = [], inn = [];
        for (let k = 0; k <= 60; k++) {
          const u = k / 60, an = from + (to - from) * u + turn, r = R - 26 * u * u, w = th * Math.pow(Math.sin(Math.PI * Math.pow(u, .62)), .8);
          out.push([(r + w) * Math.cos(an), -(r + w) * Math.sin(an)]); inn.unshift([(r - w) * Math.cos(an), -(r - w) * Math.sin(an)]);
        }
        g.beginPath(); [...out, ...inn].forEach(p => g.lineTo(...p)); g.fill();
      }
    }
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, artTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  }

  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tone = Object.fromEntries(Object.entries(DRINKS[opts.drink]).map(([k, v]) => [k, rgb(v)]));
  let goal = structuredClone(tone), twist = calm ? 0 : 10, pour = calm ? 1.2 : 0, time = 0, last = 0, stirred = 0, raf = 0, seen = true, place = { x: 0, y: 0, r: 1 }, splats = [], scale = 1, quality = 1, slow = 0, count = 0;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    scale = Math.max(.7, Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (w * h))) * quality);
    canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale); place = opts.layout(w, h); kick();
  }
  function step(dt) {
    const T = [1 / 128, 1 / 128];
    for (const s of splats) { pass('splat', { uV: V.a.tex }, { uAt: s.at, uDir: s.dir }, V.b); V.swap(); }
    splats = [];
    pass('advect', { uV: V.a.tex }, { uDt: dt }, V.b); V.swap();
    pass('diverge', { uV: V.a.tex }, { uT: T }, DIV);
    for (let i = 0; i < 16; i++) { pass('jacobi', { uP: P.a.tex, uD: DIV.tex }, { uT: T }, P.b); P.swap(); }
    pass('project', { uV: V.a.tex, uP: P.a.tex }, { uT: T }, V.b); V.swap();
    pass('shift', { uV: V.a.tex, uD: D.a.tex }, { uDt: dt, uBack: time - stirred > .7 ? 1.5 : .25 }, D.b); D.swap();
  }
  function frame(now) {
    raf = 0;
    // Якщо відеокарта не встигає, малюємо з меншою чіткістю
    if (now - last < 200) { slow += now - last; if (++count === 40) { if (slow / 40 > 40 && scale > .7) { quality *= .8; resize(); } slow = count = 0; } }
    const dt = Math.min((now - last) / 1000 || .016, 1 / 30); last = now; time += dt;
    twist *= Math.exp(-dt * 1.25); pour = Math.min(1.2, pour + dt * .62);
    for (const k in tone) tone[k] = tone[k].map((v, i) => v + (goal[k][i] - v) * (1 - Math.exp(-dt * 2.6)));
    step(dt);
    pass('draw', { uV: V.a.tex, uD: D.a.tex, uArt: artTex }, {
      uC: [place.x * scale, canvas.height - place.y * scale], uR: place.r * scale, uTwist: twist, uPour: pour, uTime: calm ? 0 : time, uHandle: place.handle ?? .7, uFest: opts.shell ? 1 : 0, uShell: opts.shell ? rgb(opts.shell) : [.965, .95, .925],
      uBg: rgb(opts.bg), uDark: tone.dark, uMid: tone.mid, uHalo: tone.halo, uMilk: tone.milk }, null);
    if (seen && !document.hidden) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  // Помішати курсором або пальцем
  let prev = null;
  const zone = opts.zone || canvas;
  zone.addEventListener('pointermove', e => {
    const b = canvas.getBoundingClientRect(), at = [(e.clientX - b.left - place.x) / place.r / 2 + .5, .5 - (e.clientY - b.top - place.y) / place.r / 2], now = performance.now();
    if (prev && now - prev.now < 120 && Math.hypot(at[0] - .5, at[1] - .5) < .5) {
      const d = Math.max(now - prev.now, 8) / 1000, v = [(at[0] - prev.at[0]) / d, (at[1] - prev.at[1]) / d], len = Math.hypot(...v), m = Math.min(1, 1.6 / (len || 1)) * .55;
      if (splats.length < 8) splats.push({ at, dir: v.map(x => x * m) });
      stirred = time; kick();
    }
    prev = { at, now };
  }, { passive: true });
  zone.addEventListener('pointerleave', () => { prev = null; });
  if (opts.scroll && !calm) {
    let y = scrollY;
    addEventListener('scroll', () => { twist = Math.max(-5, Math.min(10, twist + (scrollY - y) * .006)); y = scrollY; }, { passive: true });
  }
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) { last = performance.now(); kick(); } }).observe(canvas);
  document.addEventListener('visibilitychange', () => { last = performance.now(); if (seen) kick(); });
  new ResizeObserver(resize).observe(canvas);
  canvas.addEventListener('webglcontextlost', () => { seen = false; opts.lost?.(); });

  drawArt(opts.text); resize();
  // Перемалювати назву, коли завантажиться шрифт
  Promise.resolve(opts.ready).then(() => document.fonts.load(`${opts.weight || 800} 100px "${opts.family}"`, opts.text)).then(() => { drawArt(opts.text); kick(); }).catch(() => {});
  return {
    setText(text) { opts.text = text; drawArt(text); if (!calm) { twist = 10; pour = 0; } kick(); },
    setDrink(name) { goal = Object.fromEntries(Object.entries(DRINKS[name]).map(([k, v]) => [k, rgb(v)])); if (!calm) twist += 7; kick(); }
  };
};
