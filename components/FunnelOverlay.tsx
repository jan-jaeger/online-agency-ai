"use client";

import { useCallback, useEffect, useState } from "react";
import Overlay from "./ui/Overlay";
import FunnelForm from "./FunnelForm";
import { RoleGroup } from "./ui/RoleAvatar";
import { onFunnelOpen, type FunnelPrefill } from "@/lib/funnelBus";
import { SITE } from "@/lib/site";
import { startLeadSource } from "@/lib/leadSource";

/** Anfrage-Funnel als Vollbild-Overlay – geöffnet aus jedem «Kostenlose Analyse»-Button oder über #anfrage */
export default function FunnelOverlay() {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<FunnelPrefill>({});
  const [run, setRun] = useState(0);

  // Quelle jeder Anfrage mitschreiben (UTM, Einstiegsseite, zuletzt geklickter Button)
  useEffect(() => startLeadSource(), []);

  useEffect(
    () =>
      onFunnelOpen((data) => {
        setPrefill(data);
        setRun((n) => n + 1);
        setOpen(true);
      }),
    []
  );

  useEffect(() => {
    const check = () => {
      if (location.hash === "#anfrage") {
        setPrefill({});
        setOpen(true);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <Overlay open={open} onClose={close} label="Kostenlose Analyse anfragen" hash="anfrage">
      <div className="c-klar mx-auto grid max-w-content gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <h2 className="text-h2 font-semibold text-fg">Kostenlose Analyse anfragen</h2>
          <p className="mt-4 text-body text-fg-muted">
            Vier kurze Schritte, Kontaktdaten erst am Ende. Erste Rückmeldung {SITE.responseTime}.
          </p>
          <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
            <RoleGroup size={36} />
            <p className="text-small text-fg-muted">
              <span className="block font-medium text-fg">{SITE.team}</span>
              Wir lesen jede Anfrage persönlich
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FunnelForm key={run} variant="home" tone="dark" initial={prefill} />
        </div>
      </div>
    </Overlay>
  );
}
