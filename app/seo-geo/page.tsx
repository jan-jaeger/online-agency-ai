import type { Metadata } from "next";
import Hero from "@/components/Hero";
import LiveAnalyzerSection from "@/components/LiveAnalyzerSection";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import FunnelSection from "@/components/FunnelSection";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "SEO & GEO Analyse",
  description:
    "Kostenlose KI-Analyse für Sichtbarkeit bei Google und KI-Suchsystemen wie ChatGPT. In wenigen Sekunden zum Ergebnis, Umsetzung durch deinen persönlichen Ansprechpartner.",
  alternates: { canonical: "/seo-geo" },
};

export default function SeoGeoLandingPage() {
  return (
    <main className="ca-seite relative">
      {/* Bisherige strukturierte Daten – auf Unterseiten unverändert */}
      <JsonLd />
      <Hero
        badgeText="Kostenlose SEO & GEO-Analyse in wenigen Sekunden"
        heading={
          <>
            Sichtbar bei Google.{" "}
            <span className="text-signal-500 text-glow">Und bei ChatGPT.</span>
          </>
        }
        subtext={
          <>
            Klassische SEO reicht nicht mehr — immer mehr Suchen laufen über
            KI-Systeme wie ChatGPT oder Perplexity.{" "}
            <span className="text-white/85">online-Agency.ai</span> analysiert
            deine Sichtbarkeit in beiden Welten sofort per KI und setzt die
            Optimierung anschließend persönlich für dich um.
          </>
        }
        primaryCta={{ label: "Kostenlose SEO & GEO-Analyse", href: "#analyse" }}
        secondaryCta={{ label: "Wie es funktioniert", href: "#system" }}
        trustBadges={["100% Kostenlos", "Ohne Anmeldung", "Rückmeldung in 48h"]}
        showMarquee={false}
        visual="geo"
        kontext={{ leistung: "SEO & GEO", stadt: null, ziel: "seo-geo" }}
        sidekick="leistung-geo"
      />
      <LiveAnalyzerSection />
      <ComparisonMatrix />
      <FunnelSection />
      <FAQ />
    </main>
  );
}
