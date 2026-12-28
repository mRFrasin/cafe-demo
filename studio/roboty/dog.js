/* Собака з шерстю: кожна волосинка окрема, має свій кут і «ковтун», який розчісується. */
(() => {
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));


const VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 v;            // t уздовж, бік
layout(location=1) in vec4 root;         // x y z довжина
layout(location=2) in vec4 par;          // кут, товщина, фаза, голова
layout(location=3) in vec4 col;          // колір, кучерявість
layout(location=4) in vec2 st;           // відхилення, ковтун
uniform vec4 uView; uniform vec4 uHead; uniform float uTime, uGrow, uSway;
out vec4 c;
void main(){
  float t=v.x, tg=st.y, L=root.w*uGrow, ph=par.z;
  float a=par.x+st.x;
  float breeze=sin(uTime*1.3+root.x*3.+root.y*2.+ph*.3)*.05;
  a+=(breeze-uSway*.5*par.w)*t;
  a+=-cos(par.x)*.38*t*min(root.w*2.4,1.);                 // тягне вниз
  vec2 d=vec2(cos(a),sin(a)), n=vec2(-d.y,d.x);
  float amp=(col.a*.085+tg*.075)*min(L*3.,1.);
  float fr=mix(5.,10.5,fract(ph*7.3));
  vec2 w=n*sin(t*fr+ph)*amp*t + d*cos(t*fr+ph)*amp*.55*t*(col.a+tg*.6);
  vec2 p=root.xy+d*L*t*(1.-.16*tg)+w;
  vec2 tan_=normalize(d*L+n*cos(t*fr+ph)*amp*fr*.6);
  p+=vec2(-tan_.y,tan_.x)*v.y*par.y*(1.-t*t*.92);
  // поворот голови
  vec2 piv=vec2(0.,-.55);
  float cr=cos(uHead.z*par.w), sr=sin(uHead.z*par.w);
  p=piv+mat2(cr,sr,-sr,cr)*(p-piv);
  p+=uHead.xy*root.z*par.w + vec2(0.,uHead.w)*mix(.5,1.,par.w);
  gl_Position=vec4(p*uView.xy+uView.zw,0.,1.);
  float gloss=(1.-tg)*(1.-.75*col.a)*smoothstep(.22,0.,abs(t-.42+.1*sin(ph)))*max(root.z,0.);
  float lum=dot(col.rgb,vec3(.35,.5,.15)); float dk=mix(mix(.5,.76,smoothstep(.45,.85,lum)),.88,smoothstep(.22,.34,root.y)*step(.5,par.w)); float sh=mix(dk,1.1,smoothstep(0.,.85,t))*(1.-.1*tg);
  vec3 k=col.rgb*sh; k+=gloss*(.10+.22*col.rgb);
  c=vec4(k,1.);
}`;
const FS = `#version 300 es
precision mediump float; in vec4 c; out vec4 o; void main(){ o=c; }`;

/* Пласкі деталі: основа під шерстю, бандана, рот, очі та ніс */
const VQ = `#version 300 es
precision highp float; layout(location=0) in vec2 v; uniform vec4 uView,uHead,uBox; uniform float uOn; out vec2 p;
void main(){ p=uBox.xy+v*uBox.zw; vec2 q=p, piv=vec2(0.,-.55); float a=uHead.z*uOn; q=piv+mat2(cos(a),sin(a),-sin(a),cos(a))*(q-piv);
 q+=uHead.xy*uOn*.95+vec2(0.,uHead.w)*mix(.5,1.,uOn); gl_Position=vec4(q*uView.xy+uView.zw,0.,1.);} `;
const FQ = `#version 300 es
precision highp float; in vec2 p; out vec4 o;
uniform int uMode; uniform vec4 uBox; uniform vec3 uCol; uniform vec2 uLook; uniform float uBlink,uJoy,uMuz,uCat,uPx,uKnot,uTilt,uNw,uTeeth; uniform vec4 uEye; uniform vec3 uIris,uNc; uniform float uNy;
float el(vec2 q,vec2 r){ float k=length(q/r); return (k-1.)*min(r.x,r.y); }
float cov(float d){ return clamp(.5-d/uPx,0.,1.); }
void put(vec3 c,float a){ o=vec4(c*a+o.rgb*(1.-a),a+o.a*(1.-a)); }
void main(){ o=vec4(0.);
 if(uMode==0){ vec2 q=(p-uBox.xy); float c=cos(uTilt),s=sin(uTilt); q=mat2(c,-s,s,c)*q; float d=length(q/(uBox.zw*.86)); put(uCol*(mix(.6,.84,smoothstep(.45,.85,dot(uCol,vec3(.35,.5,.15))))-.16*d),1.-smoothstep(.93,1.,d)); }
 if(uMode==1){ // бандана
  float k=uKnot; vec2 q=(p-vec2(0.,-.66))/max(k,.001); float top=.03-.16*(1.-q.x*q.x*1.6);
  float ang=abs(q.x)*1.02+(-q.y)*.92; float d=max(q.y-top, ang-.78); d=max(d,abs(q.x)-.72);
  vec3 c=mix(vec3(.93,.32,.08),vec3(.80,.22,.05),smoothstep(-.1,-.55,q.y)*.6+.35*smoothstep(.12,0.,abs(fract(q.x*2.3+q.y*.7)-.5)));
  vec2 g=fract((q+vec2(q.y*.0,0.))*vec2(6.,6.)+vec2(floor(mod(q.y*6.,2.))*.5,0.))-.5;   // лапки
  float paw=min(length((g+vec2(0.,.08))/vec2(1.15,1.))-.13,min(length(g-vec2(0.,.17))-.055,min(length(g-vec2(-.15,.1))-.05,length(g-vec2(.15,.1))-.05)));
  c=mix(c,vec3(1.,.93,.82),1.-smoothstep(0.,.03,paw)); c*=mix(.62,1.,smoothstep(top,top-.16,q.y));
  float hem=abs(ang-.735); c=mix(c,vec3(1.,.93,.82),(1.-smoothstep(.006,.012,hem))*step(ang,.78));
  put(c,cov(d*k)*step(.01,k)); }
 if(uMode==2){ // рот і язик
  vec2 q=p-vec2(0.,uNy-.235-.03*uMuz); float j=uJoy;
  float d=el(q,vec2(.15*uMuz,.03+.10*j)); put(vec3(.23,.07,.07),cov(d));
  vec2 t=q-vec2(.012,-.05-.10*j); float td=el(t,vec2(.082*uMuz,.03+.125*j)); vec3 tc=mix(vec3(.93,.45,.45),vec3(.80,.30,.34),smoothstep(.012,0.,abs(t.x)));
  put(tc*(1.+.25*t.x),cov(td)*step(.05,j)); }
 if(uMode==3){ // очі, ніс
  for(int i=0;i<2;i++){ float s=i==0?-1.:1.; vec2 e=vec2(s*uEye.x,uEye.y); vec2 q=p-e;
   float r=uEye.z, k=r/.088, op=1.-uBlink; vec2 rr=vec2(r*1.02,r*uEye.w*mix(.10,1.,op)); q.y-=s*q.x*(1.-uEye.w)*.7;
   put(vec3(.10,.06,.045),cov(el(q,rr+.016))*.92);
   float a=cov(el(q,rr)); vec2 l=q-uLook*.018; float ir=length(l);
   vec3 iris=mix(uIris,vec3(.55,.62,.22),uCat); iris*=.75+.7*smoothstep(.02,-.08,l.y);
   vec3 c=mix(iris,vec3(.02),1.-smoothstep(-.01,.012,mix(ir-.052*k,el(l,vec2(.02,.07)),uCat)));
   c=mix(c,vec3(.03,.02,.02),smoothstep(r*.72,r*1.02,ir));
   c+=vec3(1.,.98,.94)*(1.-smoothstep(.016,.021,length((q-vec2(-.03,.034*uEye.w)*k)*vec2(1.,.85))/k))*op;
   c+=vec3(.45,.6,.6)*(1.-smoothstep(.006,.014,length(q-vec2(.032,-.034))))*op;
   put(c,a*step(.12,op)); }
  vec2 q=p-vec2(0.,uNy); float w=uNw;
  float k=q.y/w; vec2 nq=vec2(q.x*(1.+max(-k,0.)*.75),q.y*1.28); float d=length(nq)-w;
  vec3 nc=mix(uNc,vec3(.82,.45,.42),uCat); nc*=.75+.9*smoothstep(-.06,.09,q.y);
  nc+=.55*(1.-smoothstep(.0,.028,length((q-vec2(-.03,.048)*w/.118)*vec2(.55,1.4))))*(1.-uCat*.6);
  float nos=min(el(q-vec2(-.052,-.012)*w/.118,vec2(.024,.016)*w/.118),el(q-vec2(.052,-.012)*w/.118,vec2(.024,.016)*w/.118)); nc=mix(nc,vec3(.015),cov(nos));
  put(nc,cov(d));
  float ln=max(abs(q.x)-.006,max(q.y+w*.7,-(q.y+w*.7+.075*uMuz))); put(vec3(.1,.05,.05),cov(ln)*.75);
  if(uTeeth>.5){ vec2 t=vec2(abs(p.x)-.13,p.y-uNy+.30); float td=max(abs(t.x)-.024*(1.-max(t.y,0.)*14.),abs(t.y-.02)-.03); put(vec3(.98,.95,.86),cov(td)); }
  if(uCat>.5){ for(int i=0;i<3;i++){ float fi=float(i)-1.; vec2 a=vec2(abs(p.x)-.13,p.y+.07-uNy); float y=a.x*(-fi*.24)-a.x*a.x*.28-fi*.02; float wd=abs(a.y-y)-.0035*(1.-a.x/.62); put(vec3(1.,.98,.94),cov(wd)*step(0.,a.x)*step(a.x,.6)*.9);} } }
 if(uMode==4){ // бантик
  float k=max(uKnot,.001); vec2 q=(p-vec2(0.,.80))/k; vec2 a=vec2(abs(q.x),q.y); float wing=max(a.x-.17,abs(a.y)-(.025+a.x*.42)); wing=max(wing,.012-a.x);
  vec3 c=mix(vec3(.95,.34,.10),vec3(.72,.18,.04),smoothstep(.10,.0,a.x)*.8); put(c,cov(wing*k)*step(.02,k));
  put(vec3(1.,.93,.82),cov((abs(wing+.018)-.004)*k)*step(.02,k)*step(.05,a.x)); put(vec3(.99,.46,.18),cov(el(q,vec2(.038,.045))*k)*step(.02,k)); }
 }`;

const cv = document.getElementById('dog'), hero = document.getElementById('hero'), spot = document.getElementById('spot');
const gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const api = window.Dog = { ok: !!gl, set() {}, comb() {}, shake() {}, on() {} };
if (!gl) { document.documentElement.classList.add('nogl'); return; }

const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
const prog = (a, b) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, a)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, b)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p));
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
const PS = prog(VS, FS), PQ = prog(VQ, FQ);

const SEG = 10, strip = []; for (let i = 0; i <= SEG; i++) strip.push(i / SEG, -1, i / SEG, 1);
const bStrip = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bStrip); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(strip), gl.STATIC_DRAW);
const bStat = gl.createBuffer(), bDyn = gl.createBuffer();
const vq = gl.createVertexArray(); gl.bindVertexArray(vq); const bQ = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bQ); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y); let u = x - X, v = y - Y; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return (h2(X, Y) * (1 - u) + h2(X + 1, Y) * u) * (1 - v) + (h2(X, Y + 1) * (1 - u) + h2(X + 1, Y + 1) * u) * v; };

/* Породи. Кожна описана окремо: голова, морда, очі, вуха, шерсть і малюнок окрасу.
   hw/hh голова, ny ніс, mw/mh морда, e очі [відстань, висота, розмір, розріз], ear вуха, sz зріст */
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const WHITE = [.97, .94, .89], BLACK = [.17, .15, .15], TAN = [.74, .43, .19];
const blaze = (c, x, y, w = .1, col = WHITE) => mix(col, c, ss(0, .05, Math.abs(x) - w - Math.max(0, .06 - y) * 1.15));
const dots = (c, x, y, ex, ey, col = TAN) => { let k = 1 - ss(.045, .085, Math.hypot((Math.abs(x) - ex * .82), (y - ey - .165) * 1.2)); k = Math.max(k, ss(.30, .42, Math.abs(x)) * ss(.05, -.12, y)); return mix(c, col, k); };
const mask = (c, x, y, r = .4, cy = -.05, col = BLACK, sx = 1) => mix(col, c, ss(r * .8, r * 1.15, Math.hypot(x * sx, y - cy)));
const eyeP = (c, x, y, ex, ey, r, col) => mix(col, c, ss(r * .85, r * 1.15, Math.hypot(Math.abs(x) - ex, y - ey)));
const wrink = (c, x, y, k = .5) => { let d = 1; for (const h of [.40, .50]) d = Math.min(d, Math.abs(y - h - .10 * Math.cos(x * 7)) / .022); d = Math.min(d, Math.abs(Math.hypot(x * .8, y + .02) - .30) / .025 + (y < .02 ? 9 : 0)); return Math.abs(x) < .42 ? mix(c.map(v => v * (1 - k)), c, clamp(d)) : c; };
const fleck = (c, x, y, col, f = 9, t = .55) => mix(c, col, ss(t, t + .1, noise(x * f + 20, y * f + 5)));

const base = { hw: .73, hh: .66, hy: .2, hl: 1, ny: 0, mw: .33, mh: .215, ml: 1, br: 0, e: [.255, .185, .088, 1], iris: [.27, .13, .055], nw: .118, nc: [.10, .075, .075],
  ear: { t: 'drop', x: .7, y: .52, rx: .22, ry: .44, tl: .16, l: .2 }, len: 1, curl: .7, fringe: 1, top: [.56, .4, .66, .24], beard: 0, brow: 0, drape: 0, ruff: 0, cheek: 0, bow: 0, body: 1, neck: .56, sz: .94, teeth: 0, cat: 0 };
const D = (x, y, rx, ry, l = .2, tl = .16) => ({ t: 'drop', x, y, rx, ry, l, tl }), U = (x, y, rx, ry, l = .05, tl = .3, k = .98) => ({ t: 'up', x, y, rx, ry, l, tl, k }), F = (x, y, rx, ry, l = .05, tl = .25) => ({ t: 'fold', x, y, rx, ry, l, tl });
const S = { len: .3, curl: 0, fringe: 0, top: 0 }; // гладкошерсті
const C = (h, b = h, e = h, m = h) => ({ c: { h, b, e, m } });

const poodle = { hw: .5, hh: .52, hy: .16, hl: .45, ny: -.13, mw: .215, mh: .23, ml: .35, br: 1, e: [.205, .19, .078, .9], ear: D(.6, .42, .25, .5, .24, .2), curl: 1.15, top: [.66, .44, .72, .25], fringe: .75, neck: .5 };
const teddy = { hw: .74, hh: .66, ny: -.01, mw: .32, mh: .22 };
const schn = { hw: .54, hh: .56, hl: .55, len: .6, curl: .1, fringe: 0, top: 0, ny: -.12, mw: .33, mh: .22, beard: 1.25, brow: 1.2, e: [.215, .17, .074, .85], ear: F(.42, .62, .21, .24, .06, .12), br: 1, neck: .5 };
const looks = {
  maltipooS: { ...teddy, ...C('#e2a064', '#d9935a', '#cd8147', '#eab981'), sz: .86, e: [.25, .17, .097, 1] },
  maltipoo: { ...teddy, ...C('#d58848', '#cc7d40', '#b86a30', '#e2a266') },
  toyS: { ...poodle, ...C('#b9602d', '#ad5526', '#a24c1f', '#bf6c3a'), sz: .82, e: [.21, .19, .088, 1] },
  toy4: { ...poodle, ...C('#ce8246', '#c67a40', '#ba6c35', '#d29156'), sz: .9 },
  dwarf: { ...poodle, ...C('#8f9297', '#85888e', '#777a80', '#9a9da2'), sz: .95 },
  small: { ...poodle, ...C('#5f3a27', '#573422', '#4c2c1c', '#6a432e'), sz: 1, nc: [.26, .15, .11], top: [.7, .5, .74, .27] },
  york: { ...C('#c98a4a', '#4f5966', '#b06f35', '#d79d60'), hw: .55, hh: .52, curl: .04, len: 1.05, hl: .6, top: [.36, .22, .6, .2], ny: -.03, mw: .2, mh: .15, e: [.215, .19, .085, .95], ear: U(.42, .52, .17, .3, .07, .3), fringe: .7, drape: 1.05, bow: 1, sz: .84, neck: .46,
    paint: (c, x, y, p) => p === 'top' || p === 'palm' ? mix(c, [.55, .45, .36], .35) : c },
  shihtzu: { ...C('#f2e8d8', '#eadfcb', '#8a5836', '#f8f1e5'), hw: .7, hh: .58, curl: .12, len: 1, hl: .8, top: [.5, .28, .6, .24], ny: .06, mw: .34, mh: .19, ml: 1.5, e: [.29, .17, .102, 1], ear: D(.66, .46, .22, .56, .3, .1), drape: .85, bow: 1, fringe: 1, sz: .92, beard: .4,
    paint: (c, x, y, p) => p === 'head' || p === 'drape' || p === 'fringe' || p === 'top' ? mix(c, [.66, .43, .25], ss(.14, .24, Math.abs(x)) * ss(-.25, .0, y)) : c },
  cavapoo: { ...teddy, ...C('#e8c08c', '#f0dfc4', '#cf9355', '#f6ead6'), hw: .68, curl: .45, ear: D(.66, .44, .22, .56, .24, .12), e: [.25, .18, .098, 1], paint: (c, x, y, p) => p === 'head' || p === 'top' ? blaze(c, x, y, .05) : c },
  pom: { ...C('#e79a4b', '#eeb067', '#d07f34', '#f3c78e'), hw: .62, hh: .54, curl: .05, len: 1.15, top: [.44, .2, .56, .18], ny: .0, mw: .185, mh: .14, ml: .7, nw: .085, e: [.215, .17, .082, 1], ear: U(.36, .58, .14, .2, .1, .34, .7), ruff: 1.25, cheek: [.72, .4, -.08], fringe: 0, sz: .84 },
  spitz: { ...C('#a9a29a', '#c2bbb1', '#5e5751', '#d8d2c8'), hw: .58, hh: .55, curl: .05, len: 1.1, top: 0, ny: -.1, mw: .19, mh: .2, ml: .5, br: 1, nw: .095, e: [.215, .18, .074, .8], ear: U(.36, .56, .15, .3, .08, .28), ruff: 1.15, cheek: [.66, .36, -.1], fringe: 0, sz: .94,
    paint: (c, x, y, p) => p === 'head' ? mix(mix(c, [.24, .22, .21], ss(.28, .6, y) * .8), [.24, .22, .21], .75 * (1 - ss(.03, .06, Math.abs(Math.hypot(Math.abs(x) - .215, y - .18) - .13)))) : p === 'ruff' ? fleck(c, x, y, [.36, .34, .32], 7, .5) : c },
  spitzJ: { ...C('#f8f5ee', '#f3efe6', '#eee7da', '#fcfaf5'), hw: .57, hh: .55, curl: .05, len: 1.1, top: 0, ny: -.09, mw: .19, mh: .19, ml: .5, br: 1, nw: .1, e: [.215, .19, .082, .85], iris: [.1, .06, .04], ear: U(.36, .56, .16, .3, .08, .26), ruff: 1.2, cheek: [.65, .36, -.1], fringe: 0, sz: .98 },
  malteseS: { ...C('#faf6ed', '#f4efe4', '#f1e8d8', '#fdfaf4'), hw: .66, hh: .6, curl: .2, len: .85, top: [.48, .3, .62, .22], ny: .0, mw: .25, mh: .17, e: [.24, .17, .1, 1], iris: [.13, .08, .05], ear: D(.62, .48, .19, .4, .22), bow: 1, sz: .82 },
  maltese: { ...C('#faf6ed', '#f4efe4', '#f1e8d8', '#fdfaf4'), hw: .6, hh: .56, curl: .03, len: 1.05, hl: .7, top: [.42, .24, .6, .22], ny: -.02, mw: .23, mh: .17, ml: 1.3, e: [.235, .18, .09, 1], iris: [.13, .08, .05], ear: D(.56, .48, .18, .62, .34, .06), drape: 1.25, bow: 1, sz: .92 },
  peke: { ...C('#d79f5e', '#dfb074', '#6e4527', '#33292a'), hw: .86, hh: .5, hy: .16, curl: .08, len: .9, top: [.6, .2, .5, .16], ny: .1, mw: .36, mh: .2, ml: .45, nw: .125, e: [.36, .16, .108, 1], ear: D(.86, .42, .2, .6, .36, .1), ruff: 1.35, fringe: 0, sz: .9,
    paint: (c, x, y, p) => p === 'head' ? mask(c, x, y, .5, .08, [.2, .165, .16], .85) : c },
  bichon: { ...C('#fbf8f1', '#f6f1e8', '#f8f4ea', '#fefcf8'), hw: .86, hh: .76, hy: .24, hl: 1.05, curl: 1, top: [.7, .5, .62, .22], ny: -.02, mw: .27, mh: .19, nw: .125, e: [.22, .15, .09, 1], iris: [.08, .05, .04], ear: D(.74, .4, .2, .3, .22, .1), sz: .94 },
  cockerA: { ...C('#e2bb83', '#d9ae73', '#cf9c5c', '#ecd0a2'), hw: .6, hh: .6, hy: .24, hl: .42, curl: .5, len: .95, top: [.44, .26, .7, .16], ny: -.06, mw: .3, mh: .23, ml: .4, br: 1, nw: .13, e: [.24, .16, .104, 1], ear: D(.62, .26, .24, .68, .32, .08), fringe: .35, sz: .94 },
  cockerE: { ...C('#c56f30', '#f1e8da', '#b35f24', '#f4ece0'), hw: .56, hh: .58, hl: .36, curl: .3, len: .9, top: [.32, .16, .7, .1], ny: -.15, mw: .26, mh: .26, ml: .35, br: 1, nw: .13, e: [.225, .19, .083, .9], ear: D(.58, .24, .21, .7, .28, .06), fringe: 0, sz: .98,
    paint: (c, x, y, p) => p === 'head' || p === 'top' ? blaze(c, x, y, .05) : p === 'body' || p === 'muz' ? fleck(c, x, y, [.8, .5, .28], 13, .56) : c },
  powder: { ...C('#f5efe4', '#f1eadd', '#e9dfce', '#f9f5ec'), hw: .52, hh: .54, hl: .4, curl: .06, len: 1.1, top: [.44, .3, .68, .34], ny: -.12, mw: .18, mh: .2, ml: .3, br: 1, nw: .09, nc: [.42, .25, .23], e: [.215, .19, .076, .8], ear: U(.4, .5, .17, .36, .24, .42), fringe: .8, drape: .8, sz: .9, neck: .44 },
  cavalier: { ...C('#b05f2c', '#f3e9da', '#a04e20', '#faf4ea'), hw: .62, hh: .58, hl: .4, curl: .2, len: .85, top: 0, fringe: 0, ny: -.03, mw: .28, mh: .2, ml: .45, nw: .125, e: [.265, .16, .11, 1], ear: D(.66, .44, .22, .66, .3, .12), sz: .92, paint: (c, x, y, p) => p === 'head' ? blaze(c, x, y, .07) : c },
  doodleS: { ...teddy, ...C('#e3bd84', '#dcb276', '#cfa062', '#efd3a6'), hw: .7, ny: -.09, mw: .34, mh: .26, br: 1, curl: .8, len: 1.15, nw: .135, ear: D(.68, .46, .22, .5, .24), beard: .35, sz: .96 },
  doodle: { ...teddy, ...C('#8a5a3a', '#7f5133', '#6f4429', '#9a6a48'), hw: .72, hh: .7, ny: -.13, mw: .37, mh: .3, br: 1, curl: .85, len: 1.2, nw: .15, nc: [.3, .17, .13], iris: [.42, .24, .1], ear: D(.7, .48, .24, .56, .26), beard: .5, sz: 1 },

  beagle: { ...S, ...C('#b8713a', '#f3ebdf', '#9b5626', '#f9f4ea'), hw: .58, hh: .58, ny: -.12, mw: .28, mh: .26, br: 1, nw: .135, e: [.24, .18, .098, 1], ear: D(.62, .42, .2, .56, .05, .1), sz: .95, paint: (c, x, y, p) => p === 'head' ? blaze(c, x, y, .035) : p === 'body' ? mix(c, [.2, .16, .15], ss(.5, .62, Math.abs(x) + (y + 1) * .3)) : c },
  dachs: { ...S, ...C('#2c2524', '#292222', '#241d1d', '#b06a34'), hw: .47, hh: .55, ny: -.27, mw: .2, mh: .3, br: 1.25, nw: .105, e: [.205, .19, .074, .85], ear: D(.52, .4, .19, .54, .05, .12), sz: .92, neck: .42, body: .84, paint: (c, x, y, p) => p === 'head' ? dots(c, x, y, .205, .19) : p === 'body' ? mix(TAN, c, ss(.12, .2, Math.min(Math.hypot(Math.abs(x) - .24, y + 1.1), 9))) : c },
  pug: { ...S, ...C('#dcbd90', '#d8b688', '#2c2423', '#2e2625'), hw: .73, hh: .6, ny: .07, mw: .37, mh: .24, nw: .1, e: [.33, .17, .122, 1], iris: [.2, .1, .05], ear: F(.56, .62, .19, .2, .04, .5), cheek: [.72, .4, -.06], sz: .88, body: 1.04, paint: (c, x, y, p) => p === 'head' ? wrink(eyeP(mask(c, x, y, .4, -.06, [.18, .15, .15], .95), x, y, .33, .17, .19, [.2, .16, .16]), x, y, .6) : c },
  sheltie: { ...C('#b8702f', '#f3eadb', '#965321', '#fbf6ec'), hw: .47, hh: .54, hl: .5, curl: .05, len: 1.05, top: 0, fringe: 0, ny: -.24, mw: .165, mh: .27, ml: .3, br: 1.2, nw: .088, e: [.195, .17, .075, .7], ear: { ...U(.32, .56, .14, .24, .09, .2, .5), tip: 1 }, ruff: 1.25, cheek: [.56, .36, -.1], sz: .97, paint: (c, x, y, p) => p === 'head' ? blaze(c, x, y, .02) : p === 'ruff' ? mix(WHITE, c, ss(-.35, -.05, y)) : c },
  toyT: { ...S, ...C('#7b4a2b', '#74452a', '#6a3d23', '#b97843'), hw: .47, hh: .52, ny: -.1, mw: .155, mh: .19, br: 1, nw: .078, nc: [.24, .14, .11], e: [.215, .17, .1, 1], ear: { ...U(.4, .5, .19, .48, .12, .42, .85) }, sz: .84, neck: .32, body: .74, paint: (c, x, y, p) => p === 'head' ? dots(c, x, y, .215, .17, [.78, .5, .27]) : c },
  chi: { ...S, ...C('#e3b77e', '#efd6ae', '#d6a469', '#f6e6ca'), hw: .62, hh: .6, hy: .26, ny: -.03, mw: .17, mh: .15, nw: .078, e: [.28, .13, .122, 1], ear: U(.5, .5, .24, .42, .04, .6, .8), sz: .8, neck: .36, body: .76, paint: (c, x, y, p) => p === 'head' ? mix(c, WHITE, .8 * (1 - ss(.02, .08, Math.abs(x))) * ss(.2, .35, y)) : c },
  corgi: { ...S, len: .52, ...C('#db8d42', '#f8f1e6', '#cb7c33', '#fbf6ec'), hw: .6, hh: .52, ny: -.13, mw: .21, mh: .23, br: 1, nw: .102, e: [.235, .18, .08, .9], ear: U(.42, .46, .235, .46, .06, .24, .72), cheek: [.7, .34, -.08], ruff: .5, sz: .96, paint: (c, x, y, p) => p === 'head' ? blaze(c, x, y, .028) : p === 'body' ? mix(c, [.86, .55, .26], ss(.52, .68, Math.abs(x))) : c },
  jack: { ...S, ...C('#f7f1e7', '#f7f2e9', '#a86430', '#fbf7ef'), hw: .52, hh: .54, ny: -.11, mw: .22, mh: .22, br: 1, nw: .1, e: [.22, .19, .08, .9], ear: F(.46, .66, .2, .25, .04, .2), sz: .92, neck: .44, body: .88, paint: (c, x, y, p) => p === 'head' ? mix(c, [.67, .39, .18], Math.max(ss(.09, .15, x) * ss(-.16, .0, y), ss(.3, .4, -x) * ss(.0, .15, y))) : c },
  papillon: { ...C('#30282a', '#f7f1e6', '#2c2426', '#fbf7ee'), hw: .48, hh: .48, hl: .4, curl: .06, len: .9, top: 0, fringe: 0, ny: -.09, mw: .15, mh: .16, ml: .3, br: 1, nw: .075, e: [.205, .17, .083, .95], ear: U(.44, .44, .25, .42, .26, .62, .35), ruff: .95, sz: .86, paint: (c, x, y, p) => p === 'head' ? mix(blaze(c, x, y, .045), TAN, .8 * (1 - ss(.03, .06, Math.hypot(Math.abs(x) - .19, y - .32)))) : c },
  hairless: { ...C('#c9a08f', '#b98d7e', '#d0a797', '#c9a294'), hw: .5, hh: .53, hl: .1, curl: .04, len: 1.1, top: [.32, .24, .74, .36], ny: -.13, mw: .165, mh: .2, ml: .1, br: 1, nw: .085, nc: [.35, .2, .2], e: [.215, .19, .075, .8], ear: U(.42, .48, .18, .38, .2, .44), fringe: .55, skin: 1, sz: .88, neck: .36, body: .78, paint: (c, x, y, p) => p === 'top' || p === 'fringe' || p === 'ear' ? [.95, .91, .84] : fleck(c, x, y, [.52, .4, .4], 4, .62) },
  frenchie: { ...S, ...C('#8b8c95', '#83848d', '#777881', '#73747d'), hw: .76, hh: .56, ny: .04, mw: .43, mh: .26, nw: .13, e: [.34, .15, .104, 1], ear: U(.47, .46, .27, .37, .03, .3, .42), cheek: [.76, .4, -.1], sz: .92, body: 1.08, paint: (c, x, y, p) => p === 'body' ? mix(c, WHITE, 1 - ss(.16, .24, Math.hypot(x, y + 1.0))) : p === 'head' ? wrink(c, x, y, .3) : c },
  bulldog: { ...S, ...C('#dba063', '#f6eee1', '#c98a4e', '#faf5ec'), hw: .84, hh: .56, ny: .08, mw: .54, mh: .34, nw: .155, e: [.36, .18, .088, .85], ear: F(.72, .56, .15, .15, .03, .9), cheek: [.88, .44, -.16], teeth: 1, sz: .96, body: 1.16, paint: (c, x, y, p) => p === 'head' ? wrink(blaze(c, x, y, .1), x, y, .45) : c },
  pinscher: { ...S, len: .24, ...C('#262021', '#231d1e', '#1f191a', '#a9632f'), hw: .46, hh: .54, ny: -.16, mw: .16, mh: .22, br: 1.1, nw: .085, e: [.2, .18, .076, .85], ear: U(.33, .54, .13, .44, .025, .14, 1), sz: .9, neck: .32, body: .78, paint: (c, x, y, p) => p === 'head' ? dots(c, x, y, .2, .18) : p === 'body' ? mix(TAN, c, ss(.1, .17, Math.hypot(Math.abs(x) - .2, y + 1.08))) : c },
  petit: { ...S, ...C('#b9642c', '#b05c27', '#8a451c', '#33292a'), hw: .68, hh: .62, hy: .24, ny: .12, mw: .3, mh: .24, nw: .09, e: [.31, .14, .12, 1], ear: F(.52, .66, .17, .2, .04, .35), sz: .84, body: .92, paint: (c, x, y, p) => p === 'head' ? mask(c, x, y, .33, -.04, [.22, .16, .15]) : c },
  bullT: { ...S, len: .25, ...C('#f8f1e7', '#f6eee3', '#edd9cb', '#faf5ec'), hw: .5, hh: .72, hy: .12, ny: -.33, mw: .32, mh: .36, mcy: .1, br: 1.9, nw: .125, e: [.24, .24, .052, .6], iris: [.1, .06, .04], ear: U(.31, .66, .12, .32, .03, .12, .95), sz: .98, body: 1.08, paint: (c, x, y, p) => p === 'head' ? eyeP(c, x - .24, y, 0, .24, .17, [.2, .16, .16]) : c },

  westie: { ...C('#faf7ee', '#f3ede1', '#efe6d8', '#fdfbf5'), hw: .74, hh: .6, hy: .14, curl: .08, len: .95, top: [.36, .2, .56, .17], ny: -.09, mw: .27, mh: .2, nw: .125, e: [.21, .17, .08, .9], iris: [.1, .06, .04], ear: U(.33, .66, .15, .3, .05, .2), fringe: .25, beard: .6, cheek: [.8, .42, -.02], sz: .9 },
  riesen: { ...schn, ...C('#302d30', '#2c292c', '#262326', '#3a373a'), len: .7, beard: 1.45, brow: 1.4, sz: 1, body: 1.08 },
  zwerg: { ...schn, ...C('#85888d', '#797c82', '#65686e', '#ecebe6'), sz: .86, e: [.215, .17, .082, .95], paint: (c, x, y, p) => p === 'brow' ? [.93, .92, .89] : p === 'body' ? mix([.88, .87, .84], c, ss(.2, .34, Math.abs(x))) : c },
  mittel: { ...schn, ...C('#3a383b', '#343235', '#2d2b2e', '#d9d7d1'), sz: .95, paint: (c, x, y, p) => p === 'brow' ? [.85, .84, .81] : p === 'body' ? mix([.82, .8, .77], c, ss(.12, .2, Math.hypot(Math.abs(x) - .2, y + 1.08))) : c },
  scottie: { ...schn, ...C('#2b282b', '#272427', '#232023', '#353235'), hw: .5, hh: .6, len: .9, ny: -.17, mw: .33, mh: .26, beard: 1.75, brow: 1.45, ear: U(.27, .7, .12, .32, .05, .06), drape: .35, sz: .9, body: 1.1 },
  fox: { ...schn, ...C('#c07a3e', '#f6efe2', '#a8602a', '#f3e8d6'), hw: .46, hh: .6, ny: -.2, mw: .24, mh: .3, curl: .5, beard: .95, brow: .6, ear: F(.36, .72, .18, .22, .04, .08), sz: .94, paint: (c, x, y, p) => p === 'body' ? mix(c, [.2, .16, .15], ss(.56, .66, x)) : c },
  griffon: { ...C('#b4662f', '#aa5e2a', '#8f4c1e', '#7d4524'), hw: .7, hh: .62, hy: .24, hl: .7, curl: .3, len: .85, top: [.44, .24, .66, .2], fringe: .4, ny: .12, mw: .33, mh: .22, ml: 1.2, nw: .095, e: [.3, .14, .118, 1], ear: F(.5, .7, .16, .19, .08, .3), beard: 1.15, brow: .35, sz: .86 },

  mixS1: { ...S, len: .36, ...C('#d59a58', '#efdcbd', '#b87b3d', '#f3e4cb'), hw: .56, hh: .55, ny: -.1, mw: .2, mh: .2, br: 1, nw: .092, e: [.23, .18, .094, 1], ear: { ...U(.4, .5, .17, .34, .06, .34), odd: 1 }, sz: .84, neck: .42, body: .82, paint: (c, x, y, p) => p === 'head' ? blaze(c, x, y, .0) : c },
  mixS2: { ...S, len: .36, ...C('#2b2526', '#f3ebde', '#262021', '#faf4ea'), hw: .58, hh: .57, ny: -.13, mw: .25, mh: .24, br: 1, nw: .115, e: [.235, .18, .085, .95], ear: F(.5, .64, .22, .32, .05, .3), sz: .93, paint: (c, x, y, p) => p === 'head' ? blaze(c, x, y, .05) : p === 'body' ? mix(c, BLACK, ss(.45, .55, noise(x * 2.4 + 3, y * 2.4))) : c },
  mixS3: { ...S, len: .46, ...C('#b27a45', '#a9713e', '#5a3d2a', '#3a2d28'), hw: .6, hh: .6, ny: -.17, mw: .24, mh: .27, br: 1.2, nw: .125, e: [.235, .19, .078, .82], ear: U(.42, .52, .18, .46, .06, .2, .9), cheek: [.66, .36, -.08], sz: 1, body: 1.06, paint: (c, x, y, p) => p === 'head' ? mask(mix(c, [.23, .18, .16], ss(.42, .62, y)), x, y, .27, -.12, [.21, .165, .15]) : p === 'body' ? mix(c, [.2, .165, .15], ss(.5, .66, Math.abs(x))) : c },
  mixL1: { ...C('#e6cfa6', '#eadabd', '#c39a63', '#f3e6cc'), hw: .62, hh: .58, curl: .25, len: 1.1, top: [.48, .28, .64, .28], ny: -.03, mw: .24, mh: .18, nw: .1, e: [.24, .17, .092, 1], ear: { ...D(.58, .56, .18, .34, .26, .4) }, fringe: .9, beard: .7, sz: .84 },
  mixL2: { ...C('#8d8a86', '#a39f99', '#5f5b58', '#c9c5bd'), hw: .64, hh: .62, curl: .3, len: 1.15, top: [.5, .3, .66, .27], ny: -.1, mw: .29, mh: .22, br: 1, nw: .118, ear: D(.62, .54, .18, .36, .24, .3), fringe: .9, beard: 1.1, brow: 0, sz: .93, paint: (c, x, y, p) => fleck(c, x, y, [.42, .40, .39], 6, .55) },
  mixL3: { ...C('#caa06a', '#2f292a', '#2b2526', '#e2c394'), hw: .62, hh: .62, hl: .6, curl: .15, len: 1.1, top: 0, ny: -.15, mw: .27, mh: .27, br: 1.1, ml: .5, nw: .135, e: [.24, .19, .084, .95], ear: D(.62, .52, .22, .5, .22, .2), fringe: 0, ruff: 1, cheek: [.66, .38, -.08], sz: 1, paint: (c, x, y, p) => p === 'head' ? mix(blaze(BLACK, x, y, .03), [.77, .5, .26], Math.max(1 - ss(.045, .085, Math.hypot(Math.abs(x) - .2, y - .355)), ss(.3, .42, Math.abs(x)) * ss(.08, -.1, y))) : p === 'ruff' ? mix(WHITE, BLACK, ss(.2, .32, Math.abs(x))) : c },
  cat: { ...C('#e4b183', '#efd0ae', '#d99a66', '#f9ebda'), hw: .7, hh: .56, curl: .03, len: .62, top: 0, fringe: 0, ny: .0, mw: .2, mh: .13, nw: .05, e: [.275, .18, .108, 1], ear: U(.45, .5, .2, .3, .06, .3, .8), cheek: [.72, .34, -.02], cat: 1, sz: .88, neck: .46, body: .86,
    paint: (c, x, y, p) => p === 'head' ? mix([.78, .5, .28], c, Math.max(1 - ss(.32, .42, y), ss(.012, .035, Math.abs(((Math.abs(x) + .055) % .11) - .055)))) : p === 'body' ? mix([.85, .6, .38], c, ss(.1, .3, Math.abs(Math.sin(y * 11 + x * x * 3)))) : c }
};

let DENS = innerWidth < 760 ? .62 : .85;
let L = base, groups = [], N = 0, stat, dyn, vel, mat, noTg, isHead;

function build(name) {
  L = { ...base, ...looks[name] }; L.muzS = L.mw / .33; seed = 7;
  const len = L.len, short = len < .55, C = Object.fromEntries(Object.entries(L.c).map(([k, v]) => [k, hex(v)])), paint = L.paint || (c => c);
  groups = [];
  const lightDir = [-.42, .62, .66], W = (short ? .0075 : .0085) / Math.pow(DENS, .6);
  const part = (g, o) => { // еліпсоїд, вкритий шерстю
    const list = [], n = Math.round(o.n * DENS * (o.len < .09 ? 1.7 : 1)), c = Math.cos(o.tilt || 0), s = Math.sin(o.tilt || 0), P = o.p || 'x';
    if (!o.bare) g.bases.push({ box: [o.c[0], o.c[1], o.r[0], o.r[1]], col: paint(o.col, o.c[0], o.c[1], P), tilt: o.tilt || 0, on: o.h });
    for (let i = 0; i < n; i++) {
      const rr = Math.sqrt((i + .5) / n), th = i * 2.399963 + rnd() * .5, ux = Math.cos(th) * rr, uy = Math.sin(th) * rr;
      if (o.keep && !o.keep(ux, uy)) continue;
      const lx = ux * o.r[0], ly = uy * o.r[1], x = o.c[0] + lx * c - ly * s, y = o.c[1] + lx * s + ly * c, z = Math.sqrt(1 - rr * rr);
      const nx = ux * c - uy * s, ny = ux * s + uy * c, dir = o.flow(x, y, ux, uy), ang = Math.atan2(dir[1], dir[0]) + (rnd() - .5) * .3;
      let lit = .60 + .52 * Math.max(0, nx * lightDir[0] + ny * lightDir[1] + z * lightDir[2]) + (rnd() - .5) * .17; if (o.ao) lit *= o.ao(x, y);
      let col = paint(o.tint ? o.tint(ux, uy, o.col) : o.col, x, y, P); col = mix(col, [.45, .2, .1], (1 - lit) * .12 * (1 - Math.min(1, lit)));
      const cl = noise(x * 6 + 9, y * 6 + 3) - .5, down = -Math.PI / 2; let m = (cl * 3.6 + (rnd() - .5) * 1.1) * (o.len < .09 ? .45 : 1);
      if (o.drop) { m = ((down - ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI + (rnd() - .5) * .7 + cl * .8; }
      list.push({ k: o.sort(ux, uy, z) + rnd() * .12, d: [x, y, (o.z || 0) + z * (o.zs || 1), o.len * (.72 + rnd() * .5) * (o.lenF ? o.lenF(ux, uy) : 1), ang, (o.w || W) * (.7 + rnd() * .7), rnd() * 6.283, o.h, ...col.map(v => v * lit), o.curl ?? L.curl], m });
    }
    list.sort((a, b) => a.k - b.k); g.items.push(...list);
  };
  const G = () => { const g = { items: [], bases: [] }; groups.push(g); return g; };
  const zb = (x, y, z) => z - y * .25, radial = (cx, cy, k = 0) => (x, y) => { const dx = x - cx, dy = y - cy - k, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  const low = (x, y) => y, { ny, ear: E } = L, bl = L.skin ? .02 : .25 * len, area = (a, b) => a * b / .48;

  const gBody = G();
  part(gBody, { p: 'body', c: [0, -1.42], r: [.98 * L.body, .92], n: 4900 * L.body, col: C.b, h: 0, len: bl, w: W * 1.15, flow: (x, y) => [x * .85, -1], sort: low, ao: (x, y) => clamp(.62 + (-.62 - y) * 1.0, .62, 1) });
  part(gBody, { p: 'body', c: [0, -.74], r: [L.neck, .42], n: 1700 * L.neck / .56, col: C.b, h: 0, len: bl, w: W * 1.1, flow: (x, y) => [x * 1.1, -1], sort: low, ao: (x, y) => clamp(.6 + (-.6 - y) * .9, .58, 1) });
  if (L.ruff) part(gBody, { p: 'ruff', c: [0, -.42], r: [.60 + .28 * L.ruff, .46 + .1 * L.ruff], n: 3600 * L.ruff, col: mix(C.b, C.h, .35), h: .55, len: .27 * Math.max(.6, len) * Math.min(1.2, L.ruff + .2), w: W * 1.1, flow: radial(0, .15), sort: zb, ao: (x, y) => clamp(.66 + Math.hypot(x, y) * .32, .7, 1) });

  const gBack = G(), gHead = G(), gChin = G(), gMuz = G(), gFront = G();
  const pink = mix(C.e, [.93, .66, .58], .6);
  for (const s of [-1, 1]) if (E.t === 'up' && !(E.odd && s > 0)) {
    const cx = s * (E.x + E.ry * .55 * Math.sin(E.tl)), cy = E.y + E.ry * .62;
    part(gBack, { p: 'ear', bare: 1, c: [cx, cy], r: [E.rx, E.ry], tilt: -s * E.tl, n: 1500 * Math.sqrt(E.rx * E.ry / .07), col: C.e, h: 1, len: E.l, w: W * (E.l > .15 ? 1 : .95), curl: Math.min(L.curl, .2), z: -.3, flow: (x, y, ux, uy) => [s * (E.tl + .1) + ux * (E.l > .15 ? 1.6 : .5), E.l > .15 ? .5 - Math.abs(ux) * .9 : .95 + uy * .3], sort: (x, y) => -y,
      keep: (x, y) => Math.abs(x) < 1.02 - Math.max(0, y) * E.k, tint: (ux, uy, c) => mix(c, pink, (E.l > .15 ? .25 : .85) * (1 - ss(.32, .62, Math.abs(ux) + Math.max(0, uy) * .55))) });
    if (E.tip) part(gBack, { p: 'ear', bare: 1, c: [cx + s * .055, cy + E.ry * .62], r: [E.rx * .92, E.ry * .42], tilt: s * .35, n: 520, col: C.e.map(v => v * .86), h: 1, len: .07, z: -.1, flow: () => [s * .3, -1], sort: low, keep: (x, y) => Math.abs(x) < 1.02 - Math.max(0, -y) * .85 });
  }

  const hr = area(L.hw, L.hh), hf = radial(0, ny - .08);
  if (L.cheek) part(gHead, { p: 'head', c: [0, L.cheek[2]], r: [L.cheek[0], L.cheek[1]], n: 3000 * area(L.cheek[0], L.cheek[1]) + 500, col: C.h, h: 1, len: .19 * len * Math.max(.5, L.hl), flow: hf, sort: zb });
  part(gHead, { p: 'head', c: [0, L.hy], r: [L.hw, L.hh], n: 1400 + 3800 * hr, col: C.h, h: 1, len: .21 * len * L.hl, flow: hf, sort: zb });
  if (L.top) { const [a, b, y, l] = L.top; part(gHead, { p: 'top', c: [0, y], r: [a, b], n: 900 + 2000 * area(a, b) * 2, col: C.h, h: 1, len: l * len, flow: radial(0, y - b * .85), sort: zb }); }
  if (L.drape) for (const s of [-1, 1]) part(gHead, { p: 'drape', c: [s * L.hw * .74, -.16], r: [.19, .40], tilt: s * .1, n: 1500, col: C.h, h: 1, len: .42 * L.drape, z: .1, flow: (x, y, ux) => [s * .16 + ux * .22, -1], sort: low, ao: (x, y) => clamp(1 + y * .1, .86, 1) });

  const m = L.muzS, my = L.mcy !== undefined ? ny + L.mcy : ny - .075;
  part(gChin, { p: 'chin', c: [0, my - L.mh * .92], r: [L.mw * .72, L.mh * .66], n: 1000 + 500 * L.beard, col: C.m, h: 1, len: (.12 * L.ml + .27 * L.beard) * Math.max(.5, len), z: .3, zs: .5, flow: x => [x * (L.beard > .8 ? .5 : 1.2), -1], sort: low, ao: () => .82 });
  // перенісся довгоносих
  if (L.br) { const t = L.e[1] + .12, h = (t - ny) / 2 + .06; part(gMuz, { p: 'head', c: [0, ny + h - .06], r: [.115 * L.br * Math.min(1.25, L.mw / .22), h], n: 900 * L.br, col: C.h, h: 1, len: .1 * Math.max(.4, len) * Math.min(1, L.hl + .2), w: W * .9, z: .42, zs: .3, flow: (x, y) => [x * 5, .9], sort: (x, y) => -y }); }
  part(gMuz, { p: 'muz', c: [0, my], r: [L.mw, L.mh], n: 1300 + 1100 * area(L.mw, L.mh) * 6.7, col: C.m, h: 1, len: (.12 * L.ml + .17 * L.beard) * Math.max(.42, len), w: W * .9, z: .35, zs: .55, flow: (x, y) => { const s = x || .01; return [Math.sign(s) * (.45 + Math.abs(x) * 2.2), (y - ny - .02) * 3.2 - .55 - L.beard * .6]; }, sort: zb, lenF: (x, y) => .45 + .55 * Math.min(1, Math.hypot(x, y) * 1.4) });

  if (L.fringe) part(gFront, { p: 'fringe', bare: 1, c: [0, L.e[1] + .315], r: [Math.min(.5, L.hw * .72), .2], n: 2300 * L.fringe, col: mix(C.h, [1, .95, .85], .06), h: 1, len: (.32 + .36 * L.fringe) * Math.max(.75, Math.min(1.1, len)), z: .5, zs: .4, drop: 1, flow: (x, y) => [clamp(x * 6, -1, 1) * (.55 + Math.abs(x) * 1.3), .75 - Math.abs(x) * .7], sort: low, lenF: x => .72 + .3 * (1 - Math.abs(x)) });
  if (L.brow) for (const s of [-1, 1]) part(gFront, { p: 'brow', bare: 1, c: [s * L.e[0] * .9, L.e[1] + .165], r: [.125, .042], tilt: s * -.16, n: 560, col: mix(C.h, C.m, .4), h: 1, len: .125 * L.brow, z: .5, zs: .4, curl: .08, flow: (x, y, ux) => [s * (.8 + ux * s * .5), -.12 - .1 * ux * s], sort: low });
  for (const s of [-1, 1]) {
    if (E.t === 'drop') part(gFront, { p: 'ear', c: [s * (E.x + E.ry * .3 * Math.sin(E.tl)), E.y - E.ry * .82], r: [E.rx, E.ry], tilt: s * E.tl, n: 1700 * Math.max(.6, Math.sqrt(E.rx * E.ry / .1)), col: C.e, h: 1, len: E.l * Math.max(.7, Math.min(1.1, len < .5 ? 1 : len)), z: -.1, flow: (x, y, ux) => [s * .18 + ux * .5, -1], sort: low });
    if (E.t === 'fold' || (E.odd && s > 0)) { const o = E.odd ? { x: .47, y: .68, rx: .19, ry: .24, tl: .2, l: E.l } : E; // складене вушко: корінь угорі, кінчик донизу
      part(gFront, { p: 'ear', bare: 1, c: [s * o.x, o.y - o.ry * .42], r: [o.rx * 1.06, o.ry * 1.3], tilt: s * o.tl, n: 1500 * Math.sqrt(o.rx * o.ry / .05), col: C.e, h: 1, len: o.l, z: .1, curl: Math.min(L.curl, .3), flow: (x, y, ux) => [s * .12 - ux * .35, -1], sort: low, keep: (x, y) => Math.abs(x) < .1 + .58 * (y + 1), ao: (x, y) => clamp(.8 + (y - o.y + o.ry) * .5, .8, 1.08) }); }
  }
  if (L.bow) part(gFront, { p: 'palm', bare: 1, c: [0, .80], r: [.075, .06], n: 520, col: C.h, h: 1, len: .30, z: .5, zs: .3, curl: .05, flow: (x, y, ux) => [ux * 1.1, 1], sort: (x, y) => -y });

  N = groups.reduce((a, g) => a + g.items.length, 0);
  stat = new Float32Array(N * 12); dyn = new Float32Array(N * 2); vel = new Float32Array(N); mat = new Float32Array(N); isHead = new Uint8Array(N);
  let i = 0; for (const g of groups) { g.start = i; g.count = g.items.length; for (const it of g.items) { stat.set(it.d, i * 12); mat[i] = it.m; dyn[i * 2] = it.m; dyn[i * 2 + 1] = 1; isHead[i] = it.d[7]; i++; } g.items = null; }
  gl.bindVertexArray(null);
  gl.bindBuffer(gl.ARRAY_BUFFER, bStat); gl.bufferData(gl.ARRAY_BUFFER, stat, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, bDyn); gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
  for (const g of groups) { g.vao = gl.createVertexArray(); gl.bindVertexArray(g.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, bStrip); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, bStat); for (let k = 0; k < 3; k++) { gl.enableVertexAttribArray(k + 1); gl.vertexAttribPointer(k + 1, 4, gl.FLOAT, false, 48, g.start * 48 + k * 16); gl.vertexAttribDivisor(k + 1, 1); }
    gl.bindBuffer(gl.ARRAY_BUFFER, bDyn); gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 8, g.start * 8); gl.vertexAttribDivisor(4, 1); }
}

/* ---- стан ---- */
let W = 1, H = 1, dpr = 1, unit = 200, cx = 0, cy = 0, q = Math.min(devicePixelRatio || 1, 2);
let grow = still ? 1 : 0, done = false, joy = 0, knot = 0, prog01 = 0, blink = 0, nextBlink = 2, shakeT = 9, auto = null, cb = {};
const head = { x: 0, y: 0, r: 0, bob: 0, vr: 0 }, look = { x: 0, y: 0 }, tgt = { x: 0, y: 0 };
const fluff = [], fx = document.getElementById('fluff'), f2 = fx.getContext('2d'), brush = document.getElementById('brush');

function size() {
  const r = hero.getBoundingClientRect(), s = spot.getBoundingClientRect(); W = r.width; H = r.height; dpr = q;
  for (const c of [cv, fx]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
  unit = Math.min(s.width / 2.12, s.height / 2.9) * L.sz; cx = s.left - r.left + s.width / 2; cy = s.bottom - r.top - unit * 1.42;
}
const toDog = (x, y) => [(x - cx) / unit, (cy - y) / unit];
new ResizeObserver(size).observe(hero); new ResizeObserver(size).observe(spot);

function stroke(x0, y0, x1, y1, power = 1) { // у координатах собаки
  const dx = x1 - x0, dy = y1 - y0, sp = Math.hypot(dx, dy); if (sp < 1e-4) return 0;
  const R = .25, dirA = Math.atan2(dy, dx), steps = Math.min(8, Math.ceil(sp / .09)); let freed = 0;
  const c = Math.cos(-head.r), s = Math.sin(-head.r);
  for (let k = 1; k <= steps; k++) {
    const px = x0 + dx * k / steps, py = y0 + dy * k / steps, ox = px - head.x * .8, oy = py + .55 - head.bob, hx = ox * c - oy * s, hy = ox * s + oy * c - .55;
    for (let i = 0; i < N; i++) {
      const j = i * 12, X = isHead[i] ? hx : px, Y = isHead[i] ? hy : py, an = stat[j + 4] + dyn[i * 2], ca = Math.cos(an), sa = Math.sin(an), rx = X - stat[j], ry = Y - stat[j + 1], l = clamp(rx * ca + ry * sa, 0, stat[j + 3] * .9);
      const ex = rx - ca * l, ey = ry - sa * l, d = ex * ex + ey * ey;
      if (d > R * R) continue;
      const f = (1 - d / (R * R)) * power, was = dyn[i * 2 + 1], now = Math.max(0, was - f * Math.min(.5, sp / steps * 4.6)); dyn[i * 2 + 1] = now; freed += was - now;
      let da = dirA - an; da = ((da + Math.PI * 3) % (Math.PI * 2)) - Math.PI; vel[i] += clamp(da, -1.2, 1.2) * f * .9;
    }
  }
  return freed;
}
function puff(x, y, n, dx = 0, dy = 0) { if (still) return; const c = mix(hex(L.c.h), [1, 1, 1], .25).map(v => Math.round(v * 255)); for (let i = 0; i < n && fluff.length < 90; i++) fluff.push({ x: x + (Math.random() - .5) * unit * .2, y: y + (Math.random() - .5) * unit * .15, vx: dx * .15 + (Math.random() - .5) * 60, vy: dy * .1 - 30 - Math.random() * 60, a: Math.random() * 6, va: (Math.random() - .5) * 3, r: unit * (.022 + Math.random() * .04), t: 0, c, s: Math.random() * 9 }); }

/* ---- щітка ---- */
let drag = null, bAng = 0;
const showBrush = (x, y, ang) => { if (ang !== undefined) { let d = ang - bAng; d = ((d + Math.PI * 3) % (Math.PI * 2)) - Math.PI; bAng += d * .25; } brush.style.transform = `translate(${x}px,${y}px) rotate(${clamp(Math.sin(bAng) * .35, -.4, .4)}rad)`; brush.classList.add('on'); };
const onDog = (x, y) => { const [a, b] = toDog(x, y); return (a / .98) ** 2 + ((b - .3) / 1.0) ** 2 < 1 || (b < 0 && Math.abs(a) < .98); };
const at = e => { const r = hero.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
hero.addEventListener('pointerdown', e => { if (e.target.closest('a,button,select,label,input,.panel')) return; const [x, y] = at(e); if (!onDog(x, y)) return; auto = null; drag = { x, y, id: e.pointerId }; hero.classList.add('combing'); showBrush(x, y); if (e.pointerType === 'mouse') e.preventDefault(); });
addEventListener('pointermove', e => { const [x, y] = at(e); tgt.x = clamp((x - cx) / (unit * 2.2), -1, 1); tgt.y = clamp((cy - y) / (unit * 2), -1, 1);
  if (drag && e.pointerId === drag.id) { const a = toDog(drag.x, drag.y), b = toDog(x, y), f = stroke(...a, ...b); showBrush(x, y, Math.atan2(y - drag.y, x - drag.x)); if (f > 6 && Math.random() < .55) puff(x, y, 1, (x - drag.x) * 20, (y - drag.y) * 20); drag.x = x; drag.y = y; }
  else if (e.pointerType === 'mouse' && !auto) { const inside = !e.target.closest?.('a,button,select,label,.panel') && y > 0 && y < H && onDog(x, y); hero.classList.toggle('hover', inside); inside ? showBrush(x, y) : brush.classList.remove('on'); } }, { passive: true });
const up = () => { if (!drag) return; drag = null; hero.classList.remove('combing'); brush.classList.remove('on'); };
addEventListener('pointerup', up); addEventListener('pointercancel', up);
hero.addEventListener('touchstart', e => { const [x, y] = at(e.touches[0]); hero._c = !done && !e.target.closest('a,button,select,label,.panel') && onDog(x, y); }, { passive: true });
hero.addEventListener('touchmove', e => { if (hero._c && e.cancelable) e.preventDefault(); }, { passive: false });

/* ---- кадр ---- */
let last = 0, T = 0, slow = 0, frames = 0, visible = true;
new IntersectionObserver(e => visible = e[0].isIntersecting).observe(hero);
function quad(mode, box, on, extra) { gl.useProgram(PQ.p); gl.bindVertexArray(vq); const u = PQ.u; gl.uniform1i(u.uMode, mode); gl.uniform4f(u.uBox, ...box); gl.uniform1f(u.uOn, on); if (extra) extra(u); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
function frame(ms) {
  requestAnimationFrame(frame); const raw = (ms - last) / 1000; last = ms; if (!visible || document.hidden) return; const dt = Math.min(raw, .04);
  if (raw < .2 && ++frames > 40) { slow = slow * .95 + raw * .05; if (slow > .036 && q > .9) { q = Math.max(.9, q * .8); slow = 0; frames = 0; size(); } }
  draw(dt);
}
function draw(dt) {
  T += dt;
  grow += (1 - grow) * Math.min(1, dt * 5);
  if (auto) { auto.t += dt / auto.d; const k = Math.min(1, auto.t), [x, y] = auto.path(k); if (auto.p) { const f = stroke(auto.p[0], auto.p[1], x, y, auto.pow || 1); if (f > 6 && Math.random() < .4) puff(cx + x * unit, cy - y * unit, 1); showBrush(cx + x * unit, cy - y * unit, Math.atan2(auto.p[1] - y, x - auto.p[0])); } auto.p = [x, y]; if (k >= 1) { const n = auto.next; auto = null; brush.classList.remove('on'); n && n(); } }
  shakeT += dt; const sk = shakeT < 1.1 ? Math.sin(shakeT * 34) * Math.sin(shakeT / 1.1 * Math.PI) : 0;
  if (shakeT < 1.1) for (let i = 0; i < N; i++) if (isHead[i] || i % 2) { dyn[i * 2 + 1] = Math.min(1, dyn[i * 2 + 1] + dt * 1.5); vel[i] += (Math.random() - .5) * 3; }
  const pr = head.r; head.x += (tgt.x * .10 - head.x) * dt * 4; head.y += (tgt.y * .06 - head.y) * dt * 4;
  const tilt = (done ? Math.sin(T * .9) * .035 : 0) - tgt.x * .05; head.r += (tilt + sk * .24 - head.r) * Math.min(1, dt * (sk ? 40 : 5)); head.vr = clamp((head.r - pr) / Math.max(dt, .001) * .16, -1.4, 1.4);
  head.bob = still ? 0 : Math.sin(T * (joy > .5 ? 7.5 : 1.8)) * (joy > .5 ? .0075 : .007);
  look.x += (tgt.x - look.x) * dt * 9; look.y += (tgt.y - look.y) * dt * 9;
  nextBlink -= dt; if (nextBlink < 0) nextBlink = 2 + Math.random() * 3.5; blink = nextBlink < .16 ? Math.sin(nextBlink / .16 * Math.PI) : 0; if (sk) blink = 1;
  let sum = 0, cnt = 0; const kS = 1 - Math.exp(-dt * 7);
  for (let i = 0; i < N; i++) { const k = i * 2, tg = dyn[k + 1]; if (done && tg > 0 && shakeT > 1.2) dyn[k + 1] = Math.max(0, tg - dt * .8); vel[i] *= .80; dyn[k] += vel[i] * dt * 8; dyn[k] += (mat[i] * (Math.abs(mat[i]) > 1.2 ? tg * tg : tg) - dyn[k]) * kS * (.35 + tg * .4); if (isHead[i]) { sum += tg; cnt++; } }
  prog01 = 1 - sum / cnt; cb.progress && cb.progress(prog01, done);
  if (!done && prog01 > .74 && shakeT > 1.3) { done = true; auto = null; brush.classList.remove('on'); cb.done && cb.done(); }
  joy += ((done && !L.cat ? 1 : 0) - joy) * dt * 4; knot += ((done ? 1 : 0) - knot) * dt * 6;

  gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const view = [2 * unit / W, 2 * unit / H, 2 * cx / W - 1, 1 - 2 * cy / H], hd = [head.x, head.y, head.r, head.bob];
  gl.useProgram(PQ.p); { const u = PQ.u; gl.uniform4f(u.uView, ...view); gl.uniform4f(u.uHead, ...hd); gl.uniform2f(u.uLook, look.x, look.y); gl.uniform1f(u.uBlink, blink); gl.uniform1f(u.uJoy, joy * (.82 + .18 * Math.sin(T * 7.5))); gl.uniform1f(u.uMuz, L.muzS); gl.uniform1f(u.uCat, L.cat); gl.uniform4f(u.uEye, ...L.e); gl.uniform3f(u.uIris, ...L.iris); gl.uniform3f(u.uNc, ...L.nc); gl.uniform1f(u.uNw, L.nw); gl.uniform1f(u.uNy, L.ny); gl.uniform1f(u.uTeeth, L.teeth); gl.uniform1f(u.uPx, 1.5 / (unit * dpr)); gl.uniform1f(u.uKnot, knot); }
  gl.useProgram(PS.p); { const u = PS.u; gl.uniform4f(u.uView, ...view); gl.uniform4f(u.uHead, ...hd); gl.uniform1f(u.uTime, still ? 0 : T); gl.uniform1f(u.uGrow, grow); gl.uniform1f(u.uSway, head.vr); }
  gl.bindBuffer(gl.ARRAY_BUFFER, bDyn); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);
  groups.forEach((g, i) => {
    if (i === 4) quad(2, [0, L.ny - .32, .34, .34], 1);
    if (i === 5) quad(3, [0, 0, .8, .56], 1);
    for (const b of g.bases) quad(0, b.box.map((v, k) => k > 1 && b.tilt ? Math.max(b.box[2], b.box[3]) : v), b.on, u => { gl.uniform3f(u.uCol, ...b.col); gl.uniform1f(u.uTilt, 0); if (b.tilt) gl.uniform4f(u.uBox, b.box[0], b.box[1], b.box[2], b.box[3]); });
    gl.useProgram(PS.p); gl.bindVertexArray(g.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, SEG * 2 + 2, g.count);
    if (i === 0) quad(1, [0, -.98, .78, .5], 0);
    if (i === 5 && L.bow) quad(4, [0, .8, .26, .16], 1);
  });
  gl.bindVertexArray(null);

  f2.setTransform(dpr, 0, 0, dpr, 0, 0); f2.clearRect(0, 0, W, H); f2.lineWidth = 1.2;
  for (let i = fluff.length; i--;) { const p = fluff[i]; p.t += dt; p.vy += 90 * dt; p.vx *= 1 - dt * 1.4; p.vy *= 1 - dt * 1.6; p.x += (p.vx + Math.sin(p.t * 3 + p.s) * 24) * dt; p.y += p.vy * dt; p.a += p.va * dt; if (p.t > 3.4 || p.y > H + 20) { fluff.splice(i, 1); continue; }
    f2.strokeStyle = `rgba(${p.c},${clamp((3.4 - p.t) * .9) * .85})`; f2.beginPath(); for (let k = 0; k < 7; k++) { const a = p.a + k * .9 + p.s; f2.moveTo(p.x, p.y); f2.quadraticCurveTo(p.x + Math.cos(a) * p.r, p.y + Math.sin(a) * p.r, p.x + Math.cos(a + .9) * p.r * 1.5, p.y + Math.sin(a + .9) * p.r * 1.5); } f2.stroke(); }
}

const P = (...pts) => k => { const n = pts.length - 1, i = Math.min(n - 1, Math.floor(k * n)); let t = k * n - i; t = t * t * (3 - 2 * t); return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; };
Object.assign(api, {
  on: o => Object.assign(cb, o),
  set(name) { auto = null; build(looks[name] ? name : 'maltipooS'); size(); done = false; knot = 0; grow = still ? 1 : .15; if (L.len < .55) { shakeT = 1.2; } },
  comb() { if (done) return; if (still) { api.groom(); return; }
    auto = { t: 0, d: 3.4, pow: 2.6, path: P([-.05, .6], [-.8, .5], [-.1, .85], [.8, .5], [.05, .5], [.6, .2], [.8, -.35], [.1, 0], [.45, -.3], [-.1, .05], [-.5, -.3], [-.75, .3], [-.78, -.4], [0, .35], [-.5, .9], [.5, .9]), next: () => { for (let i = 0; i < N; i++) dyn[i * 2 + 1] *= .3; } }; },
  groom() { dyn.fill(0); vel.fill(0); }, density(d) { DENS = d; },
  looks: Object.keys(looks), canvas: cv,
  shake() { auto = null; done = false; if (still) { for (let i = 0; i < N; i++) dyn[i * 2 + 1] = 1; return; } shakeT = 0; for (let i = 0; i < 5; i++) puff(cx + (Math.random() - .5) * unit, cy - unit * .5, 4, (Math.random() - .5) * 900, -300); },
  peek() { if (still || done || drag) return; auto = { t: 0, d: 1.5, pow: 1.5, path: P([.02, .5], [.30, .34], [.72, .36]) }; },
  bench(n = 20) { const px = new Uint8Array(4), t = performance.now(); for (let i = 0; i < n; i++) draw(.016); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return (performance.now() - t) / n; },
  state: () => ({ prog01, done, N, q, slow, unit })
});
build('maltipooS'); size();
api.bench(3); { const ms = Math.min(api.bench(4), api.bench(4)); if (ms > 13) { DENS *= ms > 26 ? .5 : .7; q = Math.min(q, ms > 26 ? 1 : 1.5); build('maltipooS'); size(); } grow = still ? 1 : 0; T = 0; }
requestAnimationFrame(frame);
if (!still) setTimeout(() => prog01 < .1 && api.peek(), 1700);
})();
