import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/locations";
import { applySeoOverride } from "@/lib/seoOverrides";
import JsonLd from "@/components/JsonLd";
import { HeroVisual } from "@/components/Hero";
import SubHeroLead from "@/components/SubHeroLead";

const seo = applySeoOverride("/standorte", {
  title: "Standorte",
  description:
    "online-Agency.ai vor Ort — SEO, Webdesign, SEA und E-Commerce für Unternehmen in deiner Region. Alle Standorte im Überblick.",
  keywords: [
    "Online Marketing Agentur",
    "Webagentur Zollernalbkreis",
    ...LOCATIONS.map((l) => `Agentur ${l.name}`),
  ],
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  alternates: { canonical: "/standorte" },
  openGraph: {
    title: `${seo.title} | online-Agency.ai`,
    description: seo.description,
    url: "/standorte",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${seo.title} | online-Agency.ai`,
    description: seo.description,
  },
};

export default function StandorteOverviewPage() {
  return (
    <main className="ca-seite">
      {/* Bisherige strukturierte Daten – auf Unterseiten unverändert */}
      <JsonLd />
      <div className="mx-auto max-w-content px-5 pb-24 pt-16 sm:px-8 lg:px-12">
        {/* Kopfbereich: Analyse-Feld (Quelle: Seite /standorte) */}
        <SubHeroLead
          button="Kostenlos prüfen"
          kontext={{ leistung: null, stadt: null }}
          text={
            <>
              <div className="border-b border-line pb-6">
                <p className="ca-label text-small text-fg-muted">
                  Standorte
                </p>
                <h1 className="mt-4 text-h2 font-semibold text-fg">
                  Wo wir tätig sind
                </h1>
              </div>

              <p className="mt-8 max-w-2xl leading-relaxed text-fg-muted">
                online-Agency.ai arbeitet komplett standortunabhängig — unser Team
                betreut Unternehmen in ganz Deutschland und international. Wähle
                deinen Standort für zugeschnittene Informationen zu SEO,
                Webdesign, SEA und E-Commerce.
              </p>
            </>
          }
          danach={null}
          visual={<HeroVisual name="topo" />}
        />

        <div className="ca-raster mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((location) => (
            <Link
              key={location.slug}
              href={`/standorte/${location.slug}`}
              className="ca-panel ca-panel-hover group rounded-md border border-line bg-ink-800 p-6 transition-colors hover:border-signal"
            >
              <p className="text-[1.25rem] font-semibold text-fg group-hover:text-signal">
                {location.name}
              </p>
              <p className="mt-1 text-[13px] text-fg-muted">
                {location.region}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-[0.9375rem] font-medium text-signal">
                Zum Standort
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
