#!/bin/bash
# Sichert die fertig gebauten Seiten (HTML aus .next/server/app) nach qa/seiten/<Name>,
# als Grundlage für tools/strengvergleich.py und tools/rechtstext.py.
# Aufruf (nach «npm run build»): bash tools/seiten-sichern.sh vorher
set -e
cd "$(dirname "$0")/.."
NAME="${1:?Bitte einen Namen angeben, z. B. vorher oder nachher}"
[ -d .next/server/app ] || { echo "Kein Build gefunden. Zuerst: npm run build"; exit 1; }
ZIEL="qa/seiten/$NAME"
rm -rf "$ZIEL"; mkdir -p "$ZIEL"
rsync -a --include='*/' --include='*.html' --exclude='*' --prune-empty-dirs .next/server/app/ "$ZIEL/"
echo "Gesichert: $(find "$ZIEL" -name '*.html' | wc -l | tr -d ' ') Seiten in $ZIEL"
