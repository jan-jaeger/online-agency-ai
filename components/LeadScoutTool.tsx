"use client";

import { FormEvent, useState } from "react";

type CheckStatus = "pass" | "warn" | "fail";

interface Check {
  label: string;
  status: CheckStatus;
  detail: string;
}

interface ScoutResponse {
  ok: boolean;
  url?: string;
  score?: number;
  loadTimeMs?: number;
  checks?: Check[];
  industry?: string;
  email?: string | null;
  draft?: { subject: string; body: string };
  error?: string;
}

const STATUS_STYLES: Record<CheckStatus, { icon: string; color: string }> = {
  pass: { icon: "✓", color: "text-signal-400" },
  warn: { icon: "!", color: "text-yellow-400" },
  fail: { icon: "×", color: "text-red-400" },
};

export default function LeadScoutTool() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScoutResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim() || loading) return;

    setLoading(true);
    setResult(null);
    setCopied(false);

    try {
      const res = await fetch("/api/lead-scout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data: ScoutResponse = await res.json();
      setResult(data);
    } catch {
      setResult({ ok: false, error: "Netzwerkfehler — bitte erneut versuchen." });
    } finally {
      setLoading(false);
    }
  };

  const copyDraft = () => {
    if (!result?.draft) return;
    const text = `Betreff: ${result.draft.subject}\n\n${result.draft.body}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="ziel-website.de"
          className="w-full flex-1 rounded-lg border border-white/15 bg-void-900 px-4 py-3 font-mono text-[13.5px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-signal-500"
        />
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="shrink-0 rounded-lg bg-signal-500 px-6 py-3 font-mono text-[13px] font-bold text-void-950 shadow-glow-sm transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
        >
          {loading ? "Analysiere…" : "Untersuchen"}
        </button>
      </form>

      {loading && (
        <p className="mt-6 font-mono text-[12.5px] text-white/50">
          Server ruft die Seite ab, sucht Kontaktdaten und erkennt die Branche …
        </p>
      )}

      {!loading && result && !result.ok && (
        <p className="mt-6 font-mono text-[13px] text-red-400">
          {result.error ?? "Unbekannter Fehler."}
        </p>
      )}

      {!loading && result?.ok && (
        <div className="mt-8 space-y-6">
          {/* Übersicht */}
          <div className="rounded-xl border border-white/10 bg-void-950/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[13px] text-white/70">{result.url}</p>
              <p className="font-mono text-2xl font-bold text-signal-400">
                {result.score}
                <span className="text-sm text-white/30">/100</span>
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-[12.5px]">
              <div>
                <p className="text-white/35">Branche (erkannt)</p>
                <p className="mt-0.5 text-white/80">{result.industry}</p>
              </div>
              <div>
                <p className="text-white/35">E-Mail gefunden</p>
                <p className="mt-0.5 text-white/80">
                  {result.email ?? "— nicht gefunden, bitte manuell suchen"}
                </p>
              </div>
            </div>
          </div>

          {/* Checks */}
          <div className="rounded-xl border border-white/10 bg-void-950/60 p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/35">
              Gefundene Punkte
            </p>
            <ul className="mt-3 space-y-2">
              {result.checks?.map((check) => {
                const style = STATUS_STYLES[check.status];
                return (
                  <li key={check.label} className="flex items-start gap-2.5 font-mono text-[12.5px]">
                    <span className={style.color}>{style.icon}</span>
                    <span className="text-white/70">
                      {check.label}: <span className="text-white/50">{check.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* E-Mail-Entwurf */}
          {result.draft && (
            <div className="rounded-xl border border-signal-500/25 bg-signal-500/[0.05] p-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-wider text-signal-400">
                  E-Mail-Entwurf
                </p>
                <button
                  onClick={copyDraft}
                  className="rounded-md border border-signal-500/40 px-3 py-1 font-mono text-[11px] text-signal-400 transition-colors hover:bg-signal-500/10"
                >
                  {copied ? "Kopiert ✓" : "Kopieren"}
                </button>
              </div>
              <p className="mt-3 font-mono text-[12.5px] text-white/70">
                Betreff: {result.draft.subject}
              </p>
              <pre className="mt-2 whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-white/60">
                {result.draft.body}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
