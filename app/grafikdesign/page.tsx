import type { Metadata } from "next";
import Hero from "@/components/Hero";
import FunnelSection from "@/components/FunnelSection";
import MarkenCheck from "@/components/lead/MarkenCheck";
import LineIcon, { type IconName } from "@/components/icons/LineIcon";
import { GrafikVis } from "@/components/visuals/ServiceVisuals";

const SITE_URL = "https://www.online-agency.ai";
const TITLE = "Grafik & Design: Logo, Erscheinungsbild, Gestaltung";
const DESCRIPTION =
  "Logo, Erscheinungsbild und Gestaltung für Website, Shop, Social Media und Druck. Kostenloser Marken-Check mit ehrlicher Einschätzung in 48 Stunden.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/grafikdesign" },
  openGraph: {
    title: `${TITLE} | online-Agency.ai`,
    description: DESCRIPTION,
    url: `${SITE_URL}/grafikdesign`,
    siteName: "online-Agency.ai",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "online-Agency.ai – Spezialisten für Sichtbarkeit und Anfragen" }],
  },
};

/** Strukturierte Daten: die Leistung «Grafik & Design» mit dem kostenlosen Marken-Check als Angebot */
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/grafikdesign#service`,
  name: "Grafik & Design",
  serviceType: "Grafikdesign",
  url: `${SITE_URL}/grafikdesign`,
  description: "Logo und Erscheinungsbild, Drucksachen wie Flyer und Produktkataloge, Gestaltung für Website und Shop, Social-Media- und Werbegrafiken.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Grafik & Design",
    itemListElement: ["Logo-Design", "Corporate Design", "Printdesign", "Katalog-Gestaltung", "Social-Media-Grafik"].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, provider: { "@type": "Organization", name: "online-Agency.ai", url: SITE_URL } },
    })),
  },
  provider: { "@type": "Organization", name: "online-Agency.ai", url: SITE_URL },
  offers: {
    "@type": "Offer",
    name: "Kostenloser Marken-Check",
    description: "Ehrliche Einschätzung des ersten Eindrucks von Website und Logo, per E-Mail innerhalb von 48 Stunden.",
    price: "0",
    priceCurrency: "EUR",
  },
};

const ABLAUF = [
  "Du schickst uns deine Website, dein Logo oder beides.",
  "Die Rolle «Grafik & Design» aus unserem Netzwerk sieht sich deinen ersten Eindruck an.",
  "Innerhalb von 48 Stunden kommt die Einschätzung per E-Mail. Auf Wunsch besprechen wir sie in einem Termin.",
];

/** Leistungsumfang: dieselben vier Bereiche wie auf der Startseite, hier ausführlicher */
const UMFANG: { t: string; icon: IconName; d: string }[] = [
  {
    t: "Logo und Erscheinungsbild",
    icon: "grafik",
    d: "Wir entwickeln ein neues Logo oder überarbeiten dein bestehendes, wenn es im Kern noch passt. Dazu legen wir Farben und Schriften fest und fassen alles in einem kompakten Styleguide zusammen, damit jeder, der für dich gestaltet, nach denselben Regeln arbeitet. Visitenkarten, Briefpapier und E-Mail-Signatur gestalten wir im selben Erscheinungsbild.",
  },
  {
    t: "Drucksachen",
    icon: "umsetzung",
    d: "Flyer, Broschüren, Produktkataloge, Plakate und Messematerial gestalten wir passend zu deinem Erscheinungsbild. Die Dateien legen wir druckfertig an, mit Beschnitt und den Farbangaben, die die Druckerei braucht. Auf Wunsch stimmen wir uns direkt mit deiner Druckerei ab.",
  },
  {
    t: "Gestaltung für Website und Shop",
    icon: "web",
    d: "Wir gestalten Seitenlayouts, Bildwelten, Icons und Banner, die zu deiner Marke passen. Die Gestaltung stimmen wir mit Webdesign und SEO ab, etwa bei Bildgrößen, Ladezeit und Überschriften. So funktionieren Gestaltung und Technik zusammen.",
  },
  {
    t: "Social Media und Werbung",
    icon: "anfrage",
    d: "Wir erstellen Vorlagen für Posts und Stories sowie Profil- und Titelbilder in einem einheitlichen Stil. Für Anzeigen bei Google und Meta gestalten wir die Grafiken in den gängigen Formaten. Die Vorlagen legen wir so an, dass du oder dein Team sie leicht weiterverwenden könnt.",
  },
];

/** Leistungsseite «Grafik & Design» (Aufbau wie /seo-geo), Lead-Magnet: kostenloser Marken-Check */
export default function GrafikDesignPage() {
  return (
    <main className="ca-seite relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Hero
        badgeText="Kostenloser Marken-Check · Einschätzung in 48 Stunden"
        heading={
          <>
            Grafik & Design, <span className="text-signal-500 text-glow">an dem man dich erkennt.</span>
          </>
        }
        subtext={
          <>
            Logo, Farben, Schrift und die Gestaltung für Website, Shop, Social Media und Druck aus einem Guss. Die Rolle
            «Grafik & Design» aus unserem Netzwerk sieht sich deinen ersten Eindruck an und sagt dir ehrlich, was wirkt.
          </>
        }
        primaryCta={{ label: "Kostenloser Marken-Check", href: "#marken-check" }}
        secondaryCta={{ label: "Was wir gestalten", href: "#leistungsumfang" }}
        trustBadges={["Kostenlos", "Rückmeldung in 48 Stunden", "Ohne Verpflichtung"]}
        showMarquee={false}
        visual="grafik"
        kontext={{ leistung: "Grafik & Design", stadt: null, ziel: "grafik-design" }}
        sidekick="leistung-grafik"
        ohneAnalyse
      />

      <section id="marken-check" data-nav="Marken-Check" aria-labelledby="marken-check-titel" className="ca-sektion scroll-mt-4 bg-ink-900 py-24 lg:py-32">
        <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
                <span aria-hidden="true" className="ca-marker h-px w-8 bg-signal" />
                Kostenloser Marken-Check
              </p>
              <h2 id="marken-check-titel" className="mt-4 text-h2 font-semibold text-fg">
                Wie wirkt deine Marke auf den ersten Blick?
              </h2>
            </div>
            <p className="max-w-prose text-body text-fg-muted lg:col-span-4 lg:col-start-9 lg:pt-10">
              Website, Logo oder beides: Wir sehen es uns an und antworten persönlich.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <MarkenCheck quelle="grafikdesign" />
            </div>
            <aside aria-labelledby="mc-ablauf-titel" className="lg:col-span-4">
              <h3 id="mc-ablauf-titel" className="text-[1.0625rem] font-semibold text-fg">
                So läuft der Marken-Check
              </h3>
              <ol className="mt-4 border-t border-line">
                {ABLAUF.map((text, i) => (
                  <li key={i} className="flex gap-4 border-b border-line py-4">
                    <span className="ca-nr ca-nr-klein font-mono text-mono-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-small text-fg-muted">{text}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section id="leistungsumfang" data-nav="Leistungen" aria-labelledby="umfang-titel" className="ca-sektion py-24 lg:py-32">
        <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
          <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
            <span aria-hidden="true" className="ca-marker h-px w-8 bg-signal" />
            Leistungsumfang
          </p>
          <h2 id="umfang-titel" className="mt-4 text-h2 font-semibold text-fg">
            Was wir gestalten
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <ul className="ca-raster ca-karten grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {UMFANG.map((u, i) => (
                <li key={u.t} className="ca-panel ca-karte rounded-md border border-line bg-ink-800 p-6">
                  <div className="flex items-center gap-4">
                    <span className="ca-nr ca-nr-klein font-mono text-mono-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
                    <LineIcon name={u.icon} size={36} className="text-fg" />
                  </div>
                  <h3 className="ca-karte-titel mt-4 text-[1.0625rem] font-semibold text-fg">{u.t}</h3>
                  <p className="mt-2 text-small text-fg-muted">{u.d}</p>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-5">
              <div className="grid-panel ca-panel rounded-md border border-line p-5 sm:p-6">
                <GrafikVis />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FunnelSection mitGrafik />
    </main>
  );
}
