"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import FunnelLink from "@/components/ui/FunnelLink";
import RoleAvatar, { RoleGroup } from "@/components/ui/RoleAvatar";
import { ComicMark } from "./Logos";
import { useSection } from "./useSection";
import { sidekickKlick } from "./sidekickAction";
import { SIDEKICK, SIDEKICK_ROLLE, SIDEKICK_STANDARD } from "@/lib/sidekick";
import { SITE } from "@/lib/site";

/**
 * Desktop ab 1100 px.
 * Links «Kapitelregister»: Rücken eines Comicbuchs mit kleinen Kapitel-Panels.
 * Aktuelles Kapitel gelb, gelesene mit Rasterpunkten (Nummer auf weißem Feld),
 * kommende leer; die Tusche-Linie füllt sich mit dem Lesefortschritt.
 * Rechts «Sidekick»: Rolle bzw. Team des aktuellen Abschnitts mit Sprechblase.
 */
export default function ComicRails() {
  const inkRef = useRef<HTMLSpanElement>(null);
  const { items, index, key } = useSection((p) => {
    if (inkRef.current) inkRef.current.style.transform = `scaleY(${p})`;
  });
  return (
    <>
      <aside className="c-reg c-welt" aria-label="Kapitel dieser Seite">
        <Link href="/" className="c-reg-logo" aria-label="online-Agency.ai – zur Startseite">
          <ComicMark size={38} />
        </Link>
        {/* Register erst ab zwei Kapiteln (kurze Unterseiten wie Impressum brauchen keins) */}
        {items.length > 1 && (
          <nav aria-label="Kapitel" className="c-reg-nav">
            <span aria-hidden="true" className="c-reg-spine" />
            <span aria-hidden="true" ref={inkRef} className="c-reg-ink" />
            <ol>
              {items.map((it, i) => {
                const zustand = i === index ? "aktuell" : i < index ? "gelesen" : "offen";
                return (
                  <li key={it.id}>
                    <a href={`#${it.id}`} className="c-reg-tile" data-zustand={zustand} aria-current={i === index ? "location" : undefined}>
                      <span className="c-reg-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="sr-only"> {it.label}</span>
                      <span aria-hidden="true" className="c-reg-label">{it.label}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
      </aside>
      <Sidekick abschnitt={key} />
    </>
  );
}

const SPEICHER = "oa-sidekick";

function Sidekick({ abschnitt }: { abschnitt: string }) {
  const eintrag = SIDEKICK[abschnitt] ?? SIDEKICK_STANDARD;
  const [zu, setZu] = useState(false);
  // Sprechblase erst nach kurzer Ruhe wechseln: nicht bei jedem Pixel Scrollen
  const [shown, setShown] = useState({ key: abschnitt, e: eintrag, n: 0 });

  useEffect(() => {
    setZu(document.documentElement.classList.contains("sk-zu"));
  }, []);

  useEffect(() => {
    if (abschnitt === shown.key) return;
    const t = window.setTimeout(() => setShown((s) => ({ key: abschnitt, e: SIDEKICK[abschnitt] ?? SIDEKICK_STANDARD, n: s.n + 1 })), 350);
    return () => window.clearTimeout(t);
  }, [abschnitt, shown.key]);

  const toggle = () => {
    const next = !zu;
    setZu(next);
    document.documentElement.classList.toggle("sk-zu", next);
    try {
      localStorage.setItem(SPEICHER, next ? "zu" : "auf");
    } catch {}
    sidekickKlick(null, shown.key, next ? "einklappen" : "ausklappen");
  };

  const rolle = shown.e.role === "team" ? null : { id: shown.e.role, name: SIDEKICK_ROLLE[shown.e.role] };

  return (
    <aside className="c-side c-welt" aria-label="Kontakt zum Team">
      <button type="button" className="c-side-toggle" onClick={toggle} aria-expanded={!zu} aria-controls="c-side-body">
        <span aria-hidden="true">{zu ? "‹" : "›"}</span>
        <span className="sr-only">{zu ? "Sidekick ausklappen" : "Sidekick einklappen"}</span>
      </button>

      <div id="c-side-body" className="c-side-body">
        {!zu && (
          <button
            key={shown.n}
            type="button"
            className={`c-bubble c-side-bubble${shown.n ? " c-pop" : ""}`}
            onClick={() => sidekickKlick(shown.e.aktion, shown.key, "sprechblase")}
          >
            <span className="c-namensschild">{rolle ? rolle.name : "Team"}</span>
            <span className="c-side-text">{shown.e.text}</span>
          </button>
        )}
        <div className="c-side-figur">
          {rolle ? <RoleAvatar role={rolle.id} size={zu ? 46 : 84} /> : <RoleGroup size={zu ? 30 : 44} roles={zu ? ["seo", "grafik"] : undefined} />}
        </div>
      </div>

      <div className="c-side-foot">
        <a
          href={`mailto:${SITE.email}`}
          className="c-side-mail"
          onClick={() => sidekickKlick(null, shown.key, "email")}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none">
            <rect x="2.5" y="4.5" width="15" height="11" stroke="currentColor" strokeWidth="2" />
            <path d="M3 5l7 6 7-6" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="sr-only">E-Mail an das Team: {SITE.email}</span>
        </a>
        <span onClickCapture={() => sidekickKlick(null, shown.key, "kostenlose_analyse")} className="contents">
          <FunnelLink className="c-sticker" prefill={{ source: "sidekick" }}>
            Kostenlose Analyse
          </FunnelLink>
        </span>
      </div>
    </aside>
  );
}

/** Handy und Tablet (unter 1100 px): Leiste unten mit Sidekick-Sprechblase in Kurzform */
export function ComicMobileBar() {
  const { key } = useSection();
  const eintrag = SIDEKICK[key] ?? SIDEKICK_STANDARD;
  const rolle = eintrag.role === "team" ? null : { id: eintrag.role, name: SIDEKICK_ROLLE[eintrag.role] };
  return (
    <div className="c-mbar c-welt">
      <button type="button" className="c-mbar-who" onClick={() => sidekickKlick(eintrag.aktion, key, "handy_sprechblase")}>
        {rolle ? <RoleAvatar role={rolle.id} size={38} badge={false} /> : <RoleGroup size={28} roles={["seo", "grafik"]} />}
        <span className="c-mbar-text">
          <span key={key} className="c-mbar-blase-rahmen c-pop">
            <span className="c-namensschild">{rolle ? rolle.name : "Team"}</span>
            <span className="c-mbar-blase">{eintrag.kurz}</span>
          </span>
        </span>
      </button>
      <FunnelLink className="c-mbar-cta btn-p" prefill={{ source: "sidekick" }}>
        Kostenlose Analyse
      </FunnelLink>
    </div>
  );
}
