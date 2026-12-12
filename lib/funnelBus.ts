import type { FunnelGoal } from "./types";

/** Daten, mit denen der Anfrage-Funnel vorbelegt wird */
export interface FunnelPrefill {
  goal?: FunnelGoal;
  website?: string;
  analysis?: { url: string; score: number };
  source?: "rechner" | "vergleich" | "leistung" | "analyse" | "sidekick";
}

const EVENT = "oa:funnel-open";

/** Öffnet den Anfrage-Funnel als Vollbild-Overlay (auf jeder Seite verfügbar) */
export function openFunnel(data: FunnelPrefill = {}) {
  window.dispatchEvent(new CustomEvent<FunnelPrefill>(EVENT, { detail: data }));
  return true;
}

/** Alter Name, bleibt für bestehende Aufrufe erhalten */
export const prefillFunnel = openFunnel;

export function onFunnelOpen(handler: (data: FunnelPrefill) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<FunnelPrefill>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
