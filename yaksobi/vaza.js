// Ваза YakSobi: усі квіти побудовані кодом, без чужих фото й моделей.
// Один оберт вази = один тиждень. Старий букет закривається в бутони, новий розквітає.
import * as THREE from 'three';

const TAU = Math.PI * 2, GOLD = 2.39996;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rnd = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const C = h => new THREE.Color(h);

/* ---------- тіні: різкі біля предмета, м'які вдалині ---------- */
const LITE = matchMedia('(pointer:coarse)').matches, NEAR = 7, FAR = 24;
{
  const src = THREE.ShaderChunk.shadowmap_pars_fragment, pcss = `
    float yLin(float z){ return ${(NEAR * FAR).toFixed(1)} / ( ${FAR.toFixed(1)} - z * ${(FAR - NEAR).toFixed(1)} ); }
    vec2 yDisk(int i, float n, float a){ float r = sqrt( ( float(i) + .5 ) / n ), t = float(i) * 2.39996 + a; return vec2( cos(t), sin(t) ) * r; }
    float ySoft(sampler2D m, vec4 c){
      float a = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ), z = yLin(c.z), sum = 0., cnt = 0.;
      for( int i = 0; i < ${LITE ? 7 : 12}; i++ ){ float d = unpackRGBAToDepth( textureLod( m, c.xy + yDisk(i, ${LITE ? '7.' : '12.'}, a) * .012, 0. ) ); if( d < c.z ){ sum += yLin(d); cnt += 1.; } }
      if( cnt < .5 ) return 1.;
      float w = clamp( ( z - sum / cnt ) * .0036, .0008, .011 ), l = 0.;
      for( int i = 0; i < ${LITE ? 11 : 22}; i++ ) l += step( c.z, unpackRGBAToDepth( textureLod( m, c.xy + yDisk(i, ${LITE ? '11.' : '22.'}, a) * w, 0. ) ) );
      return l / ${LITE ? '11.' : '22.'};
    }
    float getShadow(`;
  const out = src.replace(/float getShadow\s*\(/, pcss).replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)/, '#if 1\nshadow = ySoft( shadowMap, shadowCoord );\n#elif defined( SHADOWMAP_TYPE_PCF )');
  if (!out.includes('shadow = ySoft') || !out.includes('float yLin')) console.warn('vaza: стандартні тіні'); else THREE.ShaderChunk.shadowmap_pars_fragment = out;
}
// Лист і пелюстка просвічують, мають жилки й темнішають у глибині букета
function alive(mat, sun) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.ySun = { value: sun };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 pt; varying vec3 vPt; varying vec3 vWp;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvPt = pt; vWp = ( modelMatrix * vec4( transformed, 1. ) ).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPt; varying vec3 vWp; uniform vec3 ySun;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float yS = abs( vPt.x * 2. - 1. ), yP = step( .5, vPt.z ) * step( vPt.z, 1.5 ), yL = step( 1.5, vPt.z );
        float yV = sin( ( vPt.x - .5 ) * 46. * ( 1.15 - .4 * vPt.y ) + sin( vPt.y * 7. ) * .7 ) * .6 + sin( ( vPt.x - .5 ) * 101. + vPt.y * 3. ) * .4;
        diffuseColor.rgb *= 1. + yP * ( yV * .075 * smoothstep( 0., .25, vPt.y ) * ( 1. - .5 * vPt.y ) + .1 * smoothstep( .8, 1., max( yS, vPt.y ) ) - .05 );
        float yR = 1. - smoothstep( .02, .1, yS ), yB = smoothstep( .55, 1., sin( vPt.y * 44. - yS * 13. ) );
        diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.5 + vec3( .012, .02, .004 ), yL * ( yR * .75 + yB * .22 ) );
        float yA = mix( .3, 1., smoothstep( .15, 1.25, length( ( vWp - vec3( 0., 1.6, 0. ) ) * vec3( 1., .95, 1. ) ) ) );
        diffuseColor.rgb *= yA;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, .4, yL );')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 yN = inverseTransformDirection( normal, viewMatrix ); float yT = clamp( dot( - yN, ySun ), 0., 1. );
        float yF = pow( 1. - clamp( dot( normal, normalize( vViewPosition ) ), 0., 1. ), 3. );
        totalEmissiveRadiance += diffuseColor.rgb * yA * ( yP * ( yT * .62 + yF * .1 ) + yL * yT * vec3( .5, .62, .12 ) );`);
  };
  return mat;
}

/* ---------- будівельник геометрії ---------- */
class Build {
  constructor() { this.p = []; this.c = []; this.i = []; this.t = []; }
  grid(nu, nv, at, color, kind = 0) {
    const o = this.p.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, q = at(u, v, j), k = color(u, v);
      this.p.push(q[0], q[1], q[2]); this.c.push(k.r, k.g, k.b); this.t.push(u, v, kind);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = o + j * (nu + 1) + i, b = a + nu + 1;
      this.i.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  ball(x, y, z, r, col, dark, n = 8) {
    this.grid(n, Math.ceil(n * .7), (u, v) => {
      const s = Math.sin(v * Math.PI) * r;
      return [x + Math.cos(u * TAU) * s, y - Math.cos(v * Math.PI) * r, z + Math.sin(u * TAU) * s];
    }, (u, v) => dark.clone().lerp(col, .25 + .75 * v));
  }
  tube(pts, r0, r1, col, n = 6) {
    const m = pts.length - 1;
    this.grid(n, m, (u, v, j) => {
      const a = pts[Math.max(0, j - 1)], b = pts[Math.min(m, j + 1)], q = pts[j];
      const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      const s = new THREE.Vector3(.3, .1, 1).cross(d).normalize(), t = d.clone().cross(s), r = mix(r0, r1, v);
      const c = Math.cos(u * TAU) * r, e = Math.sin(u * TAU) * r;
      return [q[0] + s.x * c + t.x * e, q[1] + s.y * c + t.y * e, q[2] + s.z * c + t.z * e];
    }, () => col);
  }
  // Пелюстка: вісь вигинається від t0 до t1, краї загортаються (cup), край хвилястий (ruf)
  petal({ a, r = 0, y = 0, t0, t1, L, W, cup = .3, curl = 0, ruf = 0, tip = .95, pw = .7, c0, c1, ph = 0, nu = 6, nv = 8, x0 = 0, z0 = 0, round = 0, kind = 1 }) {
    const sp = []; let R = r, Y = y;
    for (let j = 0; j <= nv; j++) {
      const v = j / nv, th = t0 + (t1 - t0) * v + curl * v * v * v;
      sp.push([R, Y, th]); R += Math.sin(th) * L / nv; Y += Math.cos(th) * L / nv;
    }
    const ca = Math.cos(a), sa = Math.sin(a);
    this.grid(nu, nv, (u, v, j) => {
      const s = u * 2 - 1, f = j * (1 - round * Math.abs(s) ** 2.6 * v), j0 = Math.min(nv - 1, Math.floor(f)), g = f - j0, A = sp[j0], B = sp[j0 + 1], sr = mix(A[0], B[0], g), sy = mix(A[1], B[1], g), th = mix(A[2], B[2], g);
      const w = round ? W * Math.sin(Math.PI / 2 * Math.min(1, .22 + v * 1.05)) * (1 - .1 * v * v) : W * Math.pow(Math.max(0, Math.sin(Math.PI * (.16 + (tip - .16) * v))), pw);
      const n = cup * w * s * s + ruf * Math.sin(s * 5 + ph) * v * v * v - .05 * W * (1 - s * s) * v;
      const back = .1 * L * s * s * v * v;
      const pr = sr - Math.cos(th) * n - Math.sin(th) * back, py = sy + Math.sin(th) * n - Math.cos(th) * back, x = s * w * .5;
      return [x0 + pr * ca - x * sa, py, z0 + pr * sa + x * ca];
    }, (u, v) => {
      const s = Math.abs(u * 2 - 1), k = c0.clone().lerp(c1, smooth(0, .8, v));
      return k.multiplyScalar(.95 + .06 * Math.cos(s * 9 + ph) * (1 - v) + .06 * s * v);
    }, kind);
  }
  leaf(a, y, L, W, t0, t1, c0, c1, r = 0) { this.petal({ a, r, y, t0, t1, L, W, cup: .5, tip: 1, pw: .9, c0, c1, nu: 4, nv: 7, kind: 2 }); }
  geo(bud) {
    const mk = b => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setIndex(b.i); g.computeVertexNormals(); return g; };
    const g = mk(this); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('pt', new THREE.Float32BufferAttribute(this.t, 3));
    if (bud) { const h = mk(bud); g.morphAttributes.position = [h.attributes.position]; g.morphAttributes.normal = [h.attributes.normal]; }
    return g;
  }
}

/* ---------- квіти: f(b, o, r), o = 0 бутон, 1 розкрита ---------- */
const HEAD = {
  rose(c0, c1, green) {
    return (b, o, r) => {
      const N = 32, A = C(c0), B = C(c1);
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1), a = i * GOLD + r() * .35, k = Math.sqrt(t);
        b.petal({ a, r: .015 + .05 * t, y: -.12 * t, t0: mix(.35 + .3 * t, mix(.35, 1.5, k), o), t1: mix(-.35, mix(-.25, .42, t), o), curl: mix(-.1, .2 + 1.1 * t * t, o),
          L: mix(.27, .53, k) * mix(.9, 1, o), W: mix(.2, .6, k) * mix(.78, 1, o), cup: mix(.7, .3, t), ruf: mix(.012, .03, t) * o, ph: r() * 6, round: .42, nu: 8, nv: 9,
          c0: A.clone().multiplyScalar(mix(.5, .85, t)), c1: B.clone().multiplyScalar(mix(.82, 1.06, t) * mix(.95, 1.04, r())) });
      }
      for (let i = 0; i < 5; i++) b.leaf(i * TAU / 5, -.12, .3, .1, 1.5, 1.9, C(green), C(green));
    };
  },
  ranunculus(c0, c1) {
    return (b, o, r) => {
      const N = 46, A = C(c0), B = C(c1), G = C('#8c9a3a');
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1), a = i * GOLD, k = Math.sqrt(t);
        b.petal({ a, r: .01 + .03 * t, y: .06 - .1 * t, t0: mix(.9, mix(.8, 1.75, k), o), t1: mix(-1.1, mix(-1.15, -.12, t * t), o), curl: mix(-.2, .5 * t ** 5, o),
          L: mix(.13, .49, k) * mix(.88, 1, o), W: mix(.14, .47, k) * mix(.85, 1, o), cup: .34, ruf: .008 * t, ph: r() * 6, round: .4, nu: 7, nv: 8,
          c0: (t < .1 ? G : A).clone().multiplyScalar(mix(.6, .9, t)), c1: (t < .06 ? G : B).clone().multiplyScalar(mix(.72, 1.05, k) * mix(.94, 1.04, r())) });
      }
    };
  },
  tulip(c0, c1) {
    return (b, o, r) => {
      for (let i = 0; i < 6; i++) {
        const out = i % 2, a = i * TAU / 6 + r() * .1;
        b.petal({ a, r: .03, t0: mix(1, 1.3, o), t1: mix(-.8, -.62, o) + out * .07, curl: mix(-.05, .22 + r() * .12, o), L: .76 - out * .03, W: mix(.44, .54, o), cup: .46, tip: .97, pw: .56, ruf: .014, ph: r() * 6, nu: 8, nv: 11,
          c0: C(c0), c1: C(c1).multiplyScalar(mix(.92, 1.06, r())) });
      }
      b.ball(0, .16, 0, .05, C('#d8c65a'), C('#8a7a2a'), 6);
    };
  },
  amaryllis(c0, c1) {
    return (b, o, r) => {
      const G = C('#6e8a35');
      for (let h = 0; h < 3; h++) {
        const sub = new Build(), A = C(c0), B = C(c1);
        for (let i = 0; i < 6; i++) sub.petal({ a: i * TAU / 6, r: .03, y: .14, t0: mix(.12, .3, o), t1: mix(.02, .95, o), curl: mix(-.15, .75, o), L: .74, W: (i % 2 ? .36 : .44) * mix(.55, 1, o), cup: .3, tip: 1, pw: .85, ruf: .02 * o, ph: r() * 6, nu: 6, nv: 10, c0: A, c1: B.clone().multiplyScalar(mix(.9, 1.08, r())) });
        for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .4, e = mix(.02, .1, o), y = mix(.4, .66, o); sub.tube([[0, .16, 0], [Math.cos(a) * e * .5, y * .7, Math.sin(a) * e * .5], [Math.cos(a) * e, y, Math.sin(a) * e]], .009, .006, C('#f0d7b0'), 4); sub.ball(Math.cos(a) * e, y, Math.sin(a) * e, .022, C('#f1cf55'), C('#b98a20'), 5); }
        sub.tube([[0, 0, 0], [0, .08, 0], [0, .17, 0]], .03, .05, G);
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(mix(.55, 1.12, o), 0, 0)).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), h * TAU / 3 + .3)), v = new THREE.Vector3(), base = b.p.length / 3;
        for (let i = 0; i < sub.p.length; i += 3) { v.set(sub.p[i], sub.p[i + 1], sub.p[i + 2]).applyQuaternion(q); b.p.push(v.x, v.y, v.z); }
        b.c.push(...sub.c); b.t.push(...sub.t); for (const i of sub.i) b.i.push(i + base);
      }
    };
  },
  anemone(c0, c1) {
    return (b, o, r) => {
      const K = C('#1d1626'), K2 = C('#0c0912');
      for (let i = 0; i < 12; i++) {
        const row = i < 6 ? 0 : 1, a = (i + row * .5) * TAU / 6 + r() * .15;
        b.petal({ a, r: .04, y: -.02 * row, t0: mix(.7, 1.25, o), t1: mix(-.35, 1.02, o) - row * .02, curl: mix(-.4, .12, o), L: .46 + row * .04, W: .36, cup: .22, round: .3, ruf: .02 * o, ph: r() * 6, nu: 7, nv: 7, c0: C(c0), c1: C(c1).multiplyScalar(mix(.92, 1.03, r())) });
      }
      b.ball(0, .06, 0, .075, K, K2, 10);
      for (let i = 0; i < 34; i++) { const a = i * GOLD, e = mix(.06, .11 + r() * .055, o), y = .07 + r() * .04; b.ball(Math.cos(a) * e, y, Math.sin(a) * e, .013, K, K2, 4); }
    };
  },
  daisy(c0, c1, mid) {
    return (b, o, r) => {
      for (let i = 0; i < 30; i++) { const row = i % 2, a = i * TAU / 30; b.petal({ a, r: .07, y: row * .012, t0: mix(.35, 1.2, o), t1: mix(-.1, 1.62, o) - r() * .4, L: .37 - row * .03 - r() * .02, W: .105, cup: .22, tip: .88, pw: .5, ph: r() * 6, nu: 3, nv: 5, c0: C(c0), c1: C(c1).multiplyScalar(mix(.93, 1.03, r())) }); }
      for (let i = 0; i < 40; i++) { const e = .105 * Math.sqrt(i / 40), a = i * GOLD; b.ball(Math.cos(a) * e, .05 - e * .25, Math.sin(a) * e, .017, C(mid), C('#6b4a10'), 4); }
    };
  }
};

/* ---------- гілки: одразу зі стеблом, довжина 1 = L ---------- */
const BRANCH = {
  fir(b, r, L) {
    const bark = C('#4a3a26'), n0 = C('#16301f'), n1 = C('#4a7048');
    const arm = (x, y, z, dx, dy, dz, len) => {
      const pts = []; for (let i = 0; i <= 5; i++) { const t = i / 5; pts.push([x + dx * len * t, y + dy * len * t - .1 * len * t * t, z + dz * len * t]); }
      b.tube(pts, .014, .005, bark, 4);
      const N = Math.round(len * 105);
      for (let i = 0; i < N; i++) {
        const t = .04 + .96 * i / N, a = i * GOLD, px = x + dx * len * t, py = y + dy * len * t - .1 * len * t * t, pz = z + dz * len * t, l = .16 * (1 - .4 * t) * mix(.8, 1.1, r());
        const d = new THREE.Vector3(dx, dy, dz), s = new THREE.Vector3(.37, .2, .9).cross(d).normalize(), q = d.clone().cross(s), v = s.multiplyScalar(Math.cos(a)).add(q.multiplyScalar(Math.sin(a))).multiplyScalar(.8).add(d.multiplyScalar(.75)).normalize().multiplyScalar(l), k = n0.clone().lerp(n1, .3 + .7 * r());
        const w = new THREE.Vector3(v.y, -v.x, v.z * .3).normalize().multiplyScalar(.0085);
        b.grid(1, 2, (u, t2) => { const e = (u - .5) * 2 * (1 - t2 * .75); return [px + v.x * t2 + w.x * e, py + v.y * t2 + w.y * e, pz + v.z * t2 + w.z * e]; }, () => k);
      }
    };
    b.tube([[0, 0, 0], [0, L * .2, 0], [0, L * .42, 0]], .018, .014, bark, 5);
    arm(0, L * .3, 0, 0, 1, 0, L * .7);
    for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = L * (.36 + i * .085), a = r() * .5; const v = new THREE.Vector3(s * .75, .7, a).normalize(); arm(0, y, 0, v.x, v.y, v.z, L * (.42 - i * .045)); }
  },
  berries(b, r, L, c = '#b5121b') {
    const bark = C('#4b3526'), A = C(c), D = A.clone().multiplyScalar(.35);
    const twig = (o, d, len, n) => {
      const pts = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push([o[0] + d[0] * len * t + Math.sin(t * 5 + len * 9) * .025, o[1] + d[1] * len * t, o[2] + d[2] * len * t + Math.cos(t * 4) * .02]); }
      b.tube(pts, .013, .006, bark, 4);
      for (let i = 0; i < n; i++) { const t = .25 + .75 * i / n, q = pts[Math.min(6, Math.round(t * 6))], p2 = pts[Math.max(0, Math.round(t * 6) - 1)], f = r(), a = r() * TAU, e = .045; b.ball(mix(p2[0], q[0], f) + Math.cos(a) * e, mix(p2[1], q[1], f) + r() * .03, mix(p2[2], q[2], f) + Math.sin(a) * e, .034 + r() * .012, A, D, 7); }
    };
    twig([0, 0, 0], [0, 1, 0], L, 24);
    for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1; twig([0, L * (.45 + i * .1), 0], [s * .5, .82, (r() - .5) * .7], L * (.42 - i * .05), 12); }
  },
  eucalyptus(b, r, L) {
    const g0 = C('#3f5a4c'), g1 = C('#8fa895');
    b.tube([[0, 0, 0], [.02, L * .35, 0], [0, L * .7, .03], [.04, L, 0]], .014, .005, C('#6c5b44'), 5);
    for (let i = 0; i < 20; i++) { const t = i / 20, a = Math.floor(i / 2) * 1.5 + (i % 2) * Math.PI, s = mix(.27, .12, t); b.petal({ a, r: .01, y: L * (.3 + .7 * t), t0: 1, t1: 1.45 - r() * .4, L: s, W: s * .95, cup: .2, round: .5, c0: g0, c1: g1.clone().multiplyScalar(mix(.8, 1.05, r())), nu: 5, nv: 5, kind: 2 }); }
  },
  mimosa(b, r, L) {
    const Y = C('#ffd326'), D = C('#cf9410'), g0 = C('#4c6338'), g1 = C('#7d9460');
    b.tube([[0, 0, 0], [0, L * .5, 0], [.03, L, 0]], .014, .006, C('#5e6b3c'), 5);
    for (let i = 0; i < 15; i++) {
      const t = i / 15, y = L * (.38 + .6 * t), a = i * GOLD, len = mix(.42, .16, t), dx = Math.cos(a) * .72, dz = Math.sin(a) * .72;
      b.tube([[0, y, 0], [dx * len * .5, y + len * .36, dz * len * .5], [dx * len, y + len * .6, dz * len]], .006, .004, g1, 3);
      for (let k = 0; k < 8; k++) { const q = .25 + .75 * k / 7; b.ball(dx * len * q + (r() - .5) * .07, y + len * .62 * q + (r() - .3) * .06, dz * len * q + (r() - .5) * .07, .03 + r() * .014, Y, D, 6); }
      if (i % 3 === 0) b.leaf(a + 1.2, y - .05, .42, .07, .7, 1.4, g0, g1);
    }
  },
  leaves(b, r, L) {
    const g0 = C('#22381f'), g1 = C('#5c7a3a');
    b.tube([[0, 0, 0], [0, L * .5, 0], [.02, L * .8, 0]], .015, .006, g1, 5);
    for (let i = 0; i < 9; i++) b.leaf(i * GOLD, L * (.3 + .06 * i), mix(.52, .34, i / 9), .19, .5, 1.35, g0, g1.clone().multiplyScalar(mix(.8, 1.1, r())));
  },
  forsythia(b, r, L) {
    const Y = C('#ecc433'), D = C('#b98d18');
    const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([Math.sin(t * 4) * .06, L * t, Math.cos(t * 3) * .05]); }
    b.tube(pts, .013, .005, C('#6a5236'), 4);
    for (let i = 0; i < 34; i++) { const t = .3 + .7 * i / 34, q = pts[Math.round(t * 8)], a0 = r() * TAU, y = L * t; for (let k = 0; k < 4; k++) b.petal({ a: a0 + k * TAU / 4, x0: q[0] + Math.cos(a0) * .035, z0: q[2] + Math.sin(a0) * .035, y, t0: .5, t1: 1.5, L: .115, W: .05, cup: .2, tip: 1, pw: .8, c0: D, c1: Y, nu: 2, nv: 3 }); }
  }
};

/* ---------- букети тижня ---------- */
// n: скільки стебел у розмірах S, M, L; f: розліт; h: довжина стебла; s: розмір квітки
const BOUQUETS = [
  { wall: '#6e6a30', drop: ['#8c0a14', '#c4101c', .4, .2], items: [
    { head: HEAD.amaryllis('#5a0710', '#c4101c'), n: [2, 4, 6], f: .78, h: 1.45, s: .98, bend: .1 },
    { branch: BRANCH.berries, n: [3, 5, 8], f: .85, h: 2.2 },
    { branch: BRANCH.fir, n: [6, 9, 14], f: 1.42, h: 1.65 }] },
  { wall: '#4f3a30', drop: ['#a9b445', '#d5dd7a', .3, .3], items: [
    { head: HEAD.rose('#8d9c2c', '#d5dd7a', '#4f6a2c'), n: [7, 11, 17], f: 1.2, h: 1.32, s: .92 },
    { branch: BRANCH.eucalyptus, n: [4, 7, 11], f: 1.35, h: 1.8 },
    { branch: BRANCH.leaves, n: [3, 5, 7], f: 1.45, h: 1.25 }] },
  { wall: '#5d1a20', drop: ['#4a0612', '#8c1026', .24, .22], items: [
    { head: HEAD.anemone('#d9d0c2', '#fbf5ea'), n: [7, 11, 17], f: 1.15, h: 1.5, s: .95 },
    { head: HEAD.ranunculus('#4a0612', '#8c1026'), n: [4, 6, 10], f: 1.25, h: 1.28, s: .8 },
    { branch: BRANCH.leaves, n: [4, 6, 9], f: 1.45, h: 1.3 }] },
  { wall: '#5c6250', drop: ['#e58a52', '#ffc39a', .26, .24], items: [
    { head: HEAD.ranunculus('#ee6a35', '#ffb48c'), n: [8, 12, 19], f: 1.2, h: 1.38, s: .98 },
    { head: HEAD.daisy('#f0e9d8', '#fffaf0', '#e2b32e'), n: [3, 5, 8], f: 1.05, h: 1.75, s: .72 },
    { branch: BRANCH.eucalyptus, n: [4, 6, 9], f: 1.42, h: 1.65 }] },
  { wall: '#7a5a2a', drop: ['#e6b23a', '#e2502a', .4, .25], items: [
    { head: HEAD.tulip('#e6c24a', '#e2502a'), n: [9, 14, 22], f: 1.05, h: 1.55, s: .84, lv: 2 },
    { branch: BRANCH.forsythia, n: [3, 4, 7], f: .95, h: 2.25 }] },
  { wall: '#33413f', drop: ['#efe9cf', '#fdf8e6', .34, .2], items: [
    { branch: BRANCH.mimosa, n: [6, 9, 14], f: 1.3, h: 1.75 },
    { head: HEAD.daisy('#f0e9d8', '#fffaf0', '#e8b923'), n: [5, 8, 12], f: 1.1, h: 1.55, s: .85 },
    { head: HEAD.tulip('#e8e2c4', '#fdf8e6'), n: [4, 6, 9], f: .95, h: 1.7, s: .72, lv: 1 }] }
];

export function vaza(canvas, { onWeek, count = 6 } = {}) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  let dpr = Math.min(devicePixelRatio || 1, 1.75);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 60);

  /* світло: одне велике вікно зліва. Рами видно і на стіні, і у відблиску глазурі */
  const gobo = (() => {
    const n = 128, d = new Uint8Array(n * n * 4), box = (v, a, b, e) => smooth(a - e, a + e, v) * (1 - smooth(b - e, b + e, v));
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, win = box(u, .1, .92, .05) * box(v, .07, .93, .05);
      const bar = Math.max(box(u, .655, .672, .016), box(v, .27, .285, .014), box(v, .7, .715, .014)) * .62;
      const k = 255 * mix(.13, 1, win * (1 - bar)) * mix(.8, 1, v), i = (y * n + x) * 4;
      d[i] = k; d[i + 1] = k * mix(.955, 1, win); d[i + 2] = k * mix(.9, 1, win); d[i + 3] = 255;
    }
    const t = new THREE.DataTexture(d, n, n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
  })();
  const sun = new THREE.SpotLight('#ffe4bd', 5.4, 0, .33, .25, 0); sun.position.set(-7.6, 8.1, 9.2); sun.target.position.set(.35, 1.75, -.4); sun.map = gobo;
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0007; sun.shadow.normalBias = .018; sun.shadow.intensity = .94;
  sun.shadow.camera.near = NEAR; sun.shadow.camera.far = FAR;
  const rim = new THREE.DirectionalLight('#c3d6e2', .75); rim.position.set(5, 3.2, -1.4);
  const sky = new THREE.HemisphereLight('#f6ead6', '#4a3a26', .5);
  scene.add(sun, sun.target, rim, sky);
  // кімната для відблисків: темні стіни, вікно з рамами, слабке світло згори
  {
    const room = new THREE.Scene(), flat = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
    const put = (w, h, m, x, y, z) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.lookAt(0, 0, 0); room.add(q); return q; };
    room.add(new THREE.Mesh(new THREE.BoxGeometry(20, 14, 20), flat('#6a5f48', .42)));
    const win = new THREE.Group(), glass = flat('#fff0d6', 15); win.position.set(-6.4, 3.2, 5.6); win.lookAt(0, 0, 0);
    for (const x of [-.95, .95]) for (const y of [-1.75, 0, 1.75]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.55), glass); g.position.set(x, y, 0); win.add(g); }
    room.add(win); put(7, 5, flat('#fff3e0', 1.2), 1, 6.6, 1); put(2.2, 6, flat('#bcd0dc', 1.9), 8.5, 1.5, 1.5); put(16, 9, flat('#cbb98f', .3), 0, -6.4, 3);
    const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(room, .008).texture; scene.environmentIntensity = .62; pm.dispose();
  }

  /* текстури: стіна й бетон */
  const noise = (w, paint) => { const c = document.createElement('canvas'); c.width = c.height = w; paint(c.getContext('2d'), w); return new THREE.CanvasTexture(c); };
  const R = rnd(11);
  const wallTex = noise(1024, (x, w) => {
    x.fillStyle = '#cfcfcf'; x.fillRect(0, 0, w, w);
    for (let i = 0; i < 420; i++) { const s = 6 + R() * 60; x.fillStyle = R() > .5 ? 'rgba(255,255,255,.012)' : 'rgba(0,0,0,.014)'; x.beginPath(); x.ellipse(R() * w, R() * w, s, s * (.25 + R() * .5), R() * 3, 0, TAU); x.fill(); }
    const d = x.getImageData(0, 0, w, w), a = d.data; for (let i = 0; i < a.length; i += 4) { const n = (R() - .5) * 13; a[i] += n; a[i + 1] += n; a[i + 2] += n; } x.putImageData(d, 0, 0);
  });
  wallTex.wrapS = wallTex.wrapT = THREE.MirroredRepeatWrapping; wallTex.repeat.set(5, 3); wallTex.anisotropy = 4;
  wallTex.colorSpace = THREE.SRGBColorSpace;
  const stone = noise(1024, (x, w) => {
    x.fillStyle = '#aaa79f'; x.fillRect(0, 0, w, w);
    for (let i = 0; i < 240; i++) { const s = 30 + R() * 170, a = R() * w, b = R() * w, g = x.createRadialGradient(a, b, 0, a, b, s), k = R() * .075; g.addColorStop(0, R() > .5 ? `rgba(255,252,244,${k})` : `rgba(48,44,36,${k})`); g.addColorStop(1, 'rgba(120,115,105,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }
    const d = x.getImageData(0, 0, w, w), a = d.data; for (let i = 0; i < a.length; i += 4) { const n = (R() - .5) * 26; a[i] += n; a[i + 1] += n; a[i + 2] += n; } x.putImageData(d, 0, 0);
    for (let i = 0; i < 230; i++) { const s = .8 + R() ** 4 * 9, a = R() * w, b = R() * w, e = .55 + R() * .45, q = R() * 3; x.fillStyle = 'rgba(255,253,246,.35)'; x.beginPath(); x.ellipse(a + 1, b + 1.4, s, s * e, q, 0, TAU); x.fill(); x.fillStyle = `rgba(52,47,39,${.5 + R() * .35})`; x.beginPath(); x.ellipse(a, b, s, s * e, q, 0, TAU); x.fill(); }
  });
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.anisotropy = 8;
  stone.colorSpace = THREE.SRGBColorSpace;
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, bumpMap: wallTex, bumpScale: 1.1, roughness: 1, color: BOUQUETS[0].wall, dithering: true, envMapIntensity: .8 });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), wallMat); wall.position.set(0, 3, -2.6); wall.receiveShadow = true;
  // куб зі скругленими краями: гострі ребра одразу видають комп'ютер
  const cg = new THREE.BoxGeometry(2.3, 5, 2.1, 8, 8, 8), cp = cg.attributes.position, cn = cg.attributes.normal, cu = cg.attributes.uv, half = [1.15, 2.5, 1.05], rr = .045;
  for (let i = 0; i < cp.count; i++) {
    const p = [cp.getX(i), cp.getY(i), cp.getZ(i)].map((v, k) => { const h = half[k], t = Math.round((v / h + 1) * 4); return [-h, -h + rr * .18, -h + rr * .5, -h + rr, 0, h - rr, h - rr * .5, h - rr * .18, h][t]; });
    const f0 = [cn.getX(i), cn.getY(i), cn.getZ(i)], q = p.map((v, k) => clamp(v, rr - half[k], half[k] - rr)), n = new THREE.Vector3(p[0] - q[0], p[1] - q[1], p[2] - q[2]).normalize();
    cu.setXY(i, (f0[0] ? p[2] + 3 : p[0]) / 2.4, (f0[1] ? p[2] + 1.3 : p[1]) / 2.4);
    cp.setXYZ(i, q[0] + n.x * rr, q[1] + n.y * rr, q[2] + n.z * rr); cn.setXYZ(i, n.x, n.y, n.z);
  }
  const cube = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: stone, bumpMap: stone, bumpScale: 2.2, roughness: .93, color: '#e4ddd0', envMapIntensity: .9 }));
  cube.position.y = -2.5; cube.receiveShadow = cube.castShadow = true;
  // темна пляма там, де ваза торкається бетону
  const spot = noise(128, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, w * .2, w / 2, w / 2, w * .5); g.addColorStop(0, 'rgba(20,12,8,.85)'); g.addColorStop(.32, 'rgba(20,12,8,.42)'); g.addColorStop(1, 'rgba(20,12,8,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
  const foot = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), new THREE.MeshBasicMaterial({ map: spot, transparent: true, depthWrite: false })); foot.rotation.x = -Math.PI / 2; foot.position.y = .003; scene.add(foot);
  scene.add(wall, cube);

  /* ваза, що крутиться */
  const turn = new THREE.Group(); scene.add(turn);
  const prof = [[0, 0], [.36, 0], [.41, .012], [.43, .05], [.52, .16], [.655, .38], [.7, .6], [.665, .84], [.54, 1.08], [.395, 1.25], [.325, 1.36], [.33, 1.45], [.385, 1.525], [.415, 1.55], [.412, 1.572], [.385, 1.572], [.34, 1.52], [.295, 1.42], [.29, 1.3], [.36, 1.1]];
  const curve = new THREE.SplineCurve(prof.map(p => new THREE.Vector2(...p))).getPoints(230).map(p => new THREE.Vector2(Math.max(0, p.x), Math.max(0, p.y)));
  const vg = new THREE.LatheGeometry(curve, 96), vp = vg.attributes.position, vc = [], wine = C('#4a0910'), deep = C('#26040a'), rust = C('#8a3a1e'), clay = C('#a9805c'), vk = new THREE.Color();
  for (let i = 0; i < vp.count; i++) {
    const x = vp.getX(i), y = vp.getY(i), z = vp.getZ(i), a = Math.atan2(z, x), out = i % 231 < 175;
    // сліди пальців на гончарному крузі та ледь нерівне коло
    const k = 1 + (.0024 * Math.sin(y * 74 + a) + .002 * Math.sin(y * 31 + a * 2)) * smooth(.08, .3, y) * (1 - smooth(1.3, 1.5, y)) + .006 * Math.cos(a * 2 + 1) * smooth(.1, .5, y);
    vp.setX(i, x * k); vp.setZ(i, z * k);
    const drip = .055 + .022 * Math.sin(a * 3 + 1) + .014 * Math.sin(a * 7), flow = .5 + .5 * Math.sin(a * 11 + Math.sin(y * 5) * 1.2);
    vk.copy(wine).lerp(deep, .5 * smooth(1.25, .15, y) + .16 * flow).lerp(rust, .75 * smooth(1.515, 1.568, y)).lerp(clay, out ? 1 - smooth(drip - .008, drip + .008, y) : 0);
    if (!out) vk.multiplyScalar(.45); vc.push(vk.r, vk.g, vk.b);
  }
  vg.setAttribute('color', new THREE.Float32BufferAttribute(vc, 3)); vg.computeVertexNormals();
  const glaze = noise(512, (x, w) => { x.fillStyle = '#7a7a7a'; x.fillRect(0, 0, w, w); for (let i = 0; i < 1500; i++) { const s = .5 + R() ** 3 * 2.2; x.fillStyle = R() > .45 ? `rgba(255,255,255,${R() * .5})` : `rgba(0,0,0,${R() * .6})`; x.beginPath(); x.arc(R() * w, R() * w, s, 0, TAU); x.fill(); } });
  glaze.wrapS = glaze.wrapT = THREE.RepeatWrapping; glaze.repeat.set(2, 1);
  const vase = new THREE.Mesh(vg, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .46, roughnessMap: glaze, bumpMap: glaze, bumpScale: .35, clearcoat: .9, clearcoatRoughness: .07, envMapIntensity: 1.25, side: THREE.DoubleSide }));
  vase.castShadow = vase.receiveShadow = true; turn.add(vase);

  const sunDir = sun.position.clone().sub(sun.target.position).normalize();
  const petalMat = alive(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .68, envMapIntensity: .8 }), sunDir);
  const up = new THREE.Vector3(0, 1, 0);

  /* складання букетів, кожен будується, коли потрібен */
  const sets = new Array(BOUQUETS.length);
  function make(i) {
    if (sets[i]) return sets[i];
    const g = new THREE.Group(), stems = []; g.position.y = 1.34; g.scale.setScalar(1.09); g.visible = false;
    BOUQUETS[i].items.forEach((it, q) => {
      const N = it.n[2], vars = [];
      for (let v = 0; v < 3; v++) {
        const sd = 100 * i + 10 * q + v + 1, L = it.h * (1 + (v - 1) * .13);
        if (it.branch) { const b = new Build(); it.branch(b, rnd(sd), L); vars.push({ g: b.geo() }); continue; }
        const a = new Build(), b = new Build(); it.head(a, [1, .8, .92][v], rnd(sd)); it.head(b, 0, rnd(sd));
        const st = new Build(), be = (it.bend ?? .16) * (v - 1), G = C('#4d6a2e'), G2 = C('#86a04a');
        st.tube([0, .2, .4, .6, .8, 1].map(t => [be * t * t, L * t, be * .5 * t]), .024, .02, G2, 6);
        for (let k = 0; k < (it.lv ?? 1) + 1; k++) st.leaf(k * 2.6 + v, L * (.3 + .16 * k), it.lv ? .85 : .42, it.lv ? .17 : .16, .25, 1.15, G, G2);
        vars.push({ g: a.geo(b), st: st.geo(), at: [be, L, be * .5] });
      }
      const r = rnd(777 + i * 31 + q);
      for (let k = 0; k < N; k++) {
        const phi = it.f * Math.sqrt((k + .35) / N) * mix(.92, 1.06, r()), az = k * GOLD + q * 1.1, V = vars[k % 3];
        const stem = new THREE.Group(), dir = new THREE.Vector3(Math.sin(phi) * Math.cos(az), Math.cos(phi), Math.sin(phi) * Math.sin(az));
        stem.quaternion.setFromUnitVectors(up, dir).multiply(new THREE.Quaternion().setFromAxisAngle(up, r() * TAU));
        const m = new THREE.Mesh(V.g, petalMat); m.castShadow = m.receiveShadow = true;
        if (V.st) { const s = new THREE.Mesh(V.st, petalMat); s.castShadow = s.receiveShadow = true; stem.add(s); m.position.set(...V.at); m.scale.setScalar(it.s * mix(.92, 1.08, r())); m.rotation.set((r() - .5) * .35, r() * TAU, (r() - .5) * .35); }
        stem.add(m); g.add(stem);
        stems.push({ o: stem, m: V.st ? m : null, k, n: it.n, d: r() * .16 + .1 * k / N, on: 0, sx: r() * TAU, q0: stem.quaternion.clone() });
      }
    });
    const D = BOUQUETS[i].drop, r = rnd(50 + i), fall = new THREE.Group();
    [[-.72, .55], [.62, .72], [.86, .3], [-.5, .84], [.2, .9]].slice(0, 3 + i % 3).forEach(([x, z]) => {
      const b = new Build(); b.petal({ a: 0, r: -D[2] / 2, y: 0, t0: 1.25, t1: 1.75, curl: -.25, L: D[2], W: D[3], cup: .3, round: .35, ruf: .02, ph: r() * 6, c0: C(D[0]), c1: C(D[1]), nu: 8, nv: 8 });
      const m = new THREE.Mesh(b.geo(), petalMat); m.position.set(x + (r() - .5) * .16, .028, z + (r() - .5) * .1); m.rotation.y = r() * TAU; m.castShadow = m.receiveShadow = true; fall.add(m);
    });
    fall.visible = false; scene.add(fall); turn.add(g); return sets[i] = { g, stems, fall };
  }

  /* стан */
  let w = 0, target = 0, size = 1, W = 1, H = 1, drag = null, seen = true, dirty = 3, last = 0, week = -1, slow = 0;
  const wc = new THREE.Color(), wd = new THREE.Color(), tilt = new THREE.Quaternion(), ax = new THREE.Vector3();

  function pose(at, sz, dt, time, snap) {
    let moving = false;
    turn.rotation.y = at * TAU + .35;
    for (let i = 0; i < BOUQUETS.length; i++) {
      const d = Math.abs(at - i);
      if (d >= .72) { if (sets[i]) sets[i].g.visible = sets[i].fall.visible = false; continue; }
      const s = make(i); s.g.visible = true;
      const lie = 1 - smooth(.1, .42, d); s.fall.visible = lie > .01; s.fall.children.forEach(m => m.scale.setScalar(Math.max(.001, lie)));
      for (const t of s.stems) {
        const want = t.k < t.n[sz] ? 1 : 0;
        if (snap) t.on = want; else if (t.on !== want) { t.on = want > t.on ? Math.min(1, t.on + dt * 1.7) : Math.max(0, t.on - dt * 2.2); moving = true; }
        const life = 1 - smooth(.16 + t.d * .5, .5 + t.d * .8, d), grow = life * smooth(0, .8, t.on), sc = grow * (2 - grow);
        t.o.visible = sc > .02; t.o.scale.setScalar(Math.max(.001, sc));
        if (t.m) t.m.morphTargetInfluences[0] = 1 - smooth(.35, 1, life * t.on);
        if (!calm && !snap) { ax.set(Math.cos(t.sx), 0, Math.sin(t.sx)); tilt.setFromAxisAngle(ax, Math.sin(time * .9 + t.sx) * .011); t.o.quaternion.copy(tilt).multiply(t.q0); }
      }
    }
    const a = clamp(Math.floor(at), 0, BOUQUETS.length - 1), b = Math.min(BOUQUETS.length - 1, a + 1);
    wallMat.color.copy(wc.set(BOUQUETS[a].wall)).lerp(wd.set(BOUQUETS[b].wall), smooth(.25, .75, clamp(at - a)));
    return moving;
  }

  function fit() {
    const r = canvas.parentElement.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    gl.setPixelRatio(dpr); gl.setSize(W, H, false);
    const wide = W > 860; cam.aspect = W / H;
    // відстань підбираємо так, щоб найбільший букет завжди вміщався
    const need = wide ? 5.9 : Math.max(9.3, 4.7 / cam.aspect), dist = need / 2 / Math.tan(cam.fov * Math.PI / 360);
    cam.position.set(0, 2.5, dist); cam.lookAt(0, wide ? 1.86 : 1.62, 0);
    if (wide) cam.setViewOffset(W, H, -W * .17, 0, W, H); else cam.clearViewOffset();
    cam.updateProjectionMatrix(); dirty = 3;
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now;
    if (!seen || document.hidden) return;
    if (!drag) { const k = calm ? 1 : 1 - Math.exp(-dt * 4.2); w += (target - w) * k; if (Math.abs(target - w) < .0004) w = target; }
    const busy = drag || w !== target;
    const moving = pose(clamp(w, -.3, count - .7), size, calm ? 1 : dt, now / 1000);
    if (calm && !busy && !moving && dirty <= 0) return;
    dirty--; gl.render(scene, cam);
    // якщо пристрій не встигає, зменшуємо чіткість, а не плавність
    if (raw < .5) { slow = slow * .94 + raw * .06; if (slow > .034 && dpr > 1) { dpr = Math.max(1, dpr - .25); slow = .02; fit(); } }
    const n = clamp(Math.round(drag ? w : target), 0, count - 1); if (n !== week) { week = n; onWeek && onWeek(n); }
  }

  const el = canvas.parentElement;
  el.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button,a,input,label')) return; drag = { x: e.clientX, w, t: e.timeStamp, v: 0, id: e.pointerId }; });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.cap && Math.abs(e.clientX - drag.x) > 6) { drag.cap = true; el.setPointerCapture(e.pointerId); el.classList.add('turning'); }
    const span = clamp(W * .55, 260, 520), nw = drag.w - (e.clientX - drag.x) / span;
    const soft = nw < 0 ? nw * .3 : nw > count - 1 ? count - 1 + (nw - count + 1) * .3 : nw;
    drag.v = drag.v * .6 + (soft - w) * .4; w = soft;
  });
  const drop = e => { if (!drag || e.pointerId !== drag.id) return; const far = w - drag.w; target = clamp(Math.abs(far) > .12 ? (far > 0 ? Math.max(Math.ceil(drag.w + .01), Math.round(w)) : Math.min(Math.floor(drag.w - .01), Math.round(w))) : Math.round(drag.w), 0, count - 1); drag = null; el.classList.remove('turning'); };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);

  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(canvas);
  new ResizeObserver(fit).observe(el);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); el.classList.add('flat'); });

  /* маленькі портрети букетів для замовлення */
  const tcam = new THREE.PerspectiveCamera(26, .8, .1, 60); tcam.position.set(0, 2.5, 12.2); tcam.lookAt(0, 1.62, 0);
  function thumb(i, sz, out) {
    const keep = sets.map(s => s && s.stems.map(t => t.on));
    const pw = Math.min(gl.domElement.width, 360), ph = Math.min(gl.domElement.height, Math.round(pw / .8)), k = 1 / gl.getPixelRatio();
    pose(i, sz, 0, 0, true); gl.setViewport(0, 0, pw * k, ph * k); gl.setScissor(0, 0, pw * k, ph * k); gl.setScissorTest(true);
    gl.render(scene, tcam);
    out.width = pw; out.height = ph; out.getContext('2d').drawImage(gl.domElement, 0, gl.domElement.height - ph, pw, ph, 0, 0, pw, ph);
    gl.setScissorTest(false); gl.setViewport(0, 0, W, H);
    keep.forEach((a, j) => a && a.forEach((v, n) => { sets[j].stems[n].on = v; }));
    if (!keep[i]) sets[i].stems.forEach(t => { t.on = t.k < t.n[size] ? 1 : 0; });
    pose(clamp(w, 0, count - 1), size, 0, last / 1000); gl.render(scene, cam);
  }

  fit(); make(0).stems.forEach(t => { t.on = calm ? 1 : 0; });
  requestAnimationFrame(t => { last = t; frame(t); });
  // решту букетів готуємо по одному, щоб сторінка не підвисала
  let n = 1; const warm = () => { if (n < BOUQUETS.length) { make(n++).stems.forEach(t => { t.on = t.k < t.n[size] ? 1 : 0; }); setTimeout(warm, 120); } }; setTimeout(warm, 900);

  return { go(i) { target = clamp(i, 0, count - 1); }, size(s) { size = s; dirty = 3; }, thumb, get week() { return week; } };
}
