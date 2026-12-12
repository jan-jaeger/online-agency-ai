"""Rechtstext Wort für Wort: Impressum und Datenschutz dürfen sich nicht verändern.
Vergleicht den Rechtstext (H1 und alle Elemente mit data-rechtstext) zwischen zwei gesicherten
Ständen der fertig gebauten Seiten. Hat der Stand «vorher» kein data-rechtstext (alte Fassung der
Seite), wird dort der gesamte Text in <main> genommen.

Aufruf (Ordner wie beim Seitenvergleich, siehe tools/seiten-sichern.sh):
  python3 tools/rechtstext.py qa/seiten/vorher qa/seiten/nachher            # impressum und datenschutz
  python3 tools/rechtstext.py qa/seiten/vorher qa/seiten/nachher impressum  # nur eine Seite
"""
import sys, os, re
from html.parser import HTMLParser
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lib'))
from ausgabe import Ausgabe

class T(HTMLParser):
    def __init__(s, mode):
        super().__init__(); s.mode=mode; s.st=[]; s.out=[]; s.skip=0
    def handle_starttag(s,t,a):
        a=dict(a)
        if t in ('br','img','meta','link','input','hr','path','rect','circle','line','source'): return
        on = (t=='main') if s.mode=='alt' else ('data-rechtstext' in a or t=='h1')
        sk = t in ('script','style','svg','template') or a.get('aria-hidden')=='true'
        s.st.append((t,on,sk))
    def handle_endtag(s,t):
        if not any(x[0]==t for x in s.st): return
        while s.st:
            x=s.st.pop()
            if x[0]==t: break
    def handle_data(s,d):
        if any(x[2] for x in s.st): return
        if any(x[1] for x in s.st): s.out.append(d)
def worte(p, mode):
    t=T(mode); t.feed(open(p,encoding='utf-8').read()); return ' '.join(t.out).split()

def worte_auto(p):
    html=open(p,encoding='utf-8').read()
    return worte(p, 'neu' if 'data-rechtstext' in html else 'alt')

if len(sys.argv) < 3:
    sys.exit('Aufruf: python3 tools/rechtstext.py <Ordner vorher> <Ordner nachher> [seite ...]')
out = Ausgabe('rechtstext')
seiten = sys.argv[3:] or ['impressum', 'datenschutz']
fehler = 0
for seite in seiten:
    a=worte_auto(f'{sys.argv[1]}/{seite}.html'); b=worte_auto(f'{sys.argv[2]}/{seite}.html')
    out.log(f'{seite}: vorher {len(a)} Wörter, nachher {len(b)} Wörter →', 'IDENTISCH' if a==b else 'UNTERSCHIED')
    if a!=b:
        fehler += 1
        import difflib
        for l in list(difflib.unified_diff(a,b,lineterm='',n=3))[:40]: out.log('  ',l)
out.ende()
sys.exit(1 if fehler else 0)
