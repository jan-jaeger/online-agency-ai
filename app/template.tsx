"use client";

import { useEffect, useRef } from "react";

/**
 * Weiche Einblendung beim Wechsel zwischen Startseite und Unterseiten.
 * Beim allerersten Laden ohne Animation (schneller erster Bildaufbau).
 */
let navigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (navigated && el) {
      el.classList.add("page-enter");
      // Danach wieder entfernen: eine stehengebliebene Transformation würde fixierte Abschnitte stören
      const done = () => el.classList.remove("page-enter");
      el.addEventListener("animationend", done, { once: true });
    }
    const t = window.setTimeout(() => {
      navigated = true;
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  return <div ref={ref}>{children}</div>;
}
