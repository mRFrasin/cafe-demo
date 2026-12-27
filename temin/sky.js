// Небо над хатинами: справжні зорі, Місяць і планети на потрібну мить.
// Координати горизонту: x на північ, y на захід, z у зеніт (як у Astronomy Engine).
(function () {
  const A = window.Astronomy, D = Math.PI / 180, TAU = Math.PI * 2;
  const LAT = 48.07, LON = 24.8;
  const obs = new A.Observer(LAT, LON, 1100);

  const raw = atob(SKY.stars), bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const q = new Int16Array(bytes.buffer), N = q.length / 4;
  const vec = (ra, dec) => [Math.cos(dec * D) * Math.cos(ra * D), Math.cos(dec * D) * Math.sin(ra * D), Math.sin(dec * D)];
  const starData = new Float32Array(N * 5);
  let nTrail = 0;
  for (let i = 0; i < N; i++) {
    starData.set(vec(q[i * 4] / 180, q[i * 4 + 1] / 300), i * 5);
    starData[i * 5 + 3] = q[i * 4 + 2] / 100;
    starData[i * 5 + 4] = q[i * 4 + 3] / 100;
    if (q[i * 4 + 2] < 480) nTrail = i + 1;
  }
  const lineArr = [], cons = [];
  SKY.lines.forEach(([id, ls], ci) => {
    const c = [0, 0, 0]; let n = 0;
    ls.forEach(l => {
      for (let i = 0; i < l.length; i++) {
        const v = vec(l[i][0], l[i][1]);
        c[0] += v[0]; c[1] += v[1]; c[2] += v[2]; n++;
        if (i) lineArr.push(...vec(l[i - 1][0], l[i - 1][1]), ci, ...v, ci);
      }
    });
    const m = Math.hypot(...c) || 1;
    cons.push({ id, v: c.map(x => x / m) });
  });
  const lineData = new Float32Array(lineArr);

  const HEAD = `#version 300 es
precision highp float;
const float TAU=6.28318530718;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float n1(float x,float P,float s){x*=P;float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(mod(i,P)+s),h1(mod(i+1.,P)+s),f);}
float ridge(float a,int L){
  if(L==0)return 3.2+6.0*n1(a,9.,3.)+2.0*n1(a,31.,9.)+.7*n1(a,97.,5.);
  if(L==1)return 2.0+4.2*n1(a,13.,21.)+1.1*n1(a,47.,2.)+.35*n1(a,151.,8.);
  if(L==2)return .6+2.9*n1(a,17.,44.)+.7*n1(a,61.,12.);
  return .12+.95*n1(a,11.,70.);
}
`;
  const VIEW = `
uniform vec3 uR,uU,uF;uniform float uK,uAsp;uniform vec2 uC;
vec4 proj(vec3 w){vec3 v=vec3(dot(w,uR),dot(w,uU),dot(w,uF));if(v.z<-.6)return vec4(9.,9.,0.,1.);vec2 p=v.xy/(1.+v.z)*uK;return vec4(p.x/uAsp+uC.x,p.y+uC.y,0.,1.);}
uniform mat3 uSky;uniform vec3 uPole;
vec3 spin(vec3 v,float a){float c=cos(a),s=sin(a);return v*c+cross(uPole,v)*s+uPole*dot(uPole,v)*(1.-c);}
float over(vec3 w){float al=asin(clamp(w.z,-1.,1.))/TAU*360.;float a=fract(atan(-w.y,w.x)/TAU+1.);
  float g=max(max(ridge(a,0),ridge(a,1)),ridge(a,2));return smoothstep(-.05,.25,al-g)*smoothstep(0.,11.,al+2.);}
`;
  const STAR_V = HEAD + VIEW + `
layout(location=0)in vec3 p;layout(location=1)in vec2 m;
uniform float uLim,uPx,uTime,uTw;out vec3 c;out float a;out float big;
vec3 tint(float b){return b<.4?mix(vec3(.70,.81,1.),vec3(1.,.985,.96),clamp((b+.2)/.6,0.,1.)):mix(vec3(1.,.985,.96),vec3(1.,.76,.52),clamp((b-.4)/1.2,0.,1.));}
void main(){vec3 w=uSky*p;gl_Position=proj(w);
 float k=max(0.,6.2-m.x);float s=1.75+pow(k,1.42)*.47;
 float vis=smoothstep(uLim+.5,uLim-1.6,m.x);
 float tw=1.+uTw*.22*sin(uTime*(1.3+fract(p.x*91.)*2.6)+p.y*400.);
 a=over(w)*vis*clamp(.46+k*.22,0.,1.)*tw;big=smoothstep(3.5,7.,s);
 gl_PointSize=s*uPx*(1.+big*1.3);c=tint(m.y);if(a<.004)gl_Position=vec4(9.,9.,0.,1.);}`;
  const STAR_F = `#version 300 es
precision highp float;in vec3 c;in float a;in float big;out vec4 o;
void main(){float r=length(gl_PointCoord-.5)*2.;float core=smoothstep(mix(1.,.42,big),mix(.25,.12,big),r);float gl=big*.34*pow(max(0.,1.-r),2.6);
 float v=(core+gl)*a;o=vec4(mix(c,vec3(1.),core*.45)*v,0.);}`;
  const TR_V = HEAD + VIEW + `
layout(location=0)in vec3 p;layout(location=1)in vec2 m;uniform float uLen,uLim;uniform float uSeg;out vec4 c;
void main(){float t=float(gl_VertexID)/uSeg;vec3 w=spin(uSky*p,uLen*t);gl_Position=proj(w);
 vec3 col=m.y<.4?vec3(.72,.83,1.):mix(vec3(1.,.95,.86),vec3(1.,.74,.48),clamp((m.y-.5)/1.,0.,1.));
 float a=over(w)*smoothstep(uLim+.4,uLim-2.,m.x)*clamp((5.6-m.x)*.19,.05,.85)*(1.-t*.72);c=vec4(col*a,0.);}`;
  const COL_F = `#version 300 es
precision highp float;in vec4 c;out vec4 o;void main(){o=c;}`;
  const LN_V = HEAD + VIEW + `
layout(location=0)in vec3 p;layout(location=1)in float id;uniform float uHi,uA,uHiA;out vec4 c;
void main(){vec3 w=uSky*p;gl_Position=proj(w);float hi=abs(id-uHi)<.5?uHiA:0.;float a=over(w)*max(uA,hi);c=vec4(vec3(.80,.89,.93)*a,0.);}`;
  const BG_V = `#version 300 es
in vec2 p;out vec2 n;void main(){n=p;gl_Position=vec4(p,0.,1.);}`;
  const BG_F = HEAD + `
in vec2 n;out vec4 o;uniform vec2 uC;uniform vec3 uLamps;uniform vec3 uR,uU,uF;uniform float uK,uAsp,uDark,uMoonL,uTree;
uniform vec3 cZ,cH,cS,uSun,uMoon;uniform mat3 uGal;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float trees(float a,float P,float s){float x=a*P,i=floor(x),m=0.;for(int k=-1;k<=1;k++){float c=i+float(k);float id=mod(c,P);float cx=c+.5+(h1(id+s)-.5)*.6;float h=.35+1.05*h1(id*1.7+s+3.);
 float d=abs(x-cx);float e=1.-d/(.62*(.6+.5*h));e+=.07*sin(d*60.);m=max(m,h*e);}return max(m,0.);}
void main(){vec2 s=(n-uC)*vec2(uAsp,1.)/uK;float r2=dot(s,s);vec3 v=vec3(2.*s,1.-r2)/(1.+r2);vec3 w=v.x*uR+v.y*uU+v.z*uF;
 float al=asin(clamp(w.z,-1.,1.))/TAU*360.;float a=fract(atan(-w.y,w.x)/TAU+1.);
 float up=max(al,0.);float hz=exp(-up/17.);
 vec2 sh=normalize(uSun.xy+1e-5),wh=normalize(w.xy+1e-5);float side=pow(max(0.,dot(sh,wh)*.5+.5),2.6);
 vec3 hor=mix(cH,cS,side);vec3 col=mix(cZ,hor,hz);
 float md=max(0.,dot(w,uMoon));col+=uMoonL*(vec3(.045,.066,.085)*(.5+.6*hz)+vec3(.30,.33,.34)*pow(md,260.)*.55+vec3(.10,.12,.14)*pow(md,18.));
 if(uDark>.01){vec3 g=uGal*w;float b=asin(clamp(g.z,-1.,1.));float l=atan(g.y,g.x);
  float cen=.30+.70*pow(.5+.5*cos(l),2.);float wd=.13+.10*pow(.5+.5*cos(l),4.);
  if(abs(b)<.7){vec2 u=vec2(cos(l),sin(l))*2.6+vec2(b*5.,b*3.);float f=fbm(u*1.7+3.);float f2=fbm(u*4.3+vec2(b*9.,11.));
   float band=exp(-b*b/(wd*wd));float rift=smoothstep(.10,.0,abs(b-.02-(f-.5)*.13))*smoothstep(.35,.62,f2+.12)*cen;
   float mw=band*cen*(.35+1.15*f*f2*2.)*(1.-.72*rift);col+=uDark*mw*mix(vec3(.21,.26,.31),vec3(.36,.32,.27),cen*band)*smoothstep(0.,16.,al);}}
 vec3 ink=cZ*.42+vec3(.004,.008,.012);
 vec3 lift=uMoonL*vec3(.018,.028,.036);
 float px=fwidth(al)*.75;
 for(int i=0;i<3;i++){float h=ridge(a,i);float k=float(i);vec3 c=mix(hor*.62,ink,.40+.27*k)+lift*(1.2-k*.3);
  c=mix(c,hor*.72,.42*exp(-max(0.,al+1.5)*.42)*(1.-k*.2));col=mix(col,c,smoothstep(px,-px,al-h));}
 float nr=ridge(a,3);float t=nr;
 if(uTree>.5){float da=a*360.;if(da>180.)da-=360.;t+=trees(a,560.,1.)*2.1*smoothstep(.22,.6,n1(a,37.,33.))*smoothstep(13.,19.,abs(da+3.)-5.)+.1;}
 vec3 nc=ink*.8+lift*.35;col=mix(col,nc,smoothstep(px,-px,al-t));
 if(uSun.z>-.05){float sd=dot(w,uSun);float sk=smoothstep(-.03,.02,uSun.z);float sky=smoothstep(-px,px,al-max(t,max(ridge(a,0),max(ridge(a,1),ridge(a,2)))));col+=sky*sk*(vec3(1.,.72,.42)*smoothstep(.99955,.99972,sd)+vec3(.55,.30,.13)*pow(max(sd,0.),90.));}
 if(uTree>.5&&al>-1.&&al<17.)for(int i=0;i<3;i++){float ca=i==0?-15.5:i==1?-1.6:9.6;float sc=1.32;vec3 bd=vec3(cos(ca/360.*TAU),-sin(ca/360.*TAU),0.);float bz=dot(bd,uF);if(bz<.2)continue;
  vec2 bs=vec2(dot(bd,uR),dot(bd,uU))/(1.+bz);vec2 q=(s-bs)*(1.+bz)*360./TAU/sc;if(abs(q.x)>12.||q.y>12.)continue;float e=px/sc*1.1,L=uLamps[i];
  float body,win,bar;
  if(i==0){body=max(abs(q.x)-3.9,max(q.y-2.75-q.x*.10,-q.y-.2));body=min(body,max(abs(q.x)-4.5,abs(q.y-2.9-q.x*.10)-.14));win=max(abs(q.x)-3.35,abs(q.y-1.5)-.78);bar=abs(fract(q.x/1.675+.5)-.5)*1.675;}
  else if(i==1){float k=5.6-abs(q.x)*2.05;body=max((q.y-k)/2.28,-q.y-.2);win=max((q.y-k+1.25)/2.28,.35-q.y);bar=min(abs(q.x),abs(q.y-1.9));}
  else{float k=3.9-abs(q.x)*.85;body=max(abs(q.x)-1.85,max((q.y-k)/1.31,-q.y-.2));win=length(q-vec2(0.,1.75))-1.0;bar=min(abs(q.x),abs(q.y-1.75));}
  float glow=L*exp(-max(win,0.)*1.05);vec3 wood=ink*.55+lift*.4+vec3(.115,.062,.028)*glow*(.65+.35*step(.18,fract(q.y*2.4)));
  col+=L*vec3(.62,.33,.12)*.20*exp(-dot(q-vec2(0.,1.5),q-vec2(0.,1.5))*.055);
  col=mix(col,wood,smoothstep(e,-e,body));
  vec3 lit=mix(vec3(1.,.80,.47),vec3(.90,.47,.17),clamp(length(q-vec2(0.,.9))*.23,0.,1.));
  col=mix(col,mix(ink*.7,lit,L),smoothstep(e,-e,win)*mix(.25,1.,smoothstep(.035,.035+e,bar)));}
 if(uTree>.5&&al<5.&&al>-1.){float ca=-8.2;vec3 bd=vec3(cos(ca/360.*TAU),-sin(ca/360.*TAU),0.);float bz=dot(bd,uF);if(bz>.2){vec2 bs=vec2(dot(bd,uR),dot(bd,uU))/(1.+bz);vec2 q=(s-bs)*(1.+bz)*360./TAU;
  float leg=max(abs(abs(q.x)-.10)-.075,abs(q.y-.45)-.45);float tor=max(abs(q.x)-.21+q.y*.02,abs(q.y-1.15)-.38);float hd=length(q-vec2(.05,1.77))-.17;float fig=min(leg,min(tor,hd));
  col=mix(col,ink*.18,smoothstep(px,-px,fig));}}
 col+=(h2(gl_FragCoord.xy*.71)-.5)/210.;if(al<-.02)col=mix(hor*.5,ink,.5);o=vec4(col,1.);}`;
  const CP_F = `#version 300 es
precision highp float;in vec2 n;out vec4 o;uniform sampler2D t;void main(){o=vec4(texture(t,n*.5+.5).rgb,1.);}`;
  const FN_F = HEAD + `
in vec2 n;out vec4 o;uniform sampler2D t;uniform vec3 uR,uU,uF;uniform float uK,uAsp,uTime,uRoom,uPx,uWarm;uniform vec2 uC;uniform vec4 uRip[8];uniform vec4 uWin;uniform float uRad;uniform vec3 cH;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
vec2 uvOf(vec3 w){vec3 v=vec3(dot(w,uR),dot(w,uU),dot(w,uF));vec2 p=v.xy/(1.+max(v.z,-.5))*uK;return (vec2(p.x/uAsp,p.y)+uC)*.5+.5;}
vec3 world(vec2 q){vec2 s=(q-uC)*vec2(uAsp,1.)/uK;float r2=dot(s,s);vec3 v=vec3(2.*s,1.-r2)/(1.+r2);return v.x*uR+v.y*uU+v.z*uF;}
vec3 look(vec2 q){vec3 w=world(q);if(w.z>-.0008)return texture(t,q*.5+.5).rgb;
 float d=1./max(-w.z,.004);vec2 p=w.xy*d;float am=.0048/(1.+d*.03);vec2 g=vec2(0.);
 for(int i=0;i<5;i++){float a=float(i)*2.4+.5;vec2 k=vec2(cos(a),sin(a));float f=1.5+float(i)*1.35;g+=k*cos(dot(p,k)*f+uTime*(.55+.28*float(i))+vn(p*.6+float(i)*7.)*1.6)*am;}
 for(int i=0;i<8;i++){float age=uTime-uRip[i].z;if(age<0.||age>3.6)continue;vec2 e=p-uRip[i].xy;float sc=uRip[i].w;float l=length(e)/sc;float x=l-age*.62;g+=e/(l*sc+.001)*sin(x*21.)*exp(-x*x*26.)*exp(-age*1.05)*.075;}
 vec3 nn=normalize(vec3(g,1.));vec3 r=reflect(w,nn);r.z=abs(r.z)+.0005;
 vec3 r2=normalize(r+vec3(0.,0.,.010)),r3=normalize(r+vec3(0.,0.,.022));
 vec3 c=texture(t,uvOf(r)).rgb*.62+texture(t,uvOf(r2)).rgb*.24+texture(t,uvOf(r3)).rgb*.14;
 float fr=mix(.50,.90,pow(1.-min(-w.z,1.),4.));c=c*fr*vec3(.88,.97,1.04);c+=cH*.16*exp(w.z*34.);return c;}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec3 c;if(uRoom<.001){c=look(n);}else{
  vec2 q=n*vec2(uAsp,1.)-uWin.xy;float d=box(q,uWin.zw,uRad);float e=uPx*1.2;c=d<e?look(n):vec3(0.);
  if(d>-.12){
   float eps=.004;vec2 gr=normalize(vec2(box(q+vec2(eps,0.),uWin.zw,uRad)-d,box(q+vec2(0.,eps),uWin.zw,uRad)-d)+1e-6);
   vec2 p=n*vec2(uAsp,1.);float id=floor(p.y*5.2);float by=fract(p.y*5.2);float gn=vn(vec2(p.x*2.2+id*13.,p.y*70.))*.6+vn(vec2(p.x*7.+id*5.,p.y*210.))*.4;
   vec3 wood=mix(vec3(.225,.130,.074),vec3(.33,.195,.11),gn)*(.80+.34*h1(id+3.));wood*=mix(.35,1.,smoothstep(0.,.05,by)*smoothstep(1.,.965,by));
   float lamp=exp(-length((p-vec2(uAsp*.55,-1.15))*vec2(.5,.7))*.95);vec3 wall=wood*(.13+uWarm*2.*lamp)*vec3(1.,.90,.80);wall+=cH*.10*exp(-max(d,0.)*4.5)*(.4+gn);wall*=1.-.45*exp(-max(d-.075,0.)*22.);
   vec3 trim=vec3(.40,.25,.145)*(.24+uWarm*1.05*lamp)*(.8+.35*vn(p*vec2(9.,60.)));trim*=.72+.45*dot(gr,vec2(.5,-.55));trim+=cH*.13;
   vec3 rev=vec3(.24,.15,.09)*(.30+.55*max(0.,dot(-gr,vec2(.2,.9))))+cH*.18;
   vec3 rm=mix(wall,trim,smoothstep(e,-e,d-.075));rm=mix(rm,rev,smoothstep(e,-e,d-.028));
   c=mix(c,rm,smoothstep(-e,e,d));c*=1.-.35*smoothstep(-.10,0.,d)*smoothstep(e,-e,d);}
 }
 c+=(h2(gl_FragCoord.xy*.71+fract(uTime))-.5)/170.;o=vec4(c,1.);}`;
  const MT_V = `#version 300 es
uniform vec2 a,b,w;out vec2 u;void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vec2 d=normalize((b-a)/w);u=vec2(c.x,c.y*2.-1.);gl_Position=vec4(mix(a,b,c.x)+vec2(-d.y,d.x)*u.y*w*2.6,0.,1.);}`;
  const MT_F = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform float k;void main(){float v=pow(u.x,2.2)*exp(-u.y*u.y*5.)*k;o=vec4(vec3(.93,.97,1.)*v,0.);}`;
  const MN_V = `#version 300 es
in vec2 p;out vec2 u;uniform vec2 uC,uS;void main(){u=p;gl_Position=vec4(uC+p*uS,0.,1.);}`;
  const MN_F = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform vec3 uL;uniform float uA,uE;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float r=length(u);if(r>1.)discard;vec3 nn=vec3(u,sqrt(max(0.,1.-r*r)));float l=smoothstep(-.03,.16,dot(nn,uL));
 float m=vn(u*2.3+4.)*.6+vn(u*5.+9.)*.4;float tex=mix(.70,1.,smoothstep(.32,.62,m));float ed=smoothstep(1.,.94,r)*uA;
 vec3 c=vec3(1.,.965,.89)*tex*l+uE*(1.-l);o=vec4(c*ed,ed*max(l,.0));}`;

  function prog(gl, vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => {
      const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o));
      gl.attachShader(p, o);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    return { p, u };
  }

  const hex = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16) / 255);
  const KEYS = [[-18, '#071422', '#17303f', '#19323f'], [-12, '#0a1a2b', '#1f3b4c', '#2e4b58'], [-6, '#142b42', '#36546a', '#b07a5c'],
    [-1, '#33566f', '#7d97a1', '#e3a176'], [5, '#86a9b8', '#cfdcda', '#f3d6b2']].map(k => [k[0], hex(k[1]), hex(k[2]), hex(k[3])]);
  function palette(alt) {
    if (alt <= KEYS[0][0]) return KEYS[0].slice(1);
    for (let i = 1; i < KEYS.length; i++) if (alt <= KEYS[i][0]) {
      const f = (alt - KEYS[i - 1][0]) / (KEYS[i][0] - KEYS[i - 1][0]);
      return [1, 2, 3].map(c => KEYS[i][c].map((v, j) => KEYS[i - 1][c][j] + (v - KEYS[i - 1][c][j]) * f));
    }
    return KEYS[KEYS.length - 1].slice(1);
  }

  const mv = (r, v) => [0, 1, 2].map(i => r[0][i] * v[0] + r[1][i] * v[1] + r[2][i] * v[2]);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const dir = (az, alt) => [Math.cos(alt * D) * Math.cos(az * D), -Math.cos(alt * D) * Math.sin(az * D), Math.sin(alt * D)];
  const BODIES = ['Venus', 'Jupiter', 'Saturn', 'Mars'];

  // Усе, що залежить лише від миті
  function moment(ms) {
    const t = A.MakeTime(new Date(ms)), R = A.Rotation_EQJ_HOR(t, obs).rot;
    const at = b => { const e = A.Equator(b, t, obs, true, true), h = A.Horizon(t, obs, e.ra, e.dec, 'normal'); return { az: h.azimuth, alt: h.altitude, v: dir(h.azimuth, h.altitude) }; };
    const sun = at('Sun'), moon = at('Moon'), il = A.Illumination('Moon', t);
    moon.frac = il.phase_fraction; moon.pa = il.phase_angle;
    const G = A.Rotation_EQJ_GAL().rot; // горизонт -> J2000 -> галактика
    const gal = [0, 1, 2].map(c => { const e = [0, 1, 2].map(i => R[i][c]); return mv(G, e); });
    const moonL = Math.max(0, Math.min(1, (moon.alt + 2) / 14)) * Math.pow(moon.frac, 1.5);
    const twi = Math.max(0, Math.min(1, (sun.alt + 18) / 16));
    return { ms, R, sun, moon, gal, moonL, twi, lim: 5.9 - moonL * 1.9 - Math.pow(twi, 1.3) * 8, pal: palette(sun.alt),
      planets: BODIES.map(b => Object.assign(at(b), { id: b, mag: A.Illumination(b, t).mag })) };
  }

  function turned(m, ang) {
    const c = Math.cos(ang), s = Math.sin(ang), x = Math.cos(LAT * D), z = Math.sin(LAT * D);
    const rot = v => { const d = (v[0] * x + v[2] * z) * (1 - c); return [v[0] * c - z * v[1] * s + x * d, v[1] * c + (z * v[0] - x * v[2]) * s, v[2] * c + x * v[1] * s + z * d]; };
    const back = v => { const d = (v[0] * x + v[2] * z) * (1 - c); return [v[0] * c + z * v[1] * s + x * d, v[1] * c - (z * v[0] - x * v[2]) * s, v[2] * c - x * v[1] * s + z * d]; };
    return Object.assign({}, m, { R: m.R.map(rot), gal: [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(e => mv(m.gal, back(e))) });
  }
  function camera(az, alt, fov, asp, cx = 0, cy = 0) {
    const r = dir(az + 90, 0), f = dir(az, alt), u = [-Math.sin(alt * D) * Math.cos(az * D), Math.sin(alt * D) * Math.sin(az * D), Math.cos(alt * D)];
    const k = 1 / Math.tan(fov * D / 4);
    return { r, u, f, k, asp, az, alt, fov, c: [cx, cy],
      to(w) { const z = dot(w, f); if (z < -.5) return null; const s = k / (1 + z); return [dot(w, r) * s / asp + cx, dot(w, u) * s + cy]; },
      from(x, y) { const a = (x - cx) * asp / k, b = (y - cy) / k, d = 1 + a * a + b * b; const v = [2 * a / d, 2 * b / d, (2 - d) / d]; return [0, 1, 2].map(i => v[0] * r[i] + v[1] * u[i] + v[2] * f[i]); } };
  }

  class Sky {
    constructor(canvas) {
      const gl = this.gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
      if (!gl) throw Error('no webgl2');
      this.c = canvas;
      this.star = prog(gl, STAR_V, STAR_F); this.tr = prog(gl, TR_V, COL_F); this.ln = prog(gl, LN_V, COL_F);
      this.bg = prog(gl, BG_V, BG_F); this.cp = prog(gl, BG_V, CP_F); this.mn = prog(gl, MN_V, MN_F); this.fn = prog(gl, BG_V, FN_F); this.mt = prog(gl, MT_V, MT_F);
      const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
      const vao = (b, at) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); at.forEach(([l, n, s, o, d]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, s, o); if (d) gl.vertexAttribDivisor(l, 1); }); return v; };
      const sb = buf(starData);
      this.vStar = vao(sb, [[0, 3, 20, 0], [1, 2, 20, 12]]);
      this.vTr = vao(sb, [[0, 3, 20, 0, 1], [1, 2, 20, 12, 1]]);
      this.vLn = vao(buf(lineData), [[0, 3, 16, 0], [1, 1, 16, 12]]);
      this.quad = buf(new Float32Array([-1, -1, 3, -1, -1, 3]));
      this.vQ = {};
      for (const k of ['bg', 'cp', 'fn']) this.vQ[k] = vao(this.quad, [[gl.getAttribLocation(this[k].p, 'p'), 2, 0, 0]]);
      this.vQ.mn = vao(buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])), [[gl.getAttribLocation(this.mn.p, 'p'), 2, 0, 0]]);
      this.tex = gl.createTexture(); this.fb = gl.createFramebuffer(); this.key = ''; this.ms = gl.createFramebuffer(); this.rb = gl.createRenderbuffer(); this.sfb = gl.createFramebuffer(); this.stex = gl.createTexture(); this.empty = gl.createVertexArray();
    }
    size(w, h, dpr) {
      const W = Math.round(w * dpr), H = Math.round(h * dpr);
      if (this.c.width !== W || this.c.height !== H) { this.c.width = W; this.c.height = H;
        const gl = this.gl, n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
        gl.bindRenderbuffer(gl.RENDERBUFFER, this.rb); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA8, W, H);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.ms); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, this.rb);
        gl.bindTexture(gl.TEXTURE_2D, this.stex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.LINEAR)); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.MIRRORED_REPEAT));
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.sfb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.stex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
      this.dpr = dpr;
      const s = Math.min(1, Math.sqrt(8.5e5 / (w * h))) * Math.min(dpr, 1.25); // тло рахуємо легше за зорі
      const bw = Math.min(W, Math.round(w * s)), bh = Math.min(H, Math.round(h * s));
      if (bw !== this.bw || bh !== this.bh) {
        const gl = this.gl; this.bw = bw; this.bh = bh; this.key = '';
        gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, bw, bh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
    }
    draw(m, cam, o) {
      const gl = this.gl, W = this.c.width, H = this.c.height;
      const view = P => { gl.useProgram(P.p); const u = P.u; gl.uniform3fv(u.uR, cam.r); gl.uniform3fv(u.uU, cam.u); gl.uniform3fv(u.uF, cam.f); gl.uniform1f(u.uK, cam.k); gl.uniform1f(u.uAsp, cam.asp); if (u.uC) gl.uniform2fv(u.uC, cam.c);
        if (u.uSky) gl.uniformMatrix3fv(u.uSky, false, m.R.flat()); if (u.uPole) gl.uniform3f(u.uPole, Math.cos(LAT * D), 0, Math.sin(LAT * D)); if (u.uLim) gl.uniform1f(u.uLim, m.lim); return u; };
      gl.disable(gl.BLEND);
      const lamp = o.lamps || [1, 1, 1];
      const key = [m.ms, cam.az.toFixed(3), cam.alt.toFixed(3), cam.fov.toFixed(3), cam.asp.toFixed(4), cam.c, lamp.map(x => x.toFixed(2)), o.bgTick || 0].join();
      if (key !== this.key) {
        this.key = key; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, this.bw, this.bh);
        const u = view(this.bg); gl.uniform1f(u.uDark, Math.max(0, 1 - m.twi * 1.6) * (1 - m.moonL * .85)); gl.uniform1f(u.uMoonL, m.moonL * (1 - m.twi)); gl.uniform3fv(u.uLamps, lamp); gl.uniform1f(u.uTree, o.trees === false ? 0 : 1);
        gl.uniform3fv(u.cZ, m.pal[0]); gl.uniform3fv(u.cH, m.pal[1]); gl.uniform3fv(u.cS, m.pal[2]); gl.uniform3fv(u.uSun, m.sun.v); gl.uniform3fv(u.uMoon, m.moon.v); gl.uniformMatrix3fv(u.uGal, false, m.gal.flat());
        gl.bindVertexArray(this.vQ.bg); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.ms); gl.viewport(0, 0, W, H);
      gl.useProgram(this.cp.p); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.bindVertexArray(this.vQ.cp); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      if (o.lines > .005 || o.hiA > .005) { const u = view(this.ln); gl.uniform1f(u.uA, o.lines || 0); gl.uniform1f(u.uHi, o.hi == null ? -1 : o.hi); gl.uniform1f(u.uHiA, o.hiA || 0); gl.bindVertexArray(this.vLn); gl.drawArrays(gl.LINES, 0, lineData.length / 4); }
      if (o.trail > .002) { const u = view(this.tr); gl.uniform1f(u.uLen, o.trail); gl.uniform1f(u.uSeg, 47); gl.bindVertexArray(this.vTr); gl.drawArraysInstanced(gl.LINE_STRIP, 0, 48, nTrail); }
      { const u = view(this.star); gl.uniform1f(u.uPx, this.dpr * (o.px || 1)); gl.uniform1f(u.uTime, o.time || 0); gl.uniform1f(u.uTw, o.twinkle == null ? 1 : o.twinkle); gl.bindVertexArray(this.vStar); gl.drawArrays(gl.POINTS, 0, N); }
      if (m.moon.alt > -1.5) {
        const p = cam.to(m.moon.v);
        if (p && Math.abs(p[0]) < 1.3 && Math.abs(p[1]) < 1.3) {
          const s = m.sun.v, k = dot(s, m.moon.v), tg = s.map((x, i) => x - k * m.moon.v[i]), n = Math.hypot(...tg) || 1;
          const p2 = cam.to(m.moon.v.map((x, i) => x + tg[i] / n * .01)) || p;
          let dx = (p2[0] - p[0]) * cam.asp, dy = p2[1] - p[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
          const pa = m.moon.pa * D, R = (o.moon || 15) * this.dpr;
          gl.useProgram(this.mn.p); const u = this.mn.u; gl.uniform2f(u.uC, p[0], p[1]); gl.uniform2f(u.uS, R / W * 2, R / H * 2);
          gl.uniform3f(u.uL, Math.sin(pa) * dx, Math.sin(pa) * dy, Math.cos(pa)); gl.uniform1f(u.uA, Math.max(0, Math.min(1, (m.moon.alt - 6) / 5))); gl.uniform1f(u.uE, .03 * (1 - m.twi));
          gl.bindVertexArray(this.vQ.mn); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
      }
      if (o.meteor) { const [p, q, k] = o.meteor, A2 = cam.to(p), B2 = cam.to(q); if (A2 && B2) { gl.useProgram(this.mt.p); const u = this.mt.u; gl.uniform2fv(u.a, A2); gl.uniform2fv(u.b, B2); gl.uniform2f(u.w, this.dpr / W * 2, this.dpr / H * 2); gl.uniform1f(u.k, k); gl.bindVertexArray(this.empty); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.sfb); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      { const u = view(this.fn), w = o.win || [0, 0, 9, 9, 0]; gl.bindTexture(gl.TEXTURE_2D, this.stex); gl.uniform1f(u.uTime, o.time || 0); gl.uniform1f(u.uRoom, o.win ? 1 : 0); gl.uniform1f(u.uWarm, o.warm == null ? 1 : o.warm); gl.uniform4f(u.uWin, w[0], w[1], w[2], w[3]); gl.uniform1f(u.uRad, w[4]); gl.uniform1f(u.uPx, 2 / H); gl.uniform3fv(u.cH, m.pal[1]);
        gl.uniform4fv(u['uRip[0]'], o.rip || new Float32Array(32).fill(-99)); gl.bindVertexArray(this.vQ.fn); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    }
  }

  // Ніч від вечора дати d (рік, місяць, день за Києвом)
  let TZ = 'Europe/Kyiv'; try { new Intl.DateTimeFormat('en', { timeZone: TZ }); } catch (e) { TZ = 'Europe/Kiev'; }
  const pf = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  const parts = ms => Object.fromEntries(pf.formatToParts(new Date(ms)).map(p => [p.type, +p.value]));
  function kyiv(y, mo, d, h) { let t = Date.UTC(y, mo, d, h); const p = parts(t); return t - (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t); }
  const cache = {};
  function night(y, mo, d) {
    const key = y + '-' + mo + '-' + d; if (cache[key]) return cache[key];
    const noon = A.MakeTime(new Date(kyiv(y, mo, d, 12)));
    const sunset = A.SearchRiseSet('Sun', obs, -1, noon, 1), sunrise = A.SearchRiseSet('Sun', obs, +1, sunset, 1);
    const alt = (dr, from, a) => A.SearchAltitude('Sun', obs, dr, from, .8, a);
    const n = { y, mo, d, sunset: +sunset.date, sunrise: +sunrise.date, from: +alt(-1, noon, -5).date, to: +alt(1, sunset, -5).date };
    const dusk = alt(-1, sunset, -18), dawn = dusk && alt(1, dusk, -18);
    n.dusk = dusk ? +dusk.date : null; n.dawn = dawn ? +dawn.date : null;
    n.moon = []; n.dark = []; n.hours = 0;
    // коли Місяць над обрієм між заходом і сходом сонця
    let t = sunset, st = +sunset.date;
    const rise = A.SearchRiseSet('Moon', obs, 1, sunset, 2), set = A.SearchRiseSet('Moon', obs, -1, sunset, 2);
    let up = !rise || !!set && set.ut < rise.ut; // якщо захід раніше за схід, Місяць уже на небі
    for (let i = 0; i < 4; i++) { const e = A.SearchRiseSet('Moon', obs, up ? -1 : 1, t, 1); const end = e ? Math.min(+e.date, n.sunrise) : n.sunrise; if (up) n.moon.push([st, end]); st = end; up = !up; if (!e || +e.date >= n.sunrise) break; t = e.AddDays(1e-4); }
    if (n.dusk && n.dawn) {
      let a = n.dusk;
      n.moon.forEach(([s, e]) => { if (s > a) n.dark.push([a, Math.min(s, n.dawn)]); a = Math.max(a, e); });
      if (a < n.dawn) n.dark.push([a, n.dawn]);
      n.dark = n.dark.filter(x => x[1] - x[0] > 6e4);
      n.hours = n.dark.reduce((s, x) => s + x[1] - x[0], 0) / 36e5;
    }
    n.best = n.dark.slice().sort((p, q) => q[1] - q[0] - p[1] + p[0])[0] || null;
    const mid = (n.sunset + n.sunrise) / 2;
    n.mid = n.best ? (n.best[0] + n.best[1]) / 2 : mid;
    n.frac = A.Illumination('Moon', A.MakeTime(new Date(mid))).phase_fraction;
    return cache[key] = n;
  }
  function planetsUp(n) {
    const seen = {};
    for (let i = 0; i <= 8; i++) { const t = n.from + (n.to - n.from) * i / 8; for (const b of BODIES) { const e = A.Equator(b, A.MakeTime(new Date(t)), obs, true, true); if (A.Horizon(A.MakeTime(new Date(t)), obs, e.ra, e.dec, 'normal').altitude > 9) seen[b] = 1; } }
    return BODIES.filter(b => seen[b]);
  }
  window.SkyKit = { Sky, turned, moment, camera, dir, dot, mv, night, planetsUp, parts, kyiv, cons, TZ, palette };
})();
