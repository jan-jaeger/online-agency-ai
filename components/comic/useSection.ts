"use client";

import { useEffect, useRef, useState } from "react";

export interface NavItem {
  id: string;
  label: string;
}

export interface SectionState {
  items: NavItem[];
  /** Index des aktuellen Abschnitts in items */
  index: number;
  /** Schlüssel für den Sidekick: Abschnitt, einzelne Leistung oder «ergebnis» */
  key: string;
}

/**
 * Verfolgt beim Scrollen den aktuellen Abschnitt (Abschnitte mit data-nav und id).
 * Gemeinsam genutzt von Kapitelregister, Sidekick, Handy-Leiste und Kopf-Navigation.
 * onProgress bekommt den Lesefortschritt 0–1 (für die Tusche-Füllung), ohne neu zu rendern.
 */
export function useSection(onProgress?: (p: number) => void): SectionState {
  const [state, setState] = useState<SectionState>({ items: [], index: 0, key: "start" });
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    let els: HTMLElement[] = [];
    const collect = () => {
      els = Array.from(document.querySelectorAll<HTMLElement>("main [data-nav][id]")).filter((el) => el.offsetParent !== null || el.getClientRects().length);
      return els.map((el) => ({ id: el.id, label: el.dataset.nav ?? el.id }));
    };
    let items = collect();
    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = window.innerHeight * 0.4;
      let idx = 0;
      let within = 0;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe) {
          idx = i;
          within = Math.min(1, Math.max(0, (probe - r.top) / Math.max(r.height, 1)));
        }
      });
      let key = els[idx]?.dataset.sidekick ?? els[idx]?.id ?? "start";
      // Einzelne Leistung
      if (key === "leistungen") {
        document.querySelectorAll<HTMLElement>("[id^='leistung-']").forEach((li) => {
          const r = li.getBoundingClientRect();
          if (r.top <= probe && r.bottom > probe) key = li.id;
        });
      }
      // Ergebnis der Live-Analyse im Blick
      const erg = document.getElementById("ergebnis");
      if (erg) {
        const r = erg.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.3) key = "ergebnis";
      }
      const steps = Math.max(els.length - 1, 1);
      cb.current?.(Math.min(1, (idx + (idx < els.length - 1 ? within : 1)) / steps));
      setState((s) => (s.index === idx && s.key === key && s.items === items ? s : { items, index: idx, key }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Abschnitte können nach dem Laden wechseln (Comic-Variante, Ergebnis-Panel)
    // gebündelt: Visuals und Analyse ändern das DOM oft, neu gezählt wird höchstens alle 300 ms
    let wait = 0;
    const mo = new MutationObserver(() => {
      if (wait) return;
      wait = window.setTimeout(() => {
        wait = 0;
        const next = collect();
        if (next.map((n) => n.id).join() !== items.map((n) => n.id).join()) items = next;
        onScroll();
      }, 300);
    });
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    // erst nach dem Laden messen, damit der Seitenaufbau nicht gebremst wird
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(update);
    else window.setTimeout(update, 1);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mo.disconnect();
      if (wait) window.clearTimeout(wait);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
