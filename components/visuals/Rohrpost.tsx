"use client";

import { useRef } from "react";
import { useInViewOnce } from "@/lib/motion";

/**
 * Rohrpost: Die Anfrage saust als Kapsel durch ein Rohr zur passenden Station.
 * 1. RohrpostDiagramm – «Warum wir so arbeiten»: fünf kleine Panels, verbunden durch eine
 *    Rohrpost-Leitung; die Kapsel fährt beim Erscheinen einmal durch und hält an jeder Station.
 * 2. RohrpostBild – Comic-Strip, Panel 03 «Spezialist übernimmt».
 * Ohne JS oder bei reduzierter Bewegung steht die Kapsel sofort am Ziel (comic.css / akzente.css).
 * Die Technik im Hintergrund heißt hier nur «Verteilzentrale» (rechtliche Nennung des Dienstes
 * in den Einwilligungstexten und in VEROEFFENTLICHUNG.md).
 */

const ICON = { width: 30, height: 30, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

function IconAnfrage() {
  return (
    <svg {...ICON}>
      <rect x="4" y="8" width="24" height="17" />
      <path d="M4 9l12 9 12-9" />
    </svg>
  );
}
function IconAnalyse() {
  return (
    <svg {...ICON}>
      <circle cx="14" cy="14" r="8" />
      <path d="M20 20l7 7" />
      <path d="M10 15l3 3 5-6" />
    </svg>
  );
}
/** Verteilzentrale: Weiche bzw. Sortierer – ein Eingang, drei Ausgänge */
export function IconWeiche() {
  return (
    <svg {...ICON}>
      <path d="M3 16h8" />
      <path d="M11 16l7-9h8" />
      <path d="M11 16h15" />
      <path d="M11 16l7 9h8" />
      <path d="M8.5 16l3-3 3 3-3 3z" />
      <path d="M24 5l2 2-2 2M24 14l2 2-2 2M24 23l2 2-2 2" />
    </svg>
  );
}
function IconRolle() {
  return (
    <svg {...ICON}>
      <circle cx="16" cy="11" r="5" />
      <path d="M6 28c0-6 4.5-9 10-9s10 3 10 9" />
    </svg>
  );
}
function IconBericht() {
  return (
    <svg {...ICON}>
      <path d="M8 4h11l6 6v18H8z" />
      <path d="M19 4v6h6" />
      <path d="M12 16h9M12 20h9M12 24h6" />
    </svg>
  );
}

export const STATIONEN = [
  { t: "Anfrage", s: "Formular oder Live-Analyse", Icon: IconAnfrage },
  { t: "Analyse", s: "7 Prüfpunkte, automatisch", Icon: IconAnalyse, auto: true },
  { t: "Verteilzentrale", s: "sortiert, verteilt, protokolliert", Icon: IconWeiche, auto: true },
  { t: "Spezialist", s: "passende Rolle im Team", Icon: IconRolle },
  { t: "Bericht", s: "per E-Mail, mit Schritten", Icon: IconBericht },
];

export function RohrpostDiagramm() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(ref, 0.45);
  return (
    <div ref={ref} className={`ca-rohr${seen ? " is-play" : ""}`}>
      <div className="ca-rohr-feld">
      <div className="ca-rohr-leitung" aria-hidden="true">
        <span className="ca-kapsel" />
      </div>
      <ol className="ca-rohr-stationen" aria-label="Ablauf einer Anfrage">
        {STATIONEN.map((st, i) => (
          <li key={st.t} className="ca-station ca-panel ca-panel-flach" style={{ ["--n" as string]: i }}>
            <span className="ca-station-kopf">
              <span className="ca-nr ca-nr-klein">{String(i + 1).padStart(2, "0")}</span>
              <st.Icon />
            </span>
            <span className="ca-station-t">{st.t}</span>
            <span className="ca-station-s">{st.s}</span>
            {st.auto && <span className="ca-station-auto">automatisch</span>}
          </li>
        ))}
      </ol>
      </div>
      <p className="ca-rohr-notiz">Mensch entscheidet ab «Spezialist» · erste Rückmeldung innerhalb von 48 Stunden</p>
    </div>
  );
}

/**
 * Comic-Panel 03: Rohrpost-Leitung von links, Weiche, drei Rollen. Die Kapsel saust zur
 * passenden Rolle (hier «SEO & Web»). Rein dekorativ; die Aussage steht im Erzählerkasten.
 */
export function RohrpostBild() {
  const rollen = [
    { x: 38, z: ["Grafik &", "Design"] },
    { x: 110, z: ["SEO &", "Web"], ziel: true },
    { x: 182, z: ["Ads"] },
  ];
  const rohr = ["M-10 60H110V230", "M110 230L38 290V330M110 230V330M110 230L182 290V330"];
  return (
    <svg className="ca-rohrbild" viewBox="0 0 220 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {/* Leitung: Tusche-Rand, weißes Inneres */}
      <g className="ca-rohr-tusche">
        {rohr.map((d) => <path key={d} d={d} />)}
      </g>
      <g className="ca-rohr-innen">
        {rohr.map((d) => <path key={d} d={d} />)}
      </g>
      {/* Weiche */}
      <rect x="96" y="216" width="28" height="28" transform="rotate(45 110 230)" className="ca-rohr-weiche" />
      {/* Rollen */}
      {rollen.map((r) => (
        <g key={r.x}>
          <rect x={r.x - 33} y="330" width="66" height="58" className={r.ziel ? "ca-rolle ca-rolle-ziel" : "ca-rolle"} />
          {r.z.map((zeile, i) => (
            <text key={zeile} x={r.x} y={r.z.length === 1 ? 364 : 355 + i * 18} textAnchor="middle" className="ca-rolle-text">
              {zeile}
            </text>
          ))}
        </g>
      ))}
      {/* Kapsel mit Speedlines (Endzustand: an der Rolle «SEO & Web») */}
      <g className="ca-rohr-kapsel">
        <path d="M-48 -6H-30M-54 0H-30M-48 6H-30" className="ca-speed" />
        <rect x="-24" y="-10" width="48" height="20" rx="10" className="ca-kapsel-k" />
        <path d="M-5 -10V10" className="ca-kapsel-band" />
      </g>
    </svg>
  );
}
