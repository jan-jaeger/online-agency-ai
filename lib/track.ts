"use client";

/**
 * Ereignisse für Google Analytics 4 bzw. Google Ads – nur nach Einwilligung.
 * Gesendet wird nur, solange window.oaMessung === true: das setzt lib/consentMode.ts,
 * sobald Usercentrics den Dienst «Google Analytics» erlaubt, und nimmt es beim Widerruf
 * sofort zurück. Ohne Einwilligung wird ein Ereignis verworfen – nichts wird
 * zwischengespeichert oder später nachgesendet.
 * Einrichtung als Conversions: VEROEFFENTLICHUNG.md
 */
export type TrackEvent =
  | "analyse_gestartet"
  | "bericht_angefordert"
  /** Marken-Check gesendet: Parameter quelle, logo (ja/nein), website (ja/nein) */
  | "marken_check_angefordert"
  | "funnel_schritt_1"
  | "funnel_schritt_2"
  | "funnel_schritt_3"
  | "funnel_schritt_4"
  | "anfrage_gesendet"
  | "termin_gebucht"
  /** Klick in Sidekick oder Handy-Leiste: Parameter abschnitt und element */
  | "sidekick_klick";

export function track(name: TrackEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...a: unknown[]) => void; oaMessung?: boolean };
  const g = w.gtag;
  if (w.oaMessung !== true || typeof g !== "function") return;
  g("event", name, { seite: location.pathname, ...params });
}

/**
 * termin_gebucht genau einmal melden, auch wenn die Buchung sowohl über die Nachricht aus dem
 * eingebetteten Kalender als auch über die Weiterleitung (?termin=gebucht) ankommt.
 * Gilt 10 Minuten pro Browser-Tab. Ohne Einwilligung wird nichts gemeldet und nichts gemerkt.
 */
export function meldeTermin(kontext: string) {
  if (typeof window === "undefined") return;
  if ((window as unknown as { oaMessung?: boolean }).oaMessung !== true) return;
  try {
    const zuletzt = Number(sessionStorage.getItem("oa-termin-gemeldet") || 0);
    if (Date.now() - zuletzt < 10 * 60 * 1000) return;
    sessionStorage.setItem("oa-termin-gemeldet", String(Date.now()));
  } catch {
    /* ohne Speicher trotzdem melden */
  }
  track("termin_gebucht", { kontext });
}
