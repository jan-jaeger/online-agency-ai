# VERÖFFENTLICHUNG – was vor dem Livegang einzurichten ist (v7 «Lead-Maschine»)

Der Entwurf ist lokal. Diese Liste beschreibt, was außerhalb des Codes eingerichtet
werden muss, damit Bericht, Termine und Messung live funktionieren.

## 1. Platzhalter ersetzen (`lib/site.ts`)

| Feld | Heute | Eintragen |
|---|---|---|
| `bookingUrl` | [PLATZHALTER Termin-Link …] | Link zum 15-Minuten-Termin bei Cal.com oder Calendly |
| `bookingProvider` | Cal.com | «Cal.com» oder «Calendly» |
| `bookingConsent` | [PLATZHALTER …] | genauer Name des Buchungsdienstes in Usercentrics |
| `showResultExamples` | false | erst auf `true`, wenn echte, freigegebene anonyme Beispiele vorliegen |

Solange `bookingUrl` ein Platzhalter ist, ist der Termin-Block überall ausgeblendet: Nach
«Bericht anfordern» steht stattdessen «Wir melden uns innerhalb von 48 Stunden.», auf der
Danke-Seite und nach dem Marken-Check entfällt er (dort steht die 48-Stunden-Zusage schon).
Sobald der Link eingetragen ist, erscheint der Block automatisch. Ohne `bookingConsent` gibt es
nur den Link «Termin wählen», keinen eingebetteten Kalender. Vor dem Einschalten Cal.com in
Usercentrics anlegen (4b) und in der Datenschutzerklärung ergänzen (5).

Foto und Profil-Links (LinkedIn usw.) in `components/home/HomeJsonLd.tsx` sind derzeit
weggelassen. Bei Bedarf dort als `image` und `sameAs` bei der Person ergänzen.

Weitere Einstellungen in `lib/site.ts`:
- `ONLINE_ZEITEN`: wann im Kopf «Team online» erscheint. Standard Mo–Fr 9–17 Uhr, Europe/Berlin.
- `showFreelancers`: Namen und Fotos der Freelancer im Abschnitt «Das Netzwerk». Nur mit
  Einverständnis der Personen auf `true` setzen.

## 2. Make.com

Webhook-Adresse beim Hoster als `MAKE_WEBHOOK_URL` (nur auf dem Server, siehe Abschnitt 6).
Solange sie fehlt, nutzt der Server ersatzweise die alte Variable `NEXT_PUBLIC_MAKE_WEBHOOK_URL`.
Die Adresse steht nie im Browser-Code. Ohne Variable wird nur simuliert: Der Besucher sieht «gesendet», die Anfrage geht aber verloren. Formulardaten werden nie in die Konsole geschrieben.
- Alle drei Wege laufen über unseren Server, jeweils mit Bremse pro IP: Funnel
  (`anfrage_gesendet`, `/api/anfrage`), Bericht (`bericht_angefordert`, `/api/bericht`) und
  Marken-Check (`/api/marken-check`). Die Felder sind unverändert; im Szenario ändert sich
  dadurch nichts.

Alle Anfragen gehen an denselben Webhook. Im Szenario nach dem Feld `ereignis` verzweigen:

### `bericht_angefordert` (Live-Analyse oder Vergleich)

| Feld | Inhalt |
|---|---|
| `art` | `analyse` oder `vergleich` |
| `kontakt.email`, `kontakt.vorname`, `kontakt.telefon` | Pflicht ist nur die E-Mail |
| `website` | geprüfte Adresse |
| `einwilligung.erteilt`, `.zeitpunkt`, `.text` | Einwilligung mit Wortlaut und Zeit |
| `bericht.url`, `.domain`, `.score`, `.antwortzeit_ms` | Kopf des Berichts |
| `bericht.pruefpunkt_1_name` … `_7_…` | je Prüfpunkt: `_name`, `_status`, `_wert`, `_ziel`, `_erklaerung`, `_kosten` |
| `bericht.befund_1` … `befund_3` | wichtigste Befunde (nur offene Punkte) |
| `bericht.schritt_1` … `schritt_3` | drei nächste Schritte |
| `vergleich` | nur bei `art = vergleich`: Liste mit `domain` und `score` |
| `quelle` | `button`, `abschnitt`, `seite`, `einstieg`, `referrer`, `utm` |

Empfohlener Ablauf im Szenario:
1. Bericht-E-Mail aus `vorlagen/bericht-email.html` erzeugen (Felder `{{…}}` mit den
   Werten oben füllen; optional als PDF umwandeln, z. B. mit einem PDF-Modul).
2. An `kontakt.email` senden, Kopie an Jan.
3. Kontakt mit `quelle` im CRM oder in einer Tabelle ablegen.

Sicherheitshinweis: Die Berichtswerte kommen aus dem Browser und könnten verändert
werden. Für den Versand reicht das, weil nur die anfragende Person den Bericht bekommt.
Wer ganz sicher gehen will, lässt Make.com die Adresse vor dem Versand selbst noch
einmal über `/api/analyze` prüfen und nimmt diese Werte.

### `anfrage_gesendet` (Funnel, 4 Schritte)

Von der alten Seite unverändert: `goal`, `speed`, `budget`, `contact`, `submittedAt`, `source`,
`analysisContext`. **Neu** (in Make zuordnen): `ereignis`, `quelle`, `website` (Text oder
«keine Website») und `message` (Freitext, kann fehlen). Bei `goal` kommt der Wert `grafik-design`
neu dazu; `budget` kommt bei «Weiß ich noch nicht» als leerer Wert (`null`).
Bei «Grafik & Design» zusätzlich `grafikBereich` (optional): `logo`, `drucksachen`, `website-shop`,
`social-media` oder `mehreres`. In Make.com einmal mit einer Testanfrage die Datenstruktur neu bestimmen.
Nach dem Absenden leitet die Seite auf `/danke` weiter.

### `marken_check_angefordert` (Kostenloser Marken-Check, Grafik & Design)

Kommt als `multipart/form-data` (nicht als JSON), weil eine Datei dabei sein kann.
Im Make.com-Webhook «Datenstruktur bestimmen» einmal mit einer Testanfrage durchlaufen
lassen, damit die Datei als Feld erkannt wird.

| Feld | Inhalt |
|---|---|
| `ereignis` | `marken_check_angefordert` |
| `daten` | JSON-Text mit allen Angaben (unten); in Make.com mit «JSON parsen» auslesen |
| `logo` | die hochgeladene Datei (nur wenn angegeben), neu benannt als `logo.png`, `logo.jpg`, `logo.svg` oder `logo.pdf` |

Inhalt von `daten`: `kontakt.email`, `kontakt.vorname` (beide Pflicht), `branche`,
`website`, `logo` (`dateiname`, `typ`, `groesse` in Byte), `einwilligung` (`erteilt`,
`zeitpunkt`, `text` wörtlich), `quelle` (`button`, `abschnitt`, `seite`, `einstieg`,
`referrer`, `utm` und `bereich`: `start` = Startseite, `grafikdesign` = Unterseite), `submittedAt`.
Pflicht ist Website **oder** Logo.

Sicherheit beim Upload (doppelt geprüft, im Browser und auf dem Server):
- nur PNG, JPG, SVG oder PDF, höchstens 5 MB; geprüft wird Endung **und** Dateianfang
  (eine umbenannte Datei wird abgelehnt);
- SVG mit Skripten, Ereignis-Attributen oder externen Verweisen wird abgelehnt;
- die Datei wird weder gespeichert noch auf der Seite angezeigt, nur weitergereicht;
  der Originalname wird nicht übernommen;
- unsichtbares Feld gegen Bots, höchstens 5 Anfragen je IP-Adresse in 10 Minuten.

Empfohlener Ablauf: Anfrage an das Team «Grafik & Design» weiterleiten (Datei als Anhang),
Einschätzung innerhalb von 48 Stunden an `kontakt.email`, Kontakt mit `quelle` ablegen.
Die Datei in Make.com nach der Bearbeitung löschen bzw. Speicherdauer festlegen.

**Hoster prüfen:** Manche Hoster begrenzen die Größe einer Anfrage an den Server
(Vercel z. B. 4,5 MB). Dann gehen Dateien knapp unter 5 MB nicht durch. Entweder die
Grenze beim Hoster anheben bzw. prüfen oder in `lib/markenCheck.ts` `MAX_BYTES` auf 4 MB
setzen (Texte im Formular und in der Fehlermeldung mit anpassen).
`[PLATZHALTER Hoster und Upload-Grenze bestätigen]`

## 3. Google Analytics 4 – Ereignisse und Conversions

**So arbeitet die Messung (Stand Dezember 2026):**
- Google Analytics lädt wie bisher erst, wenn in Usercentrics der Dienst «Google Analytics»
  erlaubt ist. Ohne Einwilligung geht nichts an Google.
- **Google Consent Mode v2** ist eingebaut: Vor allem anderen steht der Standard «abgelehnt»
  für `analytics_storage`, `ad_storage`, `ad_user_data` und `ad_personalization`. Bei
  Einwilligung folgt «erlaubt» für `analytics_storage` (Code: `lib/consentMode.ts`).
- **Widerruf wirkt sofort, ohne Neuladen:** Consent wird auf «abgelehnt» gesetzt, Google
  Analytics wird über den offiziellen Abschalter stillgelegt, die GA-Cookies werden gelöscht,
  es gehen keine Ereignisse mehr raus. Erlaubt jemand später wieder, läuft die Messung weiter.
- Ereignisse vor der Einwilligung werden **verworfen**, nicht gespeichert und nicht nachgesendet.

| Ereignis | Wann | Parameter |
|---|---|---|
| `analyse_gestartet` | Live-Analyse oder Vergleich gestartet | `art` (`analyse` oder `vergleich`); bei der Live-Analyse zusätzlich `quelle`: `start` (Startbereich), `pruefen` (Abschnitt «Prüf es selbst»), `footer` (letztes Panel im Footer, alle Seiten) |
| `bericht_angefordert` | Bericht gegen E-Mail angefordert | `art`, `score` |
| `marken_check_angefordert` | Kostenloser Marken-Check abgeschickt | `quelle` (`start` oder `grafikdesign`), `logo` und `website` (`ja`/`nein`) |
| `funnel_schritt_1` | erste Antwort im Funnel (Auswahl oder «Weiter» mit Vorauswahl) – **nicht** schon beim Öffnen | `variante` (Overlay oder Abschnitt) |
| `funnel_schritt_2` … `funnel_schritt_4` | Schritt im Anfrage-Funnel erreicht | `variante` |
| `anfrage_gesendet` | Funnel abgeschickt | `ziel` |
| `termin_gebucht` | Rückkehr von Cal.com auf `/danke?termin=gebucht` (Hauptweg) oder Meldung aus dem eingebetteten Kalender mit geprüfter Herkunft | `kontext` (`weiterleitung` oder Ort des Kalenders, z. B. `danke`) |
| `sidekick_klick` | Klick in Sidekick oder Handy-Leiste | `abschnitt` (z. B. `leistung-seo`), `element` (`sprechblase`, `email`, `kostenlose_analyse`, `einklappen`, `ausklappen`, `handy_sprechblase`) |

### 3a. Schlüsselereignisse in GA4 markieren – Schritt für Schritt

1. In [analytics.google.com](https://analytics.google.com) die Property mit der Mess-ID
   `G-Q7NLFK76LC` öffnen.
2. Unten links auf das Zahnrad **Verwaltung** klicken.
3. In der Spalte «Property» auf **Datenanzeige → Schlüsselereignisse** gehen.
4. Oben rechts **Neues Schlüsselereignis** klicken, den Namen exakt eintragen und speichern:
   `anfrage_gesendet`. Das geht schon, bevor das Ereignis zum ersten Mal vorkam.
5. Schritt 4 wiederholen für `bericht_angefordert`, `marken_check_angefordert` und
   `termin_gebucht`.
6. `analyse_gestartet`, `funnel_schritt_1` bis `_4` und `sidekick_klick` **nicht** markieren.
   Sie dienen der Trichteranalyse (Berichte → Erkunden → Trichteranalyse mit Schritt 1 bis 4
   und `anfrage_gesendet`).
7. Optional: Verwaltung → Datenanzeige → **Benutzerdefinierte Definitionen** →
   «Benutzerdefinierte Dimension erstellen», Bereich «Ereignis», für die Parameter `art`,
   `kontext`, `quelle` und `variante`.
8. Prüfen: Website öffnen, Einwilligung geben, etwas auslösen, dann in GA4
   **Verwaltung → DebugView** bzw. Berichte → Echtzeit nachsehen. Bis Ereignisse unter
   «Ereignisse» erscheinen, kann es bis zu 24 Stunden dauern.

Google Ads: Ziele → Conversions → Importieren → Google Analytics 4 →
`anfrage_gesendet`, `bericht_angefordert`, `marken_check_angefordert`, `termin_gebucht` auswählen.
`anfrage_gesendet` als primäre Conversion, die anderen als sekundäre.
Die Danke-Seite `/danke` (noindex) eignet sich zusätzlich als Zielseite.

### 3b. Cal.com: Weiterleitung nach der Buchung einstellen

Damit `termin_gebucht` auch zählt, wenn jemand über den Link im neuen Tab bucht:

1. In Cal.com einloggen → **Event Types** → den 15-Minuten-Termin öffnen.
2. Reiter **Advanced** (Erweitert) öffnen. Je nach Oberfläche heißt der Bereich auch
   «Booking experience → Confirmation».
3. **«Redirect on booking»** bzw. «Nach erfolgreicher Buchung auf eine eigene URL
   weiterleiten» einschalten.
4. Als Adresse eintragen: `https://www.online-agency.ai/danke?termin=gebucht`
5. **Wichtig: «Forward parameters» (Parameter weiterleiten) ausschalten.** Sonst hängt Cal.com
   Name, E-Mail und weitere Buchungsdaten an die Adresse. Die Website entfernt sie zwar sofort
   wieder (bevor Analytics etwas sieht), aber sie stünden trotzdem kurz in der Adresszeile und
   in Server-Protokollen.
6. Speichern und **eine Testbuchung** machen: im neuen Tab und, falls eingebettet, im Kalender
   auf `/danke`. Danach muss die Danke-Seite erscheinen (die Adresse zeigt nur `/danke`), und
   in der GA4-Echtzeit erscheint `termin_gebucht`, sofern die Einwilligung erteilt war.
7. Hinweis: Laut einer Fremdquelle braucht die Weiterleitung evtl. einen bezahlten
   Cal.com-Tarif. Das bitte im eigenen Konto prüfen.

Gemeldet wird nur, wenn die Einwilligung beim Laden der Danke-Seite schon bestand. Wer erst
danach einwilligt, wird nicht nachträglich gezählt. Wer die Adresse mit `?termin=gebucht` von
Hand aufruft, wird ebenfalls gezählt. Das ist bei dieser Methode nicht zu verhindern, kommt
aber praktisch kaum vor.

Die Meldung direkt aus dem eingebetteten Kalender wird nur angenommen, wenn sie nachweislich
von der Cal.com-Adresse aus `bookingUrl` (cal.com oder cal.eu) und aus unserem Kalender-Fenster
kommt. Doppelte Meldungen (Kalender und Weiterleitung) werden zu einer zusammengefasst.

## 4. Usercentrics

### 4a. Google Consent Mode im Usercentrics-Konto

Die Website setzt den Consent-Mode-Standard und die Updates selbst, die Messung funktioniert
also auch ohne weitere Einstellung. Zusätzlich die Usercentrics-Integration einschalten, damit
Usercentrics die Updates ebenfalls sendet (z. B. später für Google Ads):

1. Im [Usercentrics Admin](https://admin.usercentrics.eu) die Einstellung mit der ID
   `hmlKkQse8XjAOg` öffnen.
2. Den Schalter **«Google Consent Mode»** suchen und einschalten. Je nach Oberfläche steht er
   unter **Konfiguration → CMP-Einstellungen** oder unter **Implementierung**. Bei neueren
   Konten ist er laut Usercentrics schon voreingestellt aktiv. Die Menünamen konnten wir
   nicht im Konto selbst prüfen.
3. Sicherstellen, dass der Dienst **«Google Analytics»** (bzw. «Google Analytics 4») in der
   Dienstliste steht. Der Name muss genau «Google Analytics» lauten, denn so heißt er im Code
   (`data-usercentrics="Google Analytics"`). Andernfalls bitte Bescheid geben, dann passen wir
   den Code an.
4. Falls später Google Ads dazukommt: den Dienst «Google Ads» hinzufügen. Usercentrics setzt
   dann `ad_storage`, `ad_user_data` und `ad_personalization` passend.
5. **Veröffentlichen** (Publish) nicht vergessen.
6. Prüfen auf der Live-Seite: Einwilligung geben, dann wieder entziehen (Link
   «Cookie-Einstellungen» im Footer). Im Google Tag Assistant
   ([tagassistant.google.com](https://tagassistant.google.com)) muss der Consent-Status
   entsprechend von «Granted» auf «Denied» springen.

### 4b. Neuen Dienst Cal.com anlegen – Schritt für Schritt

1. Im Usercentrics Admin die Einstellung `hmlKkQse8XjAOg` öffnen → **Dienst-Einstellungen**
   (Service Settings).
2. **Dienst hinzufügen** → in der Datenbank nach «Cal.com» suchen.
   - Gefunden: auswählen und als Kategorie **Funktional** (bzw. die passende Kategorie für
     eingebettete Inhalte) zuordnen.
   - Nicht gefunden: **eigenen Dienst anlegen** mit Name «Cal.com», Anbieter Cal.com,
     Zweck «Terminbuchung über eingebetteten Kalender», Link zur Datenschutzerklärung von
     Cal.com (bitte selbst bei Cal.com nachsehen) und den Angaben zu Cookies aus der
     Cal.com-Dokumentation.
3. Den **exakten Dienstnamen** (z. B. «Cal.com») in `lib/site.ts` bei `bookingConsent`
   eintragen und `bookingUrl` mit dem Cal.com-Link füllen. Erst dann zeigt die Website den
   Kalender nach Einwilligung eingebettet an. Vorher bleiben die Buttons «Termin wählen» und
   «Kalender hier anzeigen».
4. **Veröffentlichen.**
5. Prüfen: Auf `/danke` «Kalender hier anzeigen» klicken, Cal.com erlauben, dann muss der
   Kalender erscheinen.

### 4c. Vorschau-Domain freigeben (optional)

Nur nötig, wenn der Cookie-Banner auch auf einer Vorschau-Adresse (z. B. von Vercel)
erscheinen soll. Ohne Freigabe lädt Usercentrics dort nicht, und damit auch kein Google Analytics.

1. Usercentrics Admin → Einstellung `hmlKkQse8XjAOg` → **Konfiguration → Domains**
   (Domain-Whitelist).
2. Die Vorschau-Adresse ohne `https://` eintragen, z. B. `projekt-name.vercel.app`.
3. Veröffentlichen.
4. Empfehlung: Auf der Vorschau keine Einwilligung geben, sonst landen Testbesuche in GA4.
   Alternativ in GA4 unter Verwaltung → Datenstreams → Tag-Einstellungen →
   «Unerwünschte Verweise» bzw. per Datenfilter ausschließen.

Für `localhost` ist Usercentrics nicht freigeschaltet. Eine Fehlermeldung in der Konsole beim
lokalen Test ist normal.

## 4d. Altes Projekt der Live-Seite – Befund (Dezember 2026, nur gelesen)

Ordner: `~/Documents/Projekt Online-Agency.io/online-agency-ai/` (das ist direkt der Projektordner).
Es wurden keine Werte ausgelesen oder kopiert, hier stehen nur Namen.

**Git und Vercel**
- Git-Projekt, verbunden mit GitHub `jan-jaeger/online-agency-ai`, Zweig `main`.
  Letzter Stand: 25.08.2026, «Zürich und Basel als neue Standorte ergänzt»; keine offenen Änderungen.
  GitHub selbst wurde nicht neu abgefragt.
- Inhalt identisch mit `alt/`. In `alt/` fehlen nur `.gitignore` und `.env.local.example`.
- **Kein** `.vercel`-Ordner und keine `vercel.json`. Vercel ist vermutlich direkt mit GitHub
  verbunden. Projekt, Domain und Umgebungsvariablen sind nur im Vercel-Konto sichtbar.

**Umgebungsvariablen (nur Namen)**
- Es gibt nur die Vorlage `.env.local.example` mit `NEXT_PUBLIC_MAKE_WEBHOOK_URL` (dort nur Platzhalter).
- Es gibt keine `.env`, `.env.local` oder `.env.production`. **Die echte Webhook-Adresse steht
  also nur in Vercel** (Projekt → Settings → Environment Variables) bzw. in Make.com.
- Für die neue Seite in Vercel zusätzlich `MAKE_WEBHOOK_URL` anlegen (gleicher Wert, nur für
  den Server, wird von Bericht und Marken-Check genutzt). Ohne diese Variable nutzen beide die alte.

**Make.com: was im Szenario neu zugeordnet werden muss**
- Alt gab es nur einen Weg: JSON aus dem Browser (`lib/submitFunnel.ts`), vom Funnel
  (`source` = `online-agency.ai-landingpage`) und vom Kontaktfeld unter der Live-Analyse
  (`online-agency.ai-live-analyzer`, nur Name, E-Mail und `analysisContext`). Ein Feld `ereignis`
  gab es nicht.
- Neu: Router nach `ereignis`. Anfragen ohne dieses Feld stammen noch von der alten Seite und
  sind Funnel-Anfragen.
  1. `anfrage_gesendet`: neue Felder `website`, `message`, `grafikBereich`, `quelle.*`
     (`button`, `abschnitt`, `seite`, `einstieg`, `referrer`, `leistung`, `stadt`, `utm.utm_source`
     bis `utm.utm_content`, `utm.gclid`), Wert `grafik-design` bei `goal`, `budget` kann leer sein.
  2. `bericht_angefordert` (ersetzt das alte Kontaktfeld): `art`, `kontakt.*` (andere Namen als
     `contact.*`!), `einwilligung.*` (als Nachweis speichern), `bericht.*`, Prüfpunkte, Befunde,
     Schritte, bei Vergleich `vergleich[]`, `quelle.*`. Für die E-Mail `vorlagen/bericht-email.html`.
  3. `marken_check_angefordert`: kommt **als Formular mit Datei** (nicht als JSON). Eigener
     Zweig: Feld `daten` als JSON auslesen, Datei `logo` weiterleiten oder ablegen.
- Danach in Make für jeden Zweig einmal mit einer Testanfrage die Datenstruktur neu einlesen.

**Analytics und Usercentrics**
- Alt und neu nutzen dieselben Kennungen: GA `G-Q7NLFK76LC`, Usercentrics `hmlKkQse8XjAOg`.
  Beide stehen fest im Code, nicht in Variablen (neu: `lib/consentMode.ts` bzw. `app/layout.tsx`).

**Standort-Tabellen**
- Es gibt `standorte-vorlage.xlsx` (Blatt «Standorte», Spalten: Stadt, Region / Landkreis,
  Besonderheit (optional), Services (optional); nur eine Beispielzeile) und dieselbe Vorlage als
  Numbers-Datei `standorte.nmbtemplate`. Eine Datei `standorte.xlsx` gibt es nicht.
- Die Seiten werden **nicht** aus den Tabellen erzeugt. Die Städte stehen von Hand in
  `lib/locations.ts`. Die Tabellen waren nur ein Formular zum Sammeln.
- Die 15 Städte sind in alt und neu gleich (Namen, Adressen, Regionen). Neu fehlen nur die
  Firmennamen in den Texten zu Balingen, Albstadt, Tübingen und Basel. Die Spalten
  «Besonderheit» und «Services» nutzt der Code nicht; jede Stadt bekommt alle Leistungen.

**Sonstiges für den Livegang**
- Die einzige Anleitung ist die README. Daraus:
  - Die Domain `https://online-agency.ai` ist fest eingetragen.
  - Webhook über `NEXT_PUBLIC_MAKE_WEBHOOK_URL`.
  - Für die Live-Analyse wird eine Bremse gegen zu viele Aufrufe empfohlen (bisher keine).
  - Teile der README sind veraltet.
- Das interne Werkzeug `/intern/lead-scout` ist für Suchmaschinen gesperrt, hat aber
  **kein Passwort**. Vor dem Livegang klären, ob es online bleiben soll.

## 5. Datenschutz bei eRecht24 ergänzen

Die Datenschutzerklärung wurde mit eRecht24 erstellt und wird hier **nicht** selbst
geändert. Vor dem Livegang im eRecht24-Generator diese Dienste bzw. Verarbeitungen
ergänzen und die neue Fassung auf `/datenschutz` übernehmen:

| Dienst / Verarbeitung | Welche Daten |
|---|---|
| Make.com (Automatisierung der Formulare) | Alle Angaben aus Bericht-Formular, Marken-Check (samt Logo-Datei) und Anfrage-Funnel (Name, E-Mail, Telefon, Firma, Website, Auswahl, Nachricht, Prüfergebnis) sowie Herkunft der Anfrage (Seite, Button, UTM-Werte) gehen an Make.com und von dort an das Team. |
| **Marken-Check mit Datei-Upload (neu)** | E-Mail-Adresse, Vorname, Branche (optional), Website-Adresse und ein hochgeladenes Logo bzw. Dokument (PNG, JPG, SVG, PDF bis 5 MB) gehen über unseren Server (Hoster) an Make.com und von dort an das Team «Grafik & Design». Zweck: Einschätzung des ersten Eindrucks und mögliche Rückmeldung. Rechtsgrundlage Einwilligung (Häkchen, Wortlaut wird mitgeschickt). Die Datei kann personenbezogene Daten enthalten (z. B. Namen auf Visitenkarten oder Briefpapier) – bitte im Text erwähnen. Speicherdauer der Datei bei Make.com und im Postfach festlegen. `[PLATZHALTER Speicherdauer Upload]` |
| Buchungstool Cal.com bzw. Calendly | Beim Buchen gehen Name, E-Mail-Adresse, gewählter Termin und eine Notiz direkt an den Anbieter; der eingebettete Kalender lädt erst nach Einwilligung. |
| Website-Analyse (eigener Server) | Die eingegebene Website-Adresse wird an unseren Server geschickt, der die öffentliche Seite abruft und auswertet; ohne Bericht-Anfrage wird nichts gespeichert. `[PLATZHALTER Speicherung und Server-Logs beim Hoster prüfen]` |
| Ereignis-Messung in Google Analytics bzw. Google Ads | Nach Einwilligung werden Ereignisse wie `analyse_gestartet`, `bericht_angefordert`, `marken_check_angefordert`, `funnel_schritt_1–4`, `anfrage_gesendet`, `termin_gebucht` und `sidekick_klick` mit Geräte- und Nutzungsdaten an Google übertragen. Google Consent Mode v2 ist im Einsatz (Standard «abgelehnt», Update nach Einwilligung, Widerruf wirkt sofort). Rückkehr von Cal.com über `/danke?termin=gebucht`; Buchungsdaten in der Adresse werden sofort entfernt. |
| Usercentrics (Einwilligungsverwaltung), falls nicht enthalten | Einwilligungsentscheidung, Zeitpunkt, Geräte- und Browserdaten sowie IP-Adresse werden zum Nachweis der Einwilligung an Usercentrics übermittelt. |
| Bericht per E-Mail | E-Mail-Adresse und Prüfergebnis werden für den Versand des Berichts genutzt; sie gehen über unseren Server (Hoster) an Make.com. Speicherdauer festlegen. `[PLATZHALTER Speicherdauer]` |
| **Hubspot CRM entfernen** | Die heutige Datenschutzerklärung enthält einen Abschnitt «Hubspot CRM». Die Seite nutzt HubSpot nicht – im eRecht24-Generator abwählen. |
| Schutz vor Missbrauch (Bremse pro IP) | Bei Analyse, Vergleich, Anfrage-Funnel, Bericht und Marken-Check wird aus der IP-Adresse ein Prüfwert gebildet (SHA-256, täglich wechselnd), um höchstens 10 Nutzungen pro Stunde bzw. 30 pro Tag zuzulassen. Der Prüfwert verfällt nach spätestens 24 Stunden; die IP selbst wird nicht gespeichert. Falls Upstash genutzt wird: Upstash (Speicher, Region EU) ergänzen. |

Die Einwilligungs- und Hinweistexte auf der Seite sind endgültig formuliert (Dezember 2026, ohne
Markierung): Bericht-Formular `components/lead/ReportForm.tsx` (nennt «unseren Server und den
Automatisierungsdienst Make.com»), Marken-Check `components/lead/MarkenCheck.tsx` mit Text in
`lib/markenCheck.ts`, Funnel `components/FunnelForm.tsx`, Terminbuchung `components/lead/Booking.tsx`
(nur sichtbar, wenn ein Termin-Link gesetzt ist). Bitte bei der eRecht24-Prüfung abgleichen. Das Häkchen beim Bericht ist nie vorausgewählt;
der Text wird mit jeder Bericht-Anfrage wörtlich mitgeschickt (Nachweis). Der Funnel hat
bewusst kein Häkchen, sondern einen Hinweis (Anfrage auf Wunsch der Person) – bitte bei der
Prüfung bestätigen. Es öffnen sich keine Pop-ups von selbst.

## 6. Umgebungsvariablen bei Vercel (Preview und Production)

Eintragen unter Vercel → Projekt → **Settings → Environment Variables**. Für jede Variable
die Umgebungen auswählen (Häkchen bei «Production» und/oder «Preview»). Nach dem Ändern einmal
neu bereitstellen («Redeploy»), sonst gilt der alte Stand. Werte nie in Git oder Dateien ablegen.

| Variable | Wofür | Production | Preview |
|---|---|---|---|
| `MAKE_WEBHOOK_URL` | Make-Webhook für Funnel, Bericht und Marken-Check (nur auf dem Server sichtbar) | echte Webhook-Adresse | **leer lassen** (dann wird nur simuliert) oder eine eigene Test-Webhook-Adresse, damit keine Test-Anfragen beim Team landen |
| `NEXT_PUBLIC_MAKE_WEBHOOK_URL` | alte Variable der bisherigen Seite; wird nur noch auf dem Server als Ersatz gelesen, wenn `MAKE_WEBHOOK_URL` fehlt | nach dem Anlegen von `MAKE_WEBHOOK_URL` löschen | leer lassen |
| `LEADSCOUT_USER` | Benutzername für `/intern/lead-scout` | frei wählbar | frei wählbar (darf gleich sein) |
| `LEADSCOUT_PASSWORD` | Passwort für `/intern/lead-scout` | langes, zufälliges Passwort (mind. 20 Zeichen, z. B. aus dem Passwort-Manager) | eigenes Passwort oder gleiches |
| `UPSTASH_REDIS_REST_URL` | optional: zuverlässige Bremse (siehe 7b) | aus dem Upstash-Konto | optional, gleich oder leer |
| `UPSTASH_REDIS_REST_TOKEN` | optional: Zugangsschlüssel zu Upstash | aus dem Upstash-Konto | optional, gleich oder leer |

Fehlen `LEADSCOUT_USER` oder `LEADSCOUT_PASSWORD`, ist `/intern/lead-scout` gesperrt
(Meldung «Gesperrt: Der Zugang ist nicht eingerichtet.»). Die übrige Seite läuft normal.

## 7. Schutzmaßnahmen

### 7a. Passwortschutz für den Lead-Scout
- `/intern/lead-scout` und die Schnittstelle `/api/lead-scout` fragen nach Benutzer und Passwort
  (Browser-Anmeldefenster, «HTTP Basic Auth», Code: `middleware.ts`).
- Ohne gesetzte Variablen bleibt alles gesperrt. Die Seite bleibt «noindex» und ist in
  `robots.txt` ausgeschlossen.
- Abmelden: Browser schließen (so funktioniert diese Anmeldeart).

### 7b. Bremse pro IP (Live-Analyse, Vergleich, Anfrage-Funnel, Bericht, Marken-Check)
- **10 pro Stunde, 30 pro Tag**, je Bereich und IP-Adresse. Beim Vergleich zählt jede
  geprüfte Adresse einmal (ein Vergleich mit 3 Adressen = 3 Prüfungen). Abgewiesene Versuche
  zählen nicht mit.
- Bei Überschreitung erscheint: «Du hast heute schon viel geprüft – schreib uns, wir schauen es
  uns an.» «schreib uns» öffnet den Anfrage-Funnel.
- **Wie zuverlässig?** Ohne Zusatzdienst zählt jede Server-Instanz bei Vercel für sich, im
  Arbeitsspeicher. Vercel startet bei Bedarf mehrere Instanzen und beendet sie wieder; dann
  beginnt die Zählung dort von vorn. Das ist eine **weiche Bremse**: Sie stoppt schnelle
  Massenabfragen von einer Adresse zuverlässig, eine genaue Tagesgrenze garantiert sie nicht.
- **Empfehlung: Upstash (kostenloser Tarif reicht).** Dann zählt ein gemeinsamer Speicher, und
  die Grenzen gelten genau. Einrichtung:
  1. Vercel → Projekt → **Storage** (bzw. Marketplace) → «Upstash for Redis» → kostenlosen
     Tarif wählen, Region Frankfurt (EU).
  2. Vercel trägt `UPSTASH_REDIS_REST_URL` und `UPSTASH_REDIS_REST_TOKEN` ein. Falls die Namen
     abweichen (z. B. `KV_REST_API_URL`), die beiden Variablen von Hand mit diesen Namen anlegen.
  3. Neu bereitstellen. Es ist keine Code-Änderung nötig.
  4. Fällt Upstash aus, zählt die Seite automatisch wieder im Arbeitsspeicher weiter.
  - Gespeichert wird **keine IP-Adresse**, nur ein Prüfwert (SHA-256) je Tag. Einträge
    verfallen nach spätestens 24 Stunden. Upstash in eRecht24 ergänzen (Abschnitt 5).
- Alternativ bietet Vercel in der Firewall eigene Regeln für Anfragegrenzen. Ob das im eigenen
  Tarif enthalten ist, bitte im Konto prüfen.

### 7c. Abgesicherte Website-Analyse
- Nur `http`/`https`, nur die Standard-Ports, keine Zugangsdaten in der Adresse.
- Keine internen bzw. privaten Adressen: localhost, 127.x, 10.x, 172.16–31.x, 192.168.x,
  169.254.x (auch Cloud-Metadaten), 100.64.x, 0.x, IPv6 lokal (::1, fc00::/7, fe80::/10) und
  in IPv6 eingebettete IPv4-Adressen. Geprüft wird die **tatsächlich aufgelöste IP-Adresse**
  beim Verbindungsaufbau, damit auch Namen, die auf interne Adressen zeigen, nicht durchkommen.
- Höchstens 5 Weiterleitungen, jede Zieladresse wird erneut geprüft.
- Zeitlimit 12 Sekunden für den ganzen Abruf. Ausgewertet werden höchstens 3 MB, auch bei
  gepackt übertragenen Seiten.
- Code: `lib/sichererAbruf.ts`. Gilt auch für den Lead-Scout.

## Unternehmensprofil und llms.txt

- `/unternehmensprofil`: vor dem Livegang Angaben prüfen und die Daten in `lib/profil.ts`
  (erstellt, aktualisiert, geprüft) auf den Prüftag setzen. Bei jeder inhaltlichen Änderung
  «aktualisiert» und «geprüft» anpassen.
- `public/llms.txt`: bei neuen Leistungsseiten ergänzen.
- Name und Anschrift stehen sichtbar nur noch im Impressum und im Datenschutz; Footer und
  strukturierte Daten enthalten keine Anschrift mehr.
