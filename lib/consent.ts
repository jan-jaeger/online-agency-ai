"use client";

type UcApi = { showSecondLayer?: () => void };

/**
 * Öffnet die Cookie-Einstellungen von Usercentrics (zweite Ebene) – nur auf Klick.
 * Ändert nichts an der Einwilligungslogik. Ohne geladenes Tool passiert nichts.
 */
export function openConsentSettings() {
  const w = window as unknown as { UC_UI?: UcApi; __ucCmp?: UcApi };
  const api = w.UC_UI?.showSecondLayer ? w.UC_UI : w.__ucCmp?.showSecondLayer ? w.__ucCmp : null;
  if (api?.showSecondLayer) {
    api.showSecondLayer();
    return;
  }
  // Usercentrics lädt erst nach der Seite: dann öffnen, sobald es bereit ist (einmalig)
  const spaeter = () => {
    window.removeEventListener("UC_UI_INITIALIZED", spaeter);
    const a = w.UC_UI?.showSecondLayer ? w.UC_UI : w.__ucCmp;
    a?.showSecondLayer?.();
  };
  window.addEventListener("UC_UI_INITIALIZED", spaeter);
}
