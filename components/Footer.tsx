"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "System", href: "/#system" },
  { label: "Rechner", href: "/#rechner" },
  { label: "Vergleichstool", href: "/#vergleich" },
  { label: "Kostenlose Analyse", href: "/#analyse" },
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* Großer Kontakt-Aufhänger */}
      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
        <p className="font-mono text-[14px] uppercase tracking-[0.2em] text-signal-500">
          Bereit?
        </p>
        <h2 className="mt-3 max-w-2xl font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Lass uns reden — wir sind{" "}
          <span className="text-signal-500 text-glow">bereit, wenn du es bist.</span>
        </h2>

        <div className="mt-10">
          <a
            href="mailto:kontakt@online-agency.ai"
            data-cursor-hover
            className="group inline-flex items-center gap-2 font-mono text-lg text-white/85 transition-colors hover:text-signal-400 sm:text-xl"
          >
            kontakt@online-agency.ai
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </div>

      {/* Spalten-Navigation */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-3 lg:px-8">
          <div>
            <span className="whitespace-nowrap font-mono text-sm font-bold tracking-tight text-white">
              online<span className="text-signal-500">-Agency</span>
              <span className="text-signal-500/70">.ai</span>
            </span>
            <p className="mt-3 max-w-[26ch] text-[14.5px] leading-relaxed text-white/40">
              Standortunabhängig für Kunden in Deutschland und international.
            </p>
          </div>

          <div>
            <p className="font-mono text-[13px] uppercase tracking-wider text-white/35">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-hover
                    className="text-[15px] text-white/55 transition-colors hover:text-signal-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[13px] uppercase tracking-wider text-white/35">
              Rechtliches
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/impressum"
                  data-cursor-hover
                  className="text-[15px] text-white/55 transition-colors hover:text-signal-400"
                >
                  Impressum
                </a>
              </li>
              <li>
                <a
                  href="/datenschutz"
                  data-cursor-hover
                  className="text-[15px] text-white/55 transition-colors hover:text-signal-400"
                >
                  Datenschutz
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Großer, ausklingender Marken-Schriftzug */}
      <div className="relative overflow-hidden border-t border-white/10">
        <div className="mx-auto max-w-[1600px] px-4">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap bg-gradient-to-b from-white/90 to-white/0 bg-clip-text py-2 text-center font-mono font-bold leading-none text-transparent"
            style={{ fontSize: "clamp(3.5rem, 14vw, 13rem)" }}
          >
            online-Agency.ai
          </p>
        </div>

        {/* Zurück-nach-oben-Button */}
        <button
          type="button"
          onClick={scrollToTop}
          data-cursor-hover
          aria-label="Nach oben scrollen"
          className={`absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-signal-500/40 bg-void-950/80 text-signal-400 shadow-glow-sm backdrop-blur-sm transition-all duration-300 hover:border-signal-500 hover:bg-signal-500/10 sm:bottom-8 sm:right-8 ${
            showTop ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <span aria-hidden="true" className="text-lg">↑</span>
        </button>
      </div>

      {/* Untere Leiste */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 sm:flex-row lg:px-8">
          <p className="font-sans text-[14px] text-white/35">
            © {year} online-Agency.ai — Alle Rechte vorbehalten.
          </p>
          <p className="font-mono text-[13px] text-white/25">
            KI-Speed trifft schlüsselfertige Umsetzung.
          </p>
        </div>
      </div>
    </footer>
  );
}
