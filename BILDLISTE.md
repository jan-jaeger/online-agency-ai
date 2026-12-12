# BILDLISTE – online-Agency.ai (Entwurf v7, komplett digital)

Keine Stockfotos, kein Film. Alle Bilder sind eigene Visuals aus SVG und Code im
Stil «Messinstrument und Fachbuch»: feine Linien, Raster, Skalen, Geist Mono,
genau ein Akzent. Sie laufen einmal ab und bleiben stehen; bei reduzierter
Bewegung erscheint sofort der Endzustand. Alle Beispielwerte tragen das Etikett
«Beispiel». Beispiel-Firma: `beispiel-kuechenstudio.de` (erfunden).

Die bisherige Foto- und Filmliste (v6) liegt in `backups/neu-v5/BILDLISTE.md`.

## Startbereich

| Visual | Datei | Was es zeigt | Daten |
|---|---|---|---|
| Höhenlinien | `components/home/HeroScan.tsx` (`TopoLines`) | Neun Höhenlinien im Hintergrund, zeichnen sich einmal | nur Form |
| Drahtgitter mit Messpunkten | `components/home/HeroScan.tsx` | Gerüst einer Website, sieben nummerierte Messpunkte, Scan-Linie | Beispiel; nach Eingabe echte Werte der eigenen Adresse |
| Messwerte-Karte | `components/home/HeroScan.tsx` | Score zählt hoch, sieben Prüfpunkte mit Status | Beispiel 64; nach Eingabe echt |

## So arbeiten wir (`components/anim/Motifs.tsx`)

| Schritt | Visual |
|---|---|
| 01 Anfrage | Formular füllt sich, Datenpunkt geht zur Analyse |
| 02 KI-Analyse | Seite wird abgetastet, Haken je Prüfpunkt, Score |
| 03 Spezialist | Übergabe an die passende Rolle; derzeit als Rohrpost-Zeichnung (SVG, kein Bild nötig) |
| 04 Umsetzung | Drahtgitter wird zur fertigen Seite |
| 05 Reporting | Kurve vom Ausgangswert nach oben (Beispiel) |

## Leistungen (`components/visuals/ServiceVisuals.tsx`)

| Leistung | Visual | Code darunter |
|---|---|---|
| SEO | Suchergebnis «küchenstudio münchen», Beispiel-Eintrag steigt von Platz 6 auf 1 | `<head>` mit Titel, Beschreibung, Canonical, JSON-LD |
| GEO | KI-Antwort mit Quellenangabe [2] auf die Beispiel-Seite | `robots.txt` mit OAI-SearchBot |
| SEA | Klick- und Kostenkurve über 8 Wochen, Conversion-Punkte (Beispiel) | – |
| Webdesign | Skalen für LCP, INP, CLS mit Grenzwerten 2,5 s / 200 ms / 0,1 (Quelle web.dev), Ladeablauf vorher/nachher | `next.config.js` (Bildformate) |
| E-Commerce | Bestellablauf mit GA4-Ereignissen `view_item` → `purchase` | – |

## Weitere Abschnitte

| Abschnitt | Datei | Visual |
|---|---|---|
| Das bekommst du | `components/home/Bekommst.tsx` | Schema des Berichts (Score, 7 Prüfpunkte, Kosten, 3 Schritte) |
| Grafik & Design | `components/visuals/ServiceVisuals.tsx` (`GrafikVis`) | Logo-Skizze wird zum fertigen Logo, daneben Farbmuster und Schrift (Beispiel-Marke, kein echtes Logo) |
| Warum wir so arbeiten | `components/home/WhyUs.tsx`, `components/visuals/Rohrpost.tsx` | Rohrpost-Diagramm Anfrage → Analyse → Verteilzentrale → Spezialist → Bericht (Comic); Ablaufdiagramm (klassisch) |
| Menü | `components/visuals/MenuVis.tsx` | Mini-Visual je Menüpunkt |

## Team-Illustration (einzige Darstellung echter Menschen; Startbereich und Teambild «Das Netzwerk», nur mit Rollen beschriftet)

| Datei | Größe | Einsatz |
|---|---|---|
| `public/img/team/team-a.jpg` | Original, Apple-Logo neutralisiert | Variante A (`?team=a`) |
| `public/img/team/team-b.png` | Graustufen, per CSS mit dem Akzent eingefärbt (Duoton) | Standard |
| `public/img/team/team-c.png` | Strichzeichnung, per CSS eingefärbt | Variante C (`?team=c`) |
| `public/img/team/koepfe-a.jpg`, `koepfe-b.png`, `koepfe-c.png` | 320 × 320, beide Köpfe | derzeit nicht mehr eingesetzt (Team-Sprache, siehe DESIGN.md 0.5) |

Quelle: `img/team-jan-co.jpg` im Hauptordner. Auslieferung als AVIF/WebP über `next/image`.

## Rollen-Avatare (Platzhalter, zu liefern)

Derzeit SVG-Platzhalter ohne Gesicht (`components/ui/RoleAvatar.tsx`): Tusche-Silhouette auf
Druckfarbe mit Rasterpunkten, Abzeichen mit Werkzeug. Für die echten Avatare gilt:

- Einheitliche Comic-Figuren im Stil des Teambilds: Tusche, Rasterpunkte, Gelb.
- **Keine echten Gesichter**, keine erkennbaren Personen, keine Marken oder Logos.
- Brustbild, Blick leicht zur Seite, Figur mittig. Kopf und Schultern füllen den Kreis.
- Format: **PNG mit transparentem Hintergrund, 800 × 800 px**, quadratisch. Wird rund
  beschnitten (äußere 8 % fallen weg) und in 26–84 px gezeigt: klare Silhouette.
- Einheitliches Licht von links. Hintergrund gelb mit Raster ist auch möglich: dann
  bitte einmal mit und einmal ohne.

| Datei | Rolle | Bildbeschreibung |
|---|---|---|
| `avatar-seo.png` | SEO | Figur mit Lupe in der Hand oder als Abzeichen, kurze Haare |
| `avatar-ki.png` | KI-Sichtbarkeit | Figur mit Sprechblase bzw. Funken-Symbol, Haarknoten |
| `avatar-ads.png` | Ads | Figur mit Schirmmütze, Zielscheibe oder Mauszeiger |
| `avatar-web.png` | Webdesign | Figur mit Kopfhörern, Tacho-Symbol (Ladezeit) |
| `avatar-shop.png` | E-Commerce | Figur mit langen Haaren, Warenkorb |
| `avatar-grafik.png` | Grafik & Design | Figur mit Locken, Zeichenstift |
| `avatar-social.png` | Social Media | Figur mit Pferdeschwanz, Herz bzw. Teilen-Symbol |
| `avatar-auto.png` | Automatisierung | Figur mit Mütze, Zahnrad |
| `avatar-team.png` (optional) | Team-Gruppe | drei bis vier Figuren angeschnitten nebeneinander, 1200 × 800 px |

Die Gruppe im Kopf, in der Handy-Leiste und bei der Anfrage setzt sich aus den Einzel-Avataren
zusammen (SEO, Grafik, Ads, Social Media); ein eigenes Gruppenbild ist nur für den Sidekick nötig.
