"use client";

import { Count, Stage } from "@/components/anim/Stage";

/**
 * Visuals der Leistungen im Stil «Messinstrument und Fachbuch»: feine Linien,
 * Raster, Werte in Geist Mono, eine Akzentfarbe. Einmal ablaufend, dann stehend.
 * Beispiele sind neutral (Küchenstudio, erfundene Domain) und als «Beispiel» gekennzeichnet.
 */
const v = (d: number, t?: number, extra: Record<string, string> = {}) =>
  ({ "--d": `${d}s`, ...(t ? { "--t": `${t}s` } : {}), ...extra }) as React.CSSProperties;

function Tag({ x, y, text = "Beispiel" }: { x: number; y: number; text?: string }) {
  const w = text.length * 6.4 + 14;
  return (
    <g>
      <rect x={x - w} y={y - 13} width={w} height="18" rx="3" className="ln-d" />
      <text x={x - w / 2} y={y} textAnchor="middle" className="tx" style={{ fontSize: 10 }}>
        {text}
      </text>
    </g>
  );
}

/* ───────── SEO: Suchergebnisliste, eigene Zeile steigt von 6 auf 1 ───────── */
export function SeoVis() {
  const others = [
    ["moebel-planer-muenchen.de", "Küchenplanung und Beratung"],
    ["kuechenwelt-sued.de", "Einbauküchen nach Maß"],
    ["haus-und-kueche.de", "Küchen, Geräte, Montage"],
    ["kuechenhaus-isar.de", "Ausstellung und Planung"],
    ["einbau-kuechen24.de", "Küchen online konfigurieren"],
  ];
  const row = 46;
  return (
    <Stage label="Animation, Beispiel: In der Suchergebnisliste für «küchenstudio münchen» steigt beispiel-kuechenstudio.de von Platz 6 auf Platz 1.">
      <svg viewBox="0 0 420 340" className="vis h-auto w-full" aria-hidden="true">
        <text x="16" y="22" className="tx">Suchergebnis</text>
        <Tag x={404} y={22} />
        <rect x="16" y="36" width="388" height="30" rx="15" className="ln" />
        <circle cx="36" cy="51" r="6" className="ln" />
        <path d="M40.5 55.5 l5 5" className="ln" />
        <text x="54" y="55" className="tx tx-f" style={{ fontSize: 12 }}>küchenstudio münchen</text>
        {Array.from({ length: 6 }, (_, i) => (
          <text key={i} x="16" y={103 + i * row} className="tx">{i + 1}</text>
        ))}
        {others.map(([d, t], i) => (
          <g key={d} className="a-move" style={v(0.6, 1.3, { "--fy": `-${row}px` })}>
            <text x="40" y={96 + (i + 1) * row} className="tx" style={{ fontSize: 10 }}>{d}</text>
            <text x="40" y={111 + (i + 1) * row} className="tx" style={{ fontSize: 9, opacity: 0.8 }}>{t}</text>
          </g>
        ))}
        <g className="a-move" style={v(0.6, 1.3, { "--fy": `${5 * row}px` })}>
          <rect x="30" y="80" width="374" height="40" className="ln-a fl-s" />
          <text x="40" y="96" className="tx tx-a" style={{ fontSize: 11 }}>beispiel-kuechenstudio.de</text>
          <text x="40" y="112" className="tx tx-f" style={{ fontSize: 10 }}>Küchenstudio in München – Planung und Montage</text>
          <path d="M386 104 v-12 m-5 5 l5 -5 l5 5" className="ln-a" />
        </g>
      </svg>
    </Stage>
  );
}

/** Code wie in einer Dokumentation gesetzt (kein Terminalfenster) */
export function DocCode({ file, lines, caption }: { file: string; lines: React.ReactNode[]; caption?: string }) {
  return (
    <figure className="border-l border-line-strong pl-4">
      <figcaption className="font-mono text-mono-sm text-fg-subtle">{file}</figcaption>
      <pre className="doc-code mt-2 whitespace-pre-wrap break-words text-fg-muted">
        <code>
          {lines.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </code>
      </pre>
      {caption && <p className="mt-2 text-small text-fg-subtle">{caption}</p>}
    </figure>
  );
}

const K = ({ children }: { children: React.ReactNode }) => <span className="k">{children}</span>;
const V = ({ children }: { children: React.ReactNode }) => <span className="v">{children}</span>;

export function SeoCode() {
  return (
    <DocCode
      file="index.html · <head>, Beispiel"
      lines={[
        <>&lt;<K>title</K>&gt;<V>Küchenstudio in München – Planung und Montage</V>&lt;/<K>title</K>&gt;</>,
        <>&lt;<K>meta</K> name=&quot;description&quot; content=&quot;<V>Küchen nach Maß aus München: Beratung, Planung, Montage.</V>&quot;&gt;</>,
        <>&lt;<K>link</K> rel=&quot;canonical&quot; href=&quot;<V>https://beispiel-kuechenstudio.de/</V>&quot;&gt;</>,
        <>&lt;<K>script</K> type=&quot;application/ld+json&quot;&gt;</>,
        <>{"  {"} &quot;@context&quot;: &quot;https://schema.org&quot;, &quot;@type&quot;: &quot;<V>LocalBusiness</V>&quot;,</>,
        <>{"    "}&quot;name&quot;: &quot;<V>Beispiel Küchenstudio</V>&quot;, &quot;address&quot;: {"{ … }"} {"}"}</>,
        <>&lt;/<K>script</K>&gt;</>,
      ]}
    />
  );
}

/* ───────── GEO: KI-Antwort mit Quellenangabe ───────── */
export function GeoVis() {
  return (
    <Stage label="Animation, Beispiel: Eine KI-Antwort auf die Frage nach einem Küchenstudio in München nennt beispiel-kuechenstudio.de als Quelle.">
      <svg viewBox="0 0 420 340" className="vis h-auto w-full" aria-hidden="true">
        <text x="16" y="22" className="tx">KI-Antwort</text>
        <Tag x={404} y={22} />
        <rect x="16" y="36" width="388" height="38" className="ln" />
        <text x="28" y="59" className="tx tx-f" style={{ fontSize: 11 }}>Welches Küchenstudio in München plant und montiert?</text>
        {[96, 112, 128, 144].map((y, i) => (
          <line key={y} x1="28" y1={y} x2={[380, 360, 392, 250][i]} y2={y} className="a-gx ln" style={v(0.3 + i * 0.18, 0.5)} />
        ))}
        <g className="a-pop" style={v(1.0, 0.4)}>
          <rect x="254" y="137" width="22" height="14" rx="2" className="ln-a" />
          <text x="265" y="148" textAnchor="middle" className="tx tx-a" style={{ fontSize: 9 }}>2</text>
        </g>
        {[166, 182].map((y, i) => (
          <line key={y} x1="28" y1={y} x2={[340, 300][i]} y2={y} className="a-gx ln" style={v(1.1 + i * 0.18, 0.5)} />
        ))}
        <line x1="16" y1="212" x2="404" y2="212" className="ln-d" />
        <text x="16" y="234" className="tx">Quellen</text>
        {[
          ["1", "kuechen-ratgeber.de/planung"],
          ["2", "beispiel-kuechenstudio.de/planung-montage"],
          ["3", "stadtportal-muenchen.de/handwerk"],
        ].map(([n, d], i) => {
          const own = n === "2";
          return (
            <g key={n} className="a-fade" style={v(1.4 + i * 0.15, 0.4)}>
              <rect x="16" y={248 + i * 28} width="18" height="18" rx="2" className={own ? "ln-a" : "ln-d"} />
              <text x="25" y={261 + i * 28} textAnchor="middle" className={`tx ${own ? "tx-a" : ""}`} style={{ fontSize: 9 }}>{n}</text>
              <text x="44" y={261 + i * 28} className={`tx ${own ? "tx-a" : ""}`} style={{ fontSize: 10.5 }}>{d}</text>
            </g>
          );
        })}
      </svg>
    </Stage>
  );
}

export function GeoCode() {
  return (
    <DocCode
      file="robots.txt · Beispiel"
      lines={[
        <><K>User-agent</K>: <V>OAI-SearchBot</V></>,
        <><K>Allow</K>: <V>/</V></>,
        <span key="l" className="c"># gilt für alle übrigen Crawler</span>,
        <><K>User-agent</K>: <V>*</V></>,
        <><K>Disallow</K>: <V>/intern/</V></>,
        <><K>Sitemap</K>: <V>https://beispiel-kuechenstudio.de/sitemap.xml</V></>,
      ]}
    />
  );
}

/* ───────── SEA: Klick- und Kostenkurve, Conversion-Punkte ───────── */
export function SeaVis() {
  const W = [40, 400];
  const xs = Array.from({ length: 9 }, (_, i) => W[0] + (i * (W[1] - W[0])) / 8);
  const clicks = [232, 220, 224, 200, 190, 168, 156, 128, 116];
  const cost = [250, 246, 248, 242, 240, 236, 236, 232, 230];
  const conv = [2, 4, 5, 7, 8];
  const d = (ys: number[]) => ys.map((y, i) => `${i ? "L" : "M"}${xs[i]} ${y}`).join(" ");
  return (
    <Stage label="Animation, Beispiel: Klicks steigen deutlich, die Kosten bleiben fast flach, Conversions werden als Punkte markiert.">
      <svg viewBox="0 0 420 340" className="vis h-auto w-full" aria-hidden="true">
        <text x="16" y="22" className="tx">Kampagne · 8 Wochen</text>
        <Tag x={404} y={22} />
        <line x1="40" y1="48" x2="52" y2="48" className="ln-a" />
        <text x="58" y="52" className="tx">Klicks</text>
        <line x1="110" y1="48" x2="122" y2="48" className="ln ln-dash" />
        <text x="128" y="52" className="tx">Kosten</text>
        <circle cx="186" cy="48" r="4" className="fl-a" />
        <text x="196" y="52" className="tx">Conversion</text>
        <line x1="40" y1="270" x2="400" y2="270" className="ln" />
        {[110, 160, 210].map((y) => (
          <line key={y} x1="40" y1={y} x2="400" y2={y} className="ln-d ln-dash" />
        ))}
        {xs.map((x, i) => (
          <g key={x}>
            <line x1={x} y1="270" x2={x} y2="275" className="ln" />
            {i % 2 === 0 && <text x={x} y="290" textAnchor="middle" className="tx" style={{ fontSize: 9 }}>W{i + 1}</text>}
          </g>
        ))}
        <path d={d(clicks)} pathLength={1} className="a-draw ln-a" style={v(0.3, 1.5)} />
        <path d={d(cost)} className="a-fade ln ln-dash" style={v(0.5, 0.8)} />
        {conv.map((i, k) => (
          <g key={i} className="a-pop" style={v(0.9 + k * 0.18, 0.35)}>
            <line x1={xs[i]} y1={clicks[i]} x2={xs[i]} y2="270" className="ln-d ln-dash" />
            <circle cx={xs[i]} cy={clicks[i]} r="4.5" className="fl-a" />
          </g>
        ))}
        <text x="400" y="318" textAnchor="end" className="tx">Kosten pro Conversion sinken, wenn Klicks gezielter werden</text>
      </svg>
    </Stage>
  );
}

/* ───────── Meta Ads: neutrale Anzeige im Feed, Reichweite und Klicks zählen hoch ───────── */
const ZIELGRUPPE = ["Umkreis 25 km", "Interesse: Küchen", "Alter 30–60"];
export function MetaVis() {
  return (
    <Stage label="Animation, Beispiel: Eine neutrale Social-Media-Anzeige für beispiel-kuechenstudio.de im Feed. Reichweite und Klicks zählen hoch, daneben die Zielgruppe: Umkreis 25 km, Interesse Küchen, Alter 30 bis 60.">
      <svg viewBox="0 0 420 340" className="vis h-auto w-full" aria-hidden="true">
        <text x="16" y="22" className="tx">Anzeige im Feed</text>
        <Tag x={404} y={22} />
        {/* Anzeige: bewusst ohne Plattform-Logo */}
        <rect x="16" y="40" width="220" height="218" rx="6" className="ln fl-s" />
        <circle cx="36" cy="62" r="10" className="fl-a" />
        <text x="54" y="60" className="tx tx-f" style={{ fontSize: 10 }}>beispiel-kuechenstudio.de</text>
        <text x="54" y="73" className="tx" style={{ fontSize: 9 }}>Gesponsert</text>
        <rect x="26" y="84" width="200" height="104" className="ln-d" />
        <path d="M40 98h56v22h-56zM102 98h56v22h-56z" pathLength={1} className="a-draw ln" style={v(0.2, 0.7)} />
        <path d="M178 98h28l6 20h-40z" pathLength={1} className="a-draw ln" style={v(0.4, 0.5)} />
        <path d="M34 150H218" pathLength={1} className="a-draw ln-a" style={v(0.5, 0.6)} />
        <path d="M40 152h170v28h-170zM96 152v28M152 152v28M62 160h12M118 160h12M174 160h12" pathLength={1} className="a-draw ln" style={v(0.7, 0.7)} />
        <text x="26" y="206" className="tx tx-f" style={{ fontSize: 10.5 }}>Küchen nach Maß, Planung vor Ort</text>
        <rect x="26" y="218" width="200" height="26" rx="4" className="ln-a" />
        <text x="126" y="235" textAnchor="middle" className="tx tx-a" style={{ fontSize: 10 }}>Mehr erfahren</text>
        <g className="a-pop" style={v(2.3, 0.35)}>
          <circle cx="196" cy="231" r="9" className="ln-a" />
          <path d="M196 231v13l3.5-3.5 3 6.5 2.6-1.2-3-6.4h5z" className="ln fl-s" />
        </g>
        <rect x="16" y="266" width="220" height="12" rx="6" className="ln-d" />
        {/* Zahlen */}
        <text x="256" y="58" className="tx">Reichweite</text>
        <text x="256" y="86" className="tx tx-f tx-s" style={{ fontSize: 22, fontWeight: 700 }}>
          <Count to={12480} delay={0.4} dur={1.6} />
        </text>
        <line x1="256" y1="98" x2="404" y2="98" className="ln-d" />
        <line x1="256" y1="98" x2="404" y2="98" className="a-gx ln-a" style={v(0.4, 1.6)} />
        <text x="256" y="126" className="tx">Klicks</text>
        <text x="256" y="154" className="tx tx-f tx-s" style={{ fontSize: 22, fontWeight: 700 }}>
          <Count to={386} delay={0.9} dur={1.4} />
        </text>
        <line x1="256" y1="166" x2="404" y2="166" className="ln-d" />
        <line x1="256" y1="166" x2="318" y2="166" className="a-gx ln-a" style={v(0.9, 1.4)} />
        <text x="256" y="196" className="tx">Zielgruppe</text>
        {ZIELGRUPPE.map((z, i) => (
          <g key={z} className="a-pop" style={v(1.2 + i * 0.2, 0.35)}>
            <rect x="256" y={206 + i * 26} width={z.length * 6 + 14} height="20" rx="10" className="ln" />
            <text x="263" y={220 + i * 26} className="tx tx-f" style={{ fontSize: 10 }}>{z}</text>
          </g>
        ))}
        <line x1="16" y1="292" x2="404" y2="292" className="ln-d" />
        <text x="16" y="318" className="tx">Reichweite zählt erst, wenn die Richtigen klicken.</text>
      </svg>
    </Stage>
  );
}

/* ───────── Webdesign: Core Web Vitals und Wasserfall ───────── */
const CWV = [
  { k: "LCP", name: "größtes Element geladen", max: 4, good: 2.5, val: 1.6, unit: "s", dec: 1 },
  { k: "INP", name: "Reaktion auf Eingaben", max: 500, good: 200, val: 90, unit: "ms", dec: 0 },
  { k: "CLS", name: "Layout-Verschiebung", max: 0.25, good: 0.1, val: 0.02, unit: "", dec: 2 },
];
export function WebVis() {
  const x0 = 110;
  const x1 = 400;
  return (
    <Stage label="Animation, Beispielwerte: Core Web Vitals LCP 1,6 s, INP 90 ms und CLS 0,02 liegen im grünen Bereich; der Ladeablauf wird kürzer.">
      <svg viewBox="0 0 420 340" className="vis h-auto w-full" aria-hidden="true">
        <text x="16" y="22" className="tx">Core Web Vitals</text>
        <Tag x={404} y={22} text="Beispielwerte" />
        {CWV.map((c, i) => {
          const y = 62 + i * 50;
          const gx = x0 + (c.good / c.max) * (x1 - x0);
          const vx = x0 + (c.val / c.max) * (x1 - x0);
          return (
            <g key={c.k}>
              <text x="16" y={y} className="tx tx-f" style={{ fontSize: 12 }}>{c.k}</text>
              <text x="16" y={y + 14} className="tx" style={{ fontSize: 9 }}>{c.name}</text>
              <line x1={x0} y1={y} x2={x1} y2={y} className="ln" />
              {Array.from({ length: 11 }, (_, t) => (
                <line key={t} x1={x0 + (t * (x1 - x0)) / 10} y1={y - 3} x2={x0 + (t * (x1 - x0)) / 10} y2={y + 3} className="ln-d" />
              ))}
              <line x1={x0} y1={y} x2={gx} y2={y} className="a-gx ln-a" style={v(0.2 + i * 0.15, 0.7)} />
              <line x1={gx} y1={y - 9} x2={gx} y2={y + 9} className="ln" />
              <text x={gx} y={y + 22} textAnchor="middle" className="tx" style={{ fontSize: 9 }}>
                gut bis {String(c.good).replace(".", ",")}{c.unit && ` ${c.unit}`}
              </text>
              <path d={`M${vx} ${y - 4} l-5 -9 h10 z`} className="a-pop fl-a" style={v(0.8 + i * 0.15, 0.35)} />
              <text x={vx} y={y - 16} textAnchor="middle" className="a-fade tx tx-f" style={{ ...v(0.9 + i * 0.15, 0.4), fontSize: 10 }}>
                <Count to={c.val} decimals={c.dec} delay={0.6 + i * 0.15} dur={0.8} />
                {c.unit && ` ${c.unit}`}
              </text>
            </g>
          );
        })}
        <line x1="16" y1="214" x2="404" y2="214" className="ln-d" />
        <text x="16" y="234" className="tx">Ladeablauf</text>
        {[
          ["vorher", [0, 60, 30, 90, 70, 120], false],
          ["nachher", [0, 30, 12, 40, 18, 26], true],
        ].map(([label, segs, now], r) => {
          const y = 252 + r * 40;
          let x = x0;
          const bars = (segs as number[]).slice(1).map((w, i) => {
            const bx = x + (segs as number[])[i] * 0.15;
            x = bx;
            return { bx, w, i };
          });
          return (
            <g key={label as string}>
              <text x="16" y={y + 10} className="tx" style={{ fontSize: 10 }}>{label as string}</text>
              {bars.map(({ bx, w, i }) => (
                <rect key={i} x={bx} y={y + i * 4} width={w * 0.9} height="3" className={`a-gx ${now ? "fl-a" : "fl-d"}`} style={v((now ? 1.2 : 0.4) + i * 0.08, 0.4)} />
              ))}
            </g>
          );
        })}
      </svg>
    </Stage>
  );
}

export function WebCode() {
  return (
    <DocCode
      file="next.config.js · Auszug"
      lines={[
        <>module.exports = {"{"}</>,
        <>{"  "}<K>images</K>: {"{"} <K>formats</K>: [<V>&quot;image/avif&quot;</V>, <V>&quot;image/webp&quot;</V>] {"}"},</>,
        <>{"  "}<K>poweredByHeader</K>: <V>false</V>,</>,
        <>{"}"};</>,
      ]}
      caption="Bilder werden automatisch als AVIF bzw. WebP in passender Größe ausgeliefert."
    />
  );
}

/* ───────── E-Commerce: Produkt → Warenkorb → Kasse → Bestellung ───────── */
export function ShopVis() {
  const xs = [56, 172, 288, 392];
  const labels = ["Produkt", "Warenkorb", "Kasse", "Bestellung"];
  const ev = ["view_item", "add_to_cart", "begin_checkout", "purchase"];
  return (
    <Stage label="Animation: Ein Einkauf läuft von Produkt über Warenkorb und Kasse bis zur Bestellung; jeder Schritt wird als eigenes Ereignis gemessen.">
      <svg viewBox="0 0 420 340" className="vis h-auto w-full" aria-hidden="true">
        <text x="16" y="22" className="tx">Bestellablauf</text>
        <line x1={xs[0]} y1="140" x2={xs[3]} y2="140" className="ln" />
        <line x1={xs[0]} y1="140" x2={xs[3]} y2="140" className="a-gx ln-a" style={v(0.3, 1.8)} />
        {xs.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="140" r="24" className="ln fl-s" />
            <circle cx={x} cy="140" r="24" className="a-fade ln-a" style={v(0.3 + i * 0.6, 0.3)} />
            <text x={x} y="186" textAnchor="middle" className="tx tx-f" style={{ fontSize: 11 }}>{labels[i]}</text>
            <text x={x} y="204" textAnchor="middle" className="a-fade tx" style={{ ...v(0.5 + i * 0.6, 0.3), fontSize: 9 }}>{ev[i]}</text>
          </g>
        ))}
        <rect x={xs[0] - 8} y="132" width="16" height="16" rx="2" className="ln" />
        <path d={`M${xs[1] - 10} 132 h4 l4 12 h10 l3 -8 h-15`} className="ln" />
        <rect x={xs[2] - 10} y="134" width="20" height="13" rx="2" className="ln" />
        <line x1={xs[2] - 10} y1="138" x2={xs[2] + 10} y2="138" className="ln" />
        <path d={`M${xs[3] - 8} 140 l5 5 l11 -11`} pathLength={1} className="a-draw ln-a" style={v(2.2, 0.35)} />
        <line x1="16" y1="240" x2="404" y2="240" className="ln-d" />
        <text x="16" y="262" className="tx">Gemessen mit Einwilligung als GA4-Ereignisse.</text>
        <text x="16" y="280" className="tx">Jeder Abbruch zeigt, an welcher Stelle der Ablauf hakt.</text>
      </svg>
    </Stage>
  );
}

/* ───────── Grafik & Design: Logo-Skizze wird zum fertigen Logo, daneben Farben und Schrift ───────── */
export function GrafikVis() {
  const farben = [
    { x: 256, cls: "fl-a", name: "Gelb" },
    { x: 308, cls: "fl-s", name: "Tinte" },
    { x: 360, cls: "fl-p", name: "Papier" },
  ];
  return (
    <Stage label="Animation, Beispiel: Aus einer Bleistift-Skizze für beispiel-kuechenstudio.de entsteht ein fertiges Logo; daneben erscheinen Farbmuster und Schrift.">
      <svg viewBox="0 0 420 340" className="vis h-auto w-full" aria-hidden="true">
        <text x="16" y="22" className="tx">Logo-Entwurf</text>
        <Tag x={404} y={22} />
        {/* Zeichenfläche mit Hilfslinien */}
        <rect x="16" y="40" width="220" height="220" className="ln-d" />
        <line x1="126" y1="48" x2="126" y2="252" className="ln-d ln-dash" />
        <line x1="24" y1="140" x2="228" y2="140" className="ln-d ln-dash" />
        {/* Skizze: lockere Bleistiftstriche */}
        <path d="M84 102c14-12 58-13 76 2 15 13 14 58-2 72-17 14-57 13-73-2-14-14-16-58-1-72z" pathLength={1} className="a-draw ln ln-dash" style={v(0.2, 0.9)} />
        <path d="M108 92c1 30-2 64 1 96M106 150c9-16 40-16 42 4 2 22-30 26-41 10" pathLength={1} className="a-draw ln ln-dash" style={v(0.5, 0.9)} />
        {/* fertiges Zeichen */}
        <rect x="84" y="98" width="84" height="84" rx="20" className="a-pop fl-a" style={v(1.4, 0.45)} />
        <path d="M110 114v54M110 150a16 16 0 1 0 32 0a16 16 0 1 0 -32 0" pathLength={1} className="a-draw ln-k" style={v(1.7, 0.6)} />
        <text x="126" y="216" textAnchor="middle" className="a-fade tx tx-f tx-s" style={{ ...v(2.0, 0.4), fontSize: 17, fontWeight: 700 }}>beispiel</text>
        <text x="126" y="236" textAnchor="middle" className="a-fade tx" style={{ ...v(2.1, 0.4), fontSize: 11 }}>küchenstudio</text>
        {/* Farben */}
        <text x="256" y="58" className="tx">Farben</text>
        {farben.map((f, i) => (
          <g key={f.name} className="a-pop" style={v(0.8 + i * 0.18, 0.35)}>
            <rect x={f.x} y="68" width="44" height="44" className={`${f.cls} ln`} />
            <text x={f.x} y="128" className="tx" style={{ fontSize: 10 }}>{f.name}</text>
          </g>
        ))}
        {/* Schrift */}
        <text x="256" y="162" className="tx">Schrift</text>
        <text x="256" y="214" className="a-fade tx tx-f tx-s" style={{ ...v(1.2, 0.4), fontSize: 46, fontWeight: 800 }}>Aa</text>
        <text x="330" y="214" className="a-fade tx tx-f tx-s" style={{ ...v(1.35, 0.4), fontSize: 46, fontWeight: 300 }}>Aa</text>
        <text x="256" y="238" className="tx" style={{ fontSize: 10 }}>fett · leicht</text>
        <line x1="16" y1="282" x2="404" y2="282" className="ln-d" />
        <text x="16" y="304" className="tx">Zeichen, Farben und Schrift als ein System,</text>
        <text x="16" y="322" className="tx">für Website, Shop, Social Media und Druck.</text>
      </svg>
    </Stage>
  );
}
