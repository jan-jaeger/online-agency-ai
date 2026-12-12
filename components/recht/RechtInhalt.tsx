"use client";

import { useEffect, useState } from "react";

export interface RechtAbschnitt {
  id: string;
  nr: string;
  titel: string;
}

/**
 * Inhaltsverzeichnis der Datenschutzerklärung: am Computer links, läuft beim Scrollen mit und
 * markiert den aktuellen Abschnitt; auf dem Handy als aufklappbare Liste oben.
 */
export default function RechtInhalt({ abschnitte }: { abschnitte: RechtAbschnitt[] }) {
  const [aktiv, setAktiv] = useState(abschnitte[0]?.id);

  useEffect(() => {
    const els = abschnitte.map((a) => document.getElementById(a.id)).filter(Boolean) as HTMLElement[];
    const pruefe = () => {
      const linie = window.innerHeight * 0.3;
      let cur = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top <= linie) cur = el.id;
      setAktiv(cur);
    };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        pruefe();
      });
    };
    pruefe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [abschnitte]);

  const liste = (onPick?: () => void) => (
    <ol className="recht-toc-liste">
      {abschnitte.map((a) => (
        <li key={a.id}>
          <a href={`#${a.id}`} aria-current={aktiv === a.id ? "location" : undefined} onClick={onPick}>
            <span className="recht-toc-nr" aria-hidden="true">
              {a.nr}
            </span>
            <span>{a.titel}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="recht-toc-mobil lg:hidden">
        <summary>Inhalt</summary>
        {liste()}
      </details>
      <nav aria-label="Inhalt" className="recht-toc hidden lg:block">
        <p className="recht-toc-titel">Inhalt</p>
        {liste()}
      </nav>
    </>
  );
}
