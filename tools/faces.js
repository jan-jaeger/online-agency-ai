// Gesichter frei: Liegt im Startbereich etwas auf einem Gesicht der Team-Illustration?
// Prüft Überschriften-Kasten, Analyse-Karte, Stern und Sprechblasen in 8 Breiten (360–1920 px).
// Aufruf: node tools/faces.js [Adresse]   (Standard: http://localhost:3000)
const { chromium } = require('playwright');
const ausgabe = require('./lib/ausgabe');

// Gesichtsflächen als Anteil des Titelbildes (links: Grafik & Design, rechts: SEO & Web)
const FACES = [{ n: 'links', x0: 0.40, x1: 0.54, y0: 0.34, y1: 0.57 }, { n: 'rechts', x0: 0.66, x1: 0.79, y0: 0.35, y1: 0.59 }];

(async () => {
  const out = ausgabe('gesichter');
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
  const base = process.argv[2] || 'http://localhost:3000';
  out.log('Gesichter frei –', base);
  let treffer = 0;
  for (const w of [360, 390, 768, 1024, 1180, 1280, 1440, 1920]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    const r = await p.evaluate((FACES) => {
      const img = document.querySelector('#start .c-hero-img').getBoundingClientRect();
      const box = (el, ext = {}) => { const q = el.getBoundingClientRect(); return { x0: q.left, x1: q.right, y0: q.top - (ext.up || 0), y1: q.bottom + (ext.down || 0) }; };
      const mobil = innerWidth < 1024;
      const items = [
        ['Überschrift', box(document.querySelector('#start .c-caption'), { down: 6 })],
        ['Karte', box(document.querySelector('#start .c-hero-analyse .c-inner'))],
        ['Stern', box(document.querySelector('#start .c-burst'))],
        ...[...document.querySelectorAll('#start .c-hero-bubble')].map((el, i) => ['Blase ' + (i ? 'rechts' : 'links'), box(el, mobil ? { down: 18 } : { up: 28 })]),
      ];
      const hits = [];
      for (const f of FACES) {
        const fb = { x0: img.left + f.x0 * img.width, x1: img.left + f.x1 * img.width, y0: img.top + f.y0 * img.height, y1: img.top + f.y1 * img.height };
        for (const [n, q] of items) if (q.x0 < fb.x1 && q.x1 > fb.x0 && q.y0 < fb.y1 && q.y1 > fb.y0) hits.push(`${n} auf Gesicht ${f.n}`);
      }
      return hits;
    }, FACES);
    treffer += r.length;
    out.log(w + ' px', r.length ? 'TREFFER: ' + r.join(', ') : 'frei');
    await p.close();
  }
  out.log(treffer ? `Ergebnis: ${treffer} Treffer – bitte korrigieren` : 'Ergebnis: alle Gesichter frei');
  out.ende();
  await b.close();
  process.exitCode = treffer ? 1 : 0;
})();
