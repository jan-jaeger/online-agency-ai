"use client";

import BigTitle from "@/components/ui/BigTitle";
import { KeyboardEvent, useId, useRef, useState } from "react";
import LeadAnalyzer from "@/components/lead/LeadAnalyzer";
import CompareTool from "./CompareTool";
import Calculator from "./Calculator";

const TABS = [
  { key: "pruefung", label: "Live-Analyse" },
  { key: "vergleich", label: "Vergleich mit Mitbewerbern" },
  { key: "rechner", label: "Umsatzrechner" },
] as const;

/** «Prüf es selbst»: die echten Werkzeuge als Beweis. Ergebnis frei, ausführlicher Bericht bzw. Vergleich gegen E-Mail. */
export default function Proof() {
  const [tab, setTab] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (tab + dir + TABS.length) % TABS.length;
    setTab(next);
    refs.current[next]?.focus();
  };

  return (
    <section id="pruefen" data-nav="Prüfen" aria-labelledby="pruefen-titel" className="ca-sektion py-24 lg:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <BigTitle id="pruefen-titel" bold="Prüf es selbst." thin="In wenigen Sekunden." className="reveal text-fg lg:col-span-8" />
          <p className="reveal max-w-prose text-body text-fg-muted lg:col-span-4 lg:col-start-9 lg:pt-3">
            Unsere Werkzeuge rufen deine Seite wirklich ab. Kein Demo-Skript, keine vorgefertigten Ergebnisse.
          </p>
        </div>

        <div role="tablist" aria-label="Werkzeuge" className="reveal mt-14 flex gap-1 overflow-x-auto border-b border-line" onKeyDown={onKey}>
          {TABS.map((t, i) => (
            <button
              key={t.key}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={tab === i}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className={`relative min-h-12 shrink-0 px-4 text-[1rem] transition-colors ${
                tab === i ? "text-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {t.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-signal transition-transform duration-300 ${
                  tab === i ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>

        {TABS.map((t, i) => (
          <div
            key={t.key}
            role="tabpanel"
            id={`${uid}-panel-${i}`}
            aria-labelledby={`${uid}-tab-${i}`}
            hidden={tab !== i}
            className="ca-tab pt-10"
          >
            {i === 0 && <LeadAnalyzer />}
            {i === 1 && <CompareTool />}
            {i === 2 && <Calculator />}
          </div>
        ))}
      </div>
    </section>
  );
}
