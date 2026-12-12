"use client";

import { useEffect, useRef } from "react";
import { CHECK_NAMES, CHECK_ORDER, STATUS_WORD, type CheckStatus } from "@/lib/analysisClient";
import type { LeadState } from "@/components/lead/LeadAnalyzer";
import { reducedMotion } from "@/lib/motion";

/**
 * Startbereich «Höhenlinien»: Berge als topografische Linien, davor baut sich ein
 * Live-Scan einer Beispiel-Website als Drahtgitter auf, Messpunkte setzen sich,
 * der Score zählt hoch (GSAP, einmal, dann steht alles). Nach Eingabe einer
 * Adresse scannt dieselbe Grafik die eingegebene Seite – Werte dann echt.
 * Das Drahtgitter bleibt schematisch. Bei reduzierter Bewegung: sofort Endzustand.
 */

export const EXAMPLE_DOMAIN = "beispiel-kuechenstudio.de";
const EXAMPLE: CheckStatus[] = ["pass", "pass", "warn", "pass", "fail", "warn", "pass"];
const EXAMPLE_SCORE = 64;

/** Messpunkte im Drahtgitter, Reihenfolge wie CHECK_ORDER */
const POINTS: [number, number][] = [
  [34, 36], // HTTPS: Schloss in der Adresszeile
  [262, 36], // Seitentitel
  [338, 204], // Beschreibung
  [356, 123], // Hauptüberschrift
  [488, 182], // Bildbeschreibungen
  [598, 36], // Antwortzeit
  [620, 330], // Darstellung auf dem Handy (Rand)
];

const COLOR: Record<CheckStatus, string> = { pass: "var(--signal)", warn: "var(--warn)", fail: "var(--bad)" };
const MARK: Record<CheckStatus, string> = { pass: "✓", warn: "!", fail: "×" };
const TXT: Record<CheckStatus, string> = { pass: "text-signal", warn: "text-warn", fail: "text-bad" };

/** Höhenlinien: geschichtete Bergkämme, nach hinten flacher */
function topoPaths() {
  const peaks = [
    [0.12, 0.55, 0.1],
    [0.34, 0.9, 0.12],
    [0.52, 0.62, 0.08],
    [0.71, 1, 0.11],
    [0.9, 0.7, 0.09],
  ];
  const h = (x: number, k: number) =>
    peaks.reduce((s, [c, a, w], i) => s + a * Math.exp(-(((x - c - k * 0.012 * (i % 2 ? 1 : -1)) / (w * (1 + k * 0.07))) ** 2)), 0);
  const out: string[] = [];
  for (let k = 0; k < 9; k++) {
    let d = "";
    for (let i = 0; i <= 96; i++) {
      const x = i / 96;
      const y = 400 - k * 22 - h(x, k) * (230 - k * 14) * 0.9;
      d += `${i ? "L" : "M"}${(x * 1440).toFixed(1)} ${y.toFixed(1)}`;
    }
    out.push(d);
  }
  return out;
}
const TOPO = topoPaths();

export function TopoLines() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="hs-topo h-full w-full">
      {TOPO.map((d, i) => (
        <path key={i} d={d} pathLength={1} className={i === TOPO.length - 1 ? "hs-top" : ""} />
      ))}
    </svg>
  );
}

export default function HeroScan({ state, input }: { state: LeadState; input: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const gs = useRef<typeof import("gsap").gsap | null>(null);
  const loop = useRef<gsap.core.Tween | null>(null);

  const real = state.phase === "done" ? state.report : null;
  const statuses: (CheckStatus | null)[] = real
    ? CHECK_ORDER.map((k) => real.zeilen.find((z) => z.key === k)?.status ?? null)
    : state.phase === "loading" || state.phase === "error"
      ? CHECK_ORDER.map(() => null)
      : EXAMPLE;
  const domain = state.phase === "idle" ? EXAMPLE_DOMAIN : real ? real.domain : state.url.replace(/^https?:\/\//, "");
  const score = real ? real.score : state.phase === "idle" ? EXAMPLE_SCORE : null;

  // 1. Erster Aufbau (einmal)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const hero = el.closest(".hero") ?? el;
    if (reducedMotion()) {
      hero.classList.add("hs-run");
      return;
    }
    let cancelled = false;
    let tl: gsap.core.Timeline | undefined;
    import("gsap")
      .then(({ gsap }) => {
        if (cancelled) return;
        gs.current = gsap;
        const q = gsap.utils.selector(hero);
        gsap.set(q(".hs-topo path"), { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(q(".hs-wire > *"), { opacity: 0 });
        gsap.set(q(".hs-pt"), { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" });
        gsap.set(q(".hs-row"), { opacity: 0, x: -6 });
        gsap.set(q(".hs-scan"), { opacity: 0, y: 0 });
        gsap.set(q(".hs-score"), { opacity: 1 });
        hero.classList.add("hs-run");
        const counter = { v: 0 };
        tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        tl.to(q(".hs-topo path"), { strokeDashoffset: 0, duration: 1.4, stagger: 0.06, ease: "power1.inOut" }, 0)
          .to(q(".hs-wire > *"), { opacity: 1, duration: 0.35, stagger: 0.035 }, 0.35)
          .to(q(".hs-scan"), { opacity: 1, duration: 0.15 }, 1.0)
          .to(q(".hs-scan"), { y: 340, duration: 1.3, ease: "power1.inOut" }, 1.0)
          .to(q(".hs-scan"), { opacity: 0, duration: 0.2 }, 2.3)
          .to(q(".hs-pt"), { opacity: 1, scale: 1, duration: 0.35, stagger: 0.14, ease: "back.out(2)" }, 1.15)
          .to(q(".hs-row"), { opacity: 1, x: 0, duration: 0.3, stagger: 0.14 }, 1.2)
          .to(counter, {
            v: EXAMPLE_SCORE,
            duration: 1.5,
            ease: "power3.out",
            onUpdate: () => {
              if (scoreRef.current && scoreRef.current.dataset.live !== "1") scoreRef.current.textContent = String(Math.round(counter.v));
            },
          }, 1.0);
      })
      .catch(() => hero.classList.add("hs-run"));
    return () => {
      cancelled = true;
      tl?.kill();
    };
  }, []);

  // 2. Echte Prüfung: Scanlinie läuft, bis das Ergebnis da ist; dann Messpunkte und Score
  useEffect(() => {
    const el = root.current;
    const gsap = gs.current;
    if (!el) return;
    const hero = el.closest(".hero") ?? el;
    if (scoreRef.current) scoreRef.current.dataset.live = state.phase === "idle" ? "" : "1";
    if (!gsap) {
      if (scoreRef.current && score !== null) scoreRef.current.textContent = String(score);
      return;
    }
    const q = gsap.utils.selector(hero);
    loop.current?.kill();
    if (state.phase === "loading") {
      gsap.set(q(".hs-scan"), { opacity: 1, y: 0 });
      loop.current = gsap.to(q(".hs-scan"), { y: 340, duration: 1.1, ease: "sine.inOut", repeat: -1, yoyo: true });
      if (scoreRef.current) scoreRef.current.textContent = "––";
    } else if (state.phase === "done" && real) {
      gsap.to(q(".hs-scan"), { y: 340, opacity: 0, duration: 0.4 });
      gsap.fromTo(q(".hs-pt"), { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.1, ease: "back.out(2)" });
      gsap.fromTo(q(".hs-row"), { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.1 });
      const c = { v: 0 };
      gsap.to(c, {
        v: real.score,
        duration: 1.2,
        ease: "power3.out",
        onUpdate: () => {
          if (scoreRef.current) scoreRef.current.textContent = String(Math.round(c.v));
        },
      });
    } else if (state.phase === "error") {
      gsap.to(q(".hs-scan"), { opacity: 0, duration: 0.3 });
      if (scoreRef.current) scoreRef.current.textContent = "––";
    }
  }, [state, real, score]);

  const label =
    state.phase === "done"
      ? `Ergebnis der Live-Analyse für ${domain}: ${score} von 100 Punkten.`
      : "Animation, Beispiel: Die Live-Analyse tastet eine Beispiel-Website ab, setzt sieben Messpunkte und zeigt einen Score.";

  return (
    <div ref={root} className="hs grid gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8">
      {/* Eingabe: Handy zuerst, Desktop links oben */}
      <div className="lg:col-span-6 lg:row-start-1">{input}</div>
      {/* Drahtgitter mit Messpunkten */}
      <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-start" role="img" aria-label={label}>
        <svg viewBox="0 0 640 420" className="vis h-auto w-full" aria-hidden="true">
          <g className="hs-wire">
            <rect x="20" y="20" width="600" height="380" className="ln fl-s" />
            <line x1="20" y1="52" x2="620" y2="52" className="ln" />
            <path d="M30 40 v-6 a4 4 0 0 1 8 0 v6 M28 40 h12 v8 h-12 z" className="ln" />
            <text x="50" y="41" className="tx tx-f">{domain}</text>
            <rect x="44" y="68" width="72" height="12" className="ln" />
            {[380, 424, 468].map((x) => (
              <line key={x} x1={x} y1="74" x2={x + 32} y2="74" className="ln" />
            ))}
            <rect x="532" y="64" width="64" height="20" className="ln" />
            <rect x="44" y="110" width="300" height="26" className="ln" />
            <rect x="44" y="144" width="220" height="26" className="ln" />
            {[186, 198, 210].map((y, i) => (
              <line key={y} x1="44" y1={y} x2={[300, 268, 284][i]} y2={y} className="ln" />
            ))}
            <rect x="44" y="232" width="112" height="28" className="ln-a" />
            <rect x="380" y="104" width="216" height="156" className="ln" />
            <path d="M380 104 L596 260 M596 104 L380 260" className="ln-d" />
            {[44, 238, 432].map((x) => (
              <g key={x}>
                <rect x={x} y="290" width="164" height="84" className="ln" />
                <line x1={x + 12} y1="350" x2={x + 120} y2="350" className="ln-d" />
                <line x1={x + 12} y1="360" x2={x + 96} y2="360" className="ln-d" />
              </g>
            ))}
            {/* Maßlinien wie in einer technischen Zeichnung */}
            <line x1="20" y1="410" x2="620" y2="410" className="ln-d" />
            <line x1="20" y1="405" x2="20" y2="415" className="ln-d" />
            <line x1="620" y1="405" x2="620" y2="415" className="ln-d" />
            <text x="320" y="418" textAnchor="middle" className="tx" style={{ fontSize: 9 }}>
              Ansicht 1440 px
            </text>
          </g>
          {/* Scanlinie */}
          <g className="hs-scan" opacity="0">
            <rect x="20" y="54" width="600" height="18" className="fl-a" opacity="0.06" />
            <line x1="20" y1="54" x2="620" y2="54" className="ln-a" />
          </g>
          {/* Messpunkte mit Nummern */}
          {POINTS.map(([x, y], i) => {
            const st = statuses[i];
            const col = st ? COLOR[st] : "var(--fg-subtle)";
            return (
              <g key={i} className="hs-pt">
                <circle cx={x} cy={y} r="9" fill="var(--ink-950)" stroke={col} strokeWidth="1.2" />
                <circle cx={x} cy={y} r="3" fill={col} />
                <text x={x + 13} y={y - 7} className="tx" style={{ fontSize: 10, fill: col }}>
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Messwerte */}
      <div className="lg:col-span-6 lg:row-start-2">
        <div className="grid-panel rounded-md border border-line p-5">
          <div className="flex items-center justify-between gap-4">
            <p className="truncate font-mono text-mono-sm text-fg-muted">{domain}</p>
            {state.phase === "idle" && (
              <span className="shrink-0 rounded-sm border border-line-strong px-1.5 py-0.5 font-mono text-[0.6875rem] leading-none text-fg-subtle">
                Beispiel
              </span>
            )}
          </div>
          <p className="hs-score mt-3 flex items-baseline gap-2 font-mono text-fg">
            <span ref={scoreRef} className="text-[2.75rem] font-medium leading-none tracking-[-0.05em]">
              {score ?? "––"}
            </span>
            <span className="text-mono-sm text-fg-subtle">/100 Score</span>
          </p>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {CHECK_ORDER.map((k, i) => {
              const st = statuses[i];
              return (
                <li key={k} className="hs-row flex items-center justify-between gap-4 py-1.5 text-small">
                  <span className="flex items-baseline gap-3 text-fg-muted">
                    <span className="w-3 font-mono text-mono-sm text-fg-subtle">{i + 1}</span>
                    {CHECK_NAMES[k]}
                  </span>
                  <span className={`flex shrink-0 items-center gap-2 font-mono text-mono-sm ${st ? TXT[st] : "text-fg-subtle"}`}>
                    {st ? STATUS_WORD[st] : state.phase === "loading" ? "misst …" : "–"}
                    <span aria-hidden="true" className="w-3 text-center">
                      {st ? MARK[st] : ""}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
