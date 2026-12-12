"""Gemeinsame Ausgabe der Prüfwerkzeuge: Ergebnis im Terminal und als Textdatei in qa/pruefungen/
(qa/ wird nicht committet)."""
import os, time

class Ausgabe:
    def __init__(self, name):
        self.ordner = os.path.join(os.path.dirname(__file__), '..', '..', 'qa', 'pruefungen')
        self.datei = os.path.join(self.ordner, f"{name}-{time.strftime('%Y-%m-%d_%H%M%S')}.txt")
        self.zeilen = []

    def log(self, *teile):
        s = ' '.join(str(t) for t in teile)
        print(s)
        self.zeilen.append(s)

    def ende(self):
        os.makedirs(self.ordner, exist_ok=True)
        with open(self.datei, 'w', encoding='utf-8') as f:
            f.write('\n'.join(self.zeilen) + '\n')
        print('Bericht gespeichert: qa/pruefungen/' + os.path.basename(self.datei))
