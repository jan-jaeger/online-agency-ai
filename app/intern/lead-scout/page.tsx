import type { Metadata } from "next";
import LeadScoutTool from "@/components/LeadScoutTool";

// Bewusst NICHT indexierbar und nirgends verlinkt — reines internes Tool.
export const metadata: Metadata = {
  title: "Lead Scout (intern)",
  robots: { index: false, follow: false },
};

export default function LeadScoutPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-signal-500">
          Internes Tool
        </p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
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
