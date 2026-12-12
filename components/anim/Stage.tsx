"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { reducedMotion, useInViewOnce } from "@/lib/motion";

/**
 * Bühne für eine eigene Animation: startet einmal (beim Erscheinen oder
 * gesteuert über `play`), läuft sauber durch und bleibt im Endzustand stehen.
 * Ohne JavaScript und bei reduzierter Bewegung ist sofort der Endzustand zu sehen.
 */
const PlayCtx = createContext(false);

export function Stage({
  play,
  label,
  className = "",
  children,
}: {
  /** gesteuert von außen; ohne Angabe startet die Animation beim Erscheinen */
  play?: boolean;
  /** Beschreibung für Screenreader */
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(ref, 0.4, play === undefined);
  const [on, setOn] = useState(false);
  const want = play ?? seen;
  useEffect(() => {
    if (want) setOn(true);
  }, [want]);

  return (
    <PlayCtx.Provider value={on}>
      <div ref={ref} role="img" aria-label={label} className={`stage ${on ? "is-play" : ""} ${className}`}>
        {children}
      </div>
    </PlayCtx.Provider>
  );
}

const fmt = (v: number, decimals: number) =>
  v.toLocaleString("de-DE", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Zahl, die beim Start der Bühne hochzählt (nur echte Werte oder als «Beispiel» gekennzeichnet) */
export function Count({
  to,
  from = 0,
  delay = 0,
  dur = 1.2,
  decimals = 0,
}: {
  to: number;
  from?: number;
  delay?: number;
  dur?: number;
  decimals?: number;
}) {
  const play = useContext(PlayCtx);
  const [v, setV] = useState(to);

  useEffect(() => {
    if (!reducedMotion()) setV(from);
  }, [from]);

  useEffect(() => {
    if (!play) return;
    if (reducedMotion()) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const tick = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / (dur * 1000)));
      setV(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play, to, from, delay, dur]);

  return <>{fmt(v, decimals)}</>;
}

/** Kleines Etikett «Beispiel» – kennzeichnet Werte, die nur der Anschauung dienen */
export function ExampleTag({ className = "" }: { className?: string }) {
  return (
    <span className={`rounded-sm border border-line-strong px-1.5 py-0.5 font-mono text-[0.6875rem] leading-none text-fg-subtle ${className}`}>
      Beispiel
    </span>
  );
}
