# CLAUDE.md – online-Agency.ai

Arbeitsordner für die Website online-agency.ai: dieser Klon von
`github.com/jan-jaeger/online-agency-ai`, Arbeitszweig `redesign`. Der alte Ordner
`Dokumente/Projekt Claude/Projekte/online-agency-redesign` ist nur noch Archiv und wird nicht
mehr verändert.

Ausführlich: `DESIGN.md` (Gestaltung), `README.md` (Aufbau), `VEROEFFENTLICHUNG.md`
(Livegang, Umgebungsvariablen, Schutz), `BILDLISTE.md` (Visuals). Bei Widerspruch gilt
die ausführliche Datei; diese hier fasst nur die Regeln zusammen.

## Projekt und Positionierung

- Next.js 14 (App Router), TypeScript, Tailwind. Start: `npm run dev`, Messungen mit
  `npm run build && npm run start`.
- Ortsunabhängiges Netzwerk von Spezialisten (SEO, Grafik, Social Media, Ads …). Stark
  automatisierte Abläufe, Umsetzung durch Menschen.
- **Team-Sprache:** immer «wir», Absender «Team online-Agency.ai». Ruhig, kurze Sätze,
  kein Hype, keine Ausrufezeichen, keine Superlative, keine Floskeln.
- **Rollen statt Namen:** Name und Anschrift von Jan Jäger nur im Impressum, im Datenschutz
  und im Unternehmensprofil; in den strukturierten Daten nur als Gründer, ohne Anschrift.
  Weitere Personen aus dem Netzwerk werden nicht genannt.
- **Keine Kundendaten:** keine Kundennamen, Referenzen, Fallstudien, Kundenstimmen,
  Bewertungen oder Logos – weder sichtbar noch in strukturierten Daten.
- **Keine fremden Firmennamen.** Beispiele nur mit `beispiel-kuechenstudio.de` und dem
  Etikett «Beispiel».
- **Nichts erfinden:** keine Zahlen, Preise, Zitate oder Garantien. Fehlendes als
  `[PLATZHALTER …]` (gestrichelt). Fachliche Grenzwerte nur mit Quellenlink.
- Der Automatisierungsdienst heißt auf der Seite «Verteilzentrale»; sein Name steht nur in
  Einwilligungstexten, Datenschutz und `VEROEFFENTLICHUNG.md`.
- Impressum- und Datenschutztext (eRecht24) bleiben Wort für Wort unverändert.

## Stil

- Richtung **«Graphic Novel – comic-mix»**: Comic-Ebene (Papier, Tusche, Druckfarbe
  **Gelb #FFE600**) für Erzählung, Kopf, Leisten und Footer; klare Ebene für alles
  Messbare (Analyse, Funnel, FAQ, Inhalte der Unterseiten).
- **Logo A:** gelbe Sprechblase mit «oa», daneben «online-**Agency**.ai».
- **Comic-Akzente** in den klaren Abschnitten nur mit den Bausteinen aus `app/akzente.css`
  (Panel, Nummern-Plakette, Marker, Stempel, Panel-Wechsel).
- **Gesichter frei:** In Comic-Bildern liegt nie etwas auf einem Gesicht – kein Textkasten,
  keine Sprechblase, kein Stern, keine Karte. Auf allen Breiten prüfen.
- **Kein Text auf Rasterpunkten.** Rasterpunkte nur in Schatten, Rinnsteinen, textfreien
  Flächen und Bildern. Text immer einfarbig und scharf, Kontrast mindestens AA.
- Eine Schrift (Geist, für Werte Geist Mono), genau ein Akzent.
- **Verboten:** Terminal-Optik, Glow, Glas-Effekte, Lila-Blau-Verläufe, Versal-Labels,
  zweite Display-Schrift, weiches Scrollen (Lenis), Emojis, Roboter/Gehirne, Stockfotos,
  Film, automatische Pop-ups.

## SEO-Regeln für die Unterseiten

- Titel, H1–H3, Meta-Beschreibung, URLs und strukturierte Daten (JSON-LD) der Unterseiten
  nur mit ausdrücklicher Freigabe ändern.
- Vor und nach jeder Änderung alle Seiten vergleichen (Titel, Meta, Überschriften, Links,
  JSON-LD) und die Abweichungen melden. Nicht freigegebene Abweichungen zurücknehmen.
- Geänderte oder neue Leistungsseiten auch in `public/llms.txt` und in der Sitemap prüfen.

## Git

- Nie direkt auf `main` arbeiten oder pushen. Jede Arbeit auf einem eigenen Zweig
  (derzeit `redesign`).
- Commits lokal sind erlaubt; **Push nur nach Jans OK**, und nur den genannten Zweig.
- **Keine geheimen Werte im Code oder in Commits:** keine Webhook-Adressen, Passwörter,
  Schlüssel oder Tokens. `.env`-Dateien werden nie eingecheckt; die Vorlage
  `.env.local.example` enthält nur Namen. Vor jedem Commit danach suchen.
- In Vercel und an der Live-Seite nichts ändern, außer Jan bittet ausdrücklich darum.
- **Sicherungen über Git-Commits** statt Kopien in `backups/`: vor größeren Änderungen
  einen sauberen Commit-Stand herstellen, damit man jederzeit zurück kann.

## Prüfungen nach jeder Änderung

Werkzeuge und Aufrufe: `README.md`, Abschnitt «Prüfwerkzeuge» (`tools/`).

- Lighthouse (Handy): Leistung über 90, Barrierefreiheit 100. Messen mit der
  Produktionsversion und bei ruhigem Rechner.
- Kontrast AA für alle Texte, kein Text auf Rasterpunkten, Gesichter frei.
- Raster frei (`tools/raster.js`): kein Punktmuster über oder hinter Text, Tabellen und Feldern.
- Handy (`tools/handy.js`, 320–430 px, Chromium und WebKit): kein seitliches Wischen, nichts
  abgeschnitten (Logo, Leiste unten), Gesichter frei auch im Comic-Strip.
- Seitenvergleich vorher/nachher (siehe SEO-Regeln).
- Screenshots in `qa/` ablegen – der Ordner wird nicht committet (`.gitignore`).
- Analytics nur nach Einwilligung über Usercentrics (Consent Mode v2, Standard «denied»).
- Prüfwerkzeuge dürfen gegen die Live-Seite niemals Formulare absenden (Funnel, Bericht,
  Marken-Check). Jede Anfrage löst dort eine echte Mail und eine Telegram-Nachricht aus.

## Offene Punkte

- ~~**Git-Autor nach dem Livegang umstellen**~~ – erledigt am 12.12.2026: Commits in diesem
  Repository laufen lokal (`git config --local user.email`) mit der GitHub-Ersatzadresse
  `315015216+jan-jaeger@users.noreply.github.com`. Bestehende Commits wurden nicht neu
  geschrieben. In GitHub sind «Keep my email addresses private» und «Block command line
  pushes that expose my email» eingeschaltet.
