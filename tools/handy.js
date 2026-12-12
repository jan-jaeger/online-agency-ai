// Handy-Prüfung: seitlicher Überlauf, abgeschnittene Elemente, Logo-Abstand, Leiste unten.
// - Überlauf: Die Sicherung (overflow-x: clip am Seitenrahmen) wird für die Prüfung abgeschaltet,
//   damit die eigentliche Ursache auffällt. Gemeldet wird jedes Element, das über den Bildschirm
//   hinausragt (ausser es liegt in einem Bereich, der selbst sauber abschneidet oder scrollt).
// - Leiste unten: Namensschild, Avatar, Sprechblase und Button vollständig sichtbar, Schild nicht
//   über dem Avatar – für jede Rolle (alle Abschnitte werden einmal angesteuert).
// - Logo: vollständig sichtbar, mindestens 8 px Abstand zum Rand.
// Zustände: Startseite, Unterseite, Impressum, Danke-Seite, offenes Menü, offener Funnel.
// Aufruf: node tools/handy.js [Adresse] [Breiten]
//   Standard: http://localhost:3000, Breiten 320,360,375,390,414,430
//   ENGINES=chromium,webkit (Standard: beide; webkit = Safari-Engine)
//   SCREENSHOTS=1: Bildschirmfotos nach qa/handy/
const pw = require('playwright');
const fs = require('fs');
const path = require('path');
const ausgabe = require('./lib/ausgabe');

const BASE = process.argv[2] || 'http://localhost:3000';
const BREITEN = (process.argv[3] || '320,360,375,390,414,430').split(',').map(Number);
const ENGINES = (process.env.ENGINES || 'chromium,webkit').split(',');
const SEITEN = [['/', ''], ['/seo-geo', ''], ['/impressum', ''], ['/danke', ''], ['/', 'menü'], ['/', 'funnel']];
const SHOTS = process.env.SCREENSHOTS ? path.join(__dirname, '..', 'qa', 'handy') : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

function ueberlauf() {
  const vw = document.documentElement.clientWidth;
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '');
  const funde = [];
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    // unsichtbar: durchsichtige Effekt-Ebenen (z. B. Klick-Stern) und nur für Vorleseprogramme (sr-only)
    let unsichtbar = false;
    for (let a = el; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (+s.opacity === 0 || (s.clip && s.clip !== 'auto') || a.classList.contains('sr-only')) { unsichtbar = true; break; } }
    if (unsichtbar) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.right <= vw + 0.5 && r.left >= -0.5) continue;
    // wird es von einem Vorfahren sauber abgeschnitten oder liegt es in einem Scrollbereich?
    let a = el.parentElement, ok = false;
    while (a && a !== document.body) {
      const o = getComputedStyle(a);
      if (/(hidden|clip|auto|scroll)/.test(o.overflowX) && !a.classList.contains('site-frame')) { const ar = a.getBoundingClientRect(); if (ar.right <= vw + 0.5 && ar.left >= -0.5) { ok = true; break; } }
      if (o.clipPath !== 'none' && o.clipPath) { const ar = a.getBoundingClientRect(); if (ar.right <= vw + 0.5 && ar.left >= -0.5) { ok = true; break; } }
      a = a.parentElement;
    }
    if (ok) continue;
    // nur das äußerste betroffene Element melden
    if (funde.some((f) => f.el.contains(el))) continue;
    funde.push({ el, txt: `${name(el)} (${Math.round(r.left)} bis ${Math.round(r.right)} px)` });
  }
  return { breit: document.documentElement.scrollWidth, vw, funde: funde.map((f) => f.txt) };
}

function leisteUndLogo() {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const probleme = [];
  const ganz = (el, n, rand = 0) => { if (!el) return; const r = el.getBoundingClientRect(); if (!r.width) return; if (r.left < rand - 0.5 || r.right > vw - rand + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) probleme.push(`${n} nicht vollständig sichtbar (${Math.round(r.left)}–${Math.round(r.right)} px)`); };
  // Text im Element abgeschnitten (z. B. Ellipse oder überlaufender Text)
  const abgeschnitten = (el, n) => { if (el && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') probleme.push(`${n}: Text abgeschnitten`); };
  const logo = document.querySelector('.c-head .c-logo, header a[href="/"]');
  ganz(logo, 'Logo', 8);
  const bar = document.querySelector('.c-mbar');
  if (bar && getComputedStyle(bar).display !== 'none') {
    const schild = bar.querySelector('.c-namensschild'), av = bar.querySelector('.c-mbar-who > :first-child'), blase = bar.querySelector('.c-mbar-blase'), cta = bar.querySelector('.c-mbar-cta');
    ganz(schild, 'Namensschild «' + (schild?.textContent || '') + '»'); ganz(av, 'Avatar'); ganz(blase, 'Sprechblase'); ganz(cta, 'Button «Kostenlose Analyse»');
    abgeschnitten(schild, 'Namensschild'); abgeschnitten(cta, 'Button');
    if (schild && av) { const s = schild.getBoundingClientRect(), a = av.getBoundingClientRect(); if (s.left < a.right - 0.5 && s.right > a.left && s.top < a.bottom && s.bottom > a.top) probleme.push(`Namensschild «${schild.textContent}» liegt über dem Avatar`); }
    if (blase && cta) { const s = blase.getBoundingClientRect(), c = cta.getBoundingClientRect(); if (s.right > c.left + 0.5) probleme.push('Sprechblase reicht in den Button'); }
  }
  return probleme;
}

(async () => {
  const out = ausgabe('handy');
  out.log('Handy-Prüfung –', BASE, '·', ENGINES.join(', '));
  let gesamt = 0;
  for (const en of ENGINES) {
    const b = await pw[en].launch(en === 'chromium' ? { channel: process.env.PW_CHANNEL || 'chrome' } : {});
    for (const w of BREITEN) for (const [seite, zustand] of SEITEN) {
      const ctx = await b.newContext({ viewport: { width: w, height: 760 }, hasTouch: true, isMobile: en === 'chromium', deviceScaleFactor: 2 });
      await ctx.route(/usercentrics|googletagmanager|google-analytics/, (r) => r.fulfill({ body: '' }));
      const p = await ctx.newPage();
      await p.goto(BASE + seite, { waitUntil: 'load' });
      await p.addStyleTag({ content: '.site-frame, body, html { overflow-x: visible !important; }' });
      await p.waitForTimeout(600);
      const wo = `${en} ${w} px ${seite}${zustand ? ' + ' + zustand : ''}`;
      let funde = [];
      // Logo und Leiste oben auf der Seite
      funde.push(...(await p.evaluate(leisteUndLogo)));
      if (zustand === 'menü') { await p.locator('.c-menu-btn').first().evaluate((e) => e.click()); await p.waitForTimeout(700); }
      if (zustand === 'funnel') { await p.locator('.c-mbar-cta').first().evaluate((e) => e.click()); await p.waitForTimeout(900); }
      if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `${en}-${w}-${(seite.slice(1) || 'start').replace(/\//g, '_')}${zustand ? '-' + zustand : ''}.png`) });
      // Ohne Menü/Funnel: Seite einmal ganz durchscrollen (Einblend-Animationen), jede Rolle der Leiste prüfen
      if (!zustand) {
        const ids = await p.evaluate(() => [...document.querySelectorAll('main section[id]')].map((s) => s.id));
        const gesehen = new Set();
        for (const id of ids) {
          await p.evaluate((i) => document.getElementById(i).scrollIntoView(), id);
          await p.waitForTimeout(450);
          const rolle = await p.locator('.c-mbar .c-namensschild').innerText().catch(() => '');
          if (rolle && !gesehen.has(rolle)) { gesehen.add(rolle); funde.push(...(await p.evaluate(leisteUndLogo)).filter((x) => !x.startsWith('Logo')).map((x) => `[${rolle}] ${x}`)); }
        }
        const H = await p.evaluate(() => document.body.scrollHeight);
        for (let y = 0; y < H; y += 500) { await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(60); }
        await p.waitForTimeout(400);
      }
      const u = await p.evaluate(ueberlauf);
      if (u.breit > u.vw) funde.push(`Seite ist ${u.breit} px breit statt ${u.vw} px`);
      funde.push(...u.funde.map((f) => 'ragt hinaus: ' + f));
      funde = [...new Set(funde)];
      out.log(funde.length ? `FUND ${wo}:\n   ${funde.join('\n   ')}` : `ok   ${wo}`);
      gesamt += funde.length;
      await ctx.close();
    }
    await b.close();
  }
  out.log(gesamt ? `Ergebnis: ${gesamt} Fund(e) – bitte korrigieren` : 'Ergebnis: kein Überlauf, nichts abgeschnitten');
  out.ende();
  process.exitCode = gesamt ? 1 : 0;
})();
