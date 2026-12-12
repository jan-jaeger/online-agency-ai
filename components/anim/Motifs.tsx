"use client";

import { Count, Stage } from "./Stage";

/**
 * Eigene Animationen («was automatisch im Hintergrund passiert»).
 * Stil: präzise und ruhig wie ein Messinstrument – feine Linien, Raster,
 * Geist Mono für Werte, Markengrün. Jede Animation endet an der Messlinie
 * unten, die sich als durchgehender Faden füllt. Werte nur als «Beispiel».
 */

type P = { play?: boolean };
const v = (d: number, t?: number, extra: Record<string, string> = {}) =>
  ({ "--d": `${d}s`, ...(t ? { "--t": `${t}s` } : {}), ...extra }) as React.CSSProperties;

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true" fill="none">
      {children}
    </svg>
  );
}

function Head({ label, example = true }: { label: string; example?: boolean }) {
  return (
    <g>
      <text x="24" y="26" fontSize="11" className="fill-fg-subtle">
        {label}
      </text>
      {example && (
        <g>
          <rect x="318" y="13" width="58" height="18" rx="3" className="stroke-line-strong" />
          <text x="347" y="26" fontSize="10" textAnchor="middle" className="fill-fg-subtle">
            Beispiel
          </text>
        </g>
      )}
    </g>
  );
}

/** Messlinie unten – der durchgehende Faden */
function Measure({ d = 0, t = 1.6, to = 1 }: { d?: number; t?: number; to?: number }) {
  return (
    <g>
      <line x1="24" y1="284" x2="376" y2="284" className="stroke-line-strong" />
      <line x1="24" y1="284" x2={24 + 352 * to} y2="284" strokeWidth="2" className="a-gx stroke-signal" style={v(d, t)} />
      <circle cx={24 + 352 * to} cy="284" r="3" className="a-pop fill-signal" style={v(d + t - 0.1, 0.3)} />
    </g>
  );
}

function Check({ x, y, d }: { x: number; y: number; d: number }) {
  return <path d={`M${x - 5} ${y} l3.5 3.5 l7 -7.5`} pathLength={1} strokeWidth="1.8" className="a-draw stroke-signal" style={v(d, 0.4)} />;
}

/* ───────── So arbeiten wir ───────── */

export function AnfrageAnim({ play }: P) {
  const fields = [
    { y: 96, label: "Website", w: 118 },
    { y: 138, label: "Ziel", w: 84 },
    { y: 180, label: "Zeitrahmen", w: 100 },
  ];
  return (
    <Stage play={play} label="Animation: Das Anfrageformular füllt sich und wird abgeschickt, die Anfrage wandert weiter zur Analyse.">
      <Svg>
        <Head label="01 · Anfrage" example={false} />
        <rect x="40" y="50" width="214" height="214" rx="6" className="fill-ink-800 stroke-line-strong" />
        <text x="58" y="78" fontSize="12" className="fill-fg">
          Kostenlose Analyse
        </text>
        {fields.map((f, i) => (
          <g key={f.label}>
            <text x="58" y={f.y} fontSize="9" className="fill-fg-subtle">
              {f.label}
            </text>
            <rect x="58" y={f.y + 6} width="178" height="22" rx="3" className="stroke-line-strong" />
            <rect x="65" y={f.y + 14} width={f.w} height="6" rx="2" className="a-gx fill-fg-muted" style={v(0.3 + i * 0.45, 0.5)} />
          </g>
        ))}
        <path d="M156 241 C 230 241, 240 150, 296 150" strokeDasharray="3 4" className="stroke-line-strong" />
        <rect x="58" y="228" width="98" height="26" rx="3" className="a-pop fill-signal" style={v(1.7, 0.4)} />
        <text x="107" y="245" fontSize="11" textAnchor="middle" className="a-pop fill-ink-950" style={v(1.75, 0.4)}>
          Absenden
        </text>
        <rect x="296" y="112" width="80" height="76" rx="6" className="fill-ink-800 stroke-line-strong" />
        <text x="336" y="206" fontSize="10" textAnchor="middle" className="fill-fg-subtle">
          Analyse
        </text>
        <rect x="296" y="112" width="80" height="76" rx="6" className="a-in stroke-signal" style={v(3.1, 0.4)} />
        <Check x={336} y={150} d={3.2} />
        <circle r="6" className="a-path fill-signal" style={v(2.1, 1.1, { "--x0": "156px", "--y0": "241px", "--xm": "250px", "--ym": "200px", "--x1": "336px", "--y1": "150px" })} />
        <Measure d={2.1} t={1.3} to={0.2} />
      </Svg>
    </Stage>
  );
}

export function AnalyseAnim({ play }: P) {
  const rows = [
    { t: "Seitentitel", ok: true },
    { t: "Beschreibung", ok: true },
    { t: "Überschrift", ok: true },
    { t: "Antwortzeit", ok: false },
    { t: "Handy", ok: true },
  ];
  return (
    <Stage play={play} label="Animation: Eine Website wird automatisch abgetastet, Prüfpunkte werden abgehakt und ein Beispiel-Score zählt hoch.">
      <Svg>
        <Head label="02 · KI-Analyse" />
        <text x="32" y="52" fontSize="10" className="fill-fg-subtle">
          beispiel-kuechenstudio.de
        </text>
        <rect x="32" y="60" width="196" height="196" rx="6" className="fill-ink-800 stroke-line-strong" />
        <rect x="46" y="78" width="110" height="9" rx="2" className="fill-line-strong" />
        <rect x="46" y="98" width="168" height="52" rx="3" className="fill-ink-700" />
        <rect x="46" y="162" width="160" height="5" rx="2" className="fill-line-strong" />
        <rect x="46" y="174" width="140" height="5" rx="2" className="fill-line-strong" />
        <rect x="46" y="186" width="150" height="5" rx="2" className="fill-line-strong" />
        <rect x="46" y="208" width="62" height="18" rx="3" className="fill-line-strong" />
        <rect x="32" y="62" width="196" height="2" className="a-scan fill-signal" style={v(0.2, 1.7, { "--dist": "190px" })} />
        {rows.map((r, i) => (
          <g key={r.t} className="a-fade" style={v(0.45 + i * 0.28, 0.4)}>
            <text x="252" y={84 + i * 28} fontSize="11" className="fill-fg-muted">
              {r.t}
            </text>
          </g>
        ))}
        {rows.map((r, i) =>
          r.ok ? (
            <Check key={r.t} x={366} y={80 + i * 28} d={0.6 + i * 0.28} />
          ) : (
            <text key={r.t} x="366" y={84 + i * 28} fontSize="12" textAnchor="middle" className="a-pop fill-warn" style={v(0.6 + i * 0.28, 0.4)}>
              !
            </text>
          )
        )}
        <text x="252" y="226" fontSize="10" className="fill-fg-subtle">
          Score
        </text>
        <text x="252" y="258" fontSize="32" className="fill-fg">
          <Count to={72} delay={0.4} dur={1.9} />
        </text>
        <text x="306" y="258" fontSize="12" className="fill-fg-subtle">
          /100
        </text>
        <Measure d={0.4} t={1.9} to={0.72} />
      </Svg>
    </Stage>
  );
}

export function SpezialistAnim({ play }: P) {
  const roles = ["SEO", "Google Ads", "Design", "Social Media"];
  const ys = [74, 126, 178, 230];
  return (
    <Stage play={play} label="Animation: Das Analyse-Ergebnis wird an die passende Rolle im Team übergeben.">
      <Svg>
        <Head label="03 · Spezialist übernimmt" example={false} />
        <circle cx="62" cy="152" r="28" className="fill-ink-800 stroke-line-strong" />
        <rect x="50" y="152" width="5" height="12" className="fill-fg-muted" />
        <rect x="59" y="144" width="5" height="20" className="fill-fg-muted" />
        <rect x="68" y="138" width="5" height="26" className="fill-signal" />
        <text x="62" y="200" fontSize="10" textAnchor="middle" className="fill-fg-subtle">
          Ergebnis
        </text>
        {ys.map((y) => (
          <path key={y} d={`M90 152 C 170 152, 190 ${y}, 256 ${y}`} className="stroke-line-strong" />
        ))}
        <path d={`M90 152 C 170 152, 190 ${ys[0]}, 256 ${ys[0]}`} pathLength={1} strokeWidth="1.6" className="a-draw stroke-signal" style={v(0.4, 1.1)} />
        {roles.map((r, i) => (
          <g key={r}>
            <circle cx="280" cy={ys[i]} r="22" className="fill-ink-800 stroke-line-strong" />
            <circle cx="280" cy={ys[i] - 5} r="5" className="stroke-fg-subtle" />
            <path d={`M270 ${ys[i] + 11} q10 -12 20 0`} className="stroke-fg-subtle" />
            <text x="310" y={ys[i] + 4} fontSize="11" className="fill-fg-muted">
              {r}
            </text>
          </g>
        ))}
        <circle cx="280" cy={ys[0]} r="22" className="a-pop fill-signal" style={v(1.45, 0.45)} />
        <g className="a-in" style={v(1.55, 0.3)}>
          <circle cx="280" cy={ys[0] - 5} r="5" className="stroke-ink-950" strokeWidth="1.6" />
          <path d={`M270 ${ys[0] + 11} q10 -12 20 0`} className="stroke-ink-950" strokeWidth="1.6" />
        </g>
        <circle r="5" className="a-path fill-signal" style={v(0.4, 1.1, { "--x0": "90px", "--y0": "152px", "--xm": "180px", "--ym": "118px", "--x1": "256px", "--y1": `${ys[0]}px` })} />
        <text x="24" y="266" fontSize="11" className="a-fade fill-fg" style={v(1.8, 0.5)}>
          Rückmeldung innerhalb von 48 Stunden
        </text>
        <Measure d={0.4} t={1.6} to={0.6} />
      </Svg>
    </Stage>
  );
}

export function UmsetzungAnim({ play }: P) {
  const wf = "stroke-fg-subtle";
  return (
    <Stage play={play} label="Animation: Ein Wireframe verwandelt sich in eine fertige Seite.">
      <Svg>
        <Head label="04 · Umsetzung" example={false} />
        <rect x="56" y="44" width="288" height="212" rx="6" className="fill-ink-800 stroke-line-strong" />
        <line x1="56" y1="60" x2="344" y2="60" className="stroke-line-strong" />
        {/* Wireframe */}
        <g className="a-out" strokeDasharray="3 3" style={v(1.5, 0.5)}>
          <rect x="72" y="70" width="256" height="10" className={wf} />
          <rect x="72" y="94" width="148" height="14" className={wf} />
          <rect x="72" y="114" width="108" height="14" className={wf} />
          <rect x="236" y="94" width="92" height="76" className={wf} />
          <path d="M236 94 L328 170 M328 94 L236 170" className={wf} />
          <rect x="72" y="140" width="140" height="5" className={wf} />
          <rect x="72" y="151" width="118" height="5" className={wf} />
          <rect x="72" y="166" width="66" height="18" className={wf} />
          <rect x="72" y="200" width="76" height="42" className={wf} />
          <rect x="162" y="200" width="76" height="42" className={wf} />
          <rect x="252" y="200" width="76" height="42" className={wf} />
        </g>
        {/* fertige Seite */}
        <rect x="72" y="70" width="256" height="10" rx="2" className="a-in fill-ink-700" style={v(1.2, 0.4)} />
        <rect x="72" y="94" width="148" height="14" rx="2" className="a-gx fill-fg" style={v(1.3, 0.5)} />
        <rect x="72" y="114" width="108" height="14" rx="2" className="a-gx fill-fg" style={v(1.4, 0.5)} />
        <rect x="236" y="94" width="92" height="76" rx="3" className="a-in fill-ink-700" style={v(1.45, 0.5)} />
        <path d="M244 160 l22 -26 l16 16 l12 -10 l26 20 z" className="a-in fill-line-strong" style={v(1.55, 0.5)} />
        <circle cx="308" cy="112" r="7" className="a-in fill-signal" style={v(1.6, 0.4)} />
        <rect x="72" y="140" width="140" height="5" rx="2" className="a-gx fill-fg-muted" style={v(1.55, 0.4)} />
        <rect x="72" y="151" width="118" height="5" rx="2" className="a-gx fill-fg-muted" style={v(1.6, 0.4)} />
        <rect x="72" y="166" width="66" height="18" rx="3" className="a-pop fill-signal" style={v(1.75, 0.4)} />
        {[72, 162, 252].map((x, i) => (
          <rect key={x} x={x} y="200" width="76" height="42" rx="3" className="a-fade fill-ink-700 stroke-line-strong" style={v(1.85 + i * 0.1, 0.45)} />
        ))}
        <text x="56" y="272" fontSize="11" className="fill-fg-subtle">
          Wireframe
        </text>
        <text x="124" y="272" fontSize="11" className="fill-fg-subtle">
          →
        </text>
        <text x="142" y="272" fontSize="11" className="a-in fill-signal" style={v(1.8, 0.4)}>
          fertige Seite
        </text>
        <Measure d={1.2} t={1.2} to={0.8} />
      </Svg>
    </Stage>
  );
}

export function ReportingAnim({ play }: P) {
  const curve = "M48 222 C 110 216, 150 204, 200 182 S 300 114, 368 80";
  return (
    <Stage play={play} label="Animation, Beispielverlauf: Die Kurve für Sichtbarkeit und Anfragen steigt vom Ausgangswert nach oben.">
      <Svg>
        <Head label="05 · Reporting" />
        <line x1="48" y1="56" x2="48" y2="242" className="stroke-line-strong" />
        <line x1="48" y1="242" x2="368" y2="242" className="stroke-line-strong" />
        {[94, 140, 186].map((y) => (
          <line key={y} x1="48" y1={y} x2="368" y2={y} strokeDasharray="2 5" className="stroke-line" />
        ))}
        <line x1="48" y1="222" x2="368" y2="222" strokeDasharray="4 4" className="stroke-fg-subtle" />
        <text x="60" y="236" fontSize="9" className="fill-fg-subtle">
          Ausgangswert
        </text>
        <path d={`${curve} L368 242 L48 242 Z`} className="a-in fill-signal/10" style={v(1.2, 0.8)} />
        <path d={curve} pathLength={1} strokeWidth="2" className="a-draw stroke-signal" style={v(0.3, 1.6)} />
        <circle cx="368" cy="80" r="5" className="a-pop fill-signal" style={v(1.8, 0.4)} />
        <text x="358" y="66" fontSize="11" textAnchor="end" className="a-fade fill-fg" style={v(1.9, 0.5)}>
          Sichtbarkeit und Anfragen
        </text>
        <text x="48" y="262" fontSize="10" className="fill-fg-subtle">
          vorher
        </text>
        <text x="368" y="262" fontSize="10" textAnchor="end" className="fill-fg-subtle">
          nachher
        </text>
        <Measure d={0.3} t={1.6} to={1} />
      </Svg>
    </Stage>
  );
}

/* ───────── Leistungen ───────── */

export function SeoAnim({ play }: P) {
  const ys = [84, 122, 160, 198, 236];
  return (
    <Stage play={play} label="Animation, Beispiel: Ein Suchergebnis rutscht von Platz 5 auf Platz 1.">
      <Svg>
        <Head label="SEO & GEO" />
        <rect x="40" y="40" width="320" height="26" rx="13" className="stroke-line-strong" />
        <circle cx="58" cy="53" r="5" className="stroke-fg-subtle" />
        <path d="M62 57 l4 4" className="stroke-fg-subtle" />
        <text x="74" y="57" fontSize="10" className="fill-fg-subtle">
          dein Suchbegriff
        </text>
        {ys.map((y, i) => (
          <text key={y} x="40" y={y + 8} fontSize="10" className="fill-fg-subtle">
            {i + 1}
          </text>
        ))}
        {ys.slice(1).map((y) => (
          <g key={y} className="a-move" style={v(0.7, 1.2, { "--fy": "-38px" })}>
            <rect x="64" y={y} width="210" height="7" rx="2" className="fill-line-strong" />
            <rect x="64" y={y + 12} width="128" height="5" rx="2" className="fill-line" />
          </g>
        ))}
        <g className="a-move" style={v(0.7, 1.2, { "--fy": "152px" })}>
          <rect x="56" y={ys[0] - 8} width="304" height="34" rx="4" className="fill-ink-800 stroke-signal" />
          <text x="64" y={ys[0] + 7} fontSize="11" className="fill-fg">
            beispiel-kuechenstudio.de
          </text>
          <rect x="64" y={ys[0] + 13} width="150" height="5" rx="2" className="fill-fg-subtle" />
        </g>
        <Measure d={0.7} t={1.2} to={1} />
      </Svg>
    </Stage>
  );
}

export function SeaAnim({ play }: P) {
  const clicks = [
    [48, 222], [88, 208], [128, 212], [168, 184], [208, 172], [248, 146], [288, 132], [328, 102], [368, 90],
  ];
  const leads = [
    [48, 238], [88, 234], [128, 232], [168, 224], [208, 218], [248, 206], [288, 200], [328, 186], [368, 178],
  ];
  const d = (pts: number[][]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  return (
    <Stage play={play} label="Animation, Beispiel: Die Kurven für Klicks und Anfragen steigen.">
      <Svg>
        <Head label="SEA & Performance" />
        <rect x="48" y="46" width="10" height="3" className="fill-signal" />
        <text x="64" y="51" fontSize="10" className="fill-fg-muted">
          Klicks
        </text>
        <rect x="118" y="46" width="10" height="3" className="fill-fg-muted" />
        <text x="134" y="51" fontSize="10" className="fill-fg-muted">
          Anfragen
        </text>
        <line x1="48" y1="250" x2="368" y2="250" className="stroke-line-strong" />
        {[110, 170].map((y) => (
          <line key={y} x1="48" y1={y} x2="368" y2={y} strokeDasharray="2 5" className="stroke-line" />
        ))}
        <path d={d(clicks)} pathLength={1} strokeWidth="2" className="a-draw stroke-signal" style={v(0.3, 1.5)} />
        <path d={d(leads)} pathLength={1} strokeWidth="1.5" className="a-draw stroke-fg-muted" style={v(0.6, 1.5)} />
        {clicks.map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r="2.5" className="a-pop fill-signal" style={v(0.35 + i * 0.16, 0.3)} />
        ))}
        <Measure d={0.3} t={1.5} to={1} />
      </Svg>
    </Stage>
  );
}

export function WebAnim({ play }: P) {
  return (
    <Stage play={play} label="Animation, Beispiel: Eine Seite lädt in unter einer Sekunde.">
      <Svg>
        <Head label="Webdesign & High-Speed" />
        <rect x="50" y="44" width="300" height="184" rx="6" className="fill-ink-800 stroke-line-strong" />
        <line x1="50" y1="60" x2="350" y2="60" className="stroke-line-strong" />
        <rect x="50" y="59" width="300" height="3" className="a-gx fill-signal" style={v(0.3, 0.8)} />
        <rect x="68" y="78" width="140" height="14" rx="2" className="a-fade fill-fg" style={v(1.05, 0.4)} />
        <rect x="68" y="98" width="100" height="14" rx="2" className="a-fade fill-fg" style={v(1.1, 0.4)} />
        <rect x="68" y="124" width="150" height="5" rx="2" className="a-fade fill-fg-muted" style={v(1.15, 0.4)} />
        <rect x="68" y="135" width="120" height="5" rx="2" className="a-fade fill-fg-muted" style={v(1.2, 0.4)} />
        <rect x="68" y="152" width="62" height="18" rx="3" className="a-fade fill-signal" style={v(1.25, 0.4)} />
        <rect x="238" y="78" width="94" height="92" rx="3" className="a-fade fill-ink-700" style={v(1.15, 0.4)} />
        <rect x="68" y="186" width="264" height="26" rx="3" className="a-fade fill-ink-700" style={v(1.3, 0.4)} />
        <text x="50" y="262" fontSize="10" className="fill-fg-subtle">
          Ladezeit
        </text>
        <text x="350" y="264" fontSize="26" textAnchor="end" className="fill-fg">
          <Count to={0.8} decimals={1} delay={0.3} dur={0.8} /> s
        </text>
        <Measure d={0.3} t={0.8} to={1} />
      </Svg>
    </Stage>
  );
}

export function ShopAnim({ play }: P) {
  const xs = [64, 156, 248, 340];
  const labels = ["Produkt", "Warenkorb", "Kasse", "Bestellt"];
  return (
    <Stage play={play} label="Animation, Beispiel: Ein Einkauf läuft ohne Hürden von Produkt über Warenkorb und Kasse bis zur Bestellung.">
      <Svg>
        <Head label="E-Commerce" />
        <line x1={xs[0]} y1="140" x2={xs[3]} y2="140" className="stroke-line-strong" />
        <line x1={xs[0]} y1="140" x2={xs[3]} y2="140" strokeWidth="2" className="a-gx stroke-signal" style={v(0.3, 1.8)} />
        {xs.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="140" r="26" className="fill-ink-800 stroke-line-strong" />
            <circle cx={x} cy="140" r="26" className="a-in stroke-signal" style={v(0.3 + i * 0.6, 0.3)} />
            <text x={x} y="190" fontSize="11" textAnchor="middle" className="fill-fg-muted">
              {labels[i]}
            </text>
          </g>
        ))}
        <rect x={xs[0] - 9} y="131" width="18" height="18" rx="2" className="stroke-fg-muted" />
        <path d={`M${xs[1] - 11} 131 h4 l4 13 h11 l3 -9 h-16`} className="stroke-fg-muted" />
        <circle cx={xs[1] - 1} cy="148" r="1.6" className="fill-fg-muted" />
        <circle cx={xs[1] + 7} cy="148" r="1.6" className="fill-fg-muted" />
        <rect x={xs[2] - 11} y="133" width="22" height="14" rx="2" className="stroke-fg-muted" />
        <line x1={xs[2] - 11} y1="137" x2={xs[2] + 11} y2="137" className="stroke-fg-muted" />
        <circle cx={xs[3]} cy="140" r="26" className="a-pop fill-signal" style={v(2.1, 0.4)} />
        <path d={`M${xs[3] - 8} 140 l5 5 l11 -11`} pathLength={1} strokeWidth="2" className="a-draw stroke-ink-950" style={v(2.3, 0.35)} />
        <Measure d={0.3} t={1.8} to={1} />
      </Svg>
    </Stage>
  );
}
