"use client";

import { useEffect, useRef } from "react";

/**
 * Comic-Knall beim Klick: kleiner Stern mit «Pow», ca. 300 ms, dann weg.
 * Der Mauszeiger selbst ist reines CSS (app/cursor.css) und folgt ohne Verzögerung.
 * Nur mit Maus (pointer: fine), nur im Comic-Stil, nicht bei «Bewegung reduzieren»,
 * nicht bei ?cursor=aus. Ein einziges Element, keine Schleife, kein Schweif.
 */
export default function ComicCursor() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const d = document.documentElement;
    if (!d.classList.contains("cur-an") || !d.classList.contains("stil-comic")) return;
    const fein = window.matchMedia("(pointer: fine)");
    const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onDown = (e: PointerEvent) => {
      const el = ref.current;
      if (!el || e.pointerType !== "mouse" || e.button !== 0 || !fein.matches || ruhig.matches) return;
      // Position über die eigene Eigenschaft «translate», Animation ohne erzwungenes Neuberechnen der Seite
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [
          { opacity: 1, scale: 0.4 },
          { opacity: 1, scale: 1.08, offset: 0.45 },
          { opacity: 0, scale: 1.15 },
        ],
        { duration: 300, easing: "ease-out" },
      );
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);
  return (
    <span ref={ref} aria-hidden="true" className="c-pow">
      <svg viewBox="0 0 52 52" width="52" height="52">
        <polygon
          points="26,1 30.5,14 43,7 37.5,19.5 51,22 39.5,29.5 47,41 34,37 31,51 25,39 17,49 16.5,36 4,40 11.5,29 1,22 14,19 9,7 21,13.5"
          fill="rgb(var(--accent))"
          stroke="#111"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <text x="26" y="30.5" textAnchor="middle" fontFamily="var(--font-geist), Arial, sans-serif" fontWeight="900" fontSize="12" fill="#111">
          Pow
        </text>
      </svg>
    </span>
  );
}
