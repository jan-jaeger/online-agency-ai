import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCATIONS, getLocationBySlug } from "@/lib/locations";
import { SERVICES } from "@/lib/services";
import { applySeoOverride } from "@/lib/seoOverrides";
import JsonLd from "@/components/JsonLd";
import { HeroVisual } from "@/components/Hero";
import SubHeroLead from "@/components/SubHeroLead";

interface PageParams {
  stadt: string;
}

export function generateStaticParams(): PageParams[] {
  return LOCATIONS.map((location) => ({ stadt: location.slug }));
}

export function generateMetadata({
  params,
}: {
  params: PageParams;
}): Metadata {
  const location = getLocationBySlug(params.stadt);
  if (!location) return {};

  const canonicalPath = `/standorte/${location.slug}`;

  const seo = applySeoOverride(canonicalPath, {
    title: `Standort ${location.name}`,
    description:
      location.localContext ??
      `online-Agency.ai in ${location.name} — KI-Analyse in wenigen Sekunden, schlüsselfertige Umsetzung durch deinen persönlichen Ansprechpartner.`,
    keywords: [
      `Agentur ${location.name}`,
      `Online Marketing ${location.name}`,
      `SEO ${location.name}`,
      `Webdesign ${location.name}`,
      `Werbeagentur ${location.name}`,
    ],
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

export default function StandortPage({ params }: { params: PageParams }) {
  const location = getLocationBySlug(params.stadt);
  if (!location) notFound();

  return (
    <main className="ca-seite">
      {/* Bisherige strukturierte Daten – auf Unterseiten unverändert */}
      <JsonLd />
      <div className="mx-auto max-w-content px-5 pb-24 pt-16 sm:px-8 lg:px-12">
        <Link
          href="/standorte"
          className="mb-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-signal"
        >
          ← Alle Standorte
        </Link>

        {/* Kopfbereich: Analyse-Feld mit der Stadt als Quelle */}
        <SubHeroLead
          button="Kostenlos prüfen"
          kontext={{ leistung: null, stadt: location.name }}
          text={
            <>
              <div className="border-b border-line pb-6">
                <p className="ca-label text-small text-fg-muted">
                  Standort
                </p>
                <h1 className="mt-4 text-h2 font-semibold text-fg">
                  {location.name}
                </h1>
                <p className="mt-3 text-sm text-fg-muted">{location.region}</p>
              </div>

              <p className="mt-8 max-w-2xl leading-relaxed text-fg-muted">
                online-Agency.ai unterstützt Unternehmen in {location.name} mit
                KI-gestützter Sofort-Analyse und schlüsselfertiger Umsetzung. Unser
                Team arbeitet komplett standortunabhängig — für Kunden in{" "}
                {location.name} und weltweit.
              </p>

              {location.localContext && (
                <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">
                  {location.localContext}
                </p>
              )}
            </>
          }
          danach={
            <p className="mt-6 max-w-2xl leading-relaxed text-fg-muted">
              Wähle unten den passenden Bereich für {location.name}:
            </p>
          }
          visual={<HeroVisual name="topo" ort={location.name} />}
        />

        <div className="ca-raster mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/standorte/${location.slug}/${service.slug}`}
              className="ca-panel ca-panel-hover group rounded-md border border-line bg-ink-800 p-6 transition-colors hover:border-signal"
            >
              <p className="text-[1.25rem] font-semibold text-fg group-hover:text-signal">
                {service.name}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">
                {service.description(location.name)}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-[0.9375rem] font-medium text-signal">
                Mehr erfahren
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      {/* Live-Analyse steht jetzt im Kopfbereich (zweites Feld weiter unten entfällt) */}
    </main>
  );
}
