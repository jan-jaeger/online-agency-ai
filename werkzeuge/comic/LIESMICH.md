# Comic-Behandlung der Bilder (Test-Variante ?stil=comic)

Macht aus einer farbigen Illustration zwei Ebenen:

- `*-tusche.png`: schwarze Konturen, dunkle Flächen, schwarze Rasterpunkte
- `*-ton.png`: Maske für die Druckfarbe (Raster in den Mitteltönen); die Farbe kommt
  per CSS, deshalb funktioniert `?akzent=` auch auf den Bildern

Ablauf (Python 3 mit numpy und Pillow), im Ordner `werkzeuge/comic/`:

```bash
python3 comic.py pfad/zum/bild.png   # erzeugt ink-full.png und ton-full.png
python3 export.py                    # schneidet die Panels zu und schreibt public/img/comic/
```

Die Ausschnitte stehen in `export.py` unter `CROPS` (Angaben in Pixeln des Ausgangsbilds
1136 × 928). Für eigene Panel-Bilder je Bild einen Eintrag anlegen. Die Schwellenwerte in
`comic.py` sind auf die Team-Illustration abgestimmt; bei Fotos oder anderem Zeichenstil
muss man sie nachstellen.
