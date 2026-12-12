"use client";

import BigTitle from "@/components/ui/BigTitle";
import FunnelLink from "@/components/ui/FunnelLink";
import Arrow from "@/components/ui/Arrow";
import Placeholder from "@/components/ui/Placeholder";
import { Stage } from "@/components/anim/Stage";
import { SITE } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

const v = (d: number, t?: number) => ({ "--d": `${d}s`, ...(t ? { "--t": `${t}s` } : {}) }) as React.CSSProperties;

const ANALYSE = [
  "Score aus sieben technischen Grundlagen, sofort und ohne Anmeldung",
  "Die drei wichtigsten Befunde mit Zielwert",
  "Auf Wunsch der ausführliche Bericht per E-Mail: alle 7 Prüfpunkte, was es kostet, nichts zu tun, 3 konkrete nächste Schritte",
];
const GESPRAECH = [
  "15 Minuten per Video, kostenlos",
  "Wir gehen dein Ergebnis gemeinsam durch",
  "Eine ehrliche Einschätzung, was sich lohnt – und was nicht",
  "Ein Angebot nur, wenn du eines möchtest",
];
/** Zusagen: im Comic-Stil je ein Stempel («48 h», «0 €», Schloss); Stempel nur Schmuck, der Text steht daneben */
const ZUSAGEN = [
  { stempel: "48 h", t: "Rückmeldung in 48 Stunden", d: "Die erste persönliche Antwort auf deine Anfrage kommt innerhalb von 48 Stunden." },
  { stempel: "0 €", t: "Kostenlos, ohne Verpflichtung", d: "Analyse, Bericht und Erstgespräch kosten nichts und verpflichten zu nichts." },
  { stempel: "schloss", t: "Keine Weitergabe deiner Daten", d: "Deine Angaben nutzen wir nur für deine Anfrage. Kein Verkauf, keine Weitergabe zu Werbezwecken." },
];

function Schloss() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="14" width="20" height="14" />
      <path d="M10.5 14V10a5.5 5.5 0 0 1 11 0v4" />
      <path d="M16 19.5v3.5" />
    </svg>
  );
}

/** Aufbau des Berichts als Seitenschema */
function BerichtVis() {
  return (
    <Stage label="Schema des ausführlichen Berichts: Score, sieben Prüfpunkte mit Zielwert, was es kostet, nichts zu tun, und drei nächste Schritte.">
      <svg viewBox="0 0 360 440" className="vis h-auto w-full" aria-hidden="true">
        <rect x="20" y="10" width="320" height="420" className="ln fl-s" />
        <text x="40" y="40" className="tx">Bericht · beispiel-kuechenstudio.de</text>
        <text x="40" y="84" className="tx tx-f" style={{ fontSize: 34 }}>64</text>
        <text x="88" y="84" className="tx">/100</text>
        <line x1="40" y1="98" x2="320" y2="98" className="ln-d" />
        <line x1="40" y1="98" x2="219" y2="98" className="a-gx ln-a" style={v(0.2, 1)} />
        <text x="40" y="128" className="tx">7 Prüfpunkte · dein Wert · Ziel</text>
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} className="a-fade" style={v(0.4 + i * 0.1, 0.35)}>
            <line x1="40" y1={146 + i * 22} x2={40 + [150, 120, 170, 100, 140, 160, 110][i]} y2={146 + i * 22} className="ln" />
            <line x1="240" y1={146 + i * 22} x2="320" y2={146 + i * 22} className="ln-d" />
            <line x1="240" y1={146 + i * 22} x2={240 + [80, 80, 48, 80, 16, 48, 80][i]} y2={146 + i * 22} className={[0, 1, 3, 6].includes(i) ? "ln-a" : "ln"} />
          </g>
        ))}
        <text x="40" y="320" className="tx">Was es kostet, nichts zu tun</text>
        {[336, 348].map((y, i) => (
          <line key={y} x1="40" y1={y} x2={[300, 240][i]} y2={y} className="a-gx ln" style={v(1.2 + i * 0.1, 0.5)} />
        ))}
        <text x="40" y="378" className="tx">3 nächste Schritte</text>
        {[0, 1, 2].map((i) => (
          <g key={i} className="a-fade" style={v(1.5 + i * 0.12, 0.35)}>
            <text x="40" y={398 + i * 12} className="tx tx-a" style={{ fontSize: 9 }}>{i + 1}</text>
            <line x1="54" y1={395 + i * 12} x2={[280, 250, 230][i]} y2={395 + i * 12} className="ln" />
          </g>
        ))}
      </svg>
    </Stage>
  );
}

/** «Was du von uns bekommst» – Vertrauen ohne Kundendaten: konkrete Leistungen und klare Zusagen */
export default function Bekommst() {
  return (
    <section id="bekommst" data-nav="Das bekommst du" aria-labelledby="bekommst-titel" className="ca-sektion cv-auto py-24 lg:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <BigTitle id="bekommst-titel" bold="Was du von uns" thin="bekommst." className="reveal text-fg lg:col-span-8" />
          <p className="reveal max-w-prose text-body text-fg-muted lg:col-span-4 lg:pt-3">
            Keine Versprechen, sondern Ergebnisse, die du sofort prüfen kannst. Die Live-Analyse und der Bericht sind der Beweis.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-7">
            {[
              ["Kostenlose Analyse", ANALYSE],
              ["Erstgespräch", GESPRAECH],
            ].map(([t, items]) => (
              <div key={t as string} className="ca-panel ca-spalte reveal">
                <h3 className="text-h3 font-semibold text-fg">{t as string}</h3>
                <ul className="mt-4 border-t border-line">
                  {(items as string[]).map((x) => (
                    <li key={x} className="flex gap-3 border-b border-line py-3 text-small text-fg-muted">
                      <span aria-hidden="true" className="ca-marker mt-2 h-px w-3 shrink-0 bg-signal" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="reveal sm:col-span-2">
              <h3 className="text-h3 font-semibold text-fg">Unsere Zusagen</h3>
              <dl className="ca-zusagen mt-4 grid gap-6 border-t border-line pt-5 sm:grid-cols-3">
                {ZUSAGEN.map((z, n) => (
                  <div key={z.t} className="ca-zusage" style={{ ["--n" as string]: n }}>
                    <dt className="text-[1.0625rem] font-semibold text-fg">
                      <span aria-hidden="true" className="ca-stempel">
                        <span className="ca-stempel-in">{z.stempel === "schloss" ? <Schloss /> : z.stempel}</span>
                      </span>
                      <span className="ca-zusage-t">{z.t}</span>
                    </dt>
                    <dd className="mt-2 text-small text-fg-muted">{z.d}</dd>
                  </div>
                ))}
              </dl>
              <FunnelLink magnetic className={`${btnPrimary} mt-10`}>
                Kostenlose Analyse anfragen
                <Arrow />
              </FunnelLink>
            </div>
          </div>
          <div className="reveal lg:col-span-4 lg:col-start-9">
            <div className="grid-panel ca-panel rounded-md border border-line p-5">
              <BerichtVis />
            </div>
            <p className="mt-3 text-small text-fg-subtle">Aufbau des ausführlichen Berichts, schematisch.</p>
          </div>
        </div>

        {/* Optional später: anonyme Ergebnis-Beispiele nach Branche – standardmäßig ausgeblendet (lib/site.ts) */}
        {SITE.showResultExamples && (
          <div className="mt-20 border-t border-line pt-10">
            <h3 className="text-h3 font-semibold text-fg">Ergebnisse nach Branche, anonym</h3>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <li key={n}>
                  <Placeholder>[PLATZHALTER Branche, Ausgangswert, Ergebnis – ohne Namen]</Placeholder>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
