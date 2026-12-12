"use client";

import { useEffect, useState } from "react";
import { LeadInput, LeadResult, type LeadState } from "@/components/lead/LeadAnalyzer";
import { setLeadKontext } from "@/lib/leadSource";
import type { FunnelGoal } from "@/lib/types";

export interface SubKontext {
  /** Leistung der Seite, z. B. «SEO & GEO» (geht als Quelle mit jeder Anfrage mit) */
  leistung: string | null;
  /** Stadt der Standortseite */
  stadt: string | null;
  /** Passendes Ziel im Anfrage-Funnel (vorausgewählt, wenn der Funnel ohne Ziel geöffnet wird) */
  ziel?: FunnelGoal;
}

const LEER: SubKontext = { leistung: null, stadt: null };

/** Setzt nur den Kontext (Seiten ohne Analyse-Feld im Kopfbereich) */
export function KontextSetzen({ kontext }: { kontext: SubKontext }) {
  useEffect(() => {
    setLeadKontext(kontext);
    return () => setLeadKontext(LEER);
  }, [kontext]);
  return null;
}

/**
 * Kopfbereich der Unterseiten: das echte Analyse-Feld statt nur eines Buttons.
 * Der Button behält den bisherigen Text der Seite («Kostenlose Analyse für …»).
 * Quelle: Seite (automatisch), Leistung und Stadt (Kontext).
 */
export default function SubHeroLead({
  button,
  kontext,
  text,
  danach,
  visual,
}: {
  button: string;
  kontext: SubKontext;
  /** Label, Überschrift, Einleitung (vom Server gerendert) */
  text: React.ReactNode;
  /** zweiter Link und Zusagen unter dem Feld */
  danach: React.ReactNode;
  /** Visual im Comic-Panel */
  visual: React.ReactNode;
}) {
  const [state, setState] = useState<LeadState>({ phase: "idle" });
  useEffect(() => {
    setLeadKontext(kontext);
    return () => setLeadKontext(LEER);
  }, [kontext]);
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          {text}
          <div className="ca-kopf-feld mt-9">
            <LeadInput onState={setState} big button={button} hint="" quelle="unterseite-kopf" />
          </div>
          {danach}
        </div>
        <div className="min-w-0 lg:col-span-5">{visual}</div>
      </div>
      {state.phase !== "idle" && (
        <div id="ergebnis" className="mt-14 scroll-mt-6 border-t border-line pt-12">
          <LeadResult state={state} />
        </div>
      )}
    </>
  );
}
