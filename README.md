# online-Agency.ai – Entwurf Relaunch v7 «Lead-Maschine» (Dezember 2026)

Lokaler Entwurf. Nichts davon ist veröffentlicht. Next.js 14 (App Router), TypeScript, Tailwind CSS.

```bash
npm install
npm run dev      # Entwicklung: http://localhost:3000
npm run build && npm run start   # Produktionsversion (für Lighthouse-Messungen)
```

Gestaltung, Bewegung und Tokens: siehe **DESIGN.md**. Liste der Visuals: **BILDLISTE.md**.
Messung, Make.com und Terminbuchung vor dem Livegang: **VEROEFFENTLICHUNG.md**.
Vorgängerstand v6 (mit Fotos und Film): `backups/neu-v5/`. Stand v7 vor dem Comic-Stil: `backups/neu-v7/`.

Standard (Dezember 2026): «Graphic Novel – comic-mix» mit Druckfarbe Gelb und Logo A, auf allen
Seiten. Comic als Erzählebene, alles Messbare im klaren Stil – siehe DESIGN.md. Werkzeug für die
Bildbehandlung: `werkzeuge/comic/`. Die Seite spricht als Team (DESIGN.md, Grundsatz 5).

Positionierung: ortsunabhängiges Team von Spezialisten. Auf der Seite Rollen statt Namen; Jan Jäger
nur im Impressum und im Datenschutz (mit Anschrift) und als Gründer in den strukturierten Daten (ohne Anschrift).
Ton: «wir».

## Grundsätze

1. **Keine Kundendaten:** keine Kundennamen, Referenzen, Fallstudien, Kundenstimmen,
   Bewertungen oder Logos – weder sichtbar noch in strukturierten Daten.
2. **Komplett digital:** keine Stockfotos, kein Film. Eigene Visuals (SVG, Code).
   Einzige Darstellung von Menschen ist die Team-Illustration.
3. **Beispiele neutral:** `beispiel-kuechenstudio.de`, keine echten Firmen.
4. **Nichts erfinden:** fehlende Angaben als `[PLATZHALTER …]` (gestrichelt).

## Schalter zum Vergleichen (alle mit noindex)

- `?stil=comic` – ganze Seite im Comic-Stil
- `?stil=klassisch` – alte Fassung «Schwarz & Signal»
- `?akzent=gruen|pink|lila` – andere Akzentfarbe (Standard Gelb)
- `?team=a|b|c` – Team-Bild Original / Duoton / Strichzeichnung (Standard B)
- `?stil=klassisch&koernung=aus` – Körnung aus
- `?cursor=aus` – normaler Mauszeiger statt Comic-Mauszeiger

## Aufbau

- `app/page.tsx` – Startseite: Start (Titelpanel + Live-Analyse), So arbeiten wir (Strip), Leistungen,
  Prüf es selbst (Live-Analyse, Vergleich, Umsatzrechner), Das bekommst du, Warum wir so arbeiten,
  Das Netzwerk, Anfrage, Fragen
- `app/grafikdesign/` – Leistungsseite «Grafik & Design» mit kostenlosem Marken-Check (strukturierte Daten: Service)
- `app/unternehmensprofil/` – Faktenseite für Suchmaschinen und KI-Systeme (strukturierte Daten: AboutPage mit Organization); Daten und Prüfdatum in `lib/profil.ts`
- `components/recht/` – Kopf-Panel «Das Kleingedruckte» und Inhaltsverzeichnis der Rechtsseiten (Impressum, Datenschutz)
- `components/Hero.tsx` + `components/SubHeroLead.tsx` – Kopfbereich der Unterseiten: Visual der Leistung, Analyse-Feld mit Quelle (Seite, Leistung, Stadt)
- `public/llms.txt` – Kurzfassung für KI-Systeme mit Links auf Profil, Leistungen und Rechtstexte
- `app/api/marken-check/` – nimmt den Marken-Check samt Logo an, prüft Typ und Größe, reicht an Make.com weiter
- `app/danke/` – Danke-Seite nach dem Funnel (noindex): 48 Stunden, nächste Schritte, Terminbuchung
- `components/home/HeroScan.tsx`, `HeroLead.tsx` – Startgrafik, scannt die eingegebene Adresse
- `components/lead/` – Live-Analyse (`LeadAnalyzer`), Bericht gegen E-Mail (`ReportForm`), Marken-Check (`MarkenCheck`),
  Terminbuchung (`Booking`, lädt erst nach Einwilligung)
- `components/visuals/` – Visuals der Leistungen (`ServiceVisuals`) und des Menüs (`MenuVis`)
- `components/anim/` – Stage (einmal ablaufen, dann stehen) und Motive des Ablaufs
- `components/ui/TeamImage.tsx` – Team-Illustration in drei Varianten, auch runde Köpfe
- `components/MenuOverlay.tsx` – Vollbild-Menü mit Mini-Visuals
- `components/home/HomeMotion.tsx` – Fixieren des Ablaufs mit GSAP + ScrollTrigger (nur Desktop)
- `components/FunnelOverlay.tsx`, `FunnelForm.tsx` – Anfrage in 4 Schritten (Ziel → Website →
  Zeitrahmen → Kontakt), danach Weiterleitung auf `/danke`
- `components/Hero.tsx`, `LiveAnalyzerSection.tsx`, `ComparisonMatrix.tsx`, `FunnelSection.tsx`, `FAQ.tsx` –
  Bausteine der SEO-Unterseiten (/seo-geo, /standorte/…). Titel, H1, Adressen, Meta und strukturierte
  Daten unverändert; die Live-Analyse mit Bericht ist dort der wichtigste Einstieg.
- `components/JsonLd.tsx` – bisherige strukturierte Daten, nur auf den Unterseiten
- `components/home/HomeJsonLd.tsx` – strukturierte Daten der Startseite (ohne Bewertungen, ohne Projekte)
- `lib/site.ts` – Name, E-Mail, Termin-Link. **Platzhalter hier ersetzen.**
- `components/comic/ComicFooter.tsx` – Footer «Rückseite eines Comicheftes» (alle Seiten, DESIGN.md 10a)
- `lib/report.ts` – Inhalt des Berichts (7 Prüfpunkte, «was es kostet, nichts zu tun», 3 Schritte)
- `lib/leadSource.ts` – Herkunft jeder Anfrage (Button, Abschnitt, Seite, UTM)
- `lib/track.ts` – Ereignisse an Google Analytics, nur nach Einwilligung
- `vorlagen/bericht-email.html` – Vorlage für die Bericht-E-Mail (Make.com füllt die Felder)

## Platzhalter ersetzen

In `lib/site.ts`: `bookingUrl` (Cal.com oder Calendly), `bookingConsent` (Name des Dienstes in
Usercentrics). Bis dahin ist der Termin-Block ausgeblendet (VEROEFFENTLICHUNG.md, Abschnitt 1).

## Formularversand

`lib/submitFunnel.ts` sendet das Anfrage-JSON an unseren Server (`/api/anfrage`, Bremse pro IP),
der es an den Make.com-Webhook aus `MAKE_WEBHOOK_URL` weiterleitet (`.env.local`; ersatzweise
`NEXT_PUBLIC_MAKE_WEBHOOK_URL`). Die Webhook-Adresse steht nie im Browser-Code. Ohne Webhook wird
der Versand nur simuliert. Neu im JSON: `website` und `message`
(beide optional). Die Werte für `speed` sind gleich geblieben (`express-48h`, `sieben-tage`,
`dreissig-tage`). Neu: Feld `ereignis` (`anfrage_gesendet` oder `bericht_angefordert`) und
`quelle` (Button, Abschnitt, Seite, Einstiegsseite, UTM). Details: VEROEFFENTLICHUNG.md.

## Echte Funktionen

- Live-Analyse, Vergleich: echte Server-Abfrage über `/api/analyze` (7 technische Grundlagen).
- Marken-Check: Upload über `/api/marken-check` (Ereignis `marken_check_angefordert`, Webhook `MAKE_WEBHOOK_URL`).
- Umsatzrechner: rechnet im Browser; die Steigerung ist eine einstellbare Annahme.
- Bericht anfordern: über `/api/bericht` an denselben Webhook (`MAKE_WEBHOOK_URL`, ersatzweise `NEXT_PUBLIC_MAKE_WEBHOOK_URL`).
- Anfrage-Funnel: über `/api/anfrage` an denselben Webhook (Ereignis `anfrage_gesendet`).

## Schutz

- `/intern/lead-scout` und `/api/lead-scout`: Passwort per HTTP Basic Auth (`middleware.ts`,
  Variablen `LEADSCOUT_USER`, `LEADSCOUT_PASSWORD`; ohne beide gesperrt).
- Bremse pro IP für Analyse, Vergleich, Bericht, Marken-Check: 10 pro Stunde, 30 pro Tag (`lib/grenze.ts`,
  optional Upstash über `UPSTASH_REDIS_REST_URL` und `UPSTASH_REDIS_REST_TOKEN`).
- Website-Analyse nur für öffentliche Adressen, mit Zeitlimit, Größengrenze und geprüften Weiterleitungen
  (`lib/sichererAbruf.ts`). Details: VEROEFFENTLICHUNG.md, Abschnitte 6 und 7.

## Einwilligung

Usercentrics wird erst nach dem Laden der Seite nachgeladen (`next/script`, `lazyOnload`).
Google Analytics bleibt wie bisher als `type="text/plain"` blockiert, bis Usercentrics es nach Einwilligung freigibt.
Die Einwilligungslogik ist unverändert. Ereignisse (`lib/track.ts`) werden nur gesendet, wenn Analytics
freigegeben ist. Der Terminkalender wird erst nach Einwilligung für den Buchungsdienst eingebettet.

## Prüfwerkzeuge (`tools/`)

Werkzeuge für die Prüfungen nach jeder Änderung. Sie gehören nicht zur Website und werden von
Vercel nicht gebraucht. Jedes Werkzeug zeigt sein Ergebnis im Terminal und legt es zusätzlich
als Textdatei in `qa/pruefungen/` ab (`qa/` wird nicht committet). Voraussetzung: Google Chrome
ist installiert.

Einmalig einrichten:

```bash
cd tools && npm install && npx playwright install webkit && cd ..
```

Für die Messungen die Produktionsversion starten (in einem eigenen Terminal):

```bash
npm run build && npm run start
```

| Prüfung | Aufruf | Was geprüft wird |
|---|---|---|
| Seitenvergleich | siehe unten | Titel, Meta, JSON-LD, H1–H3 und Text in `<main>` aller Seiten vorher/nachher |
| Rechtstext | `python3 tools/rechtstext.py qa/seiten/vorher qa/seiten/nachher` | Impressum und Datenschutz Wort für Wort unverändert |
| Kontrast | `node tools/contrast.js http://localhost:3000` | alle sichtbaren Texte AA, kein Text auf Rasterpunkten (1440 und 390 px; andere Seite oder Breite: `node tools/contrast.js http://localhost:3000/impressum 390`) |
| Gesichter | `node tools/faces.js` | im Startbereich liegt nichts auf einem Gesicht, im Comic-Strip liegt auf Handy und Tablet nichts auf den Bildern (13 Breiten, 320–1920 px; Safari-Engine: `ENGINE=webkit node tools/faces.js`) |
| Raster frei | `node tools/raster.js` | kein Rastermuster über oder hinter Text, Tabellen und Formularfeldern – Startseite mit Analyse-Ergebnis, Bericht-Formular, «gesendet» und Vergleich, dazu vier Unterseiten (390 und 1024–1920 px; mit Animationen: `MOTION=1`, Safari-Engine: `ENGINE=webkit`) |
| Handy | `node tools/handy.js` | kein seitliches Wischen (Überlauf), nichts abgeschnitten: Logo mit Abstand zum Rand, Leiste unten für jede Rolle vollständig (320–430 px, Chromium und WebKit, mit offenem Menü und Funnel; Bildschirmfotos nach `qa/handy/` mit `SCREENSHOTS=1`) |
| Kopfzeile | `ONLINE=1 node tools/headcheck.js` | Logo nie abgeschnitten, nichts überlappt (1024–1920 px, mit «Team online») |
| Lighthouse | `bash tools/lighthouse.sh` | Leistung (Ziel über 90) und Barrierefreiheit (Ziel 100), Ergebnisse in `qa/lighthouse/` |

Ohne Adresse prüfen die Werkzeuge `http://localhost:3000`. Läuft die Seite auf einem anderen
Port, die Adresse anhängen, z. B. `node tools/faces.js http://localhost:3105`. Lighthouse nur
bei ruhigem Rechner messen, sonst fallen die Werte zu niedrig aus.

**Seitenvergleich vorher/nachher** (Pflicht bei Änderungen an Unterseiten):

```bash
npm run build && bash tools/seiten-sichern.sh vorher      # vor der Änderung
# … Änderung …
npm run build && bash tools/seiten-sichern.sh nachher     # nach der Änderung
python3 tools/strengvergleich.py qa/seiten/vorher qa/seiten/nachher
```

Jede gemeldete Abweichung muss freigegeben sein; sonst zurücknehmen.
