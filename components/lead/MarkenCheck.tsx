"use client";

import GrenzeHinweis from "@/components/lead/GrenzeHinweis";
import { ChangeEvent, DragEvent, FormEvent, useEffect, useId, useRef, useState } from "react";
import Arrow from "@/components/ui/Arrow";
import Placeholder from "@/components/ui/Placeholder";
import Booking from "./Booking";
import { leadSource } from "@/lib/leadSource";
import { ACCEPT, MARKEN_CONSENT_TEXT, pruefeLogo } from "@/lib/markenCheck";
import { track } from "@/lib/track";
import { SITE } from "@/lib/site";
import { btnPrimary, inputDark, labelDark } from "@/lib/ui";

const TEXT = "Wir schauen uns deinen ersten Eindruck an und schicken dir innerhalb von 48 Stunden eine ehrliche Einschätzung.";

/**
 * «Kostenloser Marken-Check»: Lead-Einstieg der Rolle «Grafik & Design».
 * Eingabe: Website und/oder Logo (PNG, JPG, SVG, PDF bis 5 MB), E-Mail, Vorname, Branche
 * (optional), Einwilligung. Versand über /api/marken-check (prüft alles noch einmal und
 * reicht es an den Make.com-Webhook weiter, Ereignis «marken_check_angefordert»).
 * Danach Terminangebot wie beim Bericht. Messereignis nur nach Einwilligung (lib/track).
 * kompakt: auf der Startseite zuerst nur Titel, Text und Button; das Formular klappt auf.
 */
export default function MarkenCheck({ quelle, kompakt = false }: { quelle: string; kompakt?: boolean }) {
  const uid = useId();
  const dateiRef = useRef<HTMLInputElement>(null);
  const webRef = useRef<HTMLInputElement>(null);
  const [offen, setOffen] = useState(!kompakt);
  const [aufgeklappt, setAufgeklappt] = useState(false);
  // Nach dem Aufklappen landet der Fokus im ersten Feld (Tastatur und Screenreader)
  useEffect(() => {
    if (aufgeklappt) webRef.current?.focus();
  }, [aufgeklappt]);
  const [website, setWebsite] = useState("");
  const [datei, setDatei] = useState<File | null>(null);
  const [dateiFehler, setDateiFehler] = useState("");
  const [email, setEmail] = useState("");
  const [vorname, setVorname] = useState("");
  const [branche, setBranche] = useState("");
  const [ok, setOk] = useState(false);
  const [errors, setErrors] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [grenze, setGrenze] = useState(false);
  const [fail, setFail] = useState<string | null>(null);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const vornameOk = vorname.trim().length > 0;
  const quelleOk = website.trim().length > 0 || datei !== null;

  const uebernimm = async (f: File | null) => {
    setDateiFehler("");
    if (!f) {
      setDatei(null);
      return;
    }
    const r = await pruefeLogo(f);
    if (!r.ok) {
      setDatei(null);
      setDateiFehler(r.fehler ?? "Diese Datei geht leider nicht.");
      if (dateiRef.current) dateiRef.current.value = "";
      return;
    }
    setDatei(f);
  };
  const waehle = (e: ChangeEvent<HTMLInputElement>) => uebernimm(e.target.files?.[0] ?? null);
  /* Drag & Drop als Zusatz: die Datei landet im selben Ablauf wie über «Logo auswählen» */
  const [ziehen, setZiehen] = useState(false);
  const loslassen = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setZiehen(false);
    const f = e.dataTransfer.files?.[0];
    if (!f) return;
    if (dateiRef.current) dateiRef.current.value = "";
    uebernimm(f);
  };

  const entferne = () => {
    setDatei(null);
    setDateiFehler("");
    if (dateiRef.current) dateiRef.current.value = "";
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!emailOk || !vornameOk || !ok || !quelleOk || dateiFehler) {
      setErrors(true);
      return;
    }
    setSending(true);
    setFail(null);
    setGrenze(false);
    const fd = new FormData();
    fd.set("website", website.trim());
    fd.set("email", email.trim());
    fd.set("vorname", vorname.trim());
    fd.set("branche", branche.trim());
    fd.set("einwilligung", "ja");
    fd.set("firma_web", (e.currentTarget.elements.namedItem("firma_web") as HTMLInputElement | null)?.value ?? "");
    fd.set("quelle", JSON.stringify({ ...leadSource({ button: "Marken-Check anfordern" }), bereich: quelle }));
    if (datei) fd.set("logo", datei, datei.name);
    try {
      const res = await fetch("/api/marken-check", { method: "POST", body: fd });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; grenze?: boolean };
      setSending(false);
      if (res.ok && json.ok) {
        track("marken_check_angefordert", { quelle, logo: datei ? "ja" : "nein", website: website.trim() ? "ja" : "nein" });
        setDone(true);
      } else if (json.grenze) setGrenze(true);
      else setFail(json.error ?? "Das hat leider nicht geklappt.");
    } catch {
      setSending(false);
      setFail("Das hat leider nicht geklappt.");
    }
  };

  const kopf = (
    <>
      <p className="font-mono text-mono-sm text-signal">Kostenlos · Grafik & Design</p>
      <h3 className="mt-2 text-h3 font-semibold text-fg">Kostenloser Marken-Check</h3>
      <p className="mt-2 max-w-prose text-small text-fg-muted">{TEXT}</p>
    </>
  );

  if (done) {
    return (
      <div className="ca-panel rounded-md border border-line bg-ink-800 p-6 sm:p-8" aria-live="polite">
        <p className="font-mono text-mono-sm text-signal">Angefordert</p>
        <p className="mt-2 text-h3 font-semibold text-fg">Danke, {vorname.trim()}. Deine Einschätzung kommt innerhalb von 48 Stunden an {email.trim()}.</p>
        <p className="mt-2 text-small text-fg-muted">Falls nichts ankommt, schau bitte im Spam-Ordner nach oder schreib an {SITE.email}.</p>
        <div className="mt-8 border-t border-line pt-8">
          <Booking context="marken_check" />
        </div>
      </div>
    );
  }

  if (!offen) {
    return (
      <div data-marken-check className="ca-panel rounded-md border border-line bg-ink-800 p-6 sm:p-8">
        {kopf}
        <button type="button" onClick={() => {
            setOffen(true);
            setAufgeklappt(true);
          }}
          aria-expanded={false} className={`${btnPrimary} mt-6`}>
          Marken-Check starten
          <Arrow />
        </button>
      </div>
    );
  }

  const err = (k: string) => `${uid}-${k}-err`;
  const zeig = (bed: boolean) => errors && !bed;
  return (
    <form data-marken-check onSubmit={submit} noValidate className="ca-panel rounded-md border border-line bg-ink-800 p-6 sm:p-8">
      {kopf}

      <fieldset className="mt-6">
        <legend className="text-small font-semibold text-fg">Was sollen wir uns ansehen?</legend>
        <p id={`${uid}-wahl`} className="mt-1 text-small text-fg-muted">Website, Logo oder beides.</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-web`} className={labelDark}>
              Website
            </label>
            <input
              ref={webRef}
              id={`${uid}-web`}
              type="text"
              inputMode="url"
              autoComplete="url"
              spellCheck={false}
              placeholder="deine-website.de"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              aria-describedby={`${uid}-wahl${zeig(quelleOk) ? ` ${err("wahl")}` : ""}`}
              aria-invalid={zeig(quelleOk) ? true : undefined}
              className={`${inputDark} font-mono`}
            />
          </div>
          <div className="min-w-0">
            <p id={`${uid}-logo-titel`} className={labelDark}>
              Logo
            </p>
            {/* Echtes Datei-Feld (unsichtbar, aber fokussierbar); das Label ist der sichtbare Button */}
            <div
              className="mc-drop"
              data-ziehen={ziehen ? "" : undefined}
              onDragEnter={(e) => {
                e.preventDefault();
                setZiehen(true);
              }}
              onDragOver={(e) => e.preventDefault()}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setZiehen(false);
              }}
              onDrop={loslassen}
            >
              <input
                ref={dateiRef}
                id={`${uid}-logo`}
                type="file"
                accept={ACCEPT}
                onChange={waehle}
                aria-describedby={`${uid}-logo-hint ${uid}-logo-name${dateiFehler ? ` ${err("logo")}` : ""}`}
                aria-invalid={dateiFehler ? true : undefined}
                className="mc-input sr-only"
              />
              <label htmlFor={`${uid}-logo`} className="mc-wahl">
                Logo auswählen
              </label>
              <p id={`${uid}-logo-name`} aria-live="polite" className="mc-name">
                {datei ? (
                  <span className="flex min-w-0 font-mono text-fg" title={datei.name}>
                    <span className="truncate">{datei.name.slice(0, -8)}</span>
                    <span className="shrink-0">{datei.name.slice(-8)}</span>
                  </span>
                ) : (
                  <span className="mc-ziehen">oder hierher ziehen</span>
                )}
              </p>
            </div>
            <p id={`${uid}-logo-hint`} className="mt-2 text-small text-fg-muted">
              PNG, JPG, SVG oder PDF, max. 5 MB.
            </p>
            {datei && (
              <button type="button" onClick={entferne} className="min-h-11 text-small text-fg-muted underline underline-offset-4 hover:text-signal">
                Datei entfernen
              </button>
            )}
            {dateiFehler && (
              <p id={err("logo")} role="alert" className="mt-2 text-small text-bad">
                {dateiFehler}
              </p>
            )}
          </div>
        </div>
        {zeig(quelleOk) && (
          <p id={err("wahl")} className="mt-3 text-small text-bad">
            Bitte gib deine Website an oder lade dein Logo hoch.
          </p>
        )}
      </fieldset>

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
            aria-invalid={zeig(emailOk) ? true : undefined}
            aria-describedby={zeig(emailOk) ? err("mail") : undefined}
            className={inputDark}
          />
          {zeig(emailOk) && (
            <p id={err("mail")} className="mt-2 text-small text-bad">
              Bitte gib eine gültige E-Mail-Adresse ein.
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${uid}-vn`} className={labelDark}>
            Vorname
          </label>
          <input
            id={`${uid}-vn`}
            type="text"
            autoComplete="given-name"
            required
            value={vorname}
            onChange={(e) => setVorname(e.target.value)}
            aria-invalid={zeig(vornameOk) ? true : undefined}
            aria-describedby={zeig(vornameOk) ? err("vn") : undefined}
            className={inputDark}
          />
          {zeig(vornameOk) && (
            <p id={err("vn")} className="mt-2 text-small text-bad">
              Bitte gib deinen Vornamen ein.
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-br`} className={labelDark}>
            Branche <span className="font-normal text-fg-subtle">(optional)</span>
          </label>
          <input id={`${uid}-br`} type="text" autoComplete="organization-title" placeholder="z. B. Küchenstudio" value={branche} onChange={(e) => setBranche(e.target.value)} className={inputDark} />
        </div>
      </div>

      {/* Für Menschen unsichtbar; wird es ausgefüllt, verwirft der Server die Anfrage */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-hp`}>Bitte leer lassen</label>
        <input id={`${uid}-hp`} name="firma_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-small text-fg-muted">
        <input
          type="checkbox"
          checked={ok}
          onChange={(e) => setOk(e.target.checked)}
          aria-invalid={zeig(ok) ? true : undefined}
          aria-describedby={zeig(ok) ? err("ok") : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--signal)]"
        />
        <span>
          {MARKEN_CONSENT_TEXT} Mehr in der{" "}
          <a href="/datenschutz" className="text-fg underline underline-offset-4 hover:text-signal">
            Datenschutzerklärung
          </a>
          . <Placeholder>[PLATZHALTER Datenschutz prüfen]</Placeholder>
        </span>
      </label>
      {zeig(ok) && (
        <p id={err("ok")} className="mt-2 text-small text-bad">
          Bitte bestätige die Einwilligung, damit wir dir die Einschätzung schicken dürfen.
        </p>
      )}
      {grenze && <GrenzeHinweis className="mt-4" />}
      {fail && (
        <p role="alert" className="mt-4 text-small text-bad">
          {fail} Bitte versuch es noch einmal oder schreib an {SITE.email}.
        </p>
      )}
      <button type="submit" disabled={sending} className={`${btnPrimary} mt-6`}>
        {sending ? "Wird gesendet …" : "Marken-Check anfordern"}
        {!sending && <Arrow />}
      </button>
      <p className="mt-3 text-small text-fg-subtle">Kostenlos, ohne Verpflichtung. Keine Weitergabe deiner Daten zu Werbezwecken.</p>
    </form>
  );
}
