"use client";

import { useEffect, useRef } from "react";
import { RoleGroup } from "./ui/RoleAvatar";
import FunnelLink from "./ui/FunnelLink";
import { SITE } from "@/lib/site";

/**
 * Feste Leiste unten auf Handy und Tablet (unter 1280 px): das Team mit
 * Rollen-Avataren, Antwortzeit und «Kostenlose Analyse». Oben die Messlinie als
 * Fortschritt durch die Seite.
 */
export default function MobileBar() {
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="std-mbar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink-950 xl:hidden">
      <span aria-hidden="true" className="absolute inset-x-0 -top-px h-0.5 bg-line" />
      <span
        ref={fillRef}
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-0.5 origin-left bg-signal"
        style={{ transform: "scaleX(0)" }}
      />
      <div className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
        <a href="/#team" className="flex min-w-0 items-center gap-3">
          <RoleGroup size={28} roles={["seo", "grafik"]} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[0.9375rem] font-medium text-fg">{SITE.team}</span>
            <span className="block truncate text-[0.8125rem] text-fg-muted">Antwort in 48 Std.</span>
          </span>
        </a>
        <FunnelLink className="inline-flex min-h-11 max-w-[116px] shrink-0 items-center justify-center rounded-sm btn-p bg-signal px-3 py-1 text-center text-[0.875rem] font-semibold leading-tight text-on-signal transition-colors hover:bg-signal-strong sm:max-w-none sm:px-4 sm:text-[0.9375rem]">
          Kostenlose Analyse
        </FunnelLink>
      </div>
    </div>
  );
}
