"use client";

import { useEffect } from "react";

/**
 * Scroll-Inszenierung der Startseite (GSAP + ScrollTrigger, nur hier und nur
 * auf Desktop ohne reduzierte Bewegung nachgeladen):
 * So arbeiten wir – fixierter Abschnitt, Visual und Schritt wechseln, Messlinie füllt sich.
 * Der Startbereich hat seine eigene Animation (HeroScan). Auf dem Handy und bei
 * reduzierter Bewegung bleibt alles ohne Fixierung sichtbar.
 */
export default function HomeMotion() {
  useEffect(() => {
    const html = document.documentElement;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches || html.classList.contains("stil-comic")) {
      html.classList.remove("motion");
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        html.classList.add("motion");

        const ctx = gsap.context(() => {
          /* 2. So arbeiten wir: fixiert, höchstens drei Bildschirmhöhen, Schritt-Wechsel als Signal an Process */
          const proc = document.querySelector<HTMLElement>("[data-process]");
          if (proc) {
            const n = proc.querySelectorAll("[data-process-step]").length || 5;
            const fill = proc.querySelector<HTMLElement>("[data-process-fill]");
            let current = -1;
            ScrollTrigger.create({
              trigger: proc,
              start: "top top",
              end: "+=300%",
              pin: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                const idx = Math.min(n - 1, Math.floor(self.progress * n * 0.999));
                if (idx !== current) {
                  current = idx;
                  window.dispatchEvent(new CustomEvent("oa:process", { detail: idx }));
                }
                if (fill) fill.style.transform = `scaleY(${self.progress})`;
              },
              onEnter: () => current < 0 && window.dispatchEvent(new CustomEvent("oa:process", { detail: 0 })),
            });
          }

        });

        // Nach dem Laden der Bilder Positionen neu berechnen
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        cleanup = () => {
          window.removeEventListener("load", refresh);
          ctx.revert();
        };
      } catch {
        // Falls GSAP nicht lädt: Endzustand ohne Bewegung zeigen
        html.classList.remove("motion");
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
      html.classList.remove("motion");
    };
  }, []);

  return null;
}
