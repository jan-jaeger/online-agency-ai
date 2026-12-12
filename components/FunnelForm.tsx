"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import {
  FunnelBudget,
  FunnelContact,
  FunnelGoal,
  FunnelPayload,
  FunnelSpeed,
  GrafikBereich,
} from "@/lib/types";
import { submitFunnelToWebhook } from "@/lib/submitFunnel";
import type { FunnelPrefill } from "@/lib/funnelBus";
import { SITE } from "@/lib/site";
import Placeholder from "@/components/ui/Placeholder";
import { leadSource } from "@/lib/leadSource";
import { track, type TrackEvent } from "@/lib/track";

/**
 * Mehrstufiger Anfrage-Funnel (4 Schritte, Kontaktdaten erst am Ende).
 * variant="home": Texte der neuen Startseite.
 * variant="legacy": Schritt 1 mit den bisherigen Texten der Unterseiten
 * (diese Texte stehen im HTML der SEO-Unterseiten und bleiben unverändert).
 * Versand über lib/submitFunnel.ts (Make.com-Webhook, Ereignis «anfrage_gesendet»,
 * mit Quelle: Button bzw. Abschnitt, Unterseite, UTM-Parameter). Nach dem Absenden:
 * Danke-Seite /danke mit Terminbuchung. Ereignisse funnel_schritt_1–4 nur nach Einwilligung
 * (Schritt 1 bei der ersten Antwort, nicht beim Öffnen).
 */

const GOALS: Record<"home" | "legacy", { value: FunnelGoal; label: string; hint: string }[]> = {
  home: [
    { value: "seo-geo", label: "SEO & GEO", hint: "Bei Google und in KI-Suchsystemen gefunden werden" },
    { value: "sea-performance", label: "SEA & Performance Marketing", hint: "Google-Ads-Kampagnen, die Anfragen bringen" },
    { value: "webdesign-highspeed", label: "Webdesign & High-Speed-Pages", hint: "Eine schnelle Website, die überzeugt" },
    { value: "ecommerce-shopsysteme", label: "E-Commerce & Shopsysteme", hint: "Einen Onlineshop aufbauen oder verbessern" },
    { value: "grafik-design", label: "Grafik & Design", hint: "Logo, Erscheinungsbild und Gestaltung" },
  ],
  legacy: [
    { value: "seo-geo", label: "SEO & GEO", hint: "Sichtbarkeit bei Google & KI-Search" },
    { value: "sea-performance", label: "SEA & Performance Marketing", hint: "Bezahlte Kampagnen, die konvertieren" },
    { value: "webdesign-highspeed", label: "Webdesign & High-Speed-Pages", hint: "Blitzschnelle, moderne Websites" },
    { value: "ecommerce-shopsysteme", label: "E-Commerce & Shopsysteme", hint: "Online-Shops, die verkaufen" },
  ],
};

/** Ziel «Grafik & Design»: in der Startseiten-Fassung (auch Overlay auf allen Seiten) immer, in der
 *  Unterseiten-Fassung nur mit mitGrafik (Seite /grafikdesign) */
const GRAFIK_ZIEL = { value: "grafik-design" as FunnelGoal, label: "Grafik & Design", hint: "Logo, Erscheinungsbild und Gestaltung" };

/** Unterauswahl, wenn «Grafik & Design» gewählt ist */
const GRAFIK_BEREICHE: { value: GrafikBereich; label: string }[] = [
  { value: "logo", label: "Logo" },
  { value: "drucksachen", label: "Drucksachen" },
  { value: "website-shop", label: "Website bzw. Shop" },
  { value: "social-media", label: "Social Media" },
  { value: "mehreres", label: "Mehreres" },
];

const STEP1_TEXT = {
  home: { title: "Wobei sollen wir dir helfen?", sub: "Wähle, was gerade am wichtigsten ist. Alles Weitere besprechen wir persönlich." },
  legacy: { title: "Was ist dein primäres Ziel?", sub: "Wähle den Bereich, der aktuell am dringendsten ist." },
};

// Werte bleiben gleich (werden so an Make.com übergeben), nur die Beschriftung ist neu.
const SPEED_OPTIONS: { value: FunnelSpeed; label: string; hint: string }[] = [
  { value: "express-48h", label: "Express (Zeitrahmen nach Absprache)", hint: "So bald wie möglich" },
  { value: "sieben-tage", label: "Innerhalb von 7 Tagen starten", hint: "Zügiger Start" },
  { value: "dreissig-tage", label: "In den nächsten 30 Tagen starten", hint: "Planbar, ohne Zeitdruck" },
];

const BUDGET_OPTIONS: { value: FunnelBudget | "offen"; label: string }[] = [
  { value: "1000-3000", label: "1.000 € – 3.000 €" },
  { value: "3000-7000", label: "3.000 € – 7.000 €" },
  { value: "7000-plus", label: "7.000 € +" },
  { value: "offen", label: "Weiß ich noch nicht" },
];

const TOTAL_STEPS = 4;
const emptyContact: FunnelContact = { name: "", email: "", phone: "", company: "" };

type Tone = "light" | "dark";

const toneClasses = (tone: Tone) =>
  tone === "light"
    ? {
        card: "border border-paper-line bg-paper-card text-paper-fg",
        muted: "text-paper-muted",
        line: "border-paper-line",
        option: "border-paper-line hover:border-paper-fg",
        optionActive: "c-opt-on border-paper-fg bg-paper ring-1 ring-paper-fg",
        dot: "border-paper-muted",
        dotActive: "border-paper-fg bg-paper-fg",
        input:
          "in-c block min-h-12 w-full rounded-sm border border-paper-line bg-paper-card px-4 py-3 text-[1rem] text-paper-fg placeholder:text-[#6b746f] outline-none focus:border-paper-fg",
        primary: "btn-d bg-ink-950 text-fg hover:bg-ink-700",
        track: "bg-paper-line",
        fill: "c-fill bg-ink-950",
        err: "text-[#b3261e]",
        accent: "text-signal-ink",
      }
    : {
        card: "border border-line bg-ink-800 text-fg",
        muted: "text-fg-muted",
        line: "border-line",
        option: "border-line hover:border-fg-muted",
        optionActive: "c-opt-on border-signal bg-ink-700 ring-1 ring-signal",
        dot: "border-fg-subtle",
        dotActive: "border-signal bg-signal",
        input:
          "in-c block min-h-12 w-full rounded-sm border border-line-strong bg-ink-950 px-4 py-3 text-[1rem] text-fg placeholder:text-fg-subtle outline-none focus:border-signal",
        primary: "btn-p bg-signal text-on-signal hover:bg-signal-strong",
        track: "bg-line",
        fill: "bg-signal",
        err: "text-bad",
        accent: "text-signal",
      };

function Choice({
  name,
  checked,
  onChange,
  label,
  hint,
  t,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  hint?: string;
  t: ReturnType<typeof toneClasses>;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-4 rounded-sm border px-4 py-3.5 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 ${
        checked ? t.optionActive : t.option
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden="true"
        className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${checked ? t.dotActive : t.dot}`}
      />
      <span className="min-w-0">
        <span className="block text-[1rem] font-medium leading-snug">{label}</span>
        {hint && <span className={`mt-0.5 block text-small ${t.muted}`}>{hint}</span>}
      </span>
    </label>
  );
}

export default function FunnelForm({
  variant = "legacy",
  tone = "dark",
  initial,
  mitGrafik = false,
}: {
  variant?: "home" | "legacy";
  /** legacy: Ziel «Grafik & Design» zusätzlich anbieten (nur /grafikdesign; die bisherigen Unterseiten bleiben unverändert) */
  mitGrafik?: boolean;
  tone?: Tone;
  /** Vorbelegung, z. B. aus Leistungen, Schnellprüfung, Vergleich oder Rechner */
  initial?: FunnelPrefill;
}) {
  const t = toneClasses(tone);
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<FunnelGoal | null>(initial?.goal ?? null);
  const [goalPrefilled, setGoalPrefilled] = useState(Boolean(initial?.goal));
  const [grafikBereich, setGrafikBereich] = useState<GrafikBereich | null>(null);
  const [website, setWebsite] = useState(initial?.website ?? "");
  const [noWebsite, setNoWebsite] = useState(false);
  const [analysis] = useState<{ url: string; score: number } | null>(initial?.analysis ?? null);
  const [speed, setSpeed] = useState<FunnelSpeed | null>(null);
  const [budget, setBudget] = useState<FunnelBudget | "offen" | null>(null);
  const [contact, setContact] = useState<FunnelContact>(emptyContact);
  const [message, setMessage] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Messung (nur nach Einwilligung, siehe lib/track.ts):
  // Schritt 1 erst bei der ersten Antwort (Auswahl oder «Weiter» mit Vorauswahl), nicht beim Öffnen;
  // Schritte 2–4, sobald sie erreicht sind.
  const schritt1Gemeldet = useRef(false);
  const ersteAntwort = () => {
    if (schritt1Gemeldet.current) return;
    schritt1Gemeldet.current = true;
    track("funnel_schritt_1", { variante: variant });
  };
  useEffect(() => {
    if (step > 1) track(`funnel_schritt_${step}` as TrackEvent, { variante: variant });
  }, [step, variant]);

  const emailOk = /\S+@\S+\.\S+/.test(contact.email);
  const nameOk = contact.name.trim().length > 1;

  const stepValid = (s: number) => {
    if (s === 1) return goal !== null;
    if (s === 2) return noWebsite || website.trim().length > 3;
    if (s === 3) return speed !== null;
    if (s === 4) return nameOk && emailOk;
    return false;
  };

  const focusHeading = () => window.setTimeout(() => headingRef.current?.focus(), 0);

  const goNext = () => {
    if (!stepValid(step)) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    if (step === 1) ersteAntwort();
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
    focusHeading();
  };

  const goBack = () => {
    setShowErrors(false);
    setError(null);
    setStep((s) => Math.max(1, s - 1));
    focusHeading();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (step < TOTAL_STEPS) {
      goNext();
      return;
    }
    if (!stepValid(4)) {
      setShowErrors(true);
      return;
    }
    setSubmitting(true);
    setError(null);

    const payload: FunnelPayload = {
      goal,
      grafikBereich: goal === "grafik-design" && grafikBereich ? grafikBereich : undefined,
      website: noWebsite ? "keine Website" : website.trim(),
      message: message.trim() || undefined,
      speed,
      budget: budget === "offen" ? null : budget,
      contact,
      submittedAt: new Date().toISOString(),
      source: analysis ? "online-agency.ai-live-analyzer" : "online-agency.ai-landingpage",
      analysisContext: analysis ?? undefined,
      quelle: leadSource({ abschnitt: initial?.source ?? undefined }),
    };

    const result = await submitFunnelToWebhook(payload);
    setSubmitting(false);
    if (result.ok) {
      track("anfrage_gesendet", { ziel: goal ?? undefined });
      try {
        sessionStorage.setItem("oa-danke", JSON.stringify({ name: contact.name.trim().split(" ")[0], email: contact.email.trim(), website: website && !noWebsite ? website.trim() : "" }));
      } catch {
        /* Danke-Seite geht auch ohne */
      }
      setSubmitted(true);
      window.location.assign("/danke");
    } else {
      setError(`Das hat leider nicht geklappt. Bitte versuch es noch einmal oder schreib uns direkt an ${SITE.email}.`);
    }
  };

  const progress = Math.round((step / TOTAL_STEPS) * 100);
  const errId = (k: string) => `${uid}-${k}-err`;

  if (submitted) {
    return (
      <div className={`ca-panel rounded-md p-6 sm:p-10 ${t.card}`}>
        <h3 ref={headingRef} tabIndex={-1} data-funnel-focus className="text-h3 font-semibold outline-none">
          Danke, {contact.name.trim().split(" ")[0]}. Deine Anfrage ist angekommen.
        </h3>
        <p className={`mt-4 max-w-prose text-body ${t.muted}`}>
          Wir lesen deine Angaben persönlich
          {website && !noWebsite ? <> und sehen uns {website} an</> : null}. Du bekommst {SITE.responseTime} eine
          Rückmeldung per E-Mail an <span className="font-medium text-inherit">{contact.email}</span> – vom passenden
          Spezialisten aus unserem Team.
        </p>
        <p className={`mt-3 text-small ${t.muted}`}>
          Falls etwas eilt: <a className="underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={`ca-panel rounded-md ${t.card}`}>
      {/* Fortschritt */}
      <div className={`border-b px-6 pb-5 pt-6 sm:px-9 ${t.line}`}>
        <div className={`mb-3 flex items-center justify-between font-mono text-[0.8125rem] ${t.muted}`}>
          <span>
            Schritt {step} / {TOTAL_STEPS}
          </span>
          <span>{progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-label="Fortschritt der Anfrage"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-valuetext={`Schritt ${step} von ${TOTAL_STEPS}`}
          className={`relative h-1 w-full ${t.track}`}
        >
          <span
            className={`absolute inset-y-0 left-0 w-full origin-left transition-transform duration-500 ease-out ${t.fill}`}
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>

      <div className="px-6 py-7 sm:px-9 sm:py-9">
        {step === 1 && (
          <fieldset>
            <legend className="contents">
              <h3 ref={headingRef} tabIndex={-1} data-funnel-focus className="text-h3 font-semibold outline-none">
                {STEP1_TEXT[variant].title}
              </h3>
            </legend>
            <p className={`mt-2 text-small ${t.muted}`}>{STEP1_TEXT[variant].sub}</p>
            {goalPrefilled && goal && (
              <p className={`mt-3 text-small font-medium ${t.accent}`}>Vorausgewählt – du kannst es jederzeit ändern.</p>
            )}
            <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-describedby={showErrors && !goal ? errId("goal") : undefined}>
              {(variant === "legacy" && mitGrafik ? [...GOALS.legacy, GRAFIK_ZIEL] : GOALS[variant]).map((opt) => (
                <Choice
                  key={opt.value}
                  name={`${uid}-goal`}
                  checked={goal === opt.value}
                  onChange={() => {
                    setGoal(opt.value);
                    setGoalPrefilled(false);
                    ersteAntwort();
                  }}
                  label={opt.label}
                  hint={opt.hint}
                  t={t}
                />
              ))}
            </div>
            {showErrors && !goal && (
              <p id={errId("goal")} className={`mt-3 text-small ${t.err}`}>
                Bitte wähle einen Bereich aus.
              </p>
            )}
            {goal === "grafik-design" && (
              <fieldset className={`mt-6 border-t pt-5 ${t.line}`}>
                <legend className="float-left w-full text-[1rem] font-medium">Was sollen wir gestalten?</legend>
                <div className="clear-both grid gap-3 pt-3 sm:grid-cols-3">
                  {GRAFIK_BEREICHE.map((b) => (
                    <Choice
                      key={b.value}
                      name={`${uid}-grafik`}
                      checked={grafikBereich === b.value}
                      onChange={() => {
                        setGrafikBereich(b.value);
                        ersteAntwort();
                      }}
                      label={b.label}
                      t={t}
                    />
                  ))}
                </div>
              </fieldset>
            )}
          </fieldset>
        )}

        {step === 2 && (
          <div>
            <h3 ref={headingRef} tabIndex={-1} data-funnel-focus className="text-h3 font-semibold outline-none">
              Um welche Website geht es?
            </h3>
            <p className={`mt-2 text-small ${t.muted}`}>Dann sehen wir sie uns vor unserer Rückmeldung an.</p>
            <label htmlFor={`${uid}-web`} className="mb-2 mt-6 block text-small font-medium">
              Website-Adresse
            </label>
            <input
              id={`${uid}-web`}
              type="text"
              inputMode="url"
              autoComplete="url"
              spellCheck={false}
              disabled={noWebsite}
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="deine-firma.de"
              aria-invalid={showErrors && !stepValid(2) ? true : undefined}
              aria-describedby={showErrors && !stepValid(2) ? errId("web") : undefined}
              className={`${t.input} font-mono disabled:opacity-50`}
            />
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-small">
              <input
                type="checkbox"
                checked={noWebsite}
                onChange={(e) => setNoWebsite(e.target.checked)}
                className="h-5 w-5 accent-current"
              />
              Ich habe noch keine Website
            </label>
            {analysis && !noWebsite && (
              <p className={`mt-4 border-l-2 pl-3 text-small ${t.line} ${t.muted}`}>
                Das Ergebnis deiner Schnellprüfung ({analysis.score}/100) wird mitgeschickt.
              </p>
            )}
            {showErrors && !stepValid(2) && (
              <p id={errId("web")} className={`mt-3 text-small ${t.err}`}>
                Bitte gib eine Adresse ein oder wähle «Ich habe noch keine Website».
              </p>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 ref={headingRef} tabIndex={-1} data-funnel-focus className="text-h3 font-semibold outline-none">
              Zeitrahmen und Budget
            </h3>
            <p className={`mt-2 text-small ${t.muted}`}>Damit wir einen passenden Umfang vorschlagen können.</p>
            <fieldset className="mt-6">
              <legend className="mb-3 text-small font-medium">Wann möchtest du starten?</legend>
              <div className="grid gap-3">
                {SPEED_OPTIONS.map((opt) => (
                  <Choice
                    key={opt.value}
                    name={`${uid}-speed`}
                    checked={speed === opt.value}
                    onChange={() => setSpeed(opt.value)}
                    label={opt.label}
                    hint={opt.hint}
                    t={t}
                  />
                ))}
              </div>
              {showErrors && !speed && (
                <p className={`mt-3 text-small ${t.err}`}>Bitte wähle einen Zeitrahmen aus.</p>
              )}
            </fieldset>
            <fieldset className="mt-8">
              <legend className="mb-3 text-small font-medium">
                Geplantes Budget <span className={`font-normal ${t.muted}`}>(optional)</span>
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {BUDGET_OPTIONS.map((opt) => (
                  <Choice
                    key={opt.value}
                    name={`${uid}-budget`}
                    checked={budget === opt.value}
                    onChange={() => setBudget(opt.value)}
                    label={opt.label}
                    t={t}
                  />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 ref={headingRef} tabIndex={-1} data-funnel-focus className="text-h3 font-semibold outline-none">
              Wohin dürfen wir dir antworten?
            </h3>
            <p className={`mt-2 text-small ${t.muted}`}>Nur für die Rückmeldung zu deiner Anfrage. Kein Newsletter.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {(
                [
                  ["name", "Name", "text", "name", true],
                  ["email", "E-Mail", "email", "email", true],
                  ["phone", "Telefon", "tel", "tel", false],
                  ["company", "Firma", "text", "organization", false],
                ] as const
              ).map(([key, label, type, auto, required]) => {
                const invalid = showErrors && ((key === "name" && !nameOk) || (key === "email" && !emailOk));
                return (
                  <div key={key}>
                    <label htmlFor={`${uid}-${key}`} className="mb-2 block text-small font-medium">
                      {label} {!required && <span className={`font-normal ${t.muted}`}>(optional)</span>}
                    </label>
                    <input
                      id={`${uid}-${key}`}
                      type={type}
                      autoComplete={auto}
                      required={required}
                      value={contact[key]}
                      onChange={(e) => setContact((c) => ({ ...c, [key]: e.target.value }))}
                      aria-invalid={invalid || undefined}
                      aria-describedby={invalid ? errId(key) : undefined}
                      className={t.input}
                    />
                    {invalid && (
                      <p id={errId(key)} className={`mt-2 text-small ${t.err}`}>
                        {key === "name" ? "Bitte gib deinen Namen ein." : "Bitte gib eine gültige E-Mail-Adresse ein."}
                      </p>
                    )}
                  </div>
                );
              })}
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-msg`} className="mb-2 block text-small font-medium">
                  Was soll besser werden? <span className={`font-normal ${t.muted}`}>(optional)</span>
                </label>
                <textarea
                  id={`${uid}-msg`}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${t.input} min-h-[6rem] resize-y`}
                />
              </div>
            </div>
            <p className={`mt-5 text-small ${t.muted}`}>
              Mit dem Absenden gehen deine Angaben aus allen vier Schritten (Auswahl, Website, Name, E-Mail, Telefon
              und Firma falls angegeben, Nachricht, Ergebnis der Schnellprüfung) und die Seite, von der du kommst, über
              den Automatisierungsdienst Make.com an unser Team. Wir nutzen sie nur, um deine Anfrage zu beantworten.
              Mehr dazu in der{" "}
              <a href="/datenschutz" className="underline underline-offset-4">
                Datenschutzerklärung
              </a>
              . <Placeholder>[PLATZHALTER Datenschutz prüfen]</Placeholder>
            </p>
            {error && (
              <p role="alert" className={`mt-4 text-small ${t.err}`}>
                {error}
              </p>
            )}
          </div>
        )}
      </div>

      <div className={`flex items-center justify-between gap-4 border-t px-6 py-5 sm:px-9 ${t.line}`}>
        {step > 1 ? (
          <button type="button" onClick={goBack} className={`min-h-11 px-1 text-[1rem] underline-offset-4 hover:underline ${t.muted}`}>
            Zurück
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex min-h-12 items-center justify-center rounded-sm px-6 text-[1rem] font-semibold transition-colors disabled:opacity-50 ${t.primary}`}
        >
          {step < TOTAL_STEPS ? "Weiter" : submitting ? "Wird gesendet …" : "Kostenlose Analyse anfordern"}
        </button>
      </div>
    </form>
  );
}
