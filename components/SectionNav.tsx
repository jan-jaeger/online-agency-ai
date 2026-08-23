"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "live-analyse", label: "Live-Analyse" },
  { id: "system", label: "System" },
  { id: "rechner", label: "Rechner" },
  { id: "vergleich", label: "Vergleich" },
  { id: "analyse", label: "Analyse starten" },
  { id: "standorte-karte", label: "Standorte" },
  { id: "ki-demo", label: "KI-Demo" },
  { id: "faq", label: "FAQ" },
];

const SCROLL_OFFSET = 84;

/**
 * Nur für die Startseite gedacht (die einzige Seite mit all diesen
 * Section-IDs). Auf Unterseiten findet die Komponente keine passenden
 * Elemente und rendert dann einfach nichts.
 */
export default function SectionNav() {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [availableSections, setAvailableSections] = useState<
    typeof SECTIONS
  >([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Erst sichtbar, sobald man den Hero-Bereich verlassen hat
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Nur die Sections zeigen, die auf DIESER Seite tatsächlich existieren —
    // z. B. gibt es auf den Standort-Seiten keinen Rechner oder keine
    // Weltkarte. So bleibt die Navigation auf jeder Seite korrekt, ohne
    // dass wir pro Seite eine eigene Liste pflegen müssen.
    const found = SECTIONS.filter((s) => document.getElementById(s.id));
    setAvailableSections(found);

    const elements = found
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    observerRef.current?.disconnect();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    observerRef.current = observer;

    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  };

  if (availableSections.length < 2) return null;

  return (
    <nav
      aria-label="Seitennavigation"
      className={`pointer-events-none fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 lg:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <ul className="pointer-events-auto space-y-4">
        {availableSections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id} className="group relative flex items-center">
              <a
                href={`#${section.id}`}
                onClick={(e) => handleClick(e, section.id)}
                data-cursor-hover
                aria-current={isActive ? "true" : undefined}
                className="flex items-center gap-3"
              >
                <span
                  className={`h-2 w-2 shrink-0 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "border-signal-500 bg-signal-500 shadow-glow-sm"
                      : "border-white/25 bg-transparent group-hover:border-signal-500/60"
                  }`}
                />
                <span
                  className={`whitespace-nowrap font-mono text-[11.5px] transition-all duration-300 ${
                    isActive
                      ? "translate-x-0 text-signal-400 opacity-100"
                      : "-translate-x-1 text-white/40 opacity-0 group-hover:translate-x-0 group-hover:text-white/70 group-hover:opacity-100"
                  }`}
                >
                  {section.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
