# Erzeugt app/cursor.css: Comic-Mauszeiger als SVG (CSS cursor), je Akzentfarbe
import urllib.parse
INK = "#111"
F = "font-family='Arial Black,Arial,Helvetica,sans-serif' font-weight='900'"
def arrow(acc, s=1.0, dx=0, dy=0):
    p = "M3 3 L3 23.5 L8.6 18.2 L12.4 26.6 L16.6 24.7 L12.9 16.4 L20.6 16.4 Z"
    t = f"translate({dx} {dy}) scale({s})"
    return (f"<path d='{p}' transform='{t} translate(1.6 1.6)' fill='{INK}'/>"
            f"<path d='{p}' transform='{t}' fill='{acc}' stroke='{INK}' stroke-width='2.4' stroke-linejoin='round'/>")
def bubble(acc, x, y, w, h, text, fs):
    tail = f"<path d='M{x+6} {y+3} L{x-3} {y-4} L{x+12} {y+1}' fill='{acc}' stroke='{INK}' stroke-width='2' stroke-linejoin='round'/>"
    box = (f"<rect x='{x+1.5}' y='{y+1.5}' width='{w}' height='{h}' rx='6' fill='{INK}'/>"
           f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='6' fill='{acc}' stroke='{INK}' stroke-width='2'/>")
    cover = f"<path d='M{x+4} {y+1.2} L{x+13} {y+1.2}' stroke='{acc}' stroke-width='2.2'/>"
    txt = f"<text x='{x+w/2}' y='{y+h/2+fs*0.36}' text-anchor='middle' font-size='{fs}' {F} fill='{INK}'>{text}</text>"
    return box + tail + cover + txt
def svg(w, h, body):
    s = f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}'>{body}</svg>"
    return "url(\"data:image/svg+xml," + urllib.parse.quote(s, safe=" =:/'(),;-.") + "\")"
def states(acc):
    return {
        "pfeil": (svg(28, 32, arrow(acc)), "3 3"),
        "klick": (svg(70, 44, arrow(acc, .8) + bubble(acc, 18, 18, 46, 20, "Klick!", 11)), "3 3"),
        "pruefen": (svg(84, 44, arrow(acc, .8) + bubble(acc, 18, 18, 60, 20, "Prüfen →", 11)), "3 3"),
        "zoom": (svg(70, 44,
            f"<line x1='16' y1='16' x2='24' y2='24' stroke='{INK}' stroke-width='5' stroke-linecap='round'/>"
            f"<circle cx='11' cy='11' r='8' fill='#fff' stroke='{INK}' stroke-width='2.6'/>"
            f"<path d='M7 11h8M11 7v8' stroke='{INK}' stroke-width='2'/>"
            + bubble(acc, 26, 22, 38, 18, "Zoom", 10)), "11 11"),
    }
ACC = {"": "#00FF66", "html.akzent-druck": "#FFE600", "html.akzent-pink": "#FF3D8B", "html.akzent-lila": "#A374FF"}
out = ["/* Comic-Mauszeiger (erzeugt von werkzeuge/mauszeiger/cursor_css.py – nicht von Hand ändern).",
       "   Nur Comic-Stil, nur Maus (pointer: fine), abschaltbar mit ?cursor=aus. Folgt der Maus ohne",
       "   Verzögerung, weil der Browser ihn selbst zeichnet (CSS cursor, kein Skript). */"]
for sel, acc in ACC.items():
    vs = "; ".join(f"--cur-{k}: {u} {h}" for k, (u, h) in states(acc).items())
    out.append(f"{sel or 'html'} {{ {vs}; }}")
out.append("""@media (pointer: fine) {
  html.stil-comic.cur-an, html.stil-comic.cur-an body { cursor: var(--cur-pfeil), default; }
  /* Text: normaler Text-Cursor des Systems */
  html.stil-comic.cur-an :is(p, li, dd, dt, h1, h2, h3, h4, h5, h6, blockquote, figcaption, td, th, pre, code, label, summary span) { cursor: text; }
  html.stil-comic.cur-an :where(input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), textarea, [contenteditable]) { cursor: text; }
  /* Bilder und Comic-Panels mit Bild */
  html.stil-comic.cur-an :is(.c-img, .c-img *, figure img) { cursor: var(--cur-zoom), zoom-in; }
  /* Buttons und Links (auch Text darin) */
  html.stil-comic.cur-an :is(a[href], button, [role=button], summary, select, input[type=checkbox], input[type=radio], label.cursor-pointer),
  html.stil-comic.cur-an :is(a[href], button, [role=button], summary) * { cursor: var(--cur-klick), pointer; }
  /* Live-Analyse: Eingabefeld (bis es den Fokus hat) und Prüf-Button */
  html.stil-comic.cur-an form[data-pruefen] :is(input[inputmode=url]:not(:focus), button[type=submit], button[type=submit] *) { cursor: var(--cur-pruefen), pointer; }
  html.stil-comic.cur-an :is(button:disabled, button:disabled *) { cursor: var(--cur-pfeil), not-allowed; }
}
/* Comic-Knall beim Klick (components/comic/ComicCursor.tsx) */
/* Eigene Ebene, damit der Knall nie die Seite neu zeichnen lässt; Animation per Web Animations API */
.c-pow { position: fixed; left: 0; top: 0; z-index: 90; width: 52px; height: 52px; margin: -26px 0 0 -26px; pointer-events: none; opacity: 0; will-change: opacity, scale; contain: strict; }
@media (prefers-reduced-motion: reduce) { .c-pow { display: none; } }
""")
import sys
open(sys.argv[1], "w").write("\n".join(out))
