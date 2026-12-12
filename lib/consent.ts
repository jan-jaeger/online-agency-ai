"use client";

type UcApi = { showSecondLayer?: () => void };

/**
 * Öffnet die Cookie-Einstellungen von Usercentrics (zweite Ebene) – nur auf Klick.
 * Ändert nichts an der Einwilligungslogik. Ohne geladenes Tool passiert nichts.
 */
export function openConsentSettings() {
  const w = window as unknown as { UC_UI?: UcApi; __ucCmp?: UcApi };
  (w.UC_UI?.showSecondLayer ?? w.__ucCmp?.showSecondLayer)?.call(w.UC_UI ?? w.__ucCmp);
}
