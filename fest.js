// Новорічна версія для «Звички»: index.html?style=zvychka
// Страви й напої з дописів закладу за 13 листопада - 20 грудня 2026. Ціни та вага для прикладу.
STYLES.zvychka = {
  site: { name: "Звичка", city: "Київ", address: "просп. Миколи Бажана, 1-А", instagram: "zvychkacafe", open: 8, openWeekend: 8.5, close: 20 },
  kind: "Кав’ярня", tagline: "Новорічний стіл, оксамитове какао й більше часу поруч із близькими.",
  font: "Dela+Gothic+One", family: "Dela Gothic One", weight: 400, hero: "1640430813054-11123ce5fc05",
  colors: { bg: "#fbf5ec", tint: "#f3e2d6", card: "#fffdf9", ink: "#38100f", soft: "#75504a", line: "#e5cbbf", accent: "#c4121c", on: "#fff8f0" },
  mode: "pickup", fest: true, night: "#2c0c0d", shell: "#c4121c",
  demoText: "Демо-приклад, не офіційний сайт. Ціни, вага та фото наведені для прикладу",
  bookTitle: "Передзамовлення", galleryTitle: "Святковий настрій",
  cup: ["Bean-to-bar какао", "Матча білий шоколад", "Еспресо доктор пеппер"],
  gallery: ["1765911524694-9903950a52ae", "1759903197144-b34414d0dd0d", "1640430813054-11123ce5fc05"],
  menu: [
    { title: "Новорічний стіл", note: "Готуємо 30 та 31 грудня. Передзамовлення приймаємо вже зараз.", photo: "1735324475925-10c4a2c6bf10", dates: ["12-30", "12-31"], items: [
      { name: "Шуба за традицією", text: "", weight: "500 г", price: 290 },
      { name: "Олівʼє від Звички", text: "", weight: "500 г", price: 270 },
      { name: "Святковий крабовий", text: "", weight: "500 г", price: 310 },
      { name: "Паштет з еспресо", text: "З маслом ґхі та фундуком", weight: "250 г", price: 240 }
    ]},
    { title: "Гарячі напої", items: [
      { name: "Bean-to-bar какао", text: "Питний шоколад із цільних какао-бобів", weight: "200 мл", price: 145, photo: "1606423125989-d745da36eb05" },
      { name: "Матча білий шоколад", text: "Японська матча, білий шоколад, малина", weight: "250 мл", price: 155, photo: "1766426910014-63a302fa137e" },
      { name: "Еспресо доктор пеппер", text: "Вишня, бергамот, пряні спеції", weight: "120 мл", price: 120, photo: "1613158556069-e7d8eae76214" },
      { name: "Капучино", text: "Еспресо, молоко", weight: "200 мл", price: 75, photo: "1593443320739-77f74939d0da" }
    ]}
  ]
};
Object.assign(DRINKS, {
  "Bean-to-bar какао": { dark: "#3a180e", mid: "#7c4126", halo: "#b98059", milk: "#fff3e4" },
  "Матча білий шоколад": { dark: "#4c6a1c", mid: "#86a540", halo: "#c3d189", milk: "#fffaf0" },
  "Еспресо доктор пеппер": { dark: "#240706", mid: "#6b1a14", halo: "#b2523a", milk: "#ffeedd" }
});
Object.assign(EN, {
  "Новорічний стіл, оксамитове какао й більше часу поруч із близькими.": "New Year’s dishes, velvety cocoa and more time with the people you love.",
  "Демо-приклад, не офіційний сайт. Ціни, вага та фото наведені для прикладу": "Demo, not an official website. Prices, weights and photos are examples",
  "Передзамовлення": "Pre-order", "Святковий настрій": "Festive mood", "Новорічний стіл": "New Year’s table", "Гарячі напої": "Hot drinks",
  "Готуємо 30 та 31 грудня. Передзамовлення приймаємо вже зараз.": "Made on 30 and 31 December. Pre-orders are open now.",
  "Новорічні страви можна забрати 30 або 31 грудня.": "New Year’s dishes can be picked up on 30 or 31 December.",
  "Шуба за традицією": "Shuba, layered herring and beetroot salad", "Олівʼє від Звички": "Zvychka’s Olivier salad", "Святковий крабовий": "Festive crab salad", "Паштет з еспресо": "Pâté with espresso", "З маслом ґхі та фундуком": "With ghee and hazelnuts",
  "Bean-to-bar какао": "Bean-to-bar cocoa", "Питний шоколад із цільних какао-бобів": "Drinking chocolate made from whole cocoa beans", "Матча білий шоколад": "White chocolate matcha", "Японська матча, білий шоколад, малина": "Japanese matcha, white chocolate, raspberry",
  "Еспресо доктор пеппер": "Dr Pepper espresso", "Вишня, бергамот, пряні спеції": "Cherry, bergamot, warm spices", "Проведіть по чашці: напій можна помішати": "Swipe across the cup to stir it"
});

// Скільки лишилося до Нового року
window.newYearText = function (lang) {
  const now = new Date(), days = Math.round((new Date(now.getFullYear() + 1, 0, 1) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  if (days > 31) return now.getMonth() === 0 && now.getDate() < 15 ? (lang === 'en' ? 'Happy New Year!' : 'З Новим роком!') : '';
  if (lang === 'en') return `${days} ${days === 1 ? 'day' : 'days'} until New Year`;
  const word = days % 10 === 1 && days !== 11 ? 'день' : [2, 3, 4].includes(days % 10) && ![12, 13, 14].includes(days) ? 'дні' : 'днів';
  return `До Нового року ${days} ${word}`;
};

// Вишитий орнамент хрестиком: восьмикутна зірка, як на різдвяній скатертині
window.stitch = function (color) {
  const W = 24, H = 21, s = 3; let d = '';
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const X = Math.abs(x - 8), Y = Math.abs(y - 10), a = Math.max(X, Y), b = Math.min(X, Y), k = Math.abs(x - 20) + Y;
    const star = b >= 1 && b <= 3 && a >= b + 1 && a <= b + 4, gem = k === 3 || k === 0, line = (y === 0 || y === H - 1) && x % 2 === 0;
    if (star || gem || line) d += `M${x * s + .2} ${y * s + .2}h2.6v2.6h-2.6z`;
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * s}" height="${H * s}"><path fill="${color}" d="${d}"/></svg>`)}")`;
};

// Хвоя, оксамитові стрічки, вогники та сніг поверх чашки
window.makeDecor = function (canvas) {
  const g = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, pine = null, bulbs = [], ribbons = [], snow = [], seen = true, raf = 0, drawn = 0;
  const glow = document.createElement('canvas'); glow.width = glow.height = 64;
  { const c = glow.getContext('2d'), r = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,248,220,1)'); r.addColorStop(.12, 'rgba(255,214,130,.95)'); r.addColorStop(.35, 'rgba(255,160,60,.28)'); r.addColorStop(1, 'rgba(255,120,30,0)');
    c.fillStyle = r; c.fillRect(0, 0, 64, 64); }

  function build() {
    w = canvas.clientWidth; h = canvas.clientHeight; if (!w || !h) return;
    const k = Math.min(devicePixelRatio || 1, 1.5), small = innerWidth <= 820, z = small ? .62 : 1;
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    canvas.width = w * k; canvas.height = h * k; g.setTransform(k, 0, 0, k, 0, 0);
    pine = document.createElement('canvas'); pine.width = w * k; pine.height = h * k;
    const c = pine.getContext('2d'); c.scale(k, k); c.lineCap = 'round'; bulbs = [];
    const needles = (x, y, a, len, bend, light) => {
      for (let s = 0; s < len; s += 1.9 * z) {
        const f = s / len, an = a + bend * f; x += Math.cos(an) * 1.9 * z; y += Math.sin(an) * 1.9 * z;
        for (const side of [-1, 1]) {
          const na = an + side * (.45 + rnd() * .55), nl = (12 + rnd() * 9) * z * (1 - f * .45), warm = rnd() < .13;
          c.strokeStyle = warm ? `hsl(${70 + rnd() * 25} 32% ${light + 13}%)` : `hsl(${104 + rnd() * 34} ${20 + rnd() * 14}% ${light - 6 + rnd() * 10}%)`;
          c.lineWidth = (1 + rnd() * .7) * Math.max(.75, z); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(na) * nl, y + Math.sin(na) * nl); c.stroke();
        }
      }
      return [x, y];
    };
    const branch = (x, y, a, len, bend) => {
      for (const [layer, light] of [[0, 13], [1, 21], [2, 29]]) {
        let bx = x + layer * 3, by = y + layer * 2; const n = Math.round(len / (30 * z));
        for (let i = 0; i < n; i++) {
          const f = i / n, an = a + bend * f, sd = i % 2 ? 1 : -1, tl = (len * .36 * (1 - f) + 26 * z) * (.75 + rnd() * .4);
          bx += Math.cos(an) * len / n; by += Math.sin(an) * len / n;
          needles(bx, by, an + sd * (.55 + rnd() * .35), tl, sd * -.25, light);
          if (layer === 2 && rnd() < .42) bulbs.push({ x: bx + (rnd() - .5) * 46 * z, y: by + rnd() * 34 * z, s: (30 + rnd() * 26) * z, p: rnd() * 6.3, v: .7 + rnd() * 1.3 });
          if (layer === 2 && rnd() < .3) for (let b = 0; b < 3; b++) {
            const px = bx + (rnd() - .5) * 24 * z, py = by + (rnd() - .5) * 24 * z, r = (4.5 + rnd() * 2) * z, q = c.createRadialGradient(px - r * .35, py - r * .4, r * .1, px, py, r);
            q.addColorStop(0, '#ff9c8c'); q.addColorStop(.35, '#d21a22'); q.addColorStop(1, '#6d070d'); c.fillStyle = q; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill();
          }
        }
        needles(x + layer * 3, y + layer * 2, a, len, bend, light);
      }
    };
    if (small) {
      branch(w + 14, -14, 2.72, w * .62, -.28); branch(w + 12, 6, 2.1, w * .3, -.2); branch(-14, -10, .5, w * .3, .3);
      ribbons = [[w - 58, 26, 96, 13], [w - 34, 20, 168, 16], [w - 9, 20, 128, 13]];
    } else {
      branch(w + 24, -20, 2.86, Math.min(w * .42, 620), -.2); branch(w + 20, 10, 2.3, 250, -.3); branch(w + 20, h * .1, 1.9, 190, .1);
      branch(-24, h + 34, -.26, Math.min(w * .24, 320), .2); branch(-26, h + 6, -.95, 110, .3);
      ribbons = [[w - 128, 44, 330, 24], [w - 82, 40, 500, 30], [w - 34, 40, 400, 26]];
    }
    snow = Array.from({ length: small ? 34 : 75 }, () => ({ x: rnd() * w, y: rnd() * h, r: .8 + rnd() * rnd() * 2.6, v: 14 + rnd() * 26, p: rnd() * 6.3 }));
    kick();
  }
  function ribbon([x, y, len, wd], i, time) {
    const at = s => x + Math.sin(s * .011 + time * .8 + i * 1.9) * 9 * (s / len) + Math.sin(time * .5 + i) * 6 * (s / len) ** 2, L = [], R = [];
    for (let s = 0; s <= len; s += 6) { const half = wd / 2 * (.86 + .14 * Math.cos(s * .03 + time * .6 + i * 2)); L.push([at(s) - half, y + s]); R.unshift([at(s) + half, y + s]); }
    const q = g.createLinearGradient(x - wd / 2 - 4, 0, x + wd / 2 + 4, 0);
    q.addColorStop(0, '#5f060b'); q.addColorStop(.3, '#c2141e'); q.addColorStop(.46, '#dd3038'); q.addColorStop(.7, '#a30d16'); q.addColorStop(1, '#52050a');
    for (const [dx, dy, fill] of [[7, 8, 'rgba(0,0,0,.14)'], [4, 5, 'rgba(0,0,0,.2)'], [0, 0, q]]) {
      g.fillStyle = fill; g.beginPath(); L.forEach(p => g.lineTo(p[0] + dx, p[1] + dy)); g.lineTo(at(len) + dx, y + len - wd * .7 + dy); R.forEach(p => g.lineTo(p[0] + dx, p[1] + dy)); g.closePath(); g.fill();
    }
  }
  function frame(now) {
    raf = 0; if (now - drawn < 30 && !calm) return kick(); // 30 кадрів на секунду досить для снігу
    drawn = now; const time = calm ? 0 : now / 1000;
    g.clearRect(0, 0, w, h);
    ribbons.forEach((r, i) => ribbon(r, i, time));
    g.drawImage(pine, 0, 0, w, h);
    g.globalCompositeOperation = 'lighter';
    for (const b of bulbs) { g.globalAlpha = .5 + .5 * Math.sin(time * b.v + b.p) ** 2; g.drawImage(glow, b.x - b.s / 2, b.y - b.s / 2, b.s, b.s); }
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff';
    for (const s of snow) { const y = (s.y + time * s.v) % (h + 10) - 5; g.globalAlpha = .35 + .16 * s.r; g.beginPath(); g.arc(s.x + Math.sin(time * .5 + s.p) * 16, y, s.r, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    if (seen && !document.hidden && !calm) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen && w) kick(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (seen && w) kick(); });
  new ResizeObserver(build).observe(canvas);
};
