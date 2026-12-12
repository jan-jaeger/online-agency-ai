"use client";

import { useEffect, useState } from "react";
import { LeadInput, LeadResult, type LeadState } from "@/components/lead/LeadAnalyzer";
import { openConsentSettings } from "@/lib/consent";

/**
 * Kleine interaktive Teile des Comic-Footers. Der Footer selbst ist eine
 * Server-Komponente; nur diese Teile laufen im Browser (weniger Arbeit beim Laden).
 */

/** Echtes Analyse-Feld im letzten Panel; Messung: quelle=footer */
export function FooterAnalyse() {
  const [state, setState] = useState<LeadState>({ phase: "idle" });
  return (
    <>
      <div className="c-ende-form">
        <LeadInput onState={setState} big label="Adresse deiner Website" hint="Erste Rückmeldung innerhalb von 48 Stunden." quelle="footer" />
      </div>
      {state.phase !== "idle" && (
        <div className="c-klar c-ende-ergebnis">
          <LeadResult state={state} />
        </div>
      )}
    </>
  );
}

/** Monat und Jahr der «Ausgabe»: beim Bau gesetzt, im Browser automatisch aktuell */
export function AusgabeMonat({ initial }: { initial: string }) {
  const [monat, setMonat] = useState(initial);
  useEffect(() => {
    setMonat(new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(new Date()));
  }, []);
  return <span className="c-heft-monat">{monat}</span>;
}

/** Öffnet die Cookie-Einstellungen nur auf Klick */
export function CookieButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie-Einstellungen
    </button>
  );
}

/**
 * Bewegung: letztes Panel schiebt sich ins Bild, Preis-Sticker klebt sich drauf.
 * Nur mit JS und ohne reduzierte Bewegung; sonst steht alles sofort da.
 */
export function FooterMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const ziele = document.querySelectorAll<HTMLElement>("footer.c-rueck [data-auftritt]");
    ziele.forEach((el) => el.classList.add("is-warten"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-da");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 }
    );
    ziele.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
