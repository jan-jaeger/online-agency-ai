"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "oa_exit_intent_shown";
const MIN_TIME_ON_PAGE_MS = 6000;

export default function ExitIntentModal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Nur auf Geräten mit echter Maus aktivieren — auf Touch-Geräten gibt
    // es kein sinnvolles "Cursor verlässt oben Richtung Tab schließen".
    const hasFineMouse = window.matchMedia("(pointer: fine)").matches;
    if (!hasFineMouse) return;

    // Nur einmal pro Browser-Sitzung anzeigen
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const pageLoadTime = Date.now();
    let triggered = false;

    const handleMouseOut = (e: MouseEvent) => {
      if (triggered) return;

      // relatedTarget (bzw. das ältere toElement als Fallback) ist nur dann
      // null, wenn die Maus das Browser-Fenster wirklich komplett verlassen
      // hat — nicht bloß zu einem anderen Element auf der Seite gewechselt
      // ist. Das ist deutlich zuverlässiger browserübergreifend als
      // "mouseleave" direkt auf document.
      const relatedTarget = e.relatedTarget ?? (e as unknown as { toElement?: Element | null }).toElement;
      if (relatedTarget !== null && relatedTarget !== undefined) return;

      if (e.clientY > 10) return; // nur wenn Richtung oberer Rand verlassen
      if (Date.now() - pageLoadTime < MIN_TIME_ON_PAGE_MS) return; // zu früh, kein echtes "will gehen"

      triggered = true;
      sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(true);
    };

    document.addEventListener("mouseout", handleMouseOut);
    return () => document.removeEventListener("mouseout", handleMouseOut);
  }, []);

  const close = () => setVisible(false);

  const handleCtaClick = () => {
    setVisible(false);
    const el = document.getElementById("live-analyse");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-intent-heading"
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={close}
        className="absolute inset-0 bg-void-950/85 backdrop-blur-sm"
      />

      {/* Card */}
      <div
        data-cursor-hover
        className="relative w-full max-w-md rounded-2xl border border-signal-500/30 bg-void-900 p-7 shadow-glow"
      >
        <button
          type="button"
          onClick={close}
          data-cursor-hover
          aria-label="Schließen"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-white/5 hover:text-white"
        >
          ✕
        </button>

        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-500 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signal-500" />
        </span>

        <h3
          id="exit-intent-heading"
          className="mt-4 font-mono text-xl font-bold text-white"
        >
          Warte kurz —
          <span className="text-signal-500"> 30 Sekunden</span>, bevor du
          gehst.
        </h3>

        <p className="mt-3 text-[14px] leading-relaxed text-white/60">
          Gib deine URL ein und du weißt sofort, wo deine Website technisch
          steht — echte Server-Analyse, kein Fake. Kostenlos, unverbindlich.
        </p>

        <button
          type="button"
          onClick={handleCtaClick}
          data-cursor-hover
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-signal-500 px-6 py-3.5 font-mono text-sm font-bold text-void-950 shadow-glow-sm transition-all hover:-translate-y-0.5"
        >
          Jetzt kostenlos analysieren
          <span aria-hidden="true">→</span>
        </button>

        <button
          type="button"
          onClick={close}
          data-cursor-hover
          className="mt-3 w-full text-center font-mono text-[12px] text-white/35 transition-colors hover:text-white/60"
        >
          Nein danke, ich schau mich nur um
        </button>
      </div>
    </div>
  );
}
