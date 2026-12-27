// Сцена "Коло": програвач на столі, на платівці стоїть чашка. Усе намальовано шейдером, вигляд згори.
(function () {
  const FRAG = `
precision highp float;
uniform vec2 uRes, uCenter;
uniform float uR, uAng, uTime, uArm, uMix, uFrom, uTo, uRipple;

float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.03+7.1; a*=.5; } return s; }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float box(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)); }

const vec2 PIV = vec2(1.38,.72);
const float DECK = .2, REC = .24, CUP = .64, S = 1.22;

// x: висота, y: матеріал
vec2 H(vec2 p){
  vec2 o = vec2(0.);
  float d = box(p-vec2(.22,0.), vec2(1.42,1.16), .1);
  if (d < 0.) o = vec2(DECK - .05*pow(clamp(1.+d/.05,0.,1.),3.), 1.);
  float r = length(p);
  if (r < 1.05) o = vec2(DECK+.02, 6.);
  if (r < 1.) o = vec2(REC - .015*smoothstep(.985,1.,r), 2.);
  r /= S;
  if (r < .54) {
    float s = smoothstep(.25,.52,r);
    o = vec2(REC+.03+.075*s*s - .03*smoothstep(.522,.54,r), 3.);
  }
  vec2 q = rot(uAng)*p/S;
  // ручка
  float hd = abs(seg(q, vec2(.33,0.), vec2(.415,0.))-.075)-.023;
  if (hd < 0. && r > .30) { float k = hd/.023; o = vec2(CUP-.09-.10*smoothstep(.36,.5,r)+.03*sqrt(max(0.,1.-(k+1.)*(k+1.))), 4.); }
  if (r < .345) { float k=(r-.325)/.02; o = vec2(CUP - .02*k*k, 4.); }
  if (r < .305) o = vec2(CUP-.02-.075*smoothstep(.305,.283,r), 4.);
  if (r < .285) o = vec2(CUP-.09, 5.);
  // тонарм
  float a = uArm*.557;
  vec2 dir = vec2(-sin(a), -cos(a));
  vec2 n = p-PIV;
  float pr = length(n);
  if (pr < .17) o = vec2(DECK+.05-.02*smoothstep(.14,.17,pr), 6.);
  float arm = seg(p, PIV-dir*.2, PIV+dir*1.40);
  if (arm < .02) o = vec2(.40+sqrt(max(0.,.0004-arm*arm)), 6.);
  float cw = seg(p, PIV-dir*.2, PIV-dir*.32);
  if (cw < .065) o = vec2(.38+sqrt(max(0.,.0042-cw*cw)), 7.);
  float sh = seg(p, PIV+dir*1.33, PIV+dir*1.46);
  if (sh < .042) o = vec2(.40+.6*sqrt(max(0.,.0018-sh*sh)), 7.);
  // ручка гучності
  float kn = length(p-vec2(1.38,-.95));
  if (kn < .085) o = vec2(DECK+.08-.02*smoothstep(.065,.085,kn), 6.);
  return o;
}

// світло з арочного вікна
float win(vec2 p){
  vec2 u = rot(-.62)*(p-vec2(.15,.1));
  float hw = 1.35;
  float d = u.y < .75 ? abs(u.x)-hw : length(u-vec2(0.,.75))-hw;
  float soft = .07;
  float m = smoothstep(soft,-soft,d);
  float bars = 1.;
  bars *= smoothstep(.0,.06, abs(abs(u.x)-.45)-.03);
  float gy = abs(mod(u.y-.75+.45,.9)-.45);
  if (u.y < 1.1) bars *= smoothstep(.0,.06, gy-.03);
  return m*mix(.12,1.,bars);
}
vec3 cupCol(float i){ return i<.5?vec3(.018,.040,.075): i<2.5?vec3(.56,.022,.014):vec3(.76,.10,.025); }
vec3 sauCol(float i){ return i<1.5?vec3(.72,.30,.010):vec3(.014,.034,.085); }

vec3 drink(float id, vec2 q, float r){
  float f = fbm(q*9.+id*13.), g = noise(q*70.);
  float edge = smoothstep(.2,.285,r);
  if (id < .5) {
    vec3 c = mix(vec3(.25,.27,.035),vec3(.40,.40,.075),smoothstep(.3,.7,f));
    float b=0.; for(int i=0;i<2;i++){ vec2 u=q*(34.+float(i)*22.); vec2 k=floor(u);
      float d=length(fract(u)-.5-(hash(k)-.5)*.4); b=max(b,smoothstep(.36,.3,d)*smoothstep(.2,.3,d)*step(.62,hash(k+3.))*smoothstep(.1,.27,r)); }
    return mix(c,vec3(.55,.55,.17),b*.7)*mix(1.,.72,edge);
  }
  if (id < 1.5) {
    vec3 c = mix(vec3(.050,.016,.007),vec3(.12,.042,.018),smoothstep(.45,.75,f));
    vec2 o = q-vec2(-.035,.03); float R=length(o), a=atan(o.y,o.x);
    float w=.165+.004*sin(a*7.);
    float sl=smoothstep(w,w-.006,R);
    float cell=abs(fract(a/6.2832*10.+.03*sin(R*40.))-.5)*2.;
    float mem=smoothstep(.80,.97,cell+.18*smoothstep(.05,.0,R));
    vec3 pulp=mix(vec3(.50,.10,.008),vec3(.80,.25,.02),noise(vec2(a*16.,R*26.)));
    vec3 s=mix(pulp,vec3(.78,.42,.12),mem);
    s=mix(s,vec3(.80,.45,.15),smoothstep(.140,.146,R));
    s=mix(s,vec3(.55,.13,.008),smoothstep(.152,.157,R));
    s=mix(s,vec3(.75,.4,.12),smoothstep(.018,.010,R));
    return mix(c,s,sl*.95)*mix(1.,.65,edge);
  }
  if (id < 2.5) {
    vec3 c=mix(vec3(.62,.37,.19),vec3(.74,.50,.29),f);
    float a=atan(q.y,q.x);
    float sp=abs(fract(r*13.-a/6.2832+.15*noise(q*14.))-.5);
    float line=smoothstep(.17,.09,sp)*smoothstep(.02,.05,r)*smoothstep(.235,.205,r);
    c=mix(c,vec3(.42,.12,.018),line*.9);
    vec2 u=q*27.; vec2 k=floor(u); vec2 w=fract(u)-.5-(vec2(hash(k),hash(k+9.))-.5)*.5;
    float cr=smoothstep(.27,.2,length(w*rot(hash(k)*6.)*vec2(1.,1.5)))*step(.80,hash(k+5.))*smoothstep(.17,.1,r);
    return mix(c,vec3(.60,.30,.09),cr)*mix(1.,.8,edge);
  }
  vec2 u=q+.03*vec2(noise(q*8.),noise(q*8.+4.));
  float sw=smoothstep(.35,.62,fbm(u*vec2(6.,11.)+2.));
  vec3 c=mix(vec3(.70,.30,.075),vec3(.88,.70,.48),sw*smoothstep(.26,.2,r));
  float dust=smoothstep(.62,.9,g)*smoothstep(.13,.02,length(q-vec2(.02,.03)));
  c=mix(c,vec3(.30,.085,.015),dust*.9);
  for(int i=0;i<11;i++){ float fi=float(i); float a=2.2+fi*.23+.3*hash(vec2(fi,2.)); float R=.10+.12*hash(vec2(fi,7.));
    vec2 s=rot(hash(vec2(fi,4.))*6.28)*(q-vec2(cos(a),sin(a))*R);
    float e=length(s*vec2(1.,1.85+1.2*s.x/.03*.3));
    c*=1.-.35*smoothstep(.040,.024,length(s*vec2(1.,1.6)+vec2(.004)));
    c=mix(c,mix(vec3(.10,.115,.025),vec3(.24,.24,.07),smoothstep(.02,.0,abs(s.y)*2.)),smoothstep(.029,.025,e)); }
  return c*mix(1.,.8,edge);
}

vec3 wood(vec2 p){
  vec2 u=rot(.32)*p; float pl=floor(u.y/.62); vec2 w=vec2(u.x*.55+hash(vec2(pl,1.))*20.,u.y);
  float g=fbm(vec2(w.x*1.2,w.y*13.+1.6*fbm(w*vec2(.9,2.2))+pl*3.));
  float fine=noise(vec2(w.x*5.,w.y*130.));
  vec3 c=mix(vec3(.085,.030,.012),vec3(.25,.105,.042),smoothstep(.25,.75,g));
  c*=.82+.3*fine; c*=.85+.3*hash(vec2(pl,5.));
  float gap=abs(fract(u.y/.62)-.5); return c*mix(.25,1.,smoothstep(.5,.488,gap));
}

float env(vec3 d){ // відблиск вікна на глазурі
  vec2 u=d.xy/max(d.z,.15)-vec2(-.75,.70); u=rot(.7)*u;
  float w=smoothstep(.36,.30,abs(u.x))*smoothstep(.55,.48,abs(u.y));
  w*=smoothstep(.02,.05,abs(u.x))*smoothstep(.02,.05,abs(abs(u.y)-.18)); return w;
}

void main(){
  vec2 p=(gl_FragCoord.xy-uCenter)/uR;
  vec3 L=normalize(vec3(-.52,.50,.72));
  vec2 lp=L.xy/L.z;
  vec2 h=H(p); float id=h.y; float r=length(p), rc=r/S; vec2 q=rot(uAng)*p, qc=q/S;
  float e=max(.0045,1.1/uR);
  vec3 n=normalize(vec3(H(p-vec2(e,0.)).x-H(p+vec2(e,0.)).x, H(p-vec2(0.,e)).x-H(p+vec2(0.,e)).x, 2.*e*1.3));
  float sh=0.;
  for(int i=1;i<=16;i++){ float dz=.004+pow(float(i)/16.,1.5)*.55; float k=H(p+lp*dz).x-(h.x+dz); sh=max(sh,smoothstep(0.,.02+dz*.12,k)); }
  float lit=(1.-sh)*win(p-lp*h.x);
  // м'яке затінення навколо предметів
  float ao=1.;
  ao*=mix(.45,1.,smoothstep(-.02,.28,box(p-vec2(.24,-.04),vec2(1.42,1.16),.1))*step(id,.5)+step(.5,id));
  if(id>1.5&&id<2.5) ao*=mix(.45,1.,smoothstep(.62,.84,r));
  if(id>2.5&&id<3.5) ao*=mix(.35,1.,smoothstep(.33,.47,rc));
  if(id>4.5) ao*=mix(1.,.7,smoothstep(.22,.285,rc));

  vec3 alb=vec3(.1); float gloss=0., f0=.04;
  float m=smoothstep(-.03,.03,uMix*.76-r);
  if(id<.5){ alb=wood(p); gloss=.12; }
  else if(id<1.5){ alb=vec3(.010,.095,.082)*(.92+.16*noise(p*vec2(3.,260.))); gloss=.25; }
  else if(id<2.5){ alb=vec3(.008); }
  else if(id<3.5){ alb=mix(sauCol(uFrom),sauCol(uTo),m); gloss=1.; }
  else if(id<4.5){ alb=mix(cupCol(uFrom),cupCol(uTo),m); if(rc<.318) alb=mix(alb,vec3(.80,.74,.64),smoothstep(.318,.312,rc)); gloss=1.; }
  else if(id<5.5){
    alb=mix(drink(uFrom,qc,rc),drink(uTo,qc,rc),m); gloss=.30;
    float w=cos(r*70.-uTime*9.)*uRipple*.12; n=normalize(vec3((r>.001?p/r:vec2(0.))*w,1.));
  }
  else if(id<6.5){ alb=vec3(.42,.40,.37); gloss=.8; f0=.5; }
  else { alb=vec3(.03); gloss=.6; }

  float dif=max(dot(n,L),0.);
  vec3 sun=vec3(1.95,1.42,.94), sky=vec3(.17,.20,.28);
  vec3 c=alb*(sun*dif*lit+sky*ao*(.6+.4*n.y+.35));
  vec3 rd=reflect(vec3(0.,0.,-1.),n);
  float fr=f0+(1.-f0)*pow(1.-max(n.z,0.),5.);
  c+=gloss*(fr*1.6+.03)*env(rd)*vec3(4.,3.3,2.6)*mix(.35,1.,1.-sh);
  c+=gloss*fr*vec3(.10,.12,.17)*ao;
  vec3 hv=normalize(L+vec3(0.,0.,1.));
  c+=gloss*f0*8.*pow(max(dot(n,hv),0.),90.)*lit*sun*.5;
  if(id>1.5&&id<2.5){
    vec2 d=p/r; float ring=hash(vec2(floor(r*230.),1.)); float gap=0.;
    gap=max(smoothstep(.006,.002,abs(r-.70)),smoothstep(.006,.002,abs(r-.84))); gap=max(gap,smoothstep(.955,.96,r));
    float wob=.02*sin(atan(q.y,q.x)*2.+ring*.6);
    float w1=pow(abs(dot(d,normalize(L.xy+wob))),38.), w2=pow(abs(dot(d,normalize(vec2(.8,.35)))),120.);
    c+=vec3(1.,.80,.58)*w1*(.10+.26*ring)*(.25+.75*lit)*(1.-gap*.7);
    c+=vec3(.35,.5,.8)*w2*(.03+.09*ring); c+=vec3(.03,.028,.03)*gap; c*=ao;
  }
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));
  c+=(hash(gl_FragCoord.xy+fract(uTime)*10.)-.5)*.022;
  gl_FragColor=vec4(c,1.);
}`;

  window.KoloScene = function (canvas, layout) {
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const U = {};
    function init() {
      const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const pr = gl.createProgram();
      gl.attachShader(pr, mk(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
      gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(pr); gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      ['uRes', 'uCenter', 'uR', 'uAng', 'uTime', 'uArm', 'uMix', 'uFrom', 'uTo', 'uRipple'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
    }
    init();
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = { ang: -.7, vel: 0, arm: 0, playing: false, from: 0, to: 0, mix: 1, ripple: 0, held: false };
    let q = 1, last = 0, time = 0, visible = true, lost = false, slow = 0, dirty = true, box = null;
    function measure() {
      const w = canvas.clientWidth, h = canvas.clientHeight; box = layout(w, h); box.w = w; box.h = h;
      const d = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2) * q;
      canvas.width = Math.max(1, Math.round(w * d)); canvas.height = Math.max(1, Math.round(h * d)); box.d = d; dirty = true;
    }
    function frame(t) {
      requestAnimationFrame(frame);
      const raw = t - last; if (raw < 15) return; last = t;
      if (!visible || lost || document.hidden) return;
      const dt = Math.min(raw, 60) / 1000;
      // повільний пристрій: зменшуємо роздільність, а не плавність
      if (raw < 400) { slow = slow * .92 + raw * .08; if (slow > 40 && q > .45 && time > .8) { q *= .8; slow = 16; measure(); } }
      const target = calm ? 0 : s.playing ? -.75 : -.07;
      if (!s.held) { s.vel += (target - s.vel) * Math.min(1, dt * 1.8); s.ang += s.vel * dt; }
      const armT = s.playing ? 1 : 0; s.arm += (armT - s.arm) * Math.min(1, dt * 2.4);
      if (s.mix < 1) s.mix = calm ? 1 : Math.min(1, s.mix + dt * 1.7);
      s.ripple *= Math.exp(-dt * 1.7);
      const busy = s.mix < 1 || s.held || Math.abs(armT - s.arm) > .002;
      if (calm && !busy && !dirty) return;
      dirty = false; if (!calm) time += dt;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform2f(U.uCenter, box.x * box.d, canvas.height - box.y * box.d);
      gl.uniform1f(U.uR, box.r * box.d); gl.uniform1f(U.uAng, s.ang); gl.uniform1f(U.uTime, time);
      gl.uniform1f(U.uArm, s.arm); const m = s.mix; gl.uniform1f(U.uMix, m * m * (3 - 2 * m));
      gl.uniform1f(U.uFrom, s.from); gl.uniform1f(U.uTo, s.to); gl.uniform1f(U.uRipple, s.ripple);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { init(); lost = false; dirty = true; });
    new ResizeObserver(measure).observe(canvas);
    new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(canvas);
    measure(); requestAnimationFrame(frame);
    return {
      state: s,
      get box() { return box; },
      get quality() { return q; },
      show(i) { if (i === s.to) return; s.from = s.to; s.to = i; s.mix = 0; s.ripple = 1; },
      play(v) { s.playing = v; }
    };
  };
})();
