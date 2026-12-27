import * as THREE from 'three';
import { V, F } from './mesh.js';

// Одне згладжування сітки за схемою Лупа
function loop(v, f) {
  const n = v.length / 3, edges = new Map(), nb = Array.from({ length: n }, () => new Set()), border = Array.from({ length: n }, () => []);
  const key = (a, b) => a < b ? a * 1e5 + b : b * 1e5 + a;
  for (let i = 0; i < f.length; i += 3) for (let k = 0; k < 3; k++) {
    const a = f[i + k], b = f[i + (k + 1) % 3], c = f[i + (k + 2) % 3], e = edges.get(key(a, b));
    if (e) e.o.push(c); else edges.set(key(a, b), { a, b, o: [c], id: 0 });
    nb[a].add(b); nb[b].add(a);
  }
  for (const e of edges.values()) if (e.o.length < 2) { border[e.a].push(e.b); border[e.b].push(e.a); }
  const out = [], at = (i, k) => v[i * 3 + k];
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
    if (border[i].length === 2) out.push(at(i, k) * .75 + (at(border[i][0], k) + at(border[i][1], k)) * .125);
    else {
      const m = nb[i].size, w = (5 / 8 - (3 / 8 + Math.cos(2 * Math.PI / m) / 4) ** 2) / m;
      let s = 0; for (const j of nb[i]) s += at(j, k);
      out.push(at(i, k) * (1 - m * w) + s * w);
    }
  }
  let id = n;
  for (const e of edges.values()) {
    e.id = id++;
    for (let k = 0; k < 3; k++) out.push(e.o.length < 2 ? (at(e.a, k) + at(e.b, k)) / 2 : (at(e.a, k) + at(e.b, k)) * .375 + (at(e.o[0], k) + at(e.o[1], k)) * .125);
  }
  const g = [];
  for (let i = 0; i < f.length; i += 3) {
    const [a, b, c] = [f[i], f[i + 1], f[i + 2]], ab = edges.get(key(a, b)).id, bc = edges.get(key(b, c)).id, ca = edges.get(key(c, a)).id;
    g.push(a, ab, ca, b, bc, ab, c, ca, bc, ab, bc, ca);
  }
  return [out, g, new Set([...edges.values()].filter(e => e.o.length < 2).flatMap(e => [e.a, e.b]))];
}

function geometry() {
  let v = V.slice(), f = F.slice(), rim;
  for (let i = 0; i < 3; i++) [v, f] = loop(v, f);
  rim = loop(v, f)[2];
  const n = v.length / 3, edge = new Float32Array(n), zone = new Float32Array(n * 4);
  const R = [...rim].map(i => [v[i * 3], v[i * 3 + 1], v[i * 3 + 2]]);
  const bump = (x, y, cx, cy, rx, ry) => Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));
  for (let i = 0; i < n; i++) {
    const x = v[i * 3], y = v[i * 3 + 1], z = v[i * 3 + 2], ax = Math.abs(x);
    let d = 1e9; for (const r of R) d = Math.min(d, (x - r[0]) ** 2 + (y - r[1]) ** 2 + (z - r[2]) ** 2);
    edge[i] = Math.sqrt(d);
    zone[i * 4] = Math.min(1, bump(x, y, 0, 5.9, 4.6, 1.5) * 1.15);
    zone[i * 4 + 1] = Math.min(1, bump(x, y, 0, -4.35, 2.5, 1.15) * 1.25);
    zone[i * 4 + 2] = Math.min(1, bump(ax, y, 4.9, -.4, 1.7, 1.5) + bump(ax, y, 5.2, -6.2, 1.5, 1.7) + bump(ax, y, 0, -8.2, 1.9, 1.2));
    zone[i * 4 + 3] = Math.min(1, bump(ax, y, 3.9, -2.4, 2.2, 2.6) * 1.1 + bump(ax, y, 0, 6, 3.6, 1.3) * .7);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setAttribute('edge', new THREE.BufferAttribute(edge, 1));
  g.setAttribute('zone', new THREE.BufferAttribute(zone, 4));
  g.setIndex(f); g.computeVertexNormals();
  return g;
}

const VERT = `
attribute float edge; attribute vec4 zone; uniform vec4 on; uniform float t;
varying vec3 P,N; varying float E; varying vec4 Z;
void main(){
  P=position; E=edge; Z=zone; N=normalize(normalMatrix*normal);
  float k=zone.x*on.x*.28+zone.y*on.y*.62+zone.z*on.z*.5+zone.w*on.w*.12;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*k*(1.+.07*sin(t*1.6)),1.);
}`;
const FRAG = `
precision highp float;
uniform vec4 on; uniform vec3 ink,paper,hot; uniform float draw; uniform sampler2D marks;
varying vec3 P,N; varying float E; varying vec4 Z;
float hatch(float s,float w){float f=fwidth(s);float d=abs(fract(s)-.5);float l=smoothstep(w*.5+f*.75,w*.5-f*.75,d);return mix(l,w,smoothstep(.45,.9,f));}
void main(){
  vec3 far=texture2D(marks,vec2(abs(P.x)/8.,(P.y+10.)/20.)).rgb*2.; float dl=far.x,db=far.y,dm=far.z;
  vec3 n=normalize(N);
  float light=clamp(dot(n,normalize(vec3(-.55,.62,.62)))*.82+.2,0.,1.);
  float rim=pow(1.-clamp(n.z,0.,1.),2.);
  float shade=clamp(1.-light+rim*.35+.62*smoothstep(.62,.1,db)+.22*smoothstep(1.1,.1,dl),0.,1.);
  float m=clamp(dot(Z,on),0.,1.);
  float w=.05+.62*pow(shade,1.35);
  float a=hatch(P.y*2.7+P.z*.95,w);
  float bw=max(0.,shade-.52)*.95*smoothstep(3.2,5.6,abs(P.x))*smoothstep(.4,.9,db)*smoothstep(1.,1.7,dl);
  float b=hatch(P.x*2.3-P.y*.9,bw)*smoothstep(0.,.1,bw);
  float fp=length(fwidth(P.xy))*.7;
  b=max(b,smoothstep(.085+fp,.085-fp,dl));
  b=max(b,smoothstep(.05+fp,.05-fp,dm));
  vec3 c=mix(paper,vec3(1.),light*.5);
  float line=max(a,b);
  // шкіра: сітка точок, решта зон: друга штриховка
  vec2 q=vec2(P.x*1.5+floor(P.y*1.5)*.5,P.y*1.5);
  float dd=length(fract(q)-.5),fd=fwidth(q.y);
  float dots=smoothstep(.24+fd,.24-fd,dd);
  float extra=mix(hatch(P.x*2.7+P.z*.6,.16+.25*shade),dots,on.w);
  float hotMask=smoothstep(.22,.62,m);
  vec3 col=mix(c,ink,line);
  vec3 lit=mix(mix(c,hot,.12),hot,max(line,extra));
  col=mix(col,lit,hotMask);
  float fade=smoothstep(.05,2.1,E)*(1.-smoothstep(draw-2.,draw,8.4-P.y));
  gl_FragColor=vec4(col*fade,fade);
}`;

// Відстані до повік, брів і лінії губ: рахуємо один раз, шейдер лише читає
function marks() {
  const W = 256, H = 512, px = new Uint8Array(W * H * 4);
  const lines = [[33, 7, 163, 144, 145, 153, 154, 155, 133], [70, 63, 105, 66, 107], [78, 191, 80, 81, 82, 13]].map(l => l.map(i => [Math.abs(V[i * 3]), V[i * 3 + 1]]));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const X = (x + .5) / W * 8, Y = (y + .5) / H * 20 - 10, o = (y * W + x) * 4;
    lines.forEach((l, c) => {
      let d = 4;
      for (let i = 1; i < l.length; i++) {
        const [ax, ay] = l[i - 1], bx = l[i][0] - ax, by = l[i][1] - ay, k = Math.max(0, Math.min(1, ((X - ax) * bx + (Y - ay) * by) / (bx * bx + by * by)));
        d = Math.min(d, (X - ax - bx * k) ** 2 + (Y - ay - by * k) ** 2);
      }
      px[o + c] = Math.min(255, Math.sqrt(d) * 127.5);
    });
    px[o + 3] = 255;
  }
  const t = new THREE.DataTexture(px, W, H); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

export function createFace(canvas, still) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 1, 1, 200);
  const c = h => { const x = parseInt(h, 16); return new THREE.Vector3((x >> 16) / 255, (x >> 8 & 255) / 255, (x & 255) / 255); };
  const u = { marks: { value: marks() }, on: { value: new THREE.Vector4() }, t: { value: 0 }, draw: { value: still ? 30 : 0 }, ink: { value: c('0b1c4d') }, paper: { value: c('c9dbf1') }, hot: { value: c('1f49e0') } };
  const face = new THREE.Mesh(geometry(), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, premultipliedAlpha: true }));
  face.position.y = .6;
  const pivot = new THREE.Group(); pivot.add(face); scene.add(pivot);
  const REST = [-.5, .04], POSE = [[-.22, .26], [-.42, -.06], [-.82, .05], [.62, .02]];
  let zone = -1, px = 0, py = 0, ry = REST[0] - (still ? 0 : .7), rx = REST[1], seen = true, last = 0, need = true, born = 0;
  const want = [0, 0, 0, 0];
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); r.setSize(w, h, false);
    cam.aspect = w / h;
    const tan = Math.tan(cam.fov * Math.PI / 360);
    cam.position.z = Math.max(20.5 / 2 / tan, 17.5 / 2 / tan / cam.aspect) + 4;
    cam.updateProjectionMatrix(); need = true;
  }
  new ResizeObserver(size).observe(canvas); size();
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(canvas);
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!seen || (still && !need)) return; born = born || now;
    const k = still ? 1 : 1 - Math.exp(-dt * 3.4), p = zone < 0 ? REST : POSE[zone];
    ry += (p[0] + px * .28 + (still ? 0 : Math.sin(now / 2600) * .05) - ry) * k;
    rx += (p[1] + py * .14 - rx) * k;
    pivot.rotation.set(rx, ry, 0);
    const o = u.on.value.toArray().map((v, i) => v + (want[i] - v) * k); u.on.value.fromArray(o);
    if (!still) { u.t.value = now / 1000; u.draw.value = Math.min(30, (now - born) / 1000 * 13); }
    r.render(scene, cam); need = false;
  }
  requestAnimationFrame(frame);
  return {
    zone(i) { zone = i; want.fill(0); if (i >= 0) want[i] = 1; need = true; },
    look(x, y) { if (!still) { px = x; py = y; } }
  };
}
