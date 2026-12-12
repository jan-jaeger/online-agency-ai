"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface Item {
  id: string;
  label: string;
}

/**
 * Linke Leiste (Desktop ab 1280 px): Abschnittsnavigation mit Nummern auf
 * der Messlinie. Die Linie füllt sich beim Scrollen bis zum aktuellen
 * Abschnitt. Abschnitte melden sich über das Attribut data-nav="Name" an.
 */
export default function SectionRail() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]")).filter((el) => el.id);
    setItems(els.map((el) => ({ id: el.id, label: el.dataset.nav ?? el.id })));
    if (els.length === 0) return;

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
      setActive(idx);
      const steps = Math.max(els.length - 1, 1);
      const progress = Math.min(1, (idx + (idx < els.length - 1 ? within : 1)) / steps);
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="Abschnitte dieser Seite" className="relative mt-10 flex flex-1 flex-col items-center">
      <ol className="relative flex h-full max-h-[560px] flex-col items-center justify-between py-1">
        {/* Messlinie: Grundlinie + Füllung */}
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line" />
        <span
          ref={fillRef}
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-signal transition-transform duration-300 ease-out"
          style={{ transform: "scaleY(0)" }}
        />
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative flex h-9 w-12 items-center justify-center bg-ink-950 font-mono text-[0.8125rem] transition-colors ${
                  isActive ? "text-signal" : i < active ? "text-fg-muted" : "text-fg-subtle hover:text-fg"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
                <span className="sr-only"> {item.label}</span>
                {/* Bezeichnung beim Überfahren */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-sm bg-ink-800 px-2.5 py-1 font-sans text-[0.875rem] text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
