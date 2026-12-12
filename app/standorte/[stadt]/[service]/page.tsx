import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import LiveAnalyzerSection from "@/components/LiveAnalyzerSection";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import FunnelSection from "@/components/FunnelSection";
import FAQ from "@/components/FAQ";
import LocalServiceJsonLd from "@/components/LocalServiceJsonLd";
import { LOCATIONS, getLocationBySlug } from "@/lib/locations";
import { SERVICES, getServiceBySlug } from "@/lib/services";
import { applySeoOverride } from "@/lib/seoOverrides";
import JsonLd from "@/components/JsonLd";
import type { HeroVisualName } from "@/components/Hero";
import type { FunnelGoal } from "@/lib/types";

/** Visual, Funnel-Ziel und Sidekick je Leistung (Zuordnung wie auf der Startseite) */
const JE_LEISTUNG: Record<string, { visual: HeroVisualName; ziel: FunnelGoal; sidekick: string }> = {
  seo: { visual: "seo", ziel: "seo-geo", sidekick: "leistung-seo" },
  sea: { visual: "sea", ziel: "sea-performance", sidekick: "leistung-sea" },
  "meta-ads": { visual: "meta", ziel: "sea-performance", sidekick: "leistung-meta" },
  webdesign: { visual: "web", ziel: "webdesign-highspeed", sidekick: "leistung-web" },
  "e-commerce": { visual: "shop", ziel: "ecommerce-shopsysteme", sidekick: "leistung-shop" },
};

interface PageParams {
  stadt: string;
  service: string;
}

// Erzeugt zur Build-Zeit eine statische Seite für jede Stadt×Service-Kombination
export function generateStaticParams(): PageParams[] {
  return LOCATIONS.flatMap((location) =>
    SERVICES.map((service) => ({
      stadt: location.slug,
      service: service.slug,
    }))
  );
}

export function generateMetadata({
  params,
}: {
  params: PageParams;
}): Metadata {
  const location = getLocationBySlug(params.stadt);
  const service = getServiceBySlug(params.service);

  if (!location || !service) {
    return {};
  }

  const canonicalPath = `/standorte/${location.slug}/${service.slug}`;

  const seo = applySeoOverride(canonicalPath, {
    title: `${service.titleName} Agentur ${location.name}`,
    description: service.description(location.name),
    keywords: service.keywords(location.name),
  });

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${seo.title} | online-Agency.ai`,
      description: seo.description,
      url: canonicalPath,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${seo.title} | online-Agency.ai`,
      description: seo.description,
    },
  };
}

export default function StandortServicePage({
  params,
}: {
  params: PageParams;
}) {
  const location = getLocationBySlug(params.stadt);
  const service = getServiceBySlug(params.service);

  if (!location || !service) {
    notFound();
  }

  return (
    <main className="ca-seite relative">
      {/* Bisherige strukturierte Daten – auf Unterseiten unverändert */}
      <JsonLd />
      <LocalServiceJsonLd
        serviceName={service.name}
        serviceSlug={service.slug}
        cityName={location.name}
        region={location.region}
        path={`/standorte/${location.slug}/${service.slug}`}
      />

      <Hero
        badgeText={service.badgeText}
        heading={
          <>
            {service.shortName} in{" "}
            <span className="text-signal-500 text-glow">{location.name}</span>
          </>
        }
        subtext={
          <>
            {service.description(location.name)}{" "}
            <span className="text-white/85">
              Unser Team arbeitet komplett standortunabhängig — für
              Unternehmen in {location.name} und weltweit.
            </span>
            {location.localContext && (
              <span className="mt-3 block text-white/50">
                {location.localContext}
              </span>
            )}
          </>
        }
        primaryCta={{
          label: `Kostenlose Analyse für ${location.name}`,
          href: "#analyse",
        }}
        secondaryCta={{ label: "Wie es funktioniert", href: "#system" }}
        trustBadges={["100% Kostenlos", "Ohne Anmeldung", "Rückmeldung in 48h"]}
        showMarquee={false}
        visual={JE_LEISTUNG[service.slug]?.visual ?? "seo"}
        kontext={{ leistung: service.name, stadt: location.name, ziel: JE_LEISTUNG[service.slug]?.ziel }}
        sidekick={JE_LEISTUNG[service.slug]?.sidekick}
      />

      <LiveAnalyzerSection />
      <ComparisonMatrix />
      <FunnelSection />
      <FAQ />
    </main>
  );
}
