#!/bin/bash
# Lighthouse für die wichtigsten Seiten (Handy, dazu Startseite am Computer).
# Ziel: Leistung über 90, Barrierefreiheit 100. Vorher die Produktionsversion starten:
#   npm run build && npm run start
# Aufruf: bash tools/lighthouse.sh [Adresse]   (Standard: http://localhost:3000)
# Ergebnisse: qa/lighthouse/<Datum>/ – bei hoher Rechnerlast später noch einmal messen.
cd "$(dirname "$0")/.."
BASE="${1:-http://localhost:3000}"
MAC_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -z "$CHROME_PATH" ] && [ -x "$MAC_CHROME" ] && export CHROME_PATH="$MAC_CHROME"
ORDNER="qa/lighthouse/$(date +%Y-%m-%d_%H%M)"; mkdir -p "$ORDNER"
LH="tools/node_modules/.bin/lighthouse"; [ -x "$LH" ] || LH="npx -y lighthouse"
lauf() { # pfad name m|d
  local extra=""; [ "$3" = "d" ] && extra="--preset=desktop"
  $LH "$BASE$1" --quiet $extra --chrome-flags="--headless=new" --only-categories=performance,accessibility \
    --output=json --output-path="$ORDNER/$2-$3.json" >/dev/null 2>&1
  python3 -c "
import json; d=json.load(open('$ORDNER/$2-$3.json')); c=d['categories']; p=c['performance']['score']
print('$2'.ljust(22), 'Handy   ' if '$3'=='m' else 'Computer', 'Leistung', round(p*100) if p is not None else d.get('runtimeError'), '· Barrierefreiheit', round(c['accessibility']['score']*100))" | tee -a "$ORDNER/ergebnis.txt"
}
echo "Rechnerlast: $(uptime | sed 's/.*load/load/')" | tee "$ORDNER/ergebnis.txt"
lauf / start m
lauf /standorte standorte m
lauf /standorte/basel basel m
lauf /standorte/balingen/meta-ads balingen-meta-ads m
lauf /grafikdesign grafikdesign m
lauf /seo-geo seo-geo m
lauf /unternehmensprofil unternehmensprofil m
lauf /impressum impressum m
lauf /datenschutz datenschutz m
lauf /danke danke m
lauf / start d
echo "Bericht gespeichert: $ORDNER/ergebnis.txt"
