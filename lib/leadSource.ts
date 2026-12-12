"use client";

/**
 * Quelle jeder Anfrage: welcher Button bzw. Abschnitt, welche Unterseite,
 * UTM-Parameter und Einstiegsseite. Wird mit jeder Anfrage an Make.com geschickt,
 * damit sichtbar ist, was Leads bringt. Speichert nur in sessionStorage (endet mit dem Tab).
 */
export interface LeadSource {
  button: string | null;
  abschnitt: string | null;
  seite: string;
  einstieg: string | null;
  referrer: string | null;
  utm: Record<string, string>;
  /** Unterseiten: Leistung und Stadt der Seite, auf der die Anfrage startete */
  leistung?: string | null;
  stadt?: string | null;
}

/** Kontext der aktuellen Unterseite (gesetzt vom Kopfbereich): Leistung, Stadt, passendes Funnel-Ziel */
export interface LeadKontext {
  leistung: string | null;
  stadt: string | null;
  ziel?: import("./types").FunnelGoal;
}
let kontext: LeadKontext = { leistung: null, stadt: null };
export function setLeadKontext(k: LeadKontext) {
  kontext = k;
}
export function leadKontext(): LeadKontext {
  return kontext;
}

const KEY = "oa-quelle";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
let last: { button: string | null; abschnitt: string | null } = { button: null, abschnitt: null };
let started = false;

function stored(): Pick<LeadSource, "einstieg" | "referrer" | "utm"> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "null") ?? { einstieg: null, referrer: null, utm: {} };
  } catch {
    return { einstieg: null, referrer: null, utm: {} };
  }
}

/** Einmal pro Seitenaufruf: UTM-Parameter merken und Klicks auf Buttons mitschreiben */
export function startLeadSource() {
  if (started || typeof window === "undefined") return;
  started = true;
  const params = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  UTM.forEach((k) => {
    const v = params.get(k);
    if (v) utm[k] = v.slice(0, 120);
  });
  const prev = stored();
  try {
    if (!prev.einstieg || Object.keys(utm).length) {
      sessionStorage.setItem(
        KEY,
        JSON.stringify({
          einstieg: prev.einstieg ?? location.pathname,
          referrer: prev.referrer ?? (document.referrer ? new URL(document.referrer).hostname : null),
          utm: Object.keys(utm).length ? utm : prev.utm,
        })
      );
    }
  } catch {
    /* ohne Speicher geht es auch */
  }
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("button, a, [data-quelle]");
      if (!el) return;
      const sec = el.closest<HTMLElement>("section[id], footer, header, aside, dialog");
      last = {
        button: (el.dataset.quelle || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80) || null,
        abschnitt: sec ? sec.id || sec.tagName.toLowerCase() : null,
      };
    },
    true
  );
}

/** Quelle für die Anfrage, die gerade abgeschickt wird */
export function leadSource(override: Partial<Pick<LeadSource, "button" | "abschnitt">> = {}): LeadSource {
  const s = stored();
  return {
    button: override.button ?? last.button,
    abschnitt: override.abschnitt ?? last.abschnitt,
    seite: location.pathname,
    einstieg: s.einstieg,
    referrer: s.referrer,
    utm: s.utm ?? {},
    leistung: kontext.leistung,
    stadt: kontext.stadt,
  };
}
