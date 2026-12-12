# DESIGN.md – online-Agency.ai

Stand: 11.12.2026, finale Richtung **«Graphic Novel – comic-mix»**.

**Positionierung:** ortsunabhängiges Netzwerk von Spezialisten (remote-first).
Feste Spezialisten für SEO, Grafik, Social Media, Ads und weitere Bereiche; auf der
Seite erscheinen Rollen, keine Namen (Netzwerk-Gedanke). Stark automatisierte Abläufe, Umsetzung
durch Menschen. Ton: «wir», selbstbewusst, ruhig, kurze Sätze, kein Hype, keine
Ausrufezeichen. Kundennutzen vorn (mehr Sichtbarkeit, mehr Anfragen, weniger Aufwand).

**Richtung:** Zwei Ebenen auf einer Seite.
- **Comic-Ebene** (hell, Papier und Tusche, Druckfarbe Gelb): erzählt, wer wir sind und
  wie wir arbeiten. Startbereich, «So arbeiten wir», «Das Netzwerk», Kopf, Leisten und
  der Footer als «Rückseite eines Comicheftes».
- **Klare Ebene** («Schwarz & Signal» mit der Bildsprache «Messinstrument und Fachbuch»):
  alles, womit gemessen und gearbeitet wird. Live-Analyse, Bericht, Leistungen, Messwerte,
  Funnel, FAQ und die Inhalte aller Unterseiten.
- Die Live-Analyse ist der Beweis und der wichtigste Weg zur Anfrage. Im Startbereich
  «springt» sie als echtes Werkzeug aus dem Comic-Panel heraus.

## 0. Grundsätze (verbindlich)

1. **Keine Kundendaten.** Keine Kundennamen, Referenzen, Fallstudien, Kundenstimmen,
   Bewertungen oder Logos – auch nicht als Platzhalter und nicht in den strukturierten
   Daten. Vertrauen entsteht durch das, was man selbst prüfen kann: Live-Analyse,
   Bericht, klare Zusagen, ein Team mit klaren Rollen.
2. **Komplett digital.** Keine Stockfotos, kein Film. Bilder sind eigene Visuals (SVG,
   Code) und die Comic-Bilder aus der Team-Illustration. Einzige Darstellung echter
   Menschen: die Team-Illustration mit zwei Spezialisten aus dem Netzwerk (Startbereich
   und Teambild in «Das Netzwerk»), beschriftet nur mit Rollen: «Grafik & Design» und
   «SEO & Web». Rollen erscheinen als Figuren ohne Gesicht (Rollen-Avatare).
3. **Beispiele immer neutral, keine fremden Firmennamen.** Erfundene Beispiel-Firma
   `beispiel-kuechenstudio.de`, Suchanfrage «küchenstudio münchen». Jede Beispiel-Zahl trägt
   das Etikett «Beispiel». Auch auf den Standortseiten Branchen statt Firmennamen.
4. **Keine erfundenen Zahlen.** Fachliche Grenzwerte nur mit Quellenlink
   (z. B. Core Web Vitals → web.dev). Fehlendes als `[PLATZHALTER …]`.
5. **Wir sprechen als Team.** Die Seite ist nicht auf eine Person zugeschnitten.
   Texte in Wir-Form, Absender «Team online-Agency.ai» (`SITE.team`), Rollen statt
   Gesichter (`lib/roles.ts`, `components/ui/RoleAvatar.tsx`). **Rollen statt Namen:**
   Sichtbar stehen Name und Anschrift nur im Impressum und im Datenschutz (nicht im Footer);
   in den strukturierten Daten nur als Gründer, ohne Anschrift. Weitere Personen
   aus dem Netzwerk werden nicht aufgenommen, auch nicht in den strukturierten Daten. Namen und Fotos
   der Freelancer nur mit Einverständnis (`SITE.showFreelancers`, standardmäßig aus).
6. **Lesbarkeit vor Wirkung.** Siehe Abschnitt 3: nie Rasterpunkte hinter Text.
7. **Gesichter frei (verbindlich).** In Comic-Panels liegt nie etwas auf einem Gesicht:
   kein Textkasten, keine Sprechblase, kein Stern, keine Karte. Startbereich: Analyse-Karte
   und Knall-Stern verdecken den rechten Kopf nicht, der Überschriften-Kasten berührt keinen
   Kopf, Blasen-Spitzen enden neben den Köpfen. Handy: erst Bild, dann Überschrift, dann
   Karte, nichts über Gesichtern. Prüfung bei jeder Änderung mit `tools/faces.js`
   (Gesichtsflächen als Bildanteile, Breiten 360 bis 1920 px).
8. **Technik heißt «Verteilzentrale».** Sichtbare Texte nennen keinen Fremddienst für die
   Automatisierung, sondern «Verteilzentrale» bzw. «automatisch». Die rechtlich nötige
   Nennung des Dienstes bleibt in den Einwilligungstexten, im Datenschutz und in
   `VEROEFFENTLICHUNG.md`.

## 1. Ebenen und Schalter

| Bereich | Ebene |
|---|---|
| Kopf, Kapitelregister, Sidekick, Handy-Leiste (alle Seiten) | Comic |
| Startbereich mit Titelpanel | Comic, die Live-Analyse darin klar |
| So arbeiten wir (Strip mit 5 Panels) | Comic |
| Leistungen, Prüf es selbst, Das bekommst du, Warum wir so arbeiten | klar |
| Das Netzwerk | Comic, Rollenkarten mit klarem Text auf Weiß |
| Analyse-Ergebnis, Bericht, Anfrage, Funnel, FAQ | klar (`.c-klar`: Comic nur im Rahmen und in der Überschrift) |
| Footer (alle Seiten) | Comic: «Rückseite eines Comicheftes», siehe Abschnitt 10a |
| Unterseiten (Standorte, SEO & GEO, Impressum, Datenschutz) | Inhalte klar, Kopf und Leisten Comic |

Technik: Die Klassen `stil-comic comic-mix logo-a akzent-druck` stehen schon im HTML
(`app/layout.tsx`). Abschnitte der Comic-Ebene tragen `c-welt`. Gestaltung in
`app/comic.css`, Grundwerte in `app/globals.css`.

**Schalter** (nur zum Vergleich, alle `noindex`):

| Adresse | Was |
|---|---|
| `?stil=comic` | ganze Seite im Comic-Stil |
| `?stil=klassisch` | alte Fassung «Schwarz & Signal» (grün, alter Kopf und Leisten) |
| `?akzent=gruen\|pink\|lila` | andere Akzentfarbe |
| `?team=a\|b\|c` | Behandlung der Team-Illustration |
| `?koernung=aus` | nur mit `?stil=klassisch`: Körnung aus |
| `?cursor=aus` | normaler Mauszeiger statt Comic-Mauszeiger |

`/danke` merkt sich `?stil=` für die Sitzung.

## 2. Farbe

### Comic-Ebene

| Token | Wert | Rolle |
|---|---|---|
| Papier | #F6F3EC | Seitengrund, Kopf, Leisten |
| Panel | #FFFFFF | Innenfläche der Panels und aller Textflächen |
| Abschnitt | #EEE9DD | jeder zweite Abschnitt |
| Tusche | #111111 | Text, Rahmen, Konturen, Rasterpunkte |
| Druckfarbe | #FFE600 | Erzählboxen, Buttons, Marker, aktives Kapitel, Raster in Bildern |
| Druckfarbe als Text | #6B5C00 | nur wenn die Farbe selbst Text ist |
| Warnung / Problem | #8A5300 / #B3261E | Befunde auf hellem Grund |
| Online-Punkt | #15803D | «Team online» im Kopf (kein Text) |

### Klare Ebene

Werte als CSS-Variablen in `app/globals.css`, Tailwind-Namen in `tailwind.config.ts`.

| Token | Wert | Rolle |
|---|---|---|
| `ink-950` / `ink-900` / `ink-800` / `ink-700` | #0A0C0B / #0F1211 / #131715 / #1C211F | Hintergrund, zweiter Abschnitt, Flächen, Hover |
| `line` / `line-strong` | #262C29 / #3A423E | Linien, Rahmen |
| `fg` / `fg-muted` / `fg-subtle` | #EDEFEA / #9BA39E / #7E8782 | Text |
| `signal` | `--accent` = **#FFE600** | einziger Akzent: Buttons, Messlinie, Visuals, Fokus |
| `signal-strong` | `--accent-hover` = #FFF166 | Hover Primärbutton |
| `signal-ink` | `--accent-ink` = #6B5C00 | Akzent als Text auf Hell |
| `signal-900` | `--accent-deep` = #332D00 | sehr dunkle Akzentfläche |
| `warn` / `bad` | #FFC247 / #FF6B5E | Analyse «verbesserbar» / «Problem» |

Der Akzent steht nur an einer Stelle (`html.akzent-druck` in `app/globals.css`). Alles
andere liest die Variablen, auch SVG-Visuals, Logo, Fokusring und Team-Duoton.

**Kontrast (AA erfüllt):**
- Tusche auf Papier 17 : 1, auf Gelb 14,9 : 1, gedämpfter Text 10,8 : 1.
- Gelb auf `ink-950` 15,5 : 1, Hover 16,8 : 1, Button-Text `ink-950` auf Gelb 15,5 : 1.
- #6B5C00 als Text auf Hell 6 : 1.
- `warn` 12,2 : 1, `bad` 7 : 1 auf `ink-950`.

Hinweis: `warn` (Orange-Gelb) liegt farblich nah am Akzent. Befunde tragen deshalb immer
zusätzlich ein Wort («verbesserbar», «Problem») und ein Zeichen.

Regeln: genau ein Akzent, keine Verläufe, kein Glow, keine Glas-Effekte.

## 3. Lesbarkeit – Regel für Rasterpunkte (verbindlich)

- Rasterpunkte **nie hinter oder auf Text**. Erlaubt nur in versetzten Schatten, in
  Rinnsteinen zwischen Panels, auf textfreien Flächen (z. B. gelesene Kapitel im Register:
  die Nummer liegt auf einem weißen Feld) und in Bildern.
- Jede Textfläche hat einen vollflächigen Papier- oder Weißgrund (Comic) bzw. `ink`-Grund (klar).
- Kein Versatz- oder Fehldruck-Effekt auf Text. Text ist immer einfarbig und scharf.
- FAQ, Bericht, Ergebnis, Anfrage-Formular und Funnel sind klar (`.c-klar`).
- `content-visibility` ist im Comic-Stil aus, sonst läge der Rasterschatten vor dem
  Abschnittsgrund.
- Prüfung bei jeder Änderung: alle Texte AA, kein Text auf Muster (Werkzeug `contrast.js`,
  zuletzt geprüft für 1440 und 390 px).

## 3a. Comic-Akzente in den klaren Abschnitten (verbindlich)

Gilt für Leistungen, Prüf es selbst und Analyse-Ergebnis, Was du von uns bekommst, Warum wir
so arbeiten, Das Netzwerk, FAQ, Anfrage/Funnel, Danke-Seite und die Inhaltsbereiche der
Unterseiten (deren Texte, Überschriften und Meta bleiben unverändert). Bausteine in
`app/akzente.css`, nur im Comic-Stil aktiv; `?stil=klassisch` bleibt wie bisher.

| Baustein | Klasse | Aussehen |
|---|---|---|
| Panel | `.ca-panel` (`.ca-panel-flach`, `.ca-panel-hover`) | Kasten, Karte, Spalte: 3 px Rahmen, versetzter gelber Schatten wie die Buttons. Hover (nur Maus): hebt sich, Schatten wächst |
| Nummern-Plakette | `.ca-nr` (`.ca-nr-klein`) | 01, 02 …: gelber Kreis mit dickem Rand, leicht gedreht |
| Marker | `.ca-marker` | gelber Marker-Strich vor Listenpunkten und kurzen Zeilen |
| Stempel / Sticker | `.ca-stempel` + `.ca-stempel-in` | Zusagen, Kennzahlen, Preise: runder gelber Stempel, leicht schräg; der Text steht daneben, der Stempel ist Schmuck (`aria-hidden`) |
| Panel-Wechsel | `.ca-sektion` | Abschnittsübergang: kräftige 4-px-Linie mit kleiner Zacke |
| Werkzeug-Fläche | `.ca-tab` | Live-Analyse, Vergleich, Rechner als ein großes Panel |
| Rohrpost | `components/visuals/Rohrpost.tsx` | Ablauf als Stationen-Panels mit Rohrpost-Leitung; Kapsel = Anfrage |

- **Bewegung sparsam:** Panels schieben sich ins Bild (`.reveal`), Marker zeichnen sich,
  Stempel «landen» nacheinander, die Rohrpost-Kapsel fährt einmal durch und hält an jeder
  Station. `prefers-reduced-motion` oder ohne JS: alles sofort im Endzustand.
- **Text bleibt ruhig:** nie Rasterpunkte hinter Text, Kontrast AA, keine schiefen
  Textblöcke. Schräg sind nur Plaketten und Stempel mit wenigen Zeichen.
- **Rahmenfarbe** `--ca-rand`: auf dunklem Grund hell, auf Papier Tusche.

## 4. Typografie

Geist (variabel, lokal) für alles, Geist Mono für Messwerte, Nummern, URLs und Code.
Keine zweite Display-Schrift.

- **Comic-Ebene:** Überschriften Geist 900, eng gesetzt. H1 der Startseite in der gelben
  Erzählbox: clamp(2.2rem, 4.1vw, 4.4rem) / 0.92, darunter die Unterzeile in 600.
  Wortlaut der H1 unverändert: «Mehr Sichtbarkeit. Mehr Anfragen. Von Spezialisten, die
  von überall liefern.»
- **Klare Ebene:** Überschriften im Wechsel **sehr fett (760–780)** und **hauchdünn (200)**
  (`components/ui/BigTitle.tsx`).

| Stufe | Größe / Zeilenhöhe | Einsatz |
|---|---|---|
| big | clamp(2.6rem, 6.2vw, 6.5rem) / 0.96, −0.045em | Abschnittsüberschriften |
| section | clamp(2.25rem, 3.3vw, 3.4rem) / 1 | Überschriften in schmalen Spalten |
| display | clamp(2.25rem, 3.6vw + 0.75rem, 4.1rem) / 1.02 | Overlays |
| h2 | clamp(2rem, 4vw, 3.25rem) / 1.08 | Unterseiten |
| h3 | 1.375rem / 1.25 | Unterpunkte |
| lead | 1.25rem / 1.55 | Einleitungen |
| body | 1.0625rem / 1.65 | Fließtext, max. 68 Zeichen |
| small | 0.9375rem / 1.55 | Hinweise |
| mono-sm | 0.8125rem / 1.4 | Messwerte, Nummern |

## 5. Abstände, Raster, Form

- 4er-Raster. Abschnitte `py-24` / `lg:py-36`. Inhalt max. 1200 px.
- Ab 1100 px: links Kapitelregister (84 px), rechts Sidekick (184 px, eingeklappt 84 px).
  Handy und Tablet: feste Leiste unten.
- **Comic:** Panels mit 4 px Tuscherahmen, schräge Schnitte (`c-cut-a` bis `d`),
  versetzter Rasterschatten. Buttons und Felder 3 px Rahmen, harte Schatten, keine Rundung.
- **Klar:** Radius 4 px (Buttons, Felder), 8 px (Bilder, Panels). Keine Schatten.

## 6. Logo und Favicon

- **Logo A** (`components/comic/Logos.tsx`): gelbe Sprechblase mit «oa», Tusche-Rand und
  versetztem Schatten, daneben «online-**Agency**.ai» mit «Agency» auf gelbem Marker.
  Ohne Personen. Die Vorschläge B und C liegen nur noch in `backups/logo-vorschlaege-b-c/`.
- **Favicon und App-Symbol:** vereinfachte Fassung.
  - Klein (16 und 32 px, SVG): nur die gelbe Sprechblase mit schwarzem Rand, ohne Buchstaben.
    In der Tab-Größe war das «o» nicht mehr lesbar.
  - Groß (180 px Apple, 192 und 512 px App): Sprechblase mit «o» und Schatten auf Papiergrund.
  - Dateien: `app/favicon.ico` (16, 32), `app/icon.svg`, `app/apple-icon.png` (180),
    `public/icon-192.png`, `public/icon-512.png`, `app/manifest.ts`.
  - Farbe der Browserleiste: Papier #F6F3EC.
- **Vorschaubild für geteilte Links** (`public/og-image.png`, 1200 × 630 px, für alle Seiten):
  Logo A, gelbe Erzählbox mit der H1 der Startseite, Sticker «Kostenlose Analyse · Antwort in 48 h»,
  rechts das Titelbild als Comic-Panel. Rasterpunkte nur im Bild, im Schatten und im Rinnstein.
  Vorlage zum Neuerstellen: `werkzeuge/og-bild/`.

## 6a. Mauszeiger (Comic-Stil)

Ersetzt für den Comic-Stil die frühere Regel «kein eigener Mauszeiger». Gestaltung in
`app/cursor.css` (erzeugt von `werkzeuge/mauszeiger/cursor_css.py`), Knall in
`components/comic/ComicCursor.tsx`.

| Wo | Zeiger |
|---|---|
| überall sonst | kleiner Comic-Pfeil: kräftige Tuschekontur, Kern in der Akzentfarbe, versetzter Schatten |
| Buttons und Links | Pfeil mit kleiner gelber Sprechblase «Klick!» |
| Comic-Bilder | Lupe mit «Zoom» |
| Analyse-Eingabefeld (bis es den Fokus hat) und Prüf-Button | Pfeil mit Sprechblase «Prüfen →» |
| Textfelder und markierbarer Text | normaler Text-Cursor des Systems |
| Klick | kurzer Knall: Stern mit «Pow», ca. 300 ms, dann weg |

Regeln:
- Nur mit Maus (`pointer: fine`), auf Touch-Geräten nichts. Nur im Comic-Stil.
- Der Browser zeichnet den Zeiger selbst (CSS `cursor` mit SVG): folgt ohne Verzögerung, kein
  Nachschweben, kein Skript beim Bewegen. Der Knall ist ein einziges Element, nur beim Klick.
- Kein Leuchten, kein Glow, kein Schweif. Keine zusätzliche Bibliothek.
- «Bewegung reduzieren»: kein Knall, keine Verwandlungs-Animation, nur Zustandswechsel.
- Tastatur und sichtbarer Fokus bleiben unverändert.
- Abschaltbar mit `?cursor=aus` (nicht indexierbar).

## 7. Kopf, Leisten, Handy-Leiste (alle Seiten)

- **Kopf** (`ComicHeader`): oberes Comic-Panel, kräftige Linie unten, darunter ein
  Rasterstreifen auf eigenem Papiergrund (kein Muster hinter Text). Navigation ab 1024 px:
  Leistungen, Grafik & Design (eigene Seite `/grafikdesign`), So arbeiten wir, Analyse,
  Das Netzwerk, FAQ. Von 1024 bis 1279 px ohne Kopf-Button «Kostenlose Analyse» und mit
  engerem Abstand (der Button bleibt in Sidekick bzw. Handy-Leiste). Darüberfahren und aktiver
  Abschnitt mit gelbem Marker, der sich kurz zeichnet. Status: Rollen-Avatare plus
  «Team online · Antwort in 48 h» in den Zeiten aus `ONLINE_ZEITEN` (`lib/site.ts`,
  Mo–Fr 9–17 Uhr, Europe/Berlin), sonst «Antwort in 48 h». Klick öffnet den Funnel.
  Wird beim Scrollen schmaler. Handy: Bildzeichen, «Antwort 48 h», Menü-Symbol.
- **Kapitelregister** links: kleine Kapitel-Panels 01, 02 …; aktuell gelb, gelesen
  gerastert, kommend leer; Tusche-Linie füllt sich beim Scrollen; Kapitelname klappt
  beim Überfahren aus. Erst ab zwei Kapiteln (Impressum und Datenschutz ohne).
- **Sidekick** rechts: je Abschnitt die passende Rolle bzw. das Team mit Sprechblase
  (`lib/sidekick.ts`). Zuordnung verbindlich: Analyse, Bericht, SEO, Technik → «SEO & Web»;
  Gestaltung, Marke, Webdesign, Das Netzwerk, Marken-Check → «Grafik & Design»;
  Automatisierung, Ablauf → «Automatisierung»;
  allgemeine Abschnitte → «Team» (`lib/sidekick.ts`), ploppt beim Abschnittswechsel auf. Klick öffnet Analyse, Funnel mit
  Leistung oder Anfrage. Darunter E-Mail und Sticker «Kostenlose Analyse». Einklappbar,
  Zustand bleibt gespeichert. Jeder Klick: Ereignis `sidekick_klick`.
- **Handy-Leiste:** «Team online-Agency.ai» bzw. Rolle mit Kurzform der Sprechblase und
  «Kostenlose Analyse».

## 8. Bildsprache

- **Comic-Bilder:** zwei Ebenen aus `werkzeuge/comic/` (Tusche plus Raster in der
  Druckfarbe). Erzählbox (`Caption`, gelb) und Sprechblase (`Bubble`, weiß). Sprechblasen
  nur mit Aussagen, die wir so sagen; Absender «Das Team» bzw. die Rolle, nie ein Name.
  Startbereich: zwei Blasen, links «Ich sorge dafür, dass man dich erkennt.» (Grafik & Design),
  rechts «Ich sorge dafür, dass man dich findet.» (SEO & Web). Gesichter bleiben frei:
  am Handy über den Köpfen an der Wand, am Computer unten im Bild.
- **Messinstrument und Fachbuch (klar):** feine Linien (1 px), Raster (`.grid-panel`),
  Skalen mit Zielmarke, Geist Mono für Werte, genau ein Akzent. Echter Code wie in einer
  Dokumentation (`.doc-code`, kein Terminal-Look). Visuals laufen einmal ab und bleiben stehen.
  Visuals je Leistung in `visuals/ServiceVisuals.tsx`, Liste in `BILDLISTE.md`.
- **Team-Illustration:** Quelle `img/team-jan-co.jpg`, Apple-Logo neutralisiert,
  Standard Duoton B (`?team=a|b|c`). Alt-Text: «Ein Grafiker und ein SEO-Spezialist aus
  unserem Netzwerk arbeiten gemeinsam am Laptop». Einsatz: Startbereich (Comic) und Teambild
  in «Das Netzwerk» mit der Unterzeile «Grafik & Design und SEO & Web: zwei von vielen Rollen
  im Netzwerk.»
- **Rollen-Avatare:** einheitliche Figuren ohne Gesicht, derzeit SVG-Platzhalter. Benötigte
  Bilder in `BILDLISTE.md`.
- Verboten: Fotos, Film, Partikel, leuchtende Netzwerke, 3D, Binärcode, Roboter, Gehirne,
  Matrix-Optik. Kein Three.js, kein WebGL.

## 9. Bewegung

Regel: ein großer Moment pro Abschnitt, jeder Effekt hat einen Zweck.

| Abschnitt | Moment | Zweck |
|---|---|---|
| Start | Panels schieben nacheinander ein, Sprechblase springt auf, die Analyse-Karte springt mit Knall-Stern aus dem Panel | Kernaussage, Beweis, Einstieg |
| So arbeiten wir | fünf Panels erscheinen nacheinander; in Panel 03 saust die Rohrpost-Kapsel zur Rolle «SEO & Web» | Ablauf erklären |
| Warum wir so arbeiten | Rohrpost-Kapsel fährt durch fünf Stationen und hält an jeder kurz, die Station hebt sich | Automatisierung zeigen |
| Klare Abschnitte (3a) | Marker zeichnen sich, Stempel landen | Zusagen betonen |
| Leistungen | Visual und Code je Leistung laufen beim Erscheinen einmal ab | Leistung greifbar machen |
| Prüf es selbst | Live-Analyse, Vergleich, Umsatzrechner; Ergebnis frei, Bericht gegen E-Mail | Beweis, Lead |
| Das bekommst du | Bericht-Schema baut sich auf | Erwartung klären |
| Kopf und Leisten | Marker zeichnet sich, Sidekick ploppt, Tusche-Linie füllt sich | Orientierung |
| Footer | letztes Panel schiebt sich ins Bild, Preis-Sticker klebt sich mit kleinem Wackeln drauf, Kapitelnummern füllen sich gelb beim Darüberfahren | Abschluss, zweiter Einstieg in die Analyse |

- `prefers-reduced-motion`: alles aus, Endzustand sofort.
- Kein weiches Scrollen, keine automatisch öffnenden Pop-ups, nichts, das sich ständig wiederholt.

## 10a. Footer: «Rückseite eines Comicheftes»

`components/comic/ComicFooter.tsx`, Gestaltung am Ende von `app/comic.css`. Gilt auf allen
Seiten; bei `?stil=klassisch` bleibt der alte Footer (`components/Footer.tsx`).

1. **Letztes Panel** über die volle Breite: gelber Erzählerkasten «Ende? Nein. Dein Kapitel
   fängt gerade an.» in großer Schrift, darunter das echte Analyse-Feld mit «Kostenlos prüfen»
   und dem Hinweis «Erste Rückmeldung innerhalb von 48 Stunden.» Das Ergebnis erscheint im
   Panel. Messung: `analyse_gestartet` mit `quelle=footer`.
2. **Heft-Rückseite:** großes Logo A, «Ausgabe #01» und Monat/Jahr (läuft im Browser
   automatisch mit), runder Preis-Sticker «Analyse: 0 €», dekorativer Strichcode
   (`aria-hidden`, keine echte Nummer), «Inhalt» mit Kapitelnummern (01 Leistungen,
   02 So arbeiten wir, 03 Analyse, 04 Das Netzwerk, 05 FAQ, 06 Grafik & Design), Kontakt (E-Mail, «Kostenlose
   Analyse»).
3. **Fußzeile** klein, aber gut lesbar (14 px), ohne Anschrift: Impressum, Datenschutz,
   Cookie-Einstellungen (öffnet Usercentrics nur auf Klick), Standorte (interne Verlinkung
   der Standortseiten), Unternehmensprofil, Copyright. Im Menü (Overlay) steht unten klein
   «Über uns: Unternehmensprofil».

**Kopfbereich der Unterseiten** (`components/Hero.tsx`, gilt für /seo-geo, /grafikdesign und alle
Standort-Leistungsseiten): Label als Mono-Plakette (`.ca-label`), rechts das Visual der Leistung im
Comic-Panel (SEO → Suchergebnis, GEO → KI-Antwort, Google Ads → Klick- und Kostenkurve, Meta Ads → neutrale
Anzeige im Feed mit Reichweite, Klicks und Zielgruppe (ohne Plattform-Logos),
Webdesign → Core Web Vitals, Grafik → Logo-Skizze, E-Commerce → Warenkorb-Ablauf; Standort-Übersichten →
Höhenlinien mit Ortsmarke). Darunter das echte Analyse-Feld (Button behält den bisherigen Text der Seite,
Quelle: Seite, Leistung, Stadt; auch auf /standorte und den Stadtseiten, dort «Kostenlos prüfen» – das
zweite Analyse-Feld weiter unten entfällt auf den Stadtseiten), «Wie es funktioniert» als ruhiger Link, Zusagen als Sticker
(`.ca-sticker`, «Ohne Anmeldung» ruhig). Buttons der Unterseiten im Comic-Stil über `<main class="ca-seite">`.
Sidekick im Kopfbereich je Leistung über `data-sidekick` (Zuordnung wie Startseite). Kein gerastertes
Teambild mehr auf Unterseiten (Anfrage-Abschnitt: Stempel «48 h»).

**Datei-Upload im Marken-Check**: echtes `input type=file` (unsichtbar, fokussierbar), sichtbar ist das Label
«Logo auswählen» als Comic-Button (`.mc-wahl`) im gestrichelten Feld (`.mc-drop`); Dateiname daneben, lange
Namen in der Mitte gekürzt (Endung bleibt sichtbar). Drag & Drop als Zusatz (Rahmen wird beim Ziehen gelb).

**Unternehmensprofil** (`/unternehmensprofil`): nüchterne Faktenseite im klaren Stil, nur dezente
Akzente (Panel-Rahmen um den Steckbrief, Nummern-Plaketten bei den Leistungsbereichen). Kein
Werbetext, keine Anschrift, keine Kundendaten. Daten (erstellt, aktualisiert, geprüft) in
`lib/profil.ts` von Hand pflegen.

Rasterpunkte nur als versetzter Schatten und als Fläche rechts im Panel (ab 1180 px, dort steht
kein Text). Bei reduzierter Bewegung steht alles sofort da.

## 10. Komponenten, Icons, Overlays

- **Button primär**: Gelb, Text `ink-950`, 48 px hoch. Klar: Radius 4 px, Hover
  `signal-strong`. Comic: 3 px Rahmen, harter Schatten.
- **Button sekundär**: Rahmen `line-strong` (klar) bzw. Tusche (Comic).
- **Felder**: Label immer sichtbar, Fokus deutlich sichtbar (Ring in Tusche bzw. Gelb).
- **Platzhalter**: gestrichelt, Mono-Schrift, «[PLATZHALTER …]».
- **Live-Analyse** (`components/lead/LeadAnalyzer.tsx`): Ergebnis sofort ohne Anmeldung,
  darunter Bericht gegen E-Mail, danach Terminbuchung (lädt erst nach Einwilligung).
- **Marken-Check** (`components/lead/MarkenCheck.tsx`): Lead-Einstieg der Rolle «Grafik & Design».
  Website und/oder Logo (PNG, JPG, SVG, PDF bis 5 MB), E-Mail, Vorname, Branche optional,
  Einwilligung (nie vorausgewählt). Startseite: kompakt im Panel unter dem Visual, klappt auf;
  `/grafikdesign`: offen. Danach Terminbuchung wie beim Bericht.
- **Leistungen**: je Leistung Nummern-Plakette plus Linien-Icon, Visual im Panel. Sechste
  Leistung «Grafik & Design» (Visual: Logo-Skizze wird zum fertigen Logo, daneben Farben und
  Schrift, Beispiel-Marke «beispiel küchenstudio»). Leistungsumfang noch als `[PLATZHALTER]`.
- **Icons**: eigene Linien-Icons (SVG, Strich 1,5 px, `currentColor`), keine Icon-Sets,
  keine Emojis.
- **Overlays**: natives `<dialog>`, Esc und Klick daneben schließen, Fokus kehrt zurück.
  Typen: Anfrage-Funnel, Vollbild-Menü.

## 11. Entscheidungen zu Regel-Vorlagen

Diese Punkte sind entschieden und sollen nicht erneut vorgeschlagen werden:

1. **Labels in Großbuchstaben: nein.**
2. **Zweite Display-Schrift: nein.** Auch Bangers o. ä. für den Comic verworfen.
3. **Weiches Scrollen (Lenis o. ä.): nein.**
4. **Körnung:** nur noch in der klassischen Fassung (`?stil=klassisch`).

Das interne Werkzeug «Lead-Scout» folgt ebenfalls diesen Regeln. Die Datenschutzseite
bleibt inhaltlich unverändert.

## 12. Verboten

Terminal-Optik, Glow, Glasmorphismus, Lila-Blau-Verläufe, identische Karten mit
Schatten, Versal-Labels, Emojis, Roboter-/Gehirn-Grafiken, Stockfotos, Film,
Kundennamen, Referenzen, Kundenstimmen, Logos von Kunden, automatische Pop-ups,
Floskeln, Superlative, Ausrufezeichen, Rasterpunkte hinter Text.

## Ergänzungen v14 (Dezember 2026)

**Kopfzeile je Breite** (Logo darf nie abgeschnitten werden, Messung mit `tools/headcheck.js` in allen
Breiten 1024–1920 px, auch mit «Team online»): unter 1280 px Navigation im Menü; 1280–1599 px Navigation im
Kopf, Status nur «Antwort 48 h» (Avatare erst ab 1440 px); ab 1600 px voller Status. Logo und Kopf-Button
schrumpfen nie.

**Namensschild an Sprechblasen**: Die Rolle steht nicht mehr in bzw. unter der Blase, sondern als kleines
gelbes Etikett mit schwarzem Rand in Mono-Schrift oben links am Rand der Blase, leicht überstehend
(`.c-namensschild`). Gilt für Startbereich, Sidekick, Handy-Leiste und die Rechtsseiten.

**Karten-Reihen** (`.ca-karten` / `.ca-karte` / `.ca-karte-titel`): Nummern-Plakette oben links, darunter die
Überschrift mit fest reservierter Höhe für 2 Zeilen, darunter der Text; alle Karten einer Reihe gleich hoch.
Bei 1024–1279 px (Seitenleisten) stehen Rollen-Karten und Zusagen untereinander.

**Rechtsseiten** (`components/recht/`): kleines Comic-Panel «Das Kleingedruckte», Rechtstext auf hellem Papier
in einem großen Panel (Zeilen max. ca. 68 Zeichen). Impressum als Steckbrief mit Plaketten, Telefon und E-Mail
als Knöpfe. Datenschutz mit mitlaufendem Inhaltsverzeichnis (Handy: aufklappbar) und Nummern-Plaketten.
Der Rechtstext selbst bleibt Wort für Wort unverändert (Prüfung: `tools/rechtstext.py`).

