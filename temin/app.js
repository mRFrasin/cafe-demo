(function () {
  const K = window.SkyKit, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const SID = 86164090.5, HR = 36e5, qs = new URLSearchParams(location.search);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, f) => a + (b - a) * f, ease = x => x * x * (3 - 2 * x);

  const CON = {
    uk: 'And Андромеда,Ant Насос,Aqr Водолій,Aql Орел,Ari Овен,Aur Візничий,Boo Волопас,Cam Жирафа,Cnc Рак,CVn Гончі Пси,CMa Великий Пес,CMi Малий Пес,Cap Козеріг,Cas Кассіопея,Cep Цефей,Cet Кит,Col Голуб,Com Волосся Вероніки,CrB Північна Корона,Crv Ворон,Crt Чаша,Cyg Лебідь,Del Дельфін,Dra Дракон,Equ Мале Лоша,Eri Ерідан,For Піч,Gem Близнята,Her Геркулес,Hya Гідра,Lac Ящірка,Leo Лев,LMi Малий Лев,Lep Заєць,Lib Терези,Lup Вовк,Lyn Рись,Lyr Ліра,Mic Мікроскоп,Mon Єдиноріг,Oph Змієносець,Ori Оріон,Peg Пегас,Per Персей,Psc Риби,PsA Південна Риба,Pup Корма,Pyx Компас,Sge Стріла,Sgr Стрілець,Sco Скорпіон,Scl Скульптор,Sct Щит,Ser Змія,Sex Секстант,Tau Телець,Tri Трикутник,UMa Велика Ведмедиця,UMi Мала Ведмедиця,Vir Діва,Vul Лисичка',
    en: 'And Andromeda,Ant Antlia,Aqr Aquarius,Aql Aquila,Ari Aries,Aur Auriga,Boo Boötes,Cam Camelopardalis,Cnc Cancer,CVn Canes Venatici,CMa Canis Major,CMi Canis Minor,Cap Capricornus,Cas Cassiopeia,Cep Cepheus,Cet Cetus,Col Columba,Com Coma Berenices,CrB Corona Borealis,Crv Corvus,Crt Crater,Cyg Cygnus,Del Delphinus,Dra Draco,Equ Equuleus,Eri Eridanus,For Fornax,Gem Gemini,Her Hercules,Hya Hydra,Lac Lacerta,Leo Leo,LMi Leo Minor,Lep Lepus,Lib Libra,Lup Lupus,Lyn Lynx,Lyr Lyra,Mic Microscopium,Mon Monoceros,Oph Ophiuchus,Ori Orion,Peg Pegasus,Per Perseus,Psc Pisces,PsA Piscis Austrinus,Pup Puppis,Pyx Pyxis,Sge Sagitta,Sgr Sagittarius,Sco Scorpius,Scl Sculptor,Sct Scutum,Ser Serpens,Sex Sextans,Tau Taurus,Tri Triangulum,UMa Ursa Major,UMi Ursa Minor,Vir Virgo,Vul Vulpecula'
  };
  for (const l in CON) CON[l] = Object.fromEntries(CON[l].split(',').map(s => [s.slice(0, 3), s.slice(4)]));

  const MU = 'січня,лютого,березня,квітня,травня,червня,липня,серпня,вересня,жовтня,листопада,грудня'.split(',');
  const MN = { uk: 'Січень,Лютий,Березень,Квітень,Травень,Червень,Липень,Серпень,Вересень,Жовтень,Листопад,Грудень'.split(','), en: 'January,February,March,April,May,June,July,August,September,October,November,December'.split(',') };
  const T = {
    uk: {
      title: 'Темінь: хатини під темним небом', h1: ['Спершу', 'оберіть ніч'], dow: 'пн вт ср чт пт сб нд', other_: 'EN', other_l: 'Switch to English',
      prev: 'Попередній місяць', next: 'Наступний місяць', range: 'Час ночі',
      night: (a, b) => a.mo === b.mo ? `Ніч з ${a.d} на ${b.d} ${MU[b.mo]}` : `Ніч з ${a.d} ${MU[a.mo]} на ${b.d} ${MU[b.mo]}`,
      hm: (h, m) => (h ? h + ' год ' : '') + (m || !h ? m + ' хв' : ''), dark: 'темряви без Місяця',
      full: 'Поки темно, Місяця на небі немає.', win: (a, b) => `Найтемніше з ${a} до ${b}.`, bright: 'Місяць світить усю ніч: видно гори, а слабкі зорі ховаються.', short: 'Літня ніч коротка, і небо не темніє до кінця.',
      pl: s => `Планети: ${s}.`, P: { Venus: 'Венера', Jupiter: 'Юпітер', Saturn: 'Сатурн', Mars: 'Марс' }, moon: 'Місяць', sh: s => `Пік зорепаду ${s}.`, SH: ['Квадрантиди', 'Ліриди', 'Персеїди', 'Оріоніди', 'Леоніди', 'Гемініди'],
      dawn: t => `О ${t} сходить сонце.`, cab: (n, t) => `${n}, ${t}. Те саме небо з кожної хатини.`,
      C: { south: '«Південь»', zenith: '«Зеніт»', polar: '«Полярна»' }, taken: 'Обрано',
      G: ['для одного', 'на двох', 'на трьох', 'на чотирьох'], sent: (n, c, g, p, d) => `${n}. Хатина ${c} ${g}.<br>${d}, <b>${p} ₴</b>.`, darkS: h => `Темно без Місяця: ${h}`,
      done: 'Кнопка працює, а хатин не існує: це концепт, тож ми нічого не бронювали й нічого не зберегли.', aria: (d, m, h) => `${d} ${MU[m]}, ${h} темряви`
    },
    en: {
      title: 'Temin: cabins under a dark sky', h1: ['Pick the', 'night first'], dow: 'Mo Tu We Th Fr Sa Su', other_: 'UA', other_l: 'Перейти на українську',
      prev: 'Previous month', next: 'Next month', range: 'Time of night',
      night: a => `Night of ${a.d} ${MN.en[a.mo]}`,
      hm: (h, m) => (h ? h + ' h ' : '') + (m || !h ? m + ' min' : ''), dark: 'of moonless dark',
      full: 'No Moon at all while it is dark.', win: (a, b) => `Darkest from ${a} to ${b}.`, bright: 'The Moon is up all night: you will see the mountains, not the faint stars.', short: 'Summer nights are short, and the sky never gets fully dark.',
      pl: s => `Planets: ${s}.`, P: { Venus: 'Venus', Jupiter: 'Jupiter', Saturn: 'Saturn', Mars: 'Mars' }, moon: 'Moon', sh: s => `The ${s} meteor shower peaks.`, SH: ['Quadrantid', 'Lyrid', 'Perseid', 'Orionid', 'Leonid', 'Geminid'],
      dawn: t => `Sunrise is at ${t}.`, cab: (n, t) => `${n}, ${t}. The same sky from each cabin.`,
      C: { south: 'South', zenith: 'Zenith', polar: 'Polar' }, taken: 'Chosen',
      G: ['for one', 'for two', 'for three', 'for four'], sent: (n, c, g, p, d) => `${n}. Cabin ${c} ${g}.<br>${d}, <b>₴${p}</b>.`, darkS: h => `Moonless dark: ${h}`,
      done: 'The button works, but the cabins do not exist: this is a concept, so nothing was booked or saved.', aria: (d, m, h) => `${d} ${MN.en[m]}, ${h} of dark`,
      s: {
        skip: 'Skip to the night calendar', navNights: 'Nights', navCabins: 'Cabins', lead: 'Three cabins in the Carpathians, where the dark is real. See the sky you will get, then book it.', cta: 'Pick a night', hold: 'Hold for a 3-hour exposure',
        legend: 'The bolder the date, the longer it stays dark without the Moon', best: 'Show the darkest night this month', drag: 'Move the slider and the sky turns. You can drag the sky too.',
        cabH: 'Three windows onto one night', c1: 'South', c1p: 'A window the width of the wall. For friends in no hurry to sleep: four beds and a long bench under the glass.', c1r: '₴6,200 a night', c2: 'Zenith', c2p: 'A window in the roof, right above the bed. For two, lying down.', c2r: '₴5,400 a night',
        c3: 'Polar', c3p: 'A round window facing north. The whole sky turns around the one star in the middle. For one.', c3r: '₴3,900 a night', take: 'Choose this cabin',
        r1: 'No lights outside.', r2: 'A red torch hangs by the door.', r3: 'Breakfast is at eleven, because you went to bed at dawn.', bookH: 'Your night', go: 'Book it', other: 'Another night',
        foot1: 'Temin is made up and nothing can be booked here. The sky is real: stars, Moon and planets are computed for the Chornohora range on every night.', foot2: 'A concept site by', foot3: 'Maths: Astronomy Engine (MIT). Star catalogue: d3-celestial (BSD).'
      }
    }
  };
  T.uk.s = Object.fromEntries($$('[data-t]').map(e => [e.dataset.t, e.textContent]));
  const PRICE = { south: 6200, zenith: 5400, polar: 3900 }, CAP = { south: 4, zenith: 2, polar: 1 };
  const SHOW = [[0, 3], [3, 22], [7, 12], [9, 21], [10, 17], [11, 13]];

  let lang = qs.get('lang') === 'en' ? 'en' : 'uk', L;
  const fmt = new Intl.DateTimeFormat('uk-UA', { timeZone: K.TZ, hour: '2-digit', minute: '2-digit' }), clock = ms => fmt.format(new Date(ms));
  const hmin = h => { const m = Math.round(h * 60); return L.hm(Math.floor(m / 60), m % 60).trim(); };
  const nx = n => { const d = new Date(Date.UTC(n.y, n.mo, n.d + 1)); return { mo: d.getUTCMonth(), d: d.getUTCDate() }; };
  const name = n => L.night(n, nx(n));

  // --- стан ---
  const p = K.parts(Date.now() - 6 * HR); // після півночі «сьогодні» ще триває
  const today = { y: p.year, mo: p.month - 1, d: p.day };
  const S = { n: K.night(today.y, today.mo, today.d), y: today.y, mo: today.mo, cab: 'zenith', g: 2 };
  S.t = S.n.mid; let cur = S.t;

  // --- небо ---
  let sky, winSky, ok = true;
  try { sky = new K.Sky($('#sky')); } catch (e) { ok = false; document.body.classList.add('nogl'); }

  expo = calm ? .34 : 1, held = false, trailV = 0, pan = 0, tilt = 0, hi = -1, hiA = 0, ptr = null, intro = !calm;
  let W = innerWidth, H = innerHeight, m = K.moment(cur);
  const sec = { nights: $('#nights'), dawn: $('#dawn'), day: $('.day'), book: $('#book') };
  let Y = {};
  function measure() { const c = $('#sky').getBoundingClientRect(); W = document.documentElement.clientWidth; H = c.height; for (const k in sec) { const r = sec[k].getBoundingClientRect(); Y[k] = r.top + scrollY; Y[k + 'H'] = r.height; } drawWins.key = ''; }

  function view() {
    const y = scrollY, tall = W < 760, vh = innerHeight;
    const a = ease(clamp(y / (Y.nights || 1))), dawn = clamp((y - Y.dawn + vh * .35) / (Y.dawnH - vh * .75)), b = clamp((y - Y.book + vh) / (vh * 1.6));
    const cams = [tall ? [-3, 36, 82] : [-27, 32, 88], tall ? [178, 31, 84] : [180, 31, 86]];
    let c = cams[0].map((v, i) => lerp(v, cams[1][i], a)), t = cur, trail = 0;
    if (dawn > 0) {
      const e = ease(dawn), az = K.moment(S.n.sunrise).sun.az;
      c = [lerp(c[0], az - (tall ? 4 : 16), ease(clamp(dawn * 1.5))), lerp(c[1], 15, e), lerp(c[2], 70, e)];
      t = lerp(cur, S.n.sunrise + .45 * HR, 1 - Math.pow(1 - dawn, 1.7));
    }
    if (y + vh > Y.book - vh * .3) { c = [0, tall ? 40 : 38, tall ? 90 : 84]; t = cur; trail = ease(b) * 1.5; }
    const k = a * (1 - clamp(dawn * 3));
    c[0] += pan * k; c[1] = clamp(c[1] + tilt * k, 8, 78);
    return { c, t, trail, a, dawn, k };
  }

  // Підписи планет і сузір'їв
  const lab = $('#labels'), tags = {}, conTag = lab.appendChild(document.createElement('span')); conTag.className = 'con';
  ['Venus', 'Jupiter', 'Saturn', 'Mars', 'moon'].forEach(b => tags[b] = lab.appendChild(document.createElement('span')));
  const boxes = () => $$('.cal,.read,.time').map(e => e.getBoundingClientRect());
  function put(el, q, op, dy) {
    if (!q || op < .02 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) { el.style.opacity = 0; return; }
    const x = (q[0] * .5 + .5) * W, y = (.5 - q[1] * .5) * H + dy, w = el.offsetWidth;
    const hit = put.b.some(r => x + w > r.left - 8 && x < r.right + 8 && y + 22 > r.top - 4 && y < r.bottom + 4);
    el.style.opacity = hit ? 0 : op; el.style.transform = `translate(${clamp(x + 12, 8, W - w - 8)}px,${y}px)`;
  }

  let last = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    // витримка: на вході стискається з трьох годин у точки, під пальцем росте знову
    const goal = held ? 1 : .34;
    if (intro && now > 700) intro = false;
    if (!intro) expo += (goal - expo) * (1 - Math.exp(-dt * (held ? 1.15 : 1.7)));
    letters(expo);
    $('.hold i').style.setProperty('--p', clamp((expo - .34) / .64).toFixed(3));
    const before = cur; cur += (S.t - cur) * (calm ? 1 : 1 - Math.exp(-dt * 5)); if (Math.abs(S.t - cur) < 500) cur = S.t;
    trailV = lerp(trailV, Math.min(.5, Math.abs(cur - before) / SID * Math.PI * 2 * 7), .2);
    if (!ok || document.hidden) return;
    const v = view(), y = scrollY;
    const covered = y >= Y.day + 2 && y + innerHeight <= Y.book - 2;
    lab.style.visibility = covered ? 'hidden' : '';
    drawWins();
    if (covered) return;
    if (Math.abs(m.ms - v.t) > 400) m = K.moment(v.t);
    const cam = K.camera(v.c[0], v.c[1], v.c[2], W / H);
    const hero = 1 - clamp(v.a * 2.2), trail = Math.max(ease(clamp((expo - .12) / .88)) * Math.PI / 4 * hero, trailV, v.trail);
    
    // сузір'я біля курсора
    let want = -1;
    if (ptr && v.k > .5 && m.twi < .7) { const w = cam.from(ptr[0] / W * 2 - 1, 1 - ptr[1] / H * 2); let bd = Math.cos(.3); K.cons.forEach((c, i) => { const d = K.dot(K.mv(m.R, c.v), w); if (d > bd) { bd = d; want = i; } }); }
    if (want !== hi) { hiA -= dt * 5; if (hiA <= 0) { hi = want; hiA = 0; if (hi >= 0) conTag.textContent = CON[lang][K.cons[hi].id] || ''; } } else hiA = Math.min(.62, hiA + dt * 2.2);
    if (hi < 0) hiA = 0;
    sky.size(W, H, Math.min(devicePixelRatio || 1, 2));
    sky.draw(m, cam, { time: calm ? 0 : now / 1000, twinkle: calm ? 0 : 1, trail, lines: .13 * v.k * (1 - m.twi), hi, hiA: hiA * (1 - m.twi), lamp: 1 - clamp(v.dawn * 1.5 - .5), moon: W < 760 ? 13 : 17 });
    put.b = v.k > .3 ? boxes() : [];
    const s = v.k * (1 - clamp(m.twi * 1.3));
    m.planets.forEach(b => put(tags[b.id], b.alt > 9 ? cam.to(b.v) : null, s * .95, -10));
    put(tags.moon, m.moon.alt > 9 ? cam.to(m.moon.v) : null, s * .95, 14);
    put(conTag, hi >= 0 ? cam.to(K.mv(m.R, K.cons[hi].v)) : null, hiA / .62 * s, -10);
    const st = $('.stick p'); st.style.opacity = clamp((v.dawn - .16) * 6); st.style.color = v.dawn > .80 ? 'var(--ink)' : '';
  }

  // Три вікна: одна мить, три боки неба
  const VW = { south: [180, 22, 62], zenith: [0, 88, 74], polar: [0, 48.07, 52] };
  function drawWins() {
    const y = scrollY; if (y + innerHeight * 1.6 < Y.day || y > Y.book) return;
    const key = [S.n.d, S.n.mo, S.n.y, W].join(); if (drawWins.key === key) return; drawWins.key = key;
    try { winSky = winSky || new K.Sky(document.createElement('canvas')); } catch (e) { return; }
    const mm = K.moment(S.n.mid), dpr = Math.min(devicePixelRatio || 1, 2);
    $$('.cab').forEach(el => {
      const c = el.querySelector('canvas'), w = c.clientWidth, h = c.clientHeight, vv = VW[el.dataset.c]; if (!w) return;
      winSky.size(w, h, dpr);
      winSky.draw(mm, K.camera(vv[0], vv[1], vv[2], w / h), { lines: el.dataset.c === 'polar' ? 0 : .16, lamp: 0, trail: el.dataset.c === 'polar' ? 1.05 : 0, moon: 15, twinkle: 0 });
      c.width = winSky.c.width; c.height = winSky.c.height; c.getContext('2d').drawImage(winSky.c, 0, 0);
    });
  }

  // Літери ловлять світло разом із зорями
  let glyphs = [], shown = -1;
  function setH1() { const h = $('#h1'); h.setAttribute('aria-label', L.h1.join(' ')); h.innerHTML = L.h1.map(l => `<span class="l" aria-hidden="true">${[...l].map(c => c === ' ' ? ' ' : `<span>${c}</span>`).join('')}</span>`).join(''); glyphs = $$('#h1 .l span'); shown = -1; }
  function letters(e) {
    if (Math.abs(e - shown) < .0015 || scrollY > innerHeight) return; shown = e;
    glyphs.forEach((g, i) => { const k = clamp(e * 1.75 - i / glyphs.length * .75); g.style.fontVariationSettings = `"wght" ${Math.round(210 + 540 * k)},"FLAR" ${Math.round(100 * k)},"VOLM" ${Math.round(100 * k)}`; });
  }

  // --- календар ---
  const weight = h => Math.round(100 + 800 * Math.pow(clamp(h / 11.4), .85));
  const cols = { a: today.y * 12 + today.mo };
  function month() {
    $('#mName').textContent = `${MN[lang][S.mo]} ${S.y}`;
    const i = S.y * 12 + S.mo; $('#prev').disabled = i <= cols.a; $('#next').disabled = i >= cols.a + 11;
    const first = (new Date(Date.UTC(S.y, S.mo, 1)).getUTCDay() + 6) % 7, len = new Date(Date.UTC(S.y, S.mo + 1, 0)).getUTCDate();
    const g = $('#grid'); g.textContent = '';
    for (let d = 1; d <= len; d++) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = d; if (d === 1) b.style.gridColumnStart = first + 1;
      const past = i === cols.a && d < today.d;
      if (past) { b.disabled = true; b.style.fontWeight = 300; }
      else { const n = K.night(S.y, S.mo, d); b.style.fontWeight = weight(n.hours); b.setAttribute('aria-label', L.aria(d, S.mo, hmin(n.hours))); b.setAttribute('aria-pressed', n === S.n); b.onclick = () => choose(n); }
      g.append(b);
    }
  }
  function choose(n) {
    S.n = n; const jump = Math.round((n.mid - cur) / SID); cur += jump * SID; S.t = n.mid; // ціла кількість обертів неба непомітна
    pan = 0; tilt = 0; S.y = n.y; S.mo = n.mo; month(); readout();
  }
  function readout() {
    const n = S.n; $('#when').textContent = name(n);
    $('#hours').innerHTML = `<span style="font-weight:${weight(n.hours)}">${hmin(n.hours)}</span><small>${L.dark}</small>`;
    const out = [], span = n.dusk ? (n.dawn - n.dusk) / HR : 0;
    if (!n.dusk) out.push(L.short); else if (n.hours < .15) out.push(L.bright); else if (n.hours > span - .1) out.push(L.full); else out.push(L.win(clock(n.best[0]), clock(n.best[1])));
    const sh = SHOW.findIndex(s => s[0] === n.mo && s[1] === n.d); if (sh >= 0) out.push(L.sh(L.SH[sh]));
    const pl = K.planetsUp(n); if (pl.length) out.push(L.pl(pl.map(b => L.P[b]).join(', ')));
    $('#note').textContent = out.join(' ');
    $('#t0').textContent = clock(n.from); $('#t1').textContent = clock(n.to);
    const pc = t => clamp((t - n.from) / (n.to - n.from)) * 100;
    // смуга ночі пофарбована тими ж кольорами, що й небо над нею
    const st = []; for (let i = 0; i <= 12; i++) { const mm = K.moment(n.from + (n.to - n.from) * i / 12); st.push(`rgb(${mm.pal[1].map((v, j) => Math.round((v * .6 + mm.pal[2][j] * .4) * 255)).join()}) ${i / .12}%`); }
    $('#track').style.background = `linear-gradient(90deg,${st.join()})`;
    $('#moonbar').innerHTML = n.moon.map(([a, b]) => `<i style="left:${pc(a)}%;right:${100 - pc(b)}%"></i>`).join('');
    $('#dawnT').textContent = L.dawn(clock(n.sunrise)); $('#cabP').textContent = L.cab(name(n), clock(n.mid));
    slider(); sentence(); drawWins.key = '';
  }
  function slider() { const n = S.n, r = $('#range'); r.value = Math.round((S.t - n.from) / (n.to - n.from) * 1000); $('#tNow').textContent = clock(S.t); r.setAttribute('aria-valuetext', clock(S.t)); }
  function sentence() {
    const cs = Object.keys(PRICE).map(c => `<option value="${c}"${c === S.cab ? ' selected' : ''}>${L.C[c]}</option>`).join(''); S.g = Math.min(S.g, CAP[S.cab]);
    const gs = L.G.slice(0, CAP[S.cab]).map((g, i) => `<option value="${i + 1}"${i + 1 === S.g ? ' selected' : ''}>${g}</option>`).join('');
    const pr = PRICE[S.cab].toLocaleString('en').replace(',', lang === 'uk' ? '\u00a0' : ',');
    $('#sent').innerHTML = L.sent(`<b>${name(S.n)}</b>`, `<select id="sc" aria-label="${L.s.navCabins}">${cs}</select>`, CAP[S.cab] > 1 ? `<select id="sg" aria-label="${lang === 'uk' ? 'Скільки гостей' : 'Guests'}">${gs}</select>` : L.G[0], pr, L.darkS(hmin(S.n.hours)));
    $('#sc').onchange = e => { cabin(e.target.value); $('#sc').focus(); }; const g = $('#sg'); if (g) g.onchange = e => { S.g = +e.target.value; };
    $('#done').textContent = '';
    $$('.cab').forEach(c => { const on = c.dataset.c === S.cab; c.classList.toggle('on', on); const b = c.querySelector('.pick'); b.textContent = on ? L.taken : L.s.take; b.setAttribute('aria-pressed', on); });
  }
  function cabin(c) { S.cab = c; if (S.g < CAP[c] && c !== 'polar') S.g = Math.min(2, CAP[c]); sentence(); }

  function language(l) {
    lang = l; L = T[l]; document.documentElement.lang = l; document.title = L.title;
    $$('[data-t]').forEach(e => e.textContent = L.s[e.dataset.t]);
    $('.logo').textContent = l === 'uk' ? 'Темінь' : 'Temin';
    const b = $('#lang'); b.textContent = L.other_; b.lang = l === 'uk' ? 'en' : 'uk'; b.setAttribute('aria-label', L.other_l);
    $('#prev').setAttribute('aria-label', L.prev); $('#next').setAttribute('aria-label', L.next); $('#range').setAttribute('aria-label', L.range);
    $('#dow').innerHTML = L.dow.split(' ').map(d => `<span>${d}</span>`).join('');
    for (const k in tags) tags[k].textContent = k === 'moon' ? L.moon : L.P[k];
    hi = -1; setH1(); month(); readout(); measure();
  }

  // --- керування ---
  $('#lang').onclick = () => { const l = lang === 'uk' ? 'en' : 'uk'; language(l); try { const u = new URL(location); l === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang'); history.replaceState(null, '', u); } catch (e) {} };
  const step = d => { const i = S.y * 12 + S.mo + d; S.y = Math.floor(i / 12); S.mo = i % 12; month(); };
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
  $('#best').onclick = () => { const len = new Date(Date.UTC(S.y, S.mo + 1, 0)).getUTCDate(), from = S.y * 12 + S.mo === cols.a ? today.d : 1; let b; for (let d = from; d <= len; d++) { const n = K.night(S.y, S.mo, d); if (!b || n.hours > b.hours) b = n; } choose(b); };
  $('#range').oninput = e => { const n = S.n; S.t = n.from + (n.to - n.from) * e.target.value / 1000; $('#tNow').textContent = clock(S.t); e.target.setAttribute('aria-valuetext', clock(S.t)); };
  $$('.pick').forEach(b => b.onclick = () => cabin(b.closest('.cab').dataset.c));
  $('#go').onclick = () => { $('#done').textContent = L.done; };

  const h = $('#hold'), on = () => { held = true; }, off = () => { held = false; };
  h.addEventListener('pointerdown', e => { on(); try { h.setPointerCapture(e.pointerId); } catch (x) {} });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(t => h.addEventListener(t, off));
  h.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); on(); } }); h.addEventListener('keyup', off);
  h.addEventListener('contextmenu', e => e.preventDefault());

  let drag = null; const N = $('#nights');
  N.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button,input,a')) return; drag = [e.clientX, e.clientY, pan, tilt]; ptr = [e.clientX, e.clientY]; });
  addEventListener('pointermove', e => {
    ptr = e.target.closest && e.target.closest('#nights') && !e.target.closest('button,input') ? [e.clientX, e.clientY] : drag ? ptr : null;
    if (drag) { const f = 84 / H * 1.15; pan = drag[2] - (e.clientX - drag[0]) * f; if (e.pointerType === 'mouse') tilt = clamp(drag[3] + (e.clientY - drag[1]) * f, -22, 45); }
  });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, e => { drag = null; if (e.pointerType !== 'mouse') setTimeout(() => { if (!drag) ptr = null; }, 1600); }));
  addEventListener('resize', measure); addEventListener('load', measure);
  if (document.fonts) document.fonts.ready.then(measure);

  language(lang); requestAnimationFrame(frame);
})();
