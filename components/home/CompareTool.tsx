"use client";

import GrenzeHinweis from "@/components/lead/GrenzeHinweis";
import { FormEvent, useId, useState } from "react";
import ReportForm from "@/components/lead/ReportForm";
import { buildReport, domainOf } from "@/lib/report";
import { track } from "@/lib/track";
import { analyzeUrl, type AnalyzeResponse } from "@/lib/analysisClient";
import { btnPrimary, inputDark, labelDark } from "@/lib/ui";

interface Slot {
  name: string;
  result: AnalyzeResponse;
}

/** Vergleich: deine Website und bis zu zwei Mitbewerber. Vorschau (Gesamtwerte) frei, ausführlicher Vergleich gegen E-Mail. */
export default function CompareTool() {
  const uid = useId();
  const [urls, setUrls] = useState(["", "", ""]);
  const [loading, setLoading] = useState(false);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [empty, setEmpty] = useState(false);

  const names = ["Deine Website", "Mitbewerber 1", "Mitbewerber 2"];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!urls[0].trim()) {
      setEmpty(true);
      document.getElementById(`${uid}-0`)?.focus();
      return;
    }
    setEmpty(false);
    setLoading(true);
    setSlots(null);
    track("analyse_gestartet", { art: "vergleich" });
    const inputs = urls.map((u, i) => ({ u: u.trim(), name: names[i] })).filter((x) => x.u);
    const results = await Promise.all(inputs.map((x) => analyzeUrl(x.u)));
    setSlots(inputs.map((x, i) => ({ name: x.name, result: results[i] })));
    setLoading(false);
  };

  const grenze = (slots ?? []).some((x) => x.result.grenze);
  const own = slots?.[0]?.result;
  const ownReport = own ? buildReport(own) : null;
  const rivals = (slots ?? []).slice(1).filter((x) => x.result.ok);
  const ahead = ownReport ? rivals.every((x) => (x.result.score ?? 0) <= ownReport.score) : false;

  return (
    <div>
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-3">
        {names.map((n, i) => (
          <div key={n}>
            <label htmlFor={`${uid}-${i}`} className={labelDark}>
              {n} {i > 0 && <span className="font-normal text-fg-subtle">(optional)</span>}
            </label>
            <input
              id={`${uid}-${i}`}
              type="text"
              inputMode="url"
              spellCheck={false}
              value={urls[i]}
              onChange={(e) => setUrls((u) => u.map((v, j) => (j === i ? e.target.value : v)))}
              placeholder={i === 0 ? "deine-website.de" : `mitbewerber-${i}.de`}
              aria-invalid={i === 0 && empty ? true : undefined}
              aria-describedby={i === 0 && empty ? `${uid}-err` : undefined}
              className={`${inputDark} font-mono`}
            />
          </div>
        ))}
        <div className="sm:col-span-3">
          {empty && (
            <p id={`${uid}-err`} className="mb-3 text-small text-warn">
              Bitte gib mindestens deine eigene Website ein.
            </p>
          )}
          <button type="submit" disabled={loading} className={btnPrimary}>
            {loading ? "Prüfe alle Seiten …" : "Vergleichen"}
          </button>
        </div>
      </form>

      <div aria-live="polite" aria-busy={loading}>
        {grenze && <GrenzeHinweis className="mt-10" />}
        {slots && !grenze && (
          <div className="mt-10 animate-fade-up overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse text-left">
              <caption className="sr-only">Vorschau des Vergleichs: Gesamtwerte</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="w-[38%] pb-3 pr-3 text-small font-normal text-fg-subtle">
                    Prüfpunkt
                  </th>
                  {slots.map((s) => (
                    <th key={s.name} scope="col" className="pb-3 pr-3 align-bottom text-small font-medium text-fg">
                      {s.name}
                      <span className="block truncate font-mono text-[0.75rem] font-normal text-fg-subtle">
                        {s.result.ok ? s.result.url?.replace(/^https?:\/\//, "").replace(/\/$/, "") : "nicht erreichbar"}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line">
                  <th scope="row" className="py-4 pr-3 text-small font-medium text-fg">
                    Gesamtwert
                  </th>
                  {slots.map((s) => (
                    <td key={s.name} className="py-4 pr-3 font-mono text-[1.75rem] leading-none text-fg">
                      {s.result.ok ? s.result.score : "–"}
                      {s.result.ok && <span className="text-[0.875rem] text-fg-subtle">/100</span>}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {ownReport && slots && !grenze && (
          <div className="mt-10">
            <p className="max-w-prose text-body text-fg">
              {rivals.length === 0
                ? "Gib einen Mitbewerber ein, um zu sehen, wo du stehst."
                : ahead
                  ? "Du liegst vorn. Wo der Abstand knapp ist, zeigt der ausführliche Vergleich."
                  : "Mindestens ein Mitbewerber liegt vor dir. Woran es liegt, zeigt der ausführliche Vergleich."}
            </p>
            <div className="mt-8">
              <ReportForm
                report={ownReport}
                art="vergleich"
                vergleich={slots.filter((x) => x.result.ok).map((x) => ({ domain: domainOf(x.result.url ?? ""), score: x.result.score ?? 0 }))}
                title="Ausführlicher Vergleich per E-Mail"
                lead="Alle 7 Prüfpunkte für dich und deine Mitbewerber nebeneinander, mit Erklärung und 3 nächsten Schritten."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
