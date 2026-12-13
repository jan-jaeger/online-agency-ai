// Raster frei: Liegt ein Rastermuster (Punkte aus radial-gradient, auch in ::before/::after)
// sichtbar über oder hinter Text, Tabellen, Buttons oder Formularfeldern?
// Vorgehen je Muster: Bildausschnitt mit und ohne dieses Muster vergleichen. Ändern sich
// Bildpunkte innerhalb eines Text- oder Feldbereichs, ist das Muster dort sichtbar → Fund.
// Zustände Startseite: vor der Analyse, Ergebnis, Bericht-Formular, Bericht gesendet, Vergleich.
// Unterseiten: nur Grundzustand. Formulare gehen lokal ohne Webhook nirgendwohin.
// Gegen eine Live-Adresse wird der Bericht nicht gesendet (keine Testformulare), siehe LIVE_ANALYSE.
// Aufruf: node tools/raster.js [Adresse] [Breiten]
//   Standard: http://localhost:3000, Breiten 390,1024,1180,1280,1366,1440,1470,1536,1680,1920
//   MOTION=1: mit Animationen (sonst reduzierte Bewegung). ENGINE=webkit: Safari-Engine.
//   SEITEN=/,/seo-geo  (Standard: Startseite und vier Unterseiten)
const pw = require('playwright');
const ausgabe = require('./lib/ausgabe');

const BASE = process.argv[2] || 'http://localhost:3000';
// Gegen die Live-Seite: Analyse nur in diesen Breiten, Vergleich nur in der vorletzten; Bericht wird nie gesendet
const LIVE_ANALYSE = (process.env.LIVE_ANALYSE || '390,1024,1470,1920').split(',').map(Number);
const BREITEN = (process.argv[3] || '390,1024,1180,1280,1366,1440,1470,1536,1680,1920').split(',').map(Number);
const SEITEN = (process.env.SEITEN || '/,/seo-geo,/grafikdesign,/standorte/basel,/standorte/balingen/meta-ads').split(',');
const ENGINE = process.env.ENGINE || 'chromium';

/* Im Browser: Muster-Ebenen und Inhalte sammeln, Kandidaten (Überschneidungen) bilden */
function sammle() {
  const isDot = (bg) => bg && bg !== 'none' && /radial-gradient/.test(bg);
  const sichtbar = (el) => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05; };
  const doc = (r) => ({ x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height });
  const ebenen = [];
  let n = 0;
  for (const el of document.querySelectorAll('body *')) {
    if (!sichtbar(el)) continue;
    // fixierte Leisten (Kopfzeile, Seitenleisten) verdecken Inhalt beim Scrollen nur – kein Überlappen
    if (/fixed|sticky/.test(getComputedStyle(el).position) || el.closest('.c-head, .c-mbar')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    for (const pseudo of ['', '::before', '::after']) {
      const s = getComputedStyle(el, pseudo || null);
      if (pseudo && (s.content === 'none' || s.content === 'normal')) continue;
      if (!isDot(s.backgroundImage)) continue;
      if (!el.dataset.rt) el.dataset.rt = String(++n);
      const rand = pseudo ? 40 : 0; // Pseudo-Elemente: großzügig um das Element (Versatz/inset)
      ebenen.push({ id: el.dataset.rt, pseudo, name: el.tagName.toLowerCase() + '.' + String(el.className).trim().split(/\s+/).slice(0, 3).join('.') + pseudo, box: { x: r.left + scrollX - rand, y: r.top + scrollY - rand, w: r.width + 2 * rand, h: r.height + 2 * rand } });
    }
  }
  const inhalte = [];
  const seen = new Set();
  // Inhalte in fixierten Leisten (Kopfzeile, Seitenleisten, Leiste unten) wandern beim Scrollen mit – nicht prüfen
  const fixiert = (el) => { for (let a = el; a && a !== document.body; a = a.parentElement) if (/fixed|sticky/.test(getComputedStyle(a).position)) return true; return false; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const t = w.currentNode;
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || seen.has(el) || el.closest('[aria-hidden=true],.sr-only,svg,script,style')) continue;
    seen.add(el);
    if (fixiert(el)) continue;
    if (!sichtbar(el)) continue;
    const rg = document.createRange(); rg.selectNodeContents(t);
    for (const r of rg.getClientRects()) if (r.width > 2 && r.height > 2) inhalte.push({ name: 'Text «' + t.textContent.trim().slice(0, 40) + '»', box: doc(r) });
  }
  for (const el of document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, select, table, button')) {
    if (!sichtbar(el) || el.closest('[aria-hidden=true]') || fixiert(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 2 && r.height > 2) inhalte.push({ name: (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' ? 'Feld ' + (el.name || el.type || '') : el.tagName.toLowerCase()) + (el.getAttribute('aria-label') ? ' «' + el.getAttribute('aria-label').slice(0, 30) + '»' : ''), box: doc(r), feld: true });
  }
  const schnitt = (a, b) => { const x = Math.max(a.x, b.x), y = Math.max(a.y, b.y), x2 = Math.min(a.x + a.w, b.x + b.w), y2 = Math.min(a.y + a.h, b.y + b.h); return x2 - x > 1 && y2 - y > 1 ? { x, y, w: x2 - x, h: y2 - y } : null; };
  const kandidaten = [];
  for (const e of ebenen) for (const i of inhalte) { const s = schnitt(e.box, i.box); if (s) kandidaten.push({ ebene: e, inhalt: i.name, box: s }); }
  return { ebenen: ebenen.length, kandidaten, H: document.documentElement.scrollHeight, W: document.documentElement.clientWidth };
}

/* Im Browser: zwei PNGs (Base64) vergleichen, geänderte Bildpunkte je Rechteck zählen */
async function vergleiche({ a, a2, b, a3, rects }) {
  const lade = (s) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.src = 'data:image/png;base64,' + s; });
  const [ia, ia2, ib, ia3] = await Promise.all([lade(a), lade(a2), lade(b), lade(a3)]);
  const px = (im) => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); return g.getImageData(0, 0, im.width, im.height).data; };
  const A = px(ia), A2 = px(ia2), B = px(ib), A3 = px(ia3), W = ia.width;
  const d = (P, Q, i) => Math.abs(P[i] - Q[i]) + Math.abs(P[i + 1] - Q[i + 1]) + Math.abs(P[i + 2] - Q[i + 2]);
  return rects.map((r) => {
    let n = 0;
    for (let y = Math.max(0, Math.floor(r.y)); y < Math.min(ia.height, Math.ceil(r.y + r.h)); y++)
      for (let x = Math.max(0, Math.floor(r.x)); x < Math.min(W, Math.ceil(r.x + r.w)); x++) {
        const i = (y * W + x) * 4;
        // nur ruhige Bildpunkte: vor, zwischen und nach dem Ausblenden gleich (keine Animation, kein Nachladen)
        if (d(A, A2, i) > 12 || d(A, A3, i) > 12) continue;
        if (d(A, B, i) > 40) n++;
      }
    return n;
  });
}

/* warten, bis die Seite stillsteht (Ergebnisse klappen auf, Bilder laden) – sonst stimmen die Positionen nicht */
async function stillstand(p) {
  let vorher = -1, gleich = 0;
  for (let i = 0; i < 40 && gleich < 3; i++) {
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    gleich = h === vorher ? gleich + 1 : 0;
    vorher = h;
    await p.waitForTimeout(300);
  }
  return vorher;
}

async function pruefeZustand(p, out, wo, versuch = 0) {
  await p.evaluate(() => document.querySelectorAll('[data-rt]').forEach((e) => e.removeAttribute('data-rt')));
  const hoehe = await stillstand(p);
  const daten = await p.evaluate(sammle);
  if (!daten.kandidaten.length) return 0;
  // je Muster-Ebene: Ausschnitt mit/ohne Muster vergleichen
  const proEbene = new Map();
  for (const k of daten.kandidaten) { const key = k.ebene.id + k.ebene.pseudo; if (!proEbene.has(key)) proEbene.set(key, { ebene: k.ebene, liste: [] }); proEbene.get(key).liste.push(k); }
  let funde = 0;
  const VH = await p.evaluate(() => innerHeight);
  const meldungen = [];
  for (const { ebene, liste: alle } of proEbene.values()) {
    // in Stücke teilen, die ins Fenster passen (Aufnahmen im normalen Fenster, nicht als Ganzseite:
    // Ganzseiten-Fotos vergrößern das Fenster kurz und lösen Einblend-Animationen aus)
    alle.sort((m, n) => m.box.y - n.box.y);
    const stuecke = [];
    for (const k of alle) { const s = stuecke[stuecke.length - 1]; if (s && k.box.y + Math.min(k.box.h, VH - 80) - s.y0 <= VH - 80) s.liste.push(k); else stuecke.push({ y0: k.box.y, liste: [k] }); }
    const getroffenAlle = new Set();
    for (const { y0: top, liste } of stuecke) {
      await p.evaluate((y) => scrollTo(0, Math.max(0, y - 40)), top);
      await p.waitForTimeout(250);
      const sy = await p.evaluate(() => scrollY);
      const x0 = Math.max(0, Math.min(...liste.map((k) => k.box.x))), y0 = Math.max(sy, Math.min(...liste.map((k) => k.box.y)));
      const x1 = Math.min(daten.W, Math.max(...liste.map((k) => k.box.x + k.box.w))), y1 = Math.min(sy + VH, Math.max(...liste.map((k) => k.box.y + k.box.h)));
      if (x1 - x0 < 2 || y1 - y0 < 2) continue;
      const clip = { x: x0, y: y0 - sy, width: x1 - x0, height: y1 - y0 };
      const shot = async () => (await p.screenshot({ clip, animations: 'disabled' })).toString('base64');
      const sel = `[data-rt="${ebene.id}"]${ebene.pseudo}`;
      const dpr = await p.evaluate(() => devicePixelRatio);
      const rects = liste.map((k) => ({ x: (k.box.x - x0) * dpr, y: (k.box.y - y0) * dpr, w: k.box.w * dpr, h: k.box.h * dpr }));
      // zweimal messen: Fund zählt nur, wenn beide Messungen ihn bestätigen (gegen Zufallstreffer)
      let getroffen = null;
      for (let lauf = 0; lauf < 2 && (getroffen === null || getroffen.size); lauf++) {
        const a = await shot();
        const a2 = await shot();
        const st = await p.addStyleTag({ content: `${sel}{background-image:none!important}` });
        const b = await shot();
        await st.evaluate((n) => n.remove());
        await p.waitForTimeout(50);
        const a3 = await shot();
        const zahlen = await p.evaluate(vergleiche, { a, a2, b, a3, rects });
        const jetzt = new Set();
        // Schwelle: ein Punktmuster ändert mindestens 2 % der Fläche (Punkte decken rund 8–12 % ab);
        // einzelne Kantenpunkte der Schrift (Kantenglättung) zählen nicht
        liste.forEach((k, i) => { const flaeche = rects[i].w * rects[i].h; if (zahlen[i] > Math.max(24, 0.02 * flaeche)) jetzt.add(k.inhalt); });
        getroffen = getroffen === null ? jetzt : new Set([...getroffen].filter((x) => jetzt.has(x)));
      }
      getroffen.forEach((x) => getroffenAlle.add(x));
    }
    if (getroffenAlle.size) { funde += getroffenAlle.size; meldungen.push(`  FUND ${wo}: Muster ${ebene.name} sichtbar bei ${[...getroffenAlle].slice(0, 6).join(', ')}${getroffenAlle.size > 6 ? ` (+${getroffenAlle.size - 6})` : ''}`); }
  }
  // Hat sich die Seite während der Messung verändert, gelten die Positionen nicht: einmal neu messen
  if (funde && versuch === 0 && (await p.evaluate(() => document.documentElement.scrollHeight)) !== hoehe) return pruefeZustand(p, out, wo, 1);
  meldungen.forEach((m) => out.log(m));
  return funde;
}

(async () => {
  const out = ausgabe('raster');
  out.log(`Raster frei – ${BASE} · ${ENGINE}${process.env.MOTION ? ' · mit Animationen' : ''}`);
  const b = await pw[ENGINE].launch(ENGINE === 'chromium' ? { channel: process.env.PW_CHANNEL || 'chrome' } : {});
  let gesamt = 0;
  for (const W of BREITEN) {
    for (const seite of SEITEN) {
      // Lokal: eigene Test-Adresse je Durchgang, damit die Bremse (10 Analysen pro Stunde) nicht greift.
      // Bei Vercel wird dieser Wert vom Server überschrieben und wirkt nicht.
      const lokal = /localhost|127\.0\.0\.1/.test(BASE);
      const ctx = await b.newContext({ viewport: { width: W, height: 900 }, reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce', extraHTTPHeaders: lokal ? { 'x-real-ip': `10.9.${W % 250}.${Math.floor(Math.random() * 250)}` } : {} });
      await ctx.route(/usercentrics|googletagmanager|google-analytics/, (r) => r.fulfill({ body: '' }));
      const p = await ctx.newPage();
      await p.goto(BASE + seite, { waitUntil: 'networkidle' });
      const H = await p.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < H; y += 800) { await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(process.env.MOTION ? 250 : 40); }
      await p.waitForTimeout(process.env.MOTION ? 1500 : 200);
      let n = await pruefeZustand(p, out, `${W} px ${seite}`);
      // Live: kein Formular absenden (Bericht), Analyse nur in wenigen Breiten (Grenze 10/Stunde)
      const analyseHier = lokal || LIVE_ANALYSE.includes(W);
      if (seite === '/' && analyseHier) {
        const f = p.locator('#start form[data-pruefen]').first();
        if (await f.count()) {
          await f.locator('input').first().fill('example.com');
          await f.locator('button[type=submit]').first().click();
          const da = await p.waitForSelector('#ergebnis form', { timeout: 40000 }).then(() => true, () => false);
          if (!da) out.log(`  HINWEIS ${W} px: Analyse-Ergebnis ist nicht erschienen, Zustand nur teilweise geprüft`);
          if (process.env.BILDER) await p.locator('#ergebnis').screenshot({ path: `${process.env.BILDER}/ergebnis-${W}.png` }).catch(() => {});
          await p.waitForTimeout(process.env.MOTION ? 2500 : 400);
          n += await pruefeZustand(p, out, `${W} px / Ergebnis + Bericht-Formular`);
          const bf = p.locator('#ergebnis form').first();
          if (lokal && (await bf.count())) {
            await bf.locator('input[type=email]').fill('test@example.com');
            await bf.locator('input[type=checkbox]').first().check({ force: true });
            await bf.locator('button[type=submit]').click();
            await p.waitForTimeout(2500);
            n += await pruefeZustand(p, out, `${W} px / Bericht gesendet`);
          }
        }
        const v = p.locator('#pruefen form').first();
        if ((lokal || W === LIVE_ANALYSE[LIVE_ANALYSE.length - 2]) && (await v.count())) {
          const felder = v.locator('input[inputmode=url], input[type=url]');
          const k = await felder.count();
          const werte = ['example.com', 'example.org', 'example.net'];
          for (let i = 0; i < k; i++) await felder.nth(i).fill(werte[i] || 'example.com');
          await v.locator('button[type=submit]').first().click();
          await p.waitForTimeout(9000);
          n += await pruefeZustand(p, out, `${W} px / Vergleich`);
        }
      }
      out.log(`${W} px ${seite}: ${n ? n + ' Fund(e)' : 'frei'}`);
      gesamt += n;
      await ctx.close();
    }
  }
  out.log(gesamt ? `Ergebnis: ${gesamt} Fund(e) – Muster liegt über oder hinter Inhalt` : 'Ergebnis: kein Rastermuster über oder hinter Text, Tabellen und Feldern');
  out.ende();
  await b.close();
  process.exitCode = gesamt ? 1 : 0;
})();
