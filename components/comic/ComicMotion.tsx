"use client";

import { useEffect } from "react";

/**
 * Bewegung der Comic-Variante: Panels schieben sich nacheinander ins Bild,
 * Rasterpunkte laufen ein, Sprechblasen ploppen auf. Ohne JS oder bei
 * reduzierter Bewegung ist alles sofort sichtbar (siehe CSS .c-anim).
 */
export default function ComicMotion() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("stil-comic")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    html.classList.add("c-anim");
    const els = document.querySelectorAll<HTMLElement>(".c-panel, .stil-comic main > section .grid-panel");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("c-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    // neu hinzukommende Panels (z. B. Ergebnis der Analyse)
    const mo = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>(".c-panel:not(.c-in), .stil-comic main > section .grid-panel:not(.c-in)").forEach((el) => io.observe(el));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
