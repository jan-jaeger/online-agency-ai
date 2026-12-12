// Kopfzeile: Logo nie abgeschnitten, nichts überlappt, genug Luft – alle Breiten 1024–1920 px
// in 16-px-Schritten, mit Sidekick offen und zu, auf Startseite, einer Standortseite und dem Impressum.
// Aufruf: node tools/headcheck.js [Adresse]   (Standard: http://localhost:3000)
// Mit ONLINE=1 wird die Uhr auf eine Bürozeit gestellt, damit «Team online» im Kopf erscheint.
const { chromium } = require('playwright');
const ausgabe = require('./lib/ausgabe');

(async () => {
  const out = ausgabe('kopfzeile');
  const base = process.argv[2] || 'http://localhost:3000';
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
  const widths = []; for (let w = 1024; w <= 1920; w += 16) widths.push(w);
  out.log('Kopfzeile –', base, process.env.ONLINE ? '(mit «Team online»)' : '');
  let fehler = 0;
  for (const path of ['/', '/standorte/balingen/sea', '/impressum']) {
    for (const zu of [false, true]) {
      const p = await b.newPage({ viewport: { width: 1024, height: 800 } });
      if (process.env.ONLINE) await p.clock.install({ time: new Date('2026-12-14T10:00:00+01:00') });
      await p.goto(base + path, { waitUntil: 'networkidle' });
      if (zu) await p.evaluate(() => document.documentElement.classList.add('sk-zu'));
      const bad = []; let minFree = 1e9;
      for (const w of widths) {
        await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(60);
        const r = await p.evaluate(() => {
          const h = document.querySelector('.c-head-in'); const l = document.querySelector('.c-logo').getBoundingClientRect();
          const kids = [...h.children].filter((c) => getComputedStyle(c).display !== 'none').map((c) => c.getBoundingClientRect());
          let overlap = false; for (let i = 1; i < kids.length; i++) if (kids[i].left < kids[i - 1].right - 1) overlap = true;
          const cs = getComputedStyle(h); const gap = parseFloat(cs.columnGap) || 0; const used = kids.reduce((a, k) => a + k.width, 0) + gap * (kids.length - 1); const free = Math.round(h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - used);
          return { logoL: Math.round(l.left), over: h.scrollWidth > h.clientWidth + 1, overlap, right: Math.round(kids[kids.length - 1].right), vw: innerWidth, free };
        });
        if (r.logoL < 0 || r.over || r.overlap || r.right > r.vw || r.free < 40) bad.push(`${w}:frei=${r.free}${r.over ? ' UEBERLAUF' : ''}${r.overlap ? ' UEBERLAPPUNG' : ''}`);
        minFree = Math.min(minFree, r.free);
      }
      fehler += bad.length;
      out.log(path, zu ? 'Sidekick zu' : 'Sidekick offen', '· min. frei', minFree + ' px ·', bad.length ? 'PROBLEM ' + bad.join(' ') : 'ok');
      await p.close();
    }
  }
  out.log(fehler ? `Ergebnis: ${fehler} Problemstellen` : 'Ergebnis: Kopfzeile in allen Breiten ok');
  out.ende();
  await b.close();
  process.exitCode = fehler ? 1 : 0;
})();
