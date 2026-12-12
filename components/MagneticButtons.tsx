"use client";

import { useEffect } from "react";

/** Primärbuttons mit data-magnetic ziehen leicht zur Maus (nur feine Zeiger, ohne reduzierte Bewegung) */
export default function MagneticButtons() {
  useEffect(() => {
    const ok = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return;
    const MAX = 6;
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-magnetic]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2 * MAX;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2 * MAX;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };
    const leave = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest?.<HTMLElement>("[data-magnetic]");
      if (el && !el.contains(e.relatedTarget as Node)) el.style.transform = "";
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
    };
  }, []);
  return null;
}
