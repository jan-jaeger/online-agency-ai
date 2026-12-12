"use client";

import { openFunnel } from "@/lib/funnelBus";
import { track } from "@/lib/track";
import { leadKontext } from "@/lib/leadSource";
import type { SidekickAktion } from "@/lib/sidekick";

const ruhig = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function zeigeUndFokus(ziel: HTMLElement | null, fokus: HTMLElement | null, fallback: string) {
  if (!ziel) {
    window.location.href = `/${window.location.search}${fallback}`;
    return;
  }
  ziel.scrollIntoView({ block: "center", behavior: ruhig() ? "auto" : "smooth" });
  fokus?.focus({ preventScroll: true });
}

/** Klick in Sidekick oder Handy-Leiste: messen (nur nach Einwilligung) und passend öffnen */
export function sidekickKlick(aktion: SidekickAktion | null, abschnitt: string, element: string) {
  track("sidekick_klick", { abschnitt, element });
  if (!aktion) return;
  if (aktion.typ === "analyse") {
    // Startseite: Analyse im Startbereich; Unterseiten: ihre eigene Live-Analyse
    const input = document.querySelector<HTMLInputElement>("#start input[inputmode=url]") ?? document.querySelector<HTMLInputElement>("main input[inputmode=url]");
    zeigeUndFokus(input, input, "#start");
  } else if (aktion.typ === "markencheck") {
    // Marken-Check auf dieser Seite (Startseite: kompakt, Unterseite: Formular), sonst Unterseite
    const box = document.querySelector<HTMLElement>("[data-marken-check]");
    if (!box) {
      window.location.href = "/grafikdesign#marken-check";
      return;
    }
    zeigeUndFokus(box, box.querySelector<HTMLElement>("input, button"), "#marken-check");
  } else if (aktion.typ === "anfrage") {
    const form = document.querySelector<HTMLElement>("#analyse form");
    zeigeUndFokus(form, form?.querySelector<HTMLElement>("input, button") ?? null, "#analyse");
  } else {
    openFunnel({ goal: aktion.goal ?? leadKontext().ziel, source: "sidekick" });
  }
}
