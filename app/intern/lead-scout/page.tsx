import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import LeadScoutTool from "@/components/LeadScoutTool";

// Bewusst NICHT indexierbar und nirgends verlinkt — reines internes Tool.
export const metadata: Metadata = {
  title: "Lead Scout (intern)",
  robots: { index: false, follow: false },
};

export default function LeadScoutPage() {
  return (
    <main className="relative min-h-screen pt-16 pb-24">
      {/* Bisherige strukturierte Daten – auf Unterseiten unverändert */}
      <JsonLd />
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <p className="text-small text-fg-muted">
          Internes Tool
        </p>
        <h1 className="mt-3 text-h2 font-semibold text-fg">
          Lead Scout
        </h1>
        <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/55">
          Domain eingeben → automatische Analyse, gefundene Kontakt-E-Mail
          und ein fertiger, auf die Ergebnisse zugeschnittener E-Mail-Entwurf
          zum Kopieren. Nichts wird automatisch versendet.
        </p>

        <LeadScoutTool />
      </div>
    </main>
  );
}
