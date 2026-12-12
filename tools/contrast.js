// Kontrast: Prüft jeden sichtbaren Text gegen seinen tatsächlichen Hintergrund (WCAG AA:
// 4,5 : 1, große Schrift 3 : 1) und meldet Text, hinter dem ein Muster (z. B. Rasterpunkte) liegt.
// Aufruf: node tools/contrast.js [Adresse] [Breite]
//   Standard: http://localhost:3000, Breiten 1440 und 390 px.
//   Mit ANALYSE=1 wird vorher eine Live-Analyse (example.com) gestartet, um das Ergebnis mitzuprüfen.
const { chromium } = require('playwright');
const ausgabe = require('./lib/ausgabe');

async function pruefe(b, URL, W) {
  const p = await (await b.newContext({ viewport: { width: W, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' });
  if (process.env.ANALYSE) { await p.fill('#start input[inputmode=url]', 'example.com'); await p.click('#start button[type=submit]'); await p.waitForSelector('#ergebnis form', { timeout: 25000 }); }
  const H = await p.evaluate(() => document.body.scrollHeight);
  let all = [];
  for (let y = 0; y < H; y += 700) { await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(150);
  const res = await p.evaluate(() => {
    const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
    const lum = ({ r, g, b }) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const blend = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
    const out = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (walker.nextNode()) {
      const t = walker.currentNode; if (!t.textContent.trim()) continue;
      const el = t.parentElement; if (seen.has(el)) continue; seen.add(el);
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue;
      const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) continue;
      if (el.closest('.sr-only,[aria-hidden=true]')) continue;
      // Hintergrund ermitteln
      let layers = [], pattern = null;
      const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = r.top + r.height / 2;
      let stack = (cy >= 0 && cy < innerHeight) ? document.elementsFromPoint(cx, cy) : [];
      if (!stack.length) { let n = el; while (n) { stack.push(n); n = n.parentElement; } }
      const start = stack.indexOf(el); const list = start >= 0 ? stack.slice(start) : stack;
      for (const n of list) {
        const s = getComputedStyle(n);
        if (s.backgroundImage !== 'none' && !/url\(/.test(s.backgroundImage) && !pattern) pattern = n.tagName.toLowerCase() + '.' + String(n.className).split(' ').filter((c) => /^(c-|grid|bt-|body|bg-)/.test(c)).join('.');
        const bc = parse(s.backgroundColor); if (bc && bc.a > 0) { layers.push(bc); if (bc.a >= 1) break; }
      }
      let bg = { r: 255, g: 255, b: 255, a: 1 }; for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
      let fg = parse(cs.color); if (!fg) continue; fg = blend(fg, bg);
      const L1 = lum(fg), L2 = lum(bg); const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700; const large = size >= 24 || (size >= 18.66 && bold);
      const need = large ? 3 : 4.5;
      const sec = el.closest('section,header,footer,aside,nav,[role=dialog]');
      const where = sec ? (sec.id || sec.tagName.toLowerCase() + (sec.getAttribute('aria-label') ? ':' + sec.getAttribute('aria-label') : '')) : '?';
      if (r.top < 0 || r.bottom > innerHeight) continue;
      if (cr < need || pattern) out.push({ where, text: t.textContent.trim().slice(0, 50), cr: +cr.toFixed(2), need, pattern });
    }
    return out;
  });
  all = all.concat(res); }
  await p.close();
  const uniq = new Map(); all.forEach((r) => uniq.set(r.where + r.text, r));
  return [...uniq.values()];
}

(async () => {
  const out = ausgabe('kontrast');
  const URL = process.argv[2] || 'http://localhost:3000';
  const breiten = process.argv[3] ? [+process.argv[3]] : [1440, 390];
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
  let probleme = 0;
  for (const W of breiten) {
    const res = await pruefe(b, URL, W);
    const under = res.filter((r) => r.cr < r.need), pat = res.filter((r) => r.pattern);
    probleme += under.length + pat.length;
    out.log(`${URL} · ${W} px · unter AA: ${under.length} · Text auf Muster: ${pat.length}`);
    under.forEach((r) => out.log(`  unter AA  ${r.where} | «${r.text}» | ${r.cr} : 1 (nötig ${r.need})`));
    Object.entries(pat.reduce((a, r) => { const k = r.where + ' | ' + r.pattern; a[k] = (a[k] || 0) + 1; return a; }, {}))
      .forEach(([k, n]) => out.log(`  Muster    ${k} (${n}×)`));
  }
  out.log(probleme ? `Ergebnis: ${probleme} Stellen prüfen` : 'Ergebnis: alle Texte AA, kein Text auf Muster');
  out.ende();
  await b.close();
  process.exitCode = probleme ? 1 : 0;
})();
