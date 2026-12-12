"""Seitenvergleich (streng): vergleicht je Seite Titel, Meta-Angaben, strukturierte Daten (JSON-LD),
Überschriften H1–H3 und den sichtbaren Text in <main> (ohne Footer und ohne aria-hidden-Schmuck)
zwischen zwei gesicherten Ständen der fertig gebauten Seiten.

Ablauf:
  npm run build && bash tools/seiten-sichern.sh vorher     # vor der Änderung
  ... ändern ...
  npm run build && bash tools/seiten-sichern.sh nachher    # nach der Änderung
  python3 tools/strengvergleich.py qa/seiten/vorher qa/seiten/nachher
"""
import sys, os, re, json
from html.parser import HTMLParser
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lib'))
from ausgabe import Ausgabe

if len(sys.argv) < 3:
    sys.exit('Aufruf: python3 tools/strengvergleich.py <Ordner vorher> <Ordner nachher>')
A, B = sys.argv[1], sys.argv[2]
out = Ausgabe('seitenvergleich')
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.title=''; s.meta={}; s.ld=[]; s.h=[]; s.main=[]; s.st=[]; s.cur=None; s.inmain=0; s.hid=0; s.skip=0
    def handle_starttag(s,t,a):
        a=dict(a)
        void = t in ('meta','link','img','br','input','hr','source','path','rect','circle','line')
        if t=='meta' and (a.get('name') or a.get('property')): s.meta[a.get('name') or a.get('property')]=a.get('content')
        if void: return
        hid = a.get('aria-hidden')=='true' or t in ('svg','style','template') or (t=='script' and a.get('type')!='application/ld+json')
        s.st.append((t,hid, t=='main', t in('h1','h2','h3'), t=='script' and a.get('type')=='application/ld+json', t=='title'))
        if hid: s.hid+=1
        if t=='main': s.inmain+=1
        if t in('h1','h2','h3'): s.h.append([t,''])
    def handle_startendtag(s,t,a):
        a=dict(a)
        if t=='meta' and (a.get('name') or a.get('property')): s.meta[a.get('name') or a.get('property')]=a.get('content')
    def handle_endtag(s,t):
        if t in ('meta','link','img','br','input','hr','source','path','rect','circle','line'): return
        if not any(x[0]==t for x in s.st): return
        while s.st:
            x=s.st.pop()
            if x[1]: s.hid-=1
            if x[2]: s.inmain-=1
            if x[0]==t: break
    def handle_data(s,d):
        if not s.st: return
        top=s.st[-1]
        if top[4]: s.ld.append(d); return
        if top[5]: s.title+=d; return
        if s.hid: return
        if any(x[3] for x in s.st) and s.h: s.h[-1][1]+=d
        if s.inmain: s.main.append(d)
def lese(p):
    x=P(); x.feed(open(p,encoding='utf-8').read())
    norm=lambda v: re.sub(r'\s+',' ',v).strip()
    return {'title':norm(x.title),'meta':x.meta,'ld':[json.loads(l) for l in x.ld if l.strip()],
            'h':[(t,norm(v)) for t,v in x.h],'text':norm(' '.join(x.main))}
abw=0; n=0
out.log(f'Seitenvergleich: {A} gegen {B}')
for root,_,fs in sorted(os.walk(A)):
    for f in sorted(fs):
        if not f.endswith('.html'): continue
        ra=os.path.join(root,f); rel=os.path.relpath(ra,A); rb=os.path.join(B,rel)
        if not os.path.exists(rb): out.log('FEHLT', rel); abw+=1; continue
        n+=1; a,b=lese(ra),lese(rb)
        for k in a:
            if a[k]!=b[k]:
                abw+=1; out.log('ABWEICHUNG',rel,k)
                if k=='text':
                    import difflib
                    for l in difflib.unified_diff(a[k].split('. '),b[k].split('. '),lineterm='',n=0):
                        if not l.startswith(('---','+++','@@')): out.log('   ',l[:200])
                elif k=='h':
                    out.log('   vorher',[h for h in a[k] if h not in b[k]]); out.log('   danach',[h for h in b[k] if h not in a[k]])
                elif k in ('title','meta'):
                    out.log('   vorher', a[k]); out.log('   danach', b[k])
for root,_,fs in os.walk(B):
    for f in fs:
        if f.endswith('.html') and not os.path.exists(os.path.join(A, os.path.relpath(os.path.join(root,f),B))):
            out.log('NEU', os.path.relpath(os.path.join(root,f),B))
out.log(f'Seiten: {n} · Abweichungen: {abw}')
out.ende()
