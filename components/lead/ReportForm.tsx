"use client";

import GrenzeHinweis from "@/components/lead/GrenzeHinweis";
import { FormEvent, useId, useState } from "react";
import Arrow from "@/components/ui/Arrow";
import Placeholder from "@/components/ui/Placeholder";
import Booking from "./Booking";
import { leadSource } from "@/lib/leadSource";
import { reportFields, type Report } from "@/lib/report";
import { submitReportRequest } from "@/lib/submitFunnel";
import { track } from "@/lib/track";
import { SITE } from "@/lib/site";
import { btnPrimary, inputDark, labelDark } from "@/lib/ui";

// Wird wörtlich mit der Anfrage gespeichert (Nachweis der Einwilligung). Häkchen ist nie vorausgewählt.
const CONSENT_TEXT =
  "Ich möchte den Bericht per E-Mail erhalten. Dafür gehen meine E-Mail-Adresse, mein Vorname und meine Telefonnummer (falls angegeben), die geprüfte Website-Adresse und das Prüfergebnis über den Automatisierungsdienst Make.com an das Team von online-Agency.ai. Das Team nutzt die Angaben für den Bericht und eine mögliche Rückmeldung. Widerruf jederzeit per E-Mail.";

/**
 * Ausführlicher Bericht gegen E-Mail. Versand über Make.com mit dem Ereignis
 * «bericht_angefordert»; Make.com erstellt daraus E-Mail bzw. PDF
 * (Vorlage: vorlagen/bericht-email.html). Danach: Terminbuchung.
 */
export default function ReportForm({
  report,
  art = "analyse",
  vergleich,
  title = "Ausführlicher Bericht per E-Mail",
  lead = "Alle 7 Prüfpunkte mit Erklärung, was es kostet, nichts zu tun, und 3 konkrete nächste Schritte.",
}: {
  report: Report;
  art?: "analyse" | "vergleich";
  vergleich?: { domain: string; score: number }[];
  title?: string;
  lead?: string;
}) {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [vorname, setVorname] = useState("");
  const [telefon, setTelefon] = useState("");
  const [website, setWebsite] = useState(report.domain);
  const [ok, setOk] = useState(false);
  const [errors, setErrors] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [fail, setFail] = useState(false);
  const [grenze, setGrenze] = useState(false);

  const emailOk = /\S+@\S+\.\S+/.test(email);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!emailOk || !ok) {
      setErrors(true);
      return;
    }
    setSending(true);
    setFail(false);
    setGrenze(false);
    const res = await submitReportRequest({
      ereignis: "bericht_angefordert",
      art,
      kontakt: { email: email.trim(), vorname: vorname.trim(), telefon: telefon.trim() },
      website: website.trim(),
      einwilligung: { erteilt: true, zeitpunkt: new Date().toISOString(), text: CONSENT_TEXT },
      bericht: reportFields(report),
      vergleich,
      quelle: leadSource({ button: art === "vergleich" ? "Vergleich anfordern" : "Bericht anfordern" }),
      submittedAt: new Date().toISOString(),
    });
    setSending(false);
    if (res.ok) {
      track("bericht_angefordert", { art, score: report.score });
      setDone(true);
    } else if (res.grenze) setGrenze(true);
    else setFail(true);
  };

  if (done) {
    return (
      <div className="ca-panel rounded-md border border-line bg-ink-800 p-6 sm:p-8" aria-live="polite">
        <p className="font-mono text-mono-sm text-signal">Angefordert</p>
        <p className="mt-2 text-h3 font-semibold text-fg">
          {vorname.trim() ? `Danke, ${vorname.trim()}. ` : "Danke. "}Der Bericht ist unterwegs an {email.trim()}.
        </p>
        <p className="mt-2 text-small text-fg-muted">Falls er nicht ankommt, schau bitte im Spam-Ordner nach oder schreib an {SITE.email}.</p>
        <div className="mt-8 border-t border-line pt-8">
          <Booking context={art} />
        </div>
      </div>
    );
  }

  const err = (k: string) => `${uid}-${k}-err`;
  return (
    <form onSubmit={submit} noValidate className="ca-panel rounded-md border border-line bg-ink-800 p-6 sm:p-8">
      <h3 className="text-h3 font-semibold text-fg">{title}</h3>
      <p className="mt-2 max-w-prose text-small text-fg-muted">{lead}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-mail`} className={labelDark}>
            E-Mail
          </label>
          <input
            id={`${uid}-mail`}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors && !emailOk ? true : undefined}
            aria-describedby={errors && !emailOk ? err("mail") : undefined}
            className={inputDark}
          />
          {errors && !emailOk && (
            <p id={err("mail")} className="mt-2 text-small text-bad">
              Bitte gib eine gültige E-Mail-Adresse ein.
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${uid}-vn`} className={labelDark}>
            Vorname <span className="font-normal text-fg-subtle">(optional)</span>
          </label>
          <input id={`${uid}-vn`} type="text" autoComplete="given-name" value={vorname} onChange={(e) => setVorname(e.target.value)} className={inputDark} />
        </div>
        <div>
          <label htmlFor={`${uid}-tel`} className={labelDark}>
            Telefon <span className="font-normal text-fg-subtle">(optional)</span>
          </label>
          <input id={`${uid}-tel`} type="tel" autoComplete="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} className={inputDark} />
        </div>
        <div>
          <label htmlFor={`${uid}-web`} className={labelDark}>
            Website
          </label>
          <input id={`${uid}-web`} type="text" inputMode="url" spellCheck={false} value={website} onChange={(e) => setWebsite(e.target.value)} className={`${inputDark} font-mono`} />
        </div>
      </div>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-small text-fg-muted">
        <input
          type="checkbox"
          checked={ok}
          onChange={(e) => setOk(e.target.checked)}
          aria-invalid={errors && !ok ? true : undefined}
          aria-describedby={errors && !ok ? err("ok") : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--signal)]"
        />
        <span>
          {CONSENT_TEXT} Mehr in der{" "}
          <a href="/datenschutz" className="text-fg underline underline-offset-4 hover:text-signal">
            Datenschutzerklärung
          </a>
          . <Placeholder>[PLATZHALTER Datenschutz prüfen]</Placeholder>
        </span>
      </label>
      {errors && !ok && (
        <p id={err("ok")} className="mt-2 text-small text-bad">
          Bitte bestätige die Einwilligung, damit wir dir den Bericht schicken dürfen.
        </p>
      )}
      {grenze && <GrenzeHinweis className="mt-4" />}
      {fail && (
        <p role="alert" className="mt-4 text-small text-bad">
          Das hat leider nicht geklappt. Bitte versuch es noch einmal oder schreib an {SITE.email}.
        </p>
      )}
      <button type="submit" disabled={sending} className={`${btnPrimary} mt-6`}>
        {sending ? "Wird gesendet …" : art === "vergleich" ? "Vergleich anfordern" : "Bericht anfordern"}
        {!sending && <Arrow />}
      </button>
      <p className="mt-3 text-small text-fg-subtle">Kostenlos, ohne Verpflichtung. Keine Weitergabe deiner Daten zu Werbezwecken.</p>
    </form>
  );
}
