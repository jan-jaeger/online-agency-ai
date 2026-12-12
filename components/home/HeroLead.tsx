"use client";

import { useState } from "react";
import HeroScan from "./HeroScan";
import { LeadInput, LeadResult, type LeadState } from "@/components/lead/LeadAnalyzer";
import { SITE } from "@/lib/site";

/** Startbereich, zweiter Teil: Eingabe, Drahtgitter-Scan und Sofort-Ergebnis an einer Stelle */
export default function HeroLead() {
  const [state, setState] = useState<LeadState>({ phase: "idle" });
  return (
    <>
      <HeroScan
        state={state}
        input={
          <>
            <LeadInput onState={setState} big label="Prüf deine Website. Live." quelle="start" />
            <p className="mt-3 text-small text-fg-subtle">
              Wir lesen jede Anfrage selbst · erste Rückmeldung {SITE.responseTime}
            </p>
          </>
        }
      />
      {state.phase !== "idle" && (
        <div id="ergebnis" className="mt-14 scroll-mt-6 border-t border-line pt-12">
          <LeadResult state={state} />
        </div>
      )}
    </>
  );
}
