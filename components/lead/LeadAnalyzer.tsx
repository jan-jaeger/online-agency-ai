"use client";

import GrenzeHinweis from "@/components/lead/GrenzeHinweis";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import ReportForm from "./ReportForm";
import { analyzeUrl, STATUS_TEXT, type AnalyzeResponse } from "@/lib/analysisClient";
import { leadKontext, startLeadSource } from "@/lib/leadSource";
import { buildReport, type Report } from "@/lib/report";
import { track } from "@/lib/track";
import { btnPrimary } from "@/lib/ui";

export type LeadState =
  | { phase: "idle" }
  | { phase: "loading"; url: string }
  | { phase: "error"; url: string; error: string; grenze?: boolean }
  | { phase: "done"; url: string; report: Report };

const BAR: Record<string, string> = { pass: "bg-signal", warn: "bg-warn", fail: "bg-bad" };

/** Eingabe der Live-Analyse. Meldet den Zustand nach außen (für die Grafik im Startbereich). */
export function LeadInput({
  onState,
  label = "Adresse deiner Website",
  hint = "Echte Prüfung in wenigen Sekunden. Ohne Anmeldung.",
  big = false,
  quelle,
  button = "Kostenlos prüfen",
}: {
  onState: (s: LeadState) => void;
  /** Text des Prüf-Buttons (Unterseiten: bisheriger Button-Text des Kopfbereichs) */
  button?: string;
  label?: string;
  hint?: string;
  big?: boolean;
  /** Wo die Analyse gestartet wurde (Messung): start, pruefen, footer */
  quelle?: string;
}) {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [empty, setEmpty] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => startLeadSource(), []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const u = url.trim();
    if (!u) {
      setEmpty(true);
      ref.current?.focus();
      return;
    }
    setEmpty(false);
    setBusy(true);
    onState({ phase: "loading", url: u });
    const k = leadKontext();
    track("analyse_gestartet", { art: "analyse", quelle, ...(k.leistung ? { leistung: k.leistung } : {}), ...(k.stadt ? { stadt: k.stadt } : {}) });
    const r: AnalyzeResponse = await analyzeUrl(u);
    const rep = buildReport(r);
    setBusy(false);
    onState(rep ? { phase: "done", url: u, report: rep } : { phase: "error", url: u, error: r.error ?? "Die Seite konnte nicht geprüft werden.", grenze: r.grenze });
  };

  return (
    <form onSubmit={submit} noValidate data-pruefen className="w-full max-w-xl">
      <label htmlFor={id} className="mb-2 block text-small font-medium text-fg">
        {label}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          ref={ref}
          type="text"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="deine-website.de"
          aria-invalid={empty || undefined}
          aria-describedby={`${id}-hint`}
          className={`in-c block w-full rounded-sm border border-line-strong bg-ink-800 px-4 font-mono text-[1rem] text-fg outline-none transition-colors placeholder:text-fg-subtle focus:border-signal sm:flex-1 ${big ? "min-h-14" : "min-h-12"}`}
        />
        <button type="submit" disabled={busy} data-magnetic className={`${btnPrimary} ${big ? "min-h-14" : ""}`}>
          {busy ? "Prüfe …" : button}
        </button>
      </div>
      <p id={`${id}-hint`} className={`mt-2.5 text-small ${empty ? "text-warn" : "text-fg-muted"}`}>
        {empty ? "Bitte gib zuerst die Adresse deiner Website ein, z. B. deine-firma.de." : hint}
      </p>
    </form>
  );
}

/** Messskala: dein Wert gegen den Zielwert (Ziel = rechter Strich) */
function Scale({ stand, status }: { stand: number; status: string }) {
  return (
    <span className="relative block h-3 w-full" aria-hidden="true">
      <span className="absolute inset-x-0 top-1/2 h-px bg-line-strong" />
      {[0, 0.25, 0.5, 0.75].map((t) => (
        <span key={t} className="absolute top-[3px] h-1.5 w-px bg-line-strong" style={{ left: `${t * 100}%` }} />
      ))}
      <span className="absolute right-0 top-0 h-3 w-px bg-fg" />
      <span className={`scale-bar absolute left-0 top-[5px] h-0.5 origin-left ${BAR[status]}`} style={{ width: `${stand * 100}%` }} />
    </span>
  );
}

/** Sofort-Ergebnis ohne Anmeldung: Score, 3 wichtigste Befunde, Vergleich mit Zielwerten, dann Bericht gegen E-Mail */
export function LeadResult({ state }: { state: LeadState }) {
  if (state.phase === "idle") return null;
  if (state.phase === "loading")
    return (
      <p className="text-body text-fg-muted" aria-live="polite">
        Wir rufen {state.url} ab und prüfen sieben Grundlagen …
      </p>
    );
  if (state.phase === "error" && state.grenze) return <GrenzeHinweis />;
  if (state.phase === "error")
    return (
      <p className="text-body text-bad" aria-live="polite">
        {state.error}
      </p>
    );
  const rep = state.report;
  const offen = rep.zeilen.filter((z) => z.status !== "pass").length;
  return (
    <div aria-live="polite" className="animate-fade-up">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-mono-sm text-fg-subtle">{rep.domain} · eben geprüft</p>
          <p className="ca-score mt-3 flex items-baseline gap-2 font-mono text-fg">
            <span className="text-[4rem] font-medium leading-none tracking-[-0.05em]">{rep.score}</span>
            <span className="text-mono-sm text-fg-subtle">/100</span>
          </p>
          <div className="mt-3 max-w-sm">
            <Scale stand={rep.score / 100} status={rep.score >= 80 ? "pass" : rep.score >= 50 ? "warn" : "fail"} />
          </div>
          <p className="mt-5 text-body text-fg">
            {offen === 0 ? "Die sieben technischen Grundlagen sitzen." : `${offen} von 7 Grundlagen kosten dich Sichtbarkeit.`}
          </p>
          <h3 className="mt-8 text-[1.0625rem] font-semibold text-fg">
            {offen === 0 ? "Stark" : offen < 3 ? "Die wichtigsten Befunde" : "Die 3 wichtigsten Befunde"}
          </h3>
          <ol className="ca-befunde mt-3 border-t border-line">
            {rep.top3.map((z, i) => (
              <li key={z.key} className="grid grid-cols-[1.5rem_1fr] gap-x-3 border-b border-line py-3">
                <span className="ca-nr ca-nr-klein font-mono text-mono-sm text-fg-subtle">{i + 1}</span>
                <span>
                  <span className="text-[1rem] text-fg">{z.name}</span>{" "}
                  <span className={`text-small ${STATUS_TEXT[z.status]}`}>· {z.statusWort}</span>
                  <span className="mt-0.5 block text-small text-fg-muted">
                    {z.status === "pass" ? `Erfüllt: ${z.wert}.` : `${z.wert} (Ziel: ${z.ziel}). ${z.kosten}`}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-[1.0625rem] font-semibold text-fg">So schneidest du ab</h3>
          <p className="mt-1 text-small text-fg-muted">Dein Wert je Prüfpunkt gegen den Zielwert unserer Prüfung.</p>
          <table className="mt-4 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="pb-2 pr-3 text-small font-normal text-fg-subtle">Prüfpunkt</th>
                <th scope="col" className="pb-2 pr-3 text-small font-normal text-fg-subtle">du</th>
                <th scope="col" className="hidden pb-2 pr-3 text-small font-normal text-fg-subtle sm:table-cell">Skala</th>
                <th scope="col" className="pb-2 text-small font-normal text-fg-subtle">Ziel</th>
              </tr>
            </thead>
            <tbody>
              {rep.zeilen.map((z) => (
                <tr key={z.key} className="border-b border-line">
                  <th scope="row" className="py-2.5 pr-3 text-small font-normal text-fg">{z.name}</th>
                  <td className={`whitespace-nowrap py-2.5 pr-3 font-mono text-[0.8125rem] ${STATUS_TEXT[z.status]}`}>{z.wert}</td>
                  <td className="hidden w-[22%] py-2.5 pr-3 sm:table-cell">
                    <Scale stand={z.stand} status={z.status} />
                  </td>
                  <td className="whitespace-nowrap py-2.5 font-mono text-[0.8125rem] text-fg-muted">{z.ziel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-12">
        <ReportForm report={rep} />
      </div>
    </div>
  );
}

/** Live-Analyse als Block (Unterseiten, «Prüf es selbst»): Eingabe, Sofort-Ergebnis, Bericht, Termin */
export default function LeadAnalyzer() {
  const [state, setState] = useState<LeadState>({ phase: "idle" });
  return (
    <div>
      <LeadInput onState={setState} quelle="pruefen" />
      {state.phase !== "idle" && (
        <div className="mt-10 border-t border-line pt-10">
          <LeadResult state={state} />
        </div>
      )}
    </div>
  );
}
