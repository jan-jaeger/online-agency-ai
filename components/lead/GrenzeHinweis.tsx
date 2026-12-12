"use client";

import { openFunnel } from "@/lib/funnelBus";

/**
 * Freundlicher Hinweis, wenn die Bremse pro IP greift (10 pro Stunde, 30 pro Tag, lib/grenze.ts).
 * «schreib uns» öffnet den Anfrage-Funnel.
 */
export default function GrenzeHinweis({ className = "" }: { className?: string }) {
  return (
    <p role="status" className={`text-body text-fg ${className}`}>
      Du hast heute schon viel geprüft –{" "}
      <button
        type="button"
        onClick={() => openFunnel({ source: "analyse" })}
        className="font-semibold text-fg underline decoration-signal decoration-2 underline-offset-4 hover:text-signal"
      >
        schreib uns
      </button>
      , wir schauen es uns an.
    </p>
  );
}
