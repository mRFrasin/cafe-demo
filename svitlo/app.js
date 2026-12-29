import * as T from 'three';
import { build } from './scene.js?v=5';

const $ = s => document.querySelector(s), small = innerWidth < 760, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FONT = 'Geologica', range = $('#sun'), clock = $('#clock');

let R;
try { R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { document.body.classList.add('nogl'); throw e; }
R.setPixelRatio(1); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .95;
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.localClippingEnabled = true; R.setScissorTest(true);
const W = build(small);

/* ---------- тексти змінюються разом зі світлом ---------- */
const COPY = [
  [7.6, ['Wake up', 'before the city'], 'Morning', ['Wake up', 'before', 'the city']],
  [16, ['Shade', 'where you need it'], 'Daylight', ['Shade', 'where you', 'need it']],
  [19.7, ['Stay', 'for this hour'], 'Golden hour', ['Stay', 'for this', 'hour']],
  [23, ['Leave', 'the light on'], 'After dark', ['Leave', 'the light', 'on']],
];
const copy = () => COPY.find(c => hour < c[0]) || COPY[3];
let hour = 19;

const txt = (x, s, px, X, Y, w = 400, a = 'left') => { x.font = `${w} ${px}px ${FONT}`; x.textAlign = a; x.fillText(s, X, Y); };
function shade(x, w, h, from, to, k) { const g = x.createLinearGradient(0, h * from, 0, h * to); g.addColorStop(0, `rgba(6,10,24,${k})`); g.addColorStop(1, 'rgba(6,10,24,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; }

/* ---------- формати: розмір, камера, верстка ---------- */
const F = {
  banner: { w: 1920, h: 820, pos: [-17, 2.6, 25], at: [-9.5, 5.3, 0], fov: 29, draw(x, w, h) {
    shade(x, w, h, 0, .75, .42); const c = copy();
    txt(x, c[1][0], h * .15, w * .035, h * .2, 300); txt(x, c[1][1], h * .15, w * .035, h * .355, 300);
    txt(x, 'Obriy House', h * .034, w * .965, h * .1, 500, 'right'); txt(x, 'Private villa', h * .034, w * .965, h * .15, 300, 'right');
  } },
  story: { w: 1080, h: 1920, pos: [-23.5, 1.2, 14], at: [-8, 7.6, 0], fov: 52, draw(x, w, h) {
    shade(x, w, h, 0, .5, .4); const c = copy();
    c[3].forEach((s, i) => txt(x, s, w * .135, w * .075, h * .155 + i * w * .145, 300));
    shade(x, w, h, 1, .82, .55); txt(x, 'Obriy House', w * .042, w * .075, h * .925, 500); txt(x, c[2], w * .042, w * .925, h * .925, 300, 'right');
  } },
  post: { w: 1080, h: 1350, pos: [10.5, 1.9, 21], at: [2.6, 6, 0], fov: 38, draw(x, w, h) {
    shade(x, w, h, 0, .5, .38); const c = copy();
    txt(x, c[2], w * .15, w * .065, h * .15, 300);
    txt(x, 'Obriy House', w * .036, w * .068, h * .945, 500); shade(x, w, h, 1, .8, .5); txt(x, 'Obriy House', w * .036, w * .068, h * .945, 500); txt(x, 'Concrete, oak, water', w * .036, w * .932, h * .945, 300, 'right');
  } },
};
const pano = { pos: [-7, 2.1, 24], at: [-2, 5.3, 0], fov: 31 };
['Sold', 'before', 'it’s built'].forEach((s, i) => F['slide' + (i + 1)] = { w: 1080, h: 1350, ...pano, part: i, draw(x, w, h) {
  shade(x, w, h, 0, .5, .42); txt(x, s, w * .2, w * .065, h * .19, 300);
  if (i === 2) txt(x, 'Obriy House', w * .036, w * .932, h * .945, 500, 'right');
} });

const cam = new T.PerspectiveCamera();
function shoot(f, w, h) {
  cam.position.set(...f.pos); cam.fov = f.fov; cam.near = .3; cam.far = 700; cam.aspect = (f.part === undefined ? w : w * 3) / h;
  if (f.part === undefined) cam.clearViewOffset(); else cam.setViewOffset(w * 3, h, w * f.part, 0, w, h);
  cam.updateProjectionMatrix(); cam.lookAt(...f.at); cam.updateMatrixWorld();
  R.setViewport(0, 0, w, h); R.setScissor(0, 0, w, h); R.render(W.scene, cam);
}
const cards = Object.keys(F).map(id => { const c = $(`canvas[data-f="${id}"]`); return { f: F[id], id, c, x: c.getContext('2d'), seen: false }; });
function paint(k) {
  const { c, x, f } = k; shoot(f, c.width, c.height);
  x.drawImage(R.domElement, 0, R.domElement.height - c.height, c.width, c.height, 0, 0, c.width, c.height); f.draw(x, c.width, c.height); k.hour = hour;
}
const io = new IntersectionObserver(es => es.forEach(e => { const k = cards.find(k => k.c === e.target); if (k) k.seen = e.isIntersecting; else heroSeen = e.isIntersecting; }), { rootMargin: '80px' });

/* ---------- перший екран ---------- */
const hero = $('#hero canvas'), hx = hero.getContext('2d'); let heroSeen = true, mx = 0, my = 0, px = 0, py = 0;
io.observe(hero); cards.forEach(k => io.observe(k.c));
let quality = 1, slow = 0, seenFrames = 0;
function size() {
  const d = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.5) * quality; let mw = 0, mh = 0;
  for (const c of [hero, ...cards.map(k => k.c)]) {
    const b = c.getBoundingClientRect(), w = Math.max(2, Math.round(b.width * d)), h = Math.max(2, Math.round(b.height * d));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } mw = Math.max(mw, w); mh = Math.max(mh, h);
  }
  R.setSize(mw, mh, false); cards.forEach(k => k.hour = -1);
}
addEventListener('resize', size);
function drawHero(t) {
  px += (mx - px) * .05; py += (my - py) * .05;
  const tall = innerHeight > innerWidth, a = -.62 + px * .07 + Math.sin(t * .1) * .012, r = tall ? 43 : 30;
  shoot({ pos: [Math.sin(a) * r - 1, 4.4 - py * .9, Math.cos(a) * r], at: tall ? [-3.2, 6.6, 0] : [-1.6, 5.7, 0], fov: tall ? 46 : 36 }, hero.width, hero.height);
  hx.drawImage(R.domElement, 0, R.domElement.height - hero.height, hero.width, hero.height, 0, 0, hero.width, hero.height);
}

/* ---------- сонце ---------- */
let target = 19, intro = calm ? 1 : 0, last = 0, shown = -1, turn = 0;
function apply(h) {
  hour = h; const n = W.setHour(h, R), s = document.documentElement.style;
  s.setProperty('--bg', '#' + n.bg.getHexString()); const l = .2126 * n.bg.r + .7152 * n.bg.g + .0722 * n.bg.b;
  s.setProperty('--ink', l > .18 ? '#14162a' : '#fff');
  const m = Math.round(h * 12) * 5, label = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  clock.textContent = label; range.setAttribute('aria-valuetext', label); if (document.activeElement !== range || !held) range.value = h;
}
let held = false;
const take = () => { if (intro < 1) { intro = 1; W.setBuild(1); } $('#hint').classList.add('gone'); };
range.addEventListener('input', () => { held = true; take(); target = +range.value; });
range.addEventListener('change', () => held = false);
let drag = null;
hero.addEventListener('pointerdown', e => { drag = [e.clientX, target]; });
addEventListener('pointermove', e => {
  mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1;
  if (drag && Math.abs(e.clientX - drag[0]) > 6) { take(); target = T.MathUtils.clamp(drag[1] + (e.clientX - drag[0]) / innerWidth * 14, 6, 22); }
});
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => drag = null);

/* ---------- збереження готового макета ---------- */
document.querySelectorAll('[data-save]').forEach(b => b.addEventListener('click', () => {
  b.dataset.save.split(' ').forEach((id, n) => setTimeout(() => {
    const f = F[id], c = document.createElement('canvas'); c.width = f.w; c.height = f.h;
    R.setSize(f.w, f.h, false); shoot(f, f.w, f.h); const x = c.getContext('2d'); x.drawImage(R.domElement, 0, 0); f.draw(x, f.w, f.h); size();
    c.toBlob(o => { const a = document.createElement('a'); a.href = URL.createObjectURL(o); a.download = `obriy-${id}-${clock.textContent.replace(':', '-')}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
  }, n * 500));
}));

function frame(ms) {
  requestAnimationFrame(frame);
  const t = ms / 1000, dt = Math.min(.05, t - last); last = t; W.tick(calm ? 0 : t);
  if (++seenFrames > 40 && !document.hidden && quality > .5) { slow = dt > .036 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45) { quality *= .75; slow = 0; size(); } }
  if (intro < 1) { // дім виростає, поки минає день
    intro = Math.min(1, intro + dt / 6.5); const e = intro * intro * (3 - 2 * intro); W.setBuild(Math.min(1, e * 1.12)); apply(6.2 + e * 14.4); target = hour;
  } else if (Math.abs(target - hour) > .004) apply(hour + (target - hour) * Math.min(1, dt * 7));
  if (heroSeen) drawHero(t);
  const live = cards.filter(k => k.seen); if (!live.length) return;
  const stale = live.filter(k => k.hour !== hour);
  if (stale.length) stale.slice(0, heroSeen ? 1 : 3).forEach(paint); else if (!calm) paint(live[turn++ % live.length]);
}

await Promise.race([Promise.all([300, 500].map(w => document.fonts.load(`${w} 40px ${FONT}`, 'Aa’'))), new Promise(r => setTimeout(r, 2500))]);
size(); W.setBuild(calm ? 1 : 0); apply(calm ? 20.6 : 6.2);
document.body.classList.add('ready'); requestAnimationFrame(ms => { last = ms / 1000; frame(ms); });
window.__s = { set(h) { take(); target = h; apply(h); }, R };
