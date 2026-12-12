"use client";

import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/ui/Arrow";
import Placeholder from "@/components/ui/Placeholder";
import { openConsentSettings } from "@/lib/consent";
import { isPlaceholder, SITE } from "@/lib/site";
import { meldeTermin } from "@/lib/track";
import { btnPrimary, btnSecondary } from "@/lib/ui";

type UcService = { name?: string; consent?: { status?: boolean; given?: boolean } };
type Uc2 = { getServicesBaseInfo?: () => UcService[]; showSecondLayer?: () => void };
type Uc3 = { getConsentDetails?: () => Promise<{ services?: Record<string, UcService> }>; showSecondLayer?: () => void };

/** Liest nur, ob Usercentrics den Dienst erlaubt hat – ändert nichts an der Einwilligungslogik */
async function consentFor(service: string): Promise<boolean> {
  const w = window as unknown as { UC_UI?: Uc2; __ucCmp?: Uc3 };
  try {
    const v2 = w.UC_UI?.getServicesBaseInfo?.();
    if (v2) return v2.some((s) => s.name === service && Boolean(s.consent?.status));
    const v3 = await w.__ucCmp?.getConsentDetails?.();
    if (v3?.services) return Object.values(v3.services).some((s) => s.name === service && Boolean(s.consent?.given));
  } catch {
    /* ohne Einwilligungs-Tool: kein Kalender */
  }
  return false;
}

/**
 * «Willst du das mit uns durchgehen? 15 Minuten, kostenlos» – Terminbuchung über
 * Cal.com oder Calendly. Der Kalender wird erst eingebettet, wenn der Dienst in
 * Usercentrics erlaubt ist; bis dahin nur ein Link (öffnet in neuem Tab).
 */
/** Herkunft des Kalenders (nur Cal.com-Adressen): nur von dort werden Buchungsmeldungen angenommen */
function calHerkunft(url: string): string | null {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && /(^|\.)cal\.(com|eu)$/.test(u.hostname) ? u.origin : null;
  } catch {
    return null;
  }
}

export default function Booking({ tone = "dark", context }: { tone?: "dark" | "light"; context?: string }) {
  const [allowed, setAllowed] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const ready = !isPlaceholder(SITE.bookingUrl);
  const muted = tone === "dark" ? "text-fg-muted" : "text-paper-muted";

  useEffect(() => {
    if (!ready) return;
    const check = () => consentFor(SITE.bookingConsent).then(setAllowed);
    check();
    window.addEventListener("UC_UI_CMP_EVENT", check);
    window.addEventListener("UC_CONSENT", check);
    // Buchung abgeschlossen: Meldung aus dem eingebetteten Cal.com-Kalender – nur angenommen, wenn sie
    // nachweislich von der Cal.com-Adresse aus SITE.bookingUrl und aus unserem Kalender-Fenster kommt.
    // Hauptweg ist die Weiterleitung auf /danke?termin=gebucht (siehe DankeContent).
    const herkunft = calHerkunft(SITE.bookingUrl);
    const onMsg = (e: MessageEvent) => {
      if (!herkunft || e.origin !== herkunft) return;
      if (!frame.current || e.source !== frame.current.contentWindow) return;
      const d = e.data as { type?: string } | null;
      if (d?.type === "bookingSuccessful" || d?.type === "bookingSuccessfulV2") {
        meldeTermin(context ?? "kalender");
      }
    };
    window.addEventListener("message", onMsg);
    return () => {
      window.removeEventListener("UC_UI_CMP_EVENT", check);
      window.removeEventListener("UC_CONSENT", check);
      window.removeEventListener("message", onMsg);
    };
  }, [ready, context]);

  return (
    <div>
      <h3 className="text-h3 font-semibold">Willst du das mit uns durchgehen?</h3>
      <p className={`mt-2 max-w-prose text-body ${muted}`}>
        15 Minuten, kostenlos, per Video. Wir gehen dein Ergebnis gemeinsam durch und sagen dir ehrlich, was sich lohnt.
      </p>
      {!ready && (
        <p className="mt-5">
          <Placeholder>{SITE.bookingUrl}</Placeholder>
        </p>
      )}
      <p className={`mt-3 max-w-prose text-small ${muted}`}>
        Die Terminbuchung läuft über {SITE.bookingProvider}. Wenn du einen Termin buchst, gehen Name, E-Mail-Adresse,
        gewählter Termin und deine Notiz (falls angegeben) direkt an {SITE.bookingProvider}; wir erhalten die Buchung
        von dort. <Placeholder>[PLATZHALTER Datenschutz prüfen]</Placeholder>
      </p>
      {ready && allowed && (
        <iframe
          ref={frame}
          title={`Terminbuchung über ${SITE.bookingProvider}`}
          src={SITE.bookingUrl}
          loading="lazy"
          className="mt-6 h-[640px] w-full rounded-md border border-line bg-paper-card"
        />
      )}
      {ready && !allowed && (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={SITE.bookingUrl} target="_blank" rel="noopener" className={btnPrimary} data-quelle="Termin wählen">
            Termin wählen
            <Arrow />
          </a>
          <button type="button" onClick={openConsentSettings} className={`${btnSecondary} ${tone === "light" ? "border-paper-line text-paper-fg hover:border-paper-fg" : ""}`}>
            Kalender hier anzeigen
          </button>
        </div>
      )}
      {ready && !allowed && (
        <p className={`mt-3 text-small ${muted}`}>
          Der Link öffnet {SITE.bookingProvider} in einem neuen Tab. Zum Anzeigen hier brauchen wir deine Einwilligung für{" "}
          {SITE.bookingProvider}.
        </p>
      )}
    </div>
  );
}
