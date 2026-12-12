"use client";

import { useEffect, useState } from "react";
import Booking from "@/components/lead/Booking";
import { RoleGroup } from "@/components/ui/RoleAvatar";
import { SITE, terminAktiv } from "@/lib/site";
import { meldeTermin } from "@/lib/track";

const NEXT = [
  "Wir lesen deine Angaben persönlich und sehen uns deine Website an.",
  `Du bekommst ${SITE.responseTime} eine erste Rückmeldung per E-Mail – mit einer klaren Einschätzung, was sich lohnt.`,
  "Wenn es passt, besprechen wir Umfang und Zeitrahmen per Video. Ein Angebot bekommst du nur, wenn du eines möchtest.",
];

export default function DankeContent() {
  const [d, setD] = useState<{ name?: string; email?: string; website?: string }>({});
  useEffect(() => {
    try {
      setD(JSON.parse(sessionStorage.getItem("oa-danke") || "{}"));
    } catch {
      /* ohne Angaben */
    }
  }, []);

  // Rückkehr von Cal.com nach der Buchung (?termin=gebucht): Das Kopf-Skript (lib/consentMode.ts) hat sich
  // das gemerkt und die Adresse schon bereinigt. Gemeldet wird nur, wenn die Einwilligung beim Laden der
  // Seite bereits bestand – eine spätere Einwilligung löst kein nachträgliches Senden aus.
  useEffect(() => {
    let marke: string | null = null;
    try {
      marke = sessionStorage.getItem("oa-termin");
    } catch {
      /* ohne Speicher keine Meldung */
    }
    if (marke !== "gebucht") return;
    const erledigt = () => {
      try {
        sessionStorage.removeItem("oa-termin");
      } catch {
        /* egal */
      }
    };
    const w = window as unknown as { oaConsentBekannt?: boolean; oaMessung?: boolean };
    if (w.oaConsentBekannt) {
      erledigt();
      if (w.oaMessung) meldeTermin("weiterleitung");
      return;
    }
    const erst = (e: Event) => {
      const d = (e as CustomEvent<{ erlaubt: boolean; erstmals: boolean }>).detail;
      window.removeEventListener("oa-consent", erst);
      window.clearTimeout(ende);
      erledigt();
      if (d?.erlaubt && d.erstmals) meldeTermin("weiterleitung");
    };
    const ende = window.setTimeout(() => {
      window.removeEventListener("oa-consent", erst);
      erledigt();
    }, 20000);
    window.addEventListener("oa-consent", erst);
    return () => {
      window.removeEventListener("oa-consent", erst);
      window.clearTimeout(ende);
    };
  }, []);

  return (
    <section aria-labelledby="danke-titel" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-content gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-mono-sm text-signal">Anfrage angekommen</p>
          <h1 id="danke-titel" className="mt-4 text-display font-semibold text-fg">
            Danke{d.name ? `, ${d.name}` : ""}. Wir melden uns innerhalb von 48 Stunden.
          </h1>
          <p className="mt-5 max-w-prose text-lead text-fg-muted">
            Die erste Rückmeldung kommt per E-Mail{d.email ? ` an ${d.email}` : ""}
            {d.website ? `, mit einem ersten Blick auf ${d.website}` : ""}.
          </p>
          <h2 className="mt-12 text-h3 font-semibold text-fg">Was als Nächstes passiert</h2>
          <ol className="mt-4 border-t border-line">
            {NEXT.map((t, i) => (
              <li key={i} className="flex gap-4 border-b border-line py-4">
                <span className="ca-nr ca-nr-klein font-mono text-mono-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-body text-fg-muted">{t}</span>
              </li>
            ))}
          </ol>
          {terminAktiv && (
            <div className="ca-panel mt-14 rounded-md border border-line bg-ink-800 p-6 sm:p-8">
              <Booking context="danke" />
            </div>
          )}
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="flex items-center gap-4">
            <RoleGroup size={40} />
            <p className="text-small text-fg-muted">
              <span className="block font-medium text-fg">{SITE.team}</span>
              Wir lesen jede Anfrage persönlich
            </p>
          </div>
          <p className="mt-8 text-small text-fg-muted">
            Falls etwas eilt: <a className="text-fg underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </aside>
      </div>
    </section>
  );
}
