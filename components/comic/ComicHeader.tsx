"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import MenuOverlay from "@/components/MenuOverlay";
import FunnelLink from "@/components/ui/FunnelLink";
import { RoleGroup } from "@/components/ui/RoleAvatar";
import { ComicLogo } from "./Logos";
import { useSection } from "./useSection";
import { istOnline } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

/** Sichtbare Navigation (Desktop). Ziele auf der Startseite, dazu die Leistungsseite Grafik & Design. */
const NAV: { label: string; id: string; href?: string }[] = [
  { label: "Leistungen", id: "leistungen" },
  { label: "Grafik & Design", id: "grafikdesign", href: "/grafikdesign" },
  { label: "So arbeiten wir", id: "ablauf" },
  { label: "Analyse", id: "analyse" },
  { label: "Das Netzwerk", id: "team" },
  { label: "FAQ", id: "fragen" },
];

/**
 * Kopf (Standard): oberes Panel mit kräftiger Linie und versetztem Rasterschatten
 * (Schatten nur unterhalb, nie hinter Text). Wird beim Scrollen schmaler.
 * Status: Rollen-Avatare, «Team online» nur in den Zeiten aus lib/site.ts.
 */
export default function ComicHeader() {
  const [open, setOpen] = useState(false);
  const [schmal, setSchmal] = useState(false);
  const [online, setOnline] = useState(false);
  const [aufStart, setAufStart] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { key, items, index } = useSection();
  const aktiv = items[index]?.id ?? key;

  useEffect(() => {
    setAufStart(window.location.pathname === "/");
    const check = () => setOnline(istOnline());
    check();
    const t = window.setInterval(check, 60_000);
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setSchmal(window.scrollY > 40);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearInterval(t);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Auf der Startseite nur den Anker setzen, damit ?stil= erhalten bleibt
  const ziel = (id: string) => (aufStart ? `#${id}` : `/#${id}`);

  return (
    <header className={`c-head c-welt${schmal ? " is-schmal" : ""}`}>
      <div className="c-head-in">
        <Link href="/" className="c-logo" aria-label="online-Agency.ai – zur Startseite">
          <ComicLogo />
        </Link>

        <nav aria-label="Hauptnavigation" className="c-nav">
          <ul>
            {NAV.map((n) => (
              <li key={n.id} className={n.href ? "c-nav-seite" : undefined}>
                <a href={n.href ?? ziel(n.id)} className={aktiv === n.id ? "is-aktiv" : undefined} aria-current={aktiv === n.id ? "location" : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="c-head-right">
          <FunnelLink className="c-status" prefill={{ source: "sidekick" }}>
            <RoleGroup size={26} className="c-status-av" />
            <span className="c-status-text">
              {online && <span aria-hidden="true" className="c-status-dot" />}
              {online && (
                <span className="c-status-on">
                  Team online<span aria-hidden="true">&nbsp;·&nbsp;</span>
                </span>
              )}
              <span className="c-status-lang">Antwort in 48 h</span>
              <span className="c-status-kurz" aria-hidden="true">Antwort 48 h</span>
              <span className="sr-only">, Anfrage öffnen</span>
            </span>
          </FunnelLink>
          <FunnelLink className={`${btnPrimary} c-head-cta min-h-11 px-5 py-2 text-[0.9375rem]`}>Kostenlose Analyse</FunnelLink>
          <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} className="c-menu-btn">
            <span className="sr-only">Menü öffnen</span>
            <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
              <span className="h-[3px] w-6 bg-current" />
              <span className="h-[3px] w-6 bg-current" />
              <span className="h-[3px] w-4 bg-current" />
            </span>
          </button>
        </div>
      </div>
      <MenuOverlay open={open} onClose={close} />
    </header>
  );
}
