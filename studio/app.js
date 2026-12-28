const $ = id => document.getElementById(id);
const SITES = [
  { id: 'studio', tab: 'Вкладка', bg: '#ffffff', ink: '#16161a' },
  { id: 'glyna', tab: 'Кераміка', bg: '#f2b632', ink: '#1b1a2e', about: 'Студія «Вкладка» робить сайти, якими хочеться користуватися. Потягніть вазу за край.' },
  { id: 'lezo', tab: 'Барбершоп', bg: '#0f0906', ink: '#f7ead8', about: 'Вільні години видно одразу, питати в Direct не треба. Запишіться, і побачите, що отримає власник.' },
  { id: 'kvity', tab: 'Квіти', bg: '#f6596b', ink: '#3d0312', about: 'Букет обирають за кольором, ціна рахується сама. Натисніть на кружечок.' },
  { id: 'grum', tab: 'Грумінг', bg: '#0a7c76', ink: '#fff5e8', about: 'Розчешіть собаку, оберіть породу й запишіть свою.' }
];
const frames = {}; let cur, timer;

/* Кольори оболонки беремо з самого сайту, навіть коли він перефарбовується */
function paint() {
  const s = SITES.find(x => x.id === cur), st = frames[cur]?.contentDocument?.body?.style;
  const bg = st?.getPropertyValue('--bg') || s.bg, ink = st?.getPropertyValue('--ink') || s.ink;
  document.body.style.setProperty('--bg', bg); document.body.style.setProperty('--ink', ink);
  const p = document.createElement('i'); p.style.color = bg; document.body.append(p); const [r, g, b] = getComputedStyle(p).color.match(/[\d.]+/g); p.remove();
  document.body.style.setProperty('--shade', r * .3 + g * .59 + b * .11 < 70 ? '#fff' : '#000');
  document.querySelector('meta[name=theme-color]').content = bg;
}
function frame(id) {
  if (frames[id]) return;
  const f = document.createElement('iframe'); f.src = `roboty/${id}.html?v=4`; f.title = SITES.find(s => s.id === id).tab; f.setAttribute('role', 'tabpanel');
  f.onload = () => { new MutationObserver(() => cur === id && paint()).observe(f.contentDocument.body, { attributes: true, attributeFilter: ['style'] }); if (cur === id) paint(); };
  $('screen').append(f); frames[id] = f;
}
function open(id) {
  cur = id; const s = SITES.find(x => x.id === id), tab = $('t-' + id); $('note').classList.remove('on');
  document.querySelectorAll('.tab').forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
  tab.scrollIntoView({ block: 'nearest', inline: 'center' });
  if (id !== 'studio') frame(id);
  const r = tab.getBoundingClientRect(); $('screen').style.setProperty('--l', Math.max(0, r.left) + 'px'); $('screen').style.setProperty('--r', Math.max(0, innerWidth - r.right) + 'px');
  for (const k in frames) frames[k].classList.toggle('on', k === id);
  $('p-studio').hidden = id !== 'studio'; document.querySelector('footer').hidden = id === 'studio'; $('about').textContent = s.about || '';
  paint();
}
SITES.forEach((s, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'tab'; b.id = 't-' + s.id; b.textContent = s.tab; b.setAttribute('role', 'tab');
  b.onclick = () => open(s.id);
  b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = SITES[(i + d + SITES.length) % SITES.length].id; open(n); $('t-' + n).focus(); } };
  $('tabs').append(b);
});
$('want').onclick = () => { open('studio'); $('t-studio').focus(); };

/* Те, що отримав би власник */
addEventListener('message', e => {
  if (e.origin !== location.origin || typeof e.data?.zayavka !== 'string') return;
  const text = e.data.zayavka.slice(0, 160), b = document.createElement('b'), li = document.createElement('li'), t = document.createElement('time');
  b.textContent = 'Власник щойно отримав'; $('note').replaceChildren(b, text); $('note').classList.add('on');
  clearTimeout(timer); timer = setTimeout(() => $('note').classList.remove('on'), 6000);
  t.textContent = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }); li.append(t, text); $('list').prepend(li); $('log').hidden = false;
});
const want = new URLSearchParams(location.search).get('r');
open(SITES.some(s => s.id === want) ? want : 'glyna');
