import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Reflector } from 'three/addons/objects/Reflector.js';

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const rr = (a, b) => a + (b - a) * rnd();

/* ---------- світло протягом дня ---------- */
const KEYS = [
  { h: 6,    top: '#5d72a3', hor: '#f2b79c', sun: '#ffb083', i: 1.4, amb: .55, lamp: .7, bg: '#ecd9d0' },
  { h: 8,    top: '#4a80b6', hor: '#d9e4ea', sun: '#ffeacf', i: 3.2, amb: .8,  lamp: .1, bg: '#e4e9ec' },
  { h: 13,   top: '#3873b2', hor: '#d5e5ef', sun: '#fff7ea', i: 3.9, amb: .9,  lamp: 0,  bg: '#e9edef' },
  { h: 17.3, top: '#4676a8', hor: '#f0dcbd', sun: '#ffdba4', i: 3.7, amb: .8,  lamp: .1, bg: '#f0e6d6' },
  { h: 19.1, top: '#485c92', hor: '#f8a765', sun: '#ff9a4e', i: 3.4, amb: .6,  lamp: .7, bg: '#f3d6b8' },
  { h: 20,   top: '#2b3266', hor: '#dd7560', sun: '#ff6f45', i: .5,  amb: .42, lamp: 1,  bg: '#3a3052' },
  { h: 20.9, top: '#111a42', hor: '#55507f', sun: '#8fa6e0', i: .3,  amb: .3,  lamp: 1,  bg: '#191a36' },
  { h: 22,   top: '#060b20', hor: '#1e2c52', sun: '#8fa6e0', i: .5,  amb: .22, lamp: 1,  bg: '#0c1226' },
].map(k => ({ ...k, top: new T.Color(k.top), hor: new T.Color(k.hor), sun: new T.Color(k.sun), bg: new T.Color(k.bg) }));

const now = { top: new T.Color(), hor: new T.Color(), sun: new T.Color(), bg: new T.Color(), i: 0, amb: 0, lamp: 0 };
function sample(h) {
  let n = 0; while (n < KEYS.length - 2 && h > KEYS[n + 1].h) n++;
  const a = KEYS[n], b = KEYS[n + 1], k = T.MathUtils.clamp((h - a.h) / (b.h - a.h), 0, 1);
  for (const c of ['top', 'hor', 'sun', 'bg']) now[c].lerpColors(a[c], b[c], k);
  for (const c of ['i', 'amb', 'lamp']) now[c] = a[c] + (b[c] - a[c]) * k;
  return now;
}

/* ---------- текстури ---------- */
function canvasTex(size, paint, rep = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  paint(c.getContext('2d'), size);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8;
  return t;
}
function speckle(x, s, n, lo, hi, a, r) {
  for (let i = 0; i < n; i++) {
    const v = rr(lo, hi) | 0; x.fillStyle = `rgba(${v},${v},${v},${a})`;
    x.beginPath(); x.arc(rnd() * s, rnd() * s, rr(r * .3, r), 0, 7); x.fill();
  }
}
const concrete = paintLines => canvasTex(512, (x, s) => {
  x.fillStyle = '#c9c6c0'; x.fillRect(0, 0, s, s);
  speckle(x, s, 260, 150, 235, .05, 60); speckle(x, s, 5000, 110, 240, .1, 1.6);
  if (!paintLines) return;
  for (let i = 0; i < 8; i++) {
    x.fillStyle = `rgba(${i % 2 ? 255 : 90},${i % 2 ? 250 : 88},${i % 2 ? 240 : 84},.07)`; x.fillRect(0, i * 64, s, 64);
    x.fillStyle = 'rgba(60,56,52,.35)'; x.fillRect(0, i * 64, s, 1.6);
  }
});
const wood = canvasTex(512, (x, s) => {
  for (let i = 0; i < 8; i++) {
    const l = rr(36, 48); x.fillStyle = `hsl(${rr(24, 30)},${rr(36, 46)}%,${l}%)`; x.fillRect(i * 64, 0, 64, s);
    for (let k = 0; k < 26; k++) { x.fillStyle = `rgba(50,24,8,${rr(.03, .16)})`; x.fillRect(i * 64 + rnd() * 62, 0, rr(.5, 2.4), s); }
    x.fillStyle = 'rgba(25,12,4,.65)'; x.fillRect(i * 64, 0, 2, s);
  }
});

export function build(small) {
  const scene = new T.Scene();
  const clip = new T.Plane(new T.Vector3(0, -1, 0), 0);
  const M = (o, K = T.MeshStandardMaterial) => new K({ clippingPlanes: [clip], clipShadows: true, side: T.DoubleSide, ...o });

  /* небо */
  const skyU = { top: { value: now.top }, hor: { value: now.hor }, sunC: { value: now.sun }, dir: { value: new T.Vector3(0, 1, 0) }, night: { value: 0 }, gain: { value: 1.25 } };
  const skyMat = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, uniforms: skyU,
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 top,hor,sunC,dir;uniform float night,gain;
      float h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h3(vec3(i,1.)),b=h3(vec3(i+vec2(1,0),1.)),c=h3(vec3(i+vec2(0,1),1.)),e=h3(vec3(i+vec2(1,1),1.));return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}
      float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p*=2.1;a*=.5;}return v;}
      void main(){vec3 v=normalize(d);float y=max(v.y,0.);
        vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
        float s=max(dot(v,normalize(dir)),0.);
        c+=sunC*(pow(s,6.)*.16+pow(s,90.)*.5)*(1.-night);
        vec2 q=v.xz/(y+.16);float cl=smoothstep(.52,.86,fb(q*vec2(.55,1.5)+3.))*smoothstep(.02,.2,y);
        c=mix(c,mix(hor,vec3(1.),.35*(1.-night)),cl*.5*(1.-night*.8));
        vec3 g=floor(v*150.);float st=step(.9955,h3(g))*smoothstep(.2,.06,length(fract(v*150.)-.5))*night*smoothstep(.08,.35,y);c+=st*(.4+h3(g+4.));
        gl_FragColor=vec4(c*gain,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const dome = new T.Mesh(new T.SphereGeometry(400, 40, 24), skyMat); scene.add(dome);
  const envScene = new T.Scene(); envScene.add(new T.Mesh(new T.SphereGeometry(50, 32, 16), skyMat));

  /* пагорби */
  const hills = [];
  [[150, 9, .30], [210, 17, .55], [280, 27, .76]].forEach(([r, amp, mix], n) => {
    const g = new T.CylinderGeometry(r, r, 1, 220, 1, true), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) < 0) { p.setY(i, -6); continue; }
      const a = Math.atan2(p.getZ(i), p.getX(i));
      p.setY(i, 1 + amp * (.55 + .28 * Math.sin(a * 3 + n * 2) + .2 * Math.sin(a * 7 + n * 5) + .07 * Math.sin(a * 19 + n) + .025 * Math.sin(a * 61)));
    }
    const m = new T.MeshBasicMaterial({ side: T.BackSide, fog: false }); m.userData.mix = mix;
    scene.add(new T.Mesh(g, m)); hills.push(m);
  });

  /* матеріали */
  const cA = concrete(true), cB = concrete(false);
  const mCon = M({ map: cA, bumpMap: cA, bumpScale: 2.5, roughness: .88 });
  const mFloor = M({ map: cB, color: '#d8d2c8', roughness: .7 });
  const mWhite = M({ map: cB, color: '#fffaf0', roughness: .9 });
  const mWood = M({ map: wood, roughness: .62 });
  const mDark = M({ color: '#1b1b1d', roughness: .45, metalness: .5 });
  const mSoft = M({ color: '#cfc4b4', roughness: 1 });
  const mRust = M({ color: '#9c4a2c', roughness: .95 });
  const mGlass = M({ color: '#8fa3ad', metalness: .95, roughness: .03, transparent: true, opacity: .2, depthWrite: false });
  const mCurt = M({ color: '#fff6e8', roughness: 1, transparent: true, opacity: .82, emissive: '#ffcf95', emissiveIntensity: 0 });
  const mLamp = M({ color: '#fff', emissive: '#ffb866', emissiveIntensity: 0 });
  const house = new T.Group(); scene.add(house);
  const lineMat = new T.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .85 });
  const lines = new T.Group(); scene.add(lines);

  // коробка за межами x0..x1, y0..y1, z0..z1 з текстурою у метрах
  function box(x0, x1, y0, y1, z0, z1, m, o = {}) {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0, g = new T.BoxGeometry(w, h, d), uv = g.attributes.uv, S = 3.2;
    [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]].forEach(([a, b], f) => { for (let i = 0; i < 4; i++) uv.setXY(f * 4 + i, uv.getX(f * 4 + i) * a / S + x0 * .13, uv.getY(f * 4 + i) * b / S); });
    const q = new T.Mesh(g, m); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    q.castShadow = o.cast !== false; q.receiveShadow = true; house.add(q);
    if (o.line !== false) { const l = new T.LineSegments(new T.EdgesGeometry(g), lineMat); l.position.copy(q.position); lines.add(l); }
    return q;
  }
  const slim = { line: false };

  // тераса, перший поверх
  box(-15, 13, -.35, .12, -6, 4.2, mFloor);
  box(2.4, 13, -.35, .12, 4.2, 8.6, mFloor);
  box(-3.5, 9, .12, .18, -5, 2.2, mWood, slim);
  box(-3.8, 9.2, .12, 3.2, -5.4, -5, mWood);
  box(-4.1, -3.7, .12, 3.2, -5.4, 1.2, mCon);
  box(-3.7, 6.8, .15, 3.1, 1.9, 1.94, mGlass, { cast: false });
  for (let x = -3.6; x < 7; x += 2.08) box(x, x + .06, .15, 3.15, 1.86, 1.98, mDark, slim);
  // бетонна вежа, сходи
  box(6.8, 9.6, -.3, 8.9, -5.6, 2.6, mCon);
  for (let i = 0; i < 5; i++) box(9.6 + i * .42, 13, .12 + (4 - i) * 0, .12 + (i + 1) * .16, -3.4, 1.2, mFloor, slim);
  // верхній об'єм, що висить над водою
  box(-13.2, 6.8, 3.2, 3.62, -5.2, 3.6, mWhite);
  box(-13.2, 6.8, 6.75, 7.1, -5.2, 3.6, mWhite);
  box(-13.2, -12.85, 3.62, 6.75, -5.2, 3.6, mWhite);
  box(-12.85, 6.8, 3.62, 6.75, -5.2, -4.9, mWood);
  box(-12.85, 6.8, 3.62, 3.66, -4.9, 2.6, mWood, slim);
  box(-4.4, -4.2, 3.62, 6.75, -4.9, 2.4, mWhite, slim);
  box(-12.85, 6.8, 3.64, 6.75, 2.5, 2.54, mGlass, { cast: false, line: false });
  for (let x = -12.8; x < 6.7; x += 2.45) box(x, x + .06, 3.62, 6.75, 2.45, 2.58, mDark, slim);
  // дерев'яні ламелі, що відсовуються
  for (let i = 0; i < 34; i++) box(-.2 + i * .205, -.13 + i * .205, 3.62, 6.75, 3.1, 3.34, mWood, slim);
  // терасна навісна плита й тонка колона
  box(-10.6, -10.44, .12, 3.2, 2.4, 2.56, mDark, slim);
  // штори
  {
    const g = new T.PlaneGeometry(3.4, 3.05, 90, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 15) * .07);
    g.computeVertexNormals();
    [[-11.1, 5.18, 2.1], [-6, 5.18, 2.1]].forEach(q => { const m = new T.Mesh(g, mCurt); m.position.set(...q); house.add(m); });
  }
  // інтер'єр
  box(-2.6, 1.2, .18, .55, -2.9, -1.7, mSoft, slim); box(-2.6, 1.2, .55, 1.05, -3.1, -2.8, mSoft, slim);
  box(-1.6, .2, .3, .42, -.9, 0, mDark, slim); box(-3.1, 1.8, .18, .2, -3.2, .5, mRust, slim);
  box(3.1, 6, .85, .92, -2.4, -1.2, mWood, slim); box(3.3, 3.4, .18, .85, -2.2, -1.4, mDark, slim); box(5.7, 5.8, .18, .85, -2.2, -1.4, mDark, slim);
  box(3.6, 5.6, 1.5, 2.6, -4.98, -4.94, mRust, slim);
  box(-10.6, -7.8, 3.66, 4.1, -4, -1.6, mSoft, slim); box(-10.9, -7.5, 3.66, 4.9, -4.3, -4, mWood, slim);
  box(-3, 0, 3.66, 6.2, -4.85, -4.5, mDark, slim);
  const ball = new T.SphereGeometry(.2, 20, 14);
  [[3.6, 2.2, -1.8], [4.55, 2, -1.8], [5.5, 2.2, -1.8], [-9.2, 5.6, -1], [-6, 5.4, -2], [1.6, 5.5, -1]].forEach(q => {
    const m = new T.Mesh(ball, mLamp); m.position.set(...q); house.add(m);
    box(q[0] - .01, q[0] + .01, q[1], q[1] > 3.3 ? 6.75 : 3.2, q[2] - .01, q[2] + .01, mDark, slim);
  });
  box(-3.6, 6.7, 3.12, 3.18, 1.2, 1.3, mLamp, slim); box(-12.8, 6.7, 6.68, 6.74, 2, 2.1, mLamp, slim);
  // шезлонги
  [4.4, 6.4].forEach(x => { box(x, x + .8, .3, .4, 5, 7, mWood, slim); const b = box(x, x + .8, .3, .38, 4.2, 5.1, mWood, slim); b.rotation.x = .75; b.position.y = .62; box(x + .02, x + .78, .4, .5, 5.1, 6.9, mWhite, slim); });

  /* басейн */
  box(-15, 2.4, -.35, .12, 8.3, 8.6, mFloor, slim); box(-15.3, -15, -.35, .12, 4.2, 8.6, mFloor, slim);
  const pool = new Reflector(new T.PlaneGeometry(17.4, 4.1), {
    textureWidth: small ? 512 : 1024, textureHeight: small ? 512 : 1024, clipBias: .002, multisample: 0,
    shader: {
      name: 'pool', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, time: { value: 0 }, lamp: { value: 0 }, day: { value: 1 } },
      vertexShader: 'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D tDiffuse;uniform float time,lamp,day;varying vec4 u;varying vec3 w;
        void main(){vec2 p=w.xz;
          vec2 n=vec2(sin(p.x*2.3+time*1.1+sin(p.y*1.9))+.5*sin(p.x*5.1-p.y*3.7+time*1.7),cos(p.y*3.1-time*.9+sin(p.x*1.3))+.5*sin(p.y*7.3+p.x*2.2-time*1.4));
          vec4 q=u;q.xy+=n*.0028*q.w;vec3 r=texture2DProj(tDiffuse,q).rgb;
          vec3 v=normalize(cameraPosition-w);float f=.22+.78*pow(1.-max(v.y,0.),2.6);
          float ca=pow(.5+.5*sin(p.x*3.+n.y*1.6+time*.6)*sin(p.y*3.6+n.x*1.5),5.);
          vec3 deep=vec3(.012,.13,.16)*(.25+day)+vec3(.05,.12,.11)*ca*day+vec3(.03,.42,.44)*lamp*(.5+ca*.6);
          gl_FragColor=vec4(mix(deep,r,f),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    }
  });
  pool.rotation.x = -Math.PI / 2; pool.position.set(-6.3, .02, 6.25); scene.add(pool);

  /* земля й трава */
  const ground = new T.Mesh(new T.CircleGeometry(170, 60), new T.MeshStandardMaterial({ color: '#39421f', roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -.3; ground.receiveShadow = true; scene.add(ground);
  const wind = { value: 0 };
  const sway = (m, amp, up) => {
    m.onBeforeCompile = s => {
      s.uniforms.uT = wind;
      s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        {vec3 o=instanceMatrix[3].xyz;float k=${up ? 'position.y*position.y' : '.25'};transformed.x+=k*${amp}*(sin(uT*1.3+o.x*.35+o.z*.2)+.4*sin(uT*3.1+o.x*1.7+o.y));}`);
      if (up) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);');
    }; return m;
  };
  {
    const blades = [];
    for (let i = 0; i < 6; i++) {
      const w = rr(.012, .024), h = rr(.55, 1), b = rr(-.28, .28), g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute([-w, 0, 0, w, 0, 0, -w * .7 + b * .4, h * .55, 0, w * .7 + b * .4, h * .55, 0, b, h, 0], 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(Array(5).fill([0, 1, 0]).flat(), 3)); g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
      g.rotateY(rnd() * 6.3); g.translate(rr(-.14, .14), 0, rr(-.14, .14)); blades.push(g);
    }
    const N = small ? 9000 : 21000, g = mergeGeometries(blades);
    const im = new T.InstancedMesh(g, sway(new T.MeshStandardMaterial({ roughness: .9, side: T.DoubleSide }), '.16', true), N), o = new T.Object3D(), c = new T.Color();
    let n = 0;
    while (n < N) {
      const near = rnd() < .7, x = near ? rr(-27, 21) : rr(-50, 46), z = near ? rr(-8, 21) : rr(-34, 22);
      if (x > -15.6 && x < 13.3 && z > -6.2 && z < 8.9) continue;
      const patch = Math.sin(x * .31) * Math.cos(z * .37 + 1) * .5 + .5;
      o.position.set(x, -.3, z); o.rotation.y = rnd() * 6.3; let s = rr(.45, .8) + patch * .55; if (x > -22 && x < 9 && z > 8.6 && z < 18) s *= .34; o.scale.set(1.5, s, 1.5); o.updateMatrix();
      im.setMatrixAt(n, o.matrix); im.setColorAt(n, c.setHSL(rr(.2, .25) - patch * .045, rr(.4, .58), rr(.13, .23) + patch * .05)); n++;
    }
    im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
  }

  /* дерева */
  const trees = new T.Group(); scene.add(trees);
  const bark = new T.MeshStandardMaterial({ color: '#6b5d50', roughness: 1 });
  const leafMat = sway(new T.MeshStandardMaterial({ color: '#ffffff', roughness: .8, side: T.DoubleSide }), '.16', false);
  function tree(x, z, H, hue, count) {
    const parts = [], tips = [];
    (function grow(p, dir, len, r, lvl) {
      const e = p.clone().addScaledVector(dir, len), g = new T.CylinderGeometry(r * .66, r, len, 7);
      g.translate(0, len / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), dir)); g.translate(p.x, p.y, p.z); parts.push(g);
      if (lvl >= 2) tips.push(e, p.clone().lerp(e, .55));
      if (lvl === 4) return;
      for (let i = 0, k = lvl ? 3 : 4; i < k; i++) {
        const a = i / k * 6.28 + rr(-.6, .6), t = rr(.35, .8), d = dir.clone().add(new T.Vector3(Math.cos(a) * t, rr(0, .25), Math.sin(a) * t)).normalize();
        grow(e, d, len * rr(.62, .8), r * .6, lvl + 1);
      }
    })(new T.Vector3(), new T.Vector3(rr(-.06, .06), 1, rr(-.06, .06)).normalize(), H * .32, H * .017, 0);
    const G = new T.Group(), tr = new T.Mesh(mergeGeometries(parts), bark); tr.castShadow = true; G.add(tr);
    const lg = new T.BufferGeometry();
    lg.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, .06, .1, .01, 0, .24, 0, -.06, .1, .01], 3)); lg.setIndex([0, 1, 2, 0, 2, 3]); lg.computeVertexNormals();
    const L = new T.InstancedMesh(lg, leafMat, count), o = new T.Object3D(), c = new T.Color();
    for (let i = 0; i < count; i++) {
      const t = tips[rnd() * tips.length | 0], R = H * .05;
      o.position.set(t.x + rr(-R, R), t.y + rr(-R, R), t.z + rr(-R, R)); o.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); o.scale.setScalar(rr(.7, 1.4)); o.updateMatrix();
      L.setMatrixAt(i, o.matrix); L.setColorAt(i, c.setHSL(hue + rr(-.02, .02), rr(.32, .5), rr(.24, .4)));
    }
    L.castShadow = L.receiveShadow = true; L.frustumCulled = false; G.add(L); G.position.set(x, -.3, z); G.rotation.y = rnd() * 6; trees.add(G);
  }
  const q = small ? .45 : 1;
  tree(-18.5, 1.5, 10.5, .2, 7000 * q | 0); tree(12.5, 10.5, 7.2, .17, 5000 * q | 0); tree(15.5, -5, 11.5, .21, 6500 * q | 0);
  tree(-9, -11, 12, .22, 5500 * q | 0); tree(2, -13, 10.5, .19, 4500 * q | 0);

  /* світильники */
  const sun = new T.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 22, bottom: -18, near: 5, far: 110 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04; sun.shadow.radius = 3;
  sun.target.position.set(-1, 1, 1); scene.add(sun, sun.target);
  const hemi = new T.HemisphereLight('#fff', '#5b5a3c', .5); scene.add(hemi);
  const lamps = [[0, 2.5, -1, 26], [4.6, 1.9, -1.4, 20], [-9, 5.6, 0, 26], [-1, 5.8, .4, 24], [-6.5, 1.6, 5.8, 9]].map(([x, y, z, p], i) => {
    const l = new T.PointLight(i === 4 ? '#7fe6e4' : '#ffb46b', 0, 13, 1.7); l.position.set(x, y, z); l.userData.p = p; scene.add(l); return l;
  });
  scene.fog = new T.Fog('#fff', 60, 340);

  let pm, env, envH = -99;
  const tmp = new T.Color(), green = new T.Color('#31402c');
  function setHour(h, R) {
    sample(h);
    const u = (h - 5.6) / 14.4, a = -2.3 + u * 3.25, el = Math.sin(Math.PI * T.MathUtils.clamp(u, 0, 1)) * 1.0, night = T.MathUtils.smoothstep(h, 19.9, 21.2);
    const d = skyU.dir.value; d.set(Math.sin(a) * Math.cos(el), Math.sin(el) + .015, Math.cos(a) * Math.cos(el)).normalize();
    skyU.night.value = night;
    const moon = h > 20.25; sun.position.copy(moon ? new T.Vector3(-.55, .75, .5).normalize() : d).multiplyScalar(55);
    if (sun.position.y < 5) sun.position.y = 5;
    sun.position.add(sun.target.position); sun.color.copy(now.sun);
    sun.intensity = now.i * (1 - Math.max(0, 1 - Math.abs(h - 20.25) / .2));
    hemi.color.copy(now.top).lerp(now.hor, .4); hemi.intensity = now.amb * .55;
    lamps.forEach(l => l.intensity = l.userData.p * now.lamp);
    mLamp.emissiveIntensity = .2 + now.lamp * 3.2; mCurt.emissiveIntensity = now.lamp * .32;
    scene.fog.color.copy(now.hor).multiplyScalar(.95);
    hills.forEach(m => m.color.copy(tmp.copy(green).lerp(now.top, .35).multiplyScalar(.25 + now.amb)).lerp(now.hor, m.userData.mix));
    pool.material.uniforms.lamp.value = now.lamp * (night * .8 + .1); pool.material.uniforms.day.value = 1 - night * .95;
    if (Math.abs(h - envH) > .12) {
      pm = pm || new T.PMREMGenerator(R); const tm = R.toneMapping; skyU.gain.value = .5; const nx = pm.fromScene(envScene, 0, .1, 100); skyU.gain.value = 1.25; R.toneMapping = tm;
      if (env) env.dispose(); env = nx; scene.environment = env.texture; envH = h;
    }
    R.shadowMap.needsUpdate = true;
    return now;
  }
  function setBuild(k) { // 0 — креслення, 1 — готовий дім
    clip.constant = k >= 1 ? 100 : -.4 + k * 9.6;
    lineMat.opacity = k < .75 ? .85 : Math.max(0, .85 * (1 - (k - .75) * 4)); lines.visible = lineMat.opacity > .01;
    trees.scale.setScalar(.25 + .75 * T.MathUtils.smoothstep(k, .1, 1));
  }
  return { scene, setHour, setBuild, tick(t) { wind.value = t; pool.material.uniforms.time.value = t; } };
}
