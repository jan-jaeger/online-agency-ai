"use client";

import { openFunnel, type FunnelPrefill } from "@/lib/funnelBus";

/**
 * Öffnet den Anfrage-Funnel als Overlay. Ohne JavaScript funktioniert der
 * Link als normaler Anker zum Anfrage-Abschnitt der Startseite.
 */
export default function FunnelLink({
  prefill = {},
  className,
  children,
  magnetic = false,
}: {
  prefill?: FunnelPrefill;
  className?: string;
  children: React.ReactNode;
  magnetic?: boolean;
}) {
  return (
    <a
      href="/#analyse"
      className={className}
      data-magnetic={magnetic || undefined}
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        openFunnel(prefill);
      }}
    >
      {children}
    </a>
  );
}
