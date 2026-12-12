"use client";

import BigTitle from "@/components/ui/BigTitle";
import { Stage } from "@/components/anim/Stage";
import { RohrpostDiagramm } from "@/components/visuals/Rohrpost";

const POINTS = [
  { title: "Keine Fixkosten", text: "Das Budget fließt in Ergebnisse statt in Miete." },
  { title: "Echte Spezialisten", text: "Für jede Aufgabe die richtige Person, egal wo sie sitzt." },
  { title: "Automatisiert", text: "Analysen und Routine laufen automatisch. Die Zeit fließt in Strategie und Umsetzung." },
  { title: "Fokussiert", text: "Ruhe statt Großraumbüro. Dadurch schneller und gründlicher." },
];

const v = (d: number, t?: number) => ({ "--d": `${d}s`, ...(t ? { "--t": `${t}s` } : {}) }) as React.CSSProperties;

const NODES = [
  { t: "Anfrage", s: "Formular oder Live-Analyse" },
  { t: "Analyse", s: "7 Prüfpunkte, automatisch" },
  { t: "Verteilzentrale", s: "sortiert, verteilt, protokolliert" },
  { t: "Spezialist", s: "passende Rolle im Team" },
  { t: "Bericht", s: "per E-Mail, mit Schritten" },
];

/** Ablaufdiagramm der Automatisierung (nur ?stil=klassisch): waagerecht auf Desktop, senkrecht auf dem Handy.
 *  Im Comic-Stil gilt das Rohrpost-Diagramm (components/visuals/Rohrpost.tsx). */
function FlowVis() {
  return (
    <Stage label="Ablaufdiagramm: Eine Anfrage wird automatisch analysiert, über unsere Verteilzentrale an den passenden Spezialisten verteilt und endet als Bericht.">
      {/* Desktop */}
      <svg viewBox="0 0 1000 170" className="vis hidden h-auto w-full md:block" aria-hidden="true">
        <line x1="60" y1="60" x2="940" y2="60" className="ln" />
        <line x1="60" y1="60" x2="940" y2="60" className="a-gx ln-a" style={v(0.2, 2.2)} />
        {NODES.map((n, i) => {
          const x = 60 + i * 220;
          const auto = i === 1 || i === 2;
          return (
            <g key={n.t}>
              <rect x={x - (i === 2 ? 62 : 46)} y="38" width={i === 2 ? 124 : 92} height="44" className={`fl-s ${i === 2 ? "ln-a" : "ln"}`} />
              <text x={x} y="65" textAnchor="middle" className="tx tx-f" style={{ fontSize: 13 }}>{n.t}</text>
              <text x={x} y="108" textAnchor="middle" className="a-fade tx" style={{ ...v(0.3 + i * 0.4, 0.4), fontSize: 11 }}>{n.s}</text>
              {auto && <text x={x} y="28" textAnchor="middle" className="tx tx-a" style={{ fontSize: 10 }}>automatisch</text>}
              {i < NODES.length - 1 && <path d={`M${x + 120} 54 l8 6 l-8 6`} className="ln" />}
            </g>
          );
        })}
        <path d="M60 130 H940" className="ln-d ln-dash" />
        <text x="500" y="152" textAnchor="middle" className="tx" style={{ fontSize: 11 }}>
          Mensch entscheidet ab «Spezialist» · erste Rückmeldung innerhalb von 48 Stunden
        </text>
      </svg>
      {/* Handy */}
      <svg viewBox="0 0 320 420" className="vis h-auto w-full md:hidden" aria-hidden="true">
        <line x1="40" y1="30" x2="40" y2="390" className="ln" />
        <line x1="40" y1="30" x2="40" y2="390" className="a-gy ln-a" style={{ ...v(0.2, 2), transformOrigin: "center top" }} />
        {NODES.map((n, i) => {
          const y = 30 + i * 90;
          return (
            <g key={n.t}>
              <rect x="20" y={y - 14} width="40" height="28" className={`fl-s ${i === 2 ? "ln-a" : "ln"}`} />
              <text x="40" y={y + 4} textAnchor="middle" className="tx" style={{ fontSize: 10 }}>{String(i + 1).padStart(2, "0")}</text>
              <text x="76" y={y} className="tx tx-f" style={{ fontSize: 14 }}>{n.t}</text>
              <text x="76" y={y + 18} className="tx" style={{ fontSize: 11 }}>{n.s}</text>
            </g>
          );
        })}
      </svg>
    </Stage>
  );
}

/** «Warum wir so arbeiten»: Kundennutzen und der automatisierte Ablauf als Diagramm (kein Hintergrundfoto) */
export default function WhyUs() {
  return (
    <section id="warum" data-nav="Warum wir" aria-labelledby="warum-titel" className="ca-sektion cv-auto bg-ink-950 py-24 lg:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <BigTitle id="warum-titel" bold="Warum wir" thin="so arbeiten." className="reveal text-fg" />
        <p className="reveal mt-8 max-w-[36rem] text-lead text-fg-muted">
          Wir sind so organisiert, dass wir von überall verlässlich liefern. Routine läuft automatisch, Entscheidungen trifft ein Mensch.
        </p>
        <div className="ca-nur-std reveal mt-14 grid-panel rounded-md border border-line p-5 sm:p-8">
          <FlowVis />
        </div>
        {/* Comic-Stil: fünf Stationen als Panels, verbunden durch eine Rohrpost-Leitung */}
        <div className="ca-nur-comic reveal mt-14">
          <RohrpostDiagramm />
        </div>
        {/* Karten wie die Ablauf-Karten: Plakette oben links, darunter Überschrift (2 Zeilen reserviert), darunter Text */}
        <dl className="ca-karten reveal mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => (
            <div key={p.title} className="ca-panel ca-karte border-t border-line-strong pt-5">
              <span aria-hidden="true" className="ca-nr ca-nr-klein font-mono text-mono-sm font-normal text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <dt className="ca-karte-titel mt-4 text-[1.25rem] font-semibold leading-tight text-fg">{p.title}</dt>
              <dd className="mt-3 text-body text-fg-muted">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
