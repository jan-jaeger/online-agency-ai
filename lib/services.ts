export interface ServiceDef {
  /** URL-Slug, z. B. "seo" -> /standorte/balingen/seo */
  slug: string;
  /** Vollständiger Name, z. B. "SEO & GEO" */
  name: string;
  /** Kurzform für Sätze wie "{shortName} in {Stadt}", z. B. "Suchmaschinenoptimierung" — wird für die H1-Überschrift auf der Seite genutzt */
  shortName: string;
  /** Kürzestform für den Seiten-Titel, z. B. "SEO" — Muster: "{titleName} Agentur {Stadt}" */
  titleName: string;
  /** Badge-Text im Hero */
  badgeText: string;
  /** Freitext-Baustein für die Kurzbeschreibung — bekommt Stadtname übergeben */
  description: (cityName: string) => string;
  /** Meta-Keywords für die Standort-Seite — bekommt Stadtname übergeben */
  keywords: (cityName: string) => string[];
}

/**
 * Neuen Service hinzufügen = neuer Eintrag hier. Erscheint danach für
 * jede Stadt aus lib/locations.ts automatisch als eigene Seite.
 */
export const SERVICES: ServiceDef[] = [
  {
    slug: "seo",
    name: "SEO & GEO",
    shortName: "Suchmaschinenoptimierung",
    titleName: "SEO",
    badgeText: "Kostenlose SEO & GEO-Analyse in wenigen Sekunden",
    description: (city) =>
      `Sichtbarkeit bei Google und in KI-Suchsystemen wie ChatGPT für Unternehmen in ${city} — von der technischen Analyse bis zur laufenden Betreuung.`,
    keywords: (city) => [
      `SEO ${city}`,
      `Suchmaschinenoptimierung ${city}`,
      `SEO Agentur ${city}`,
      `GEO ${city}`,
      `KI-Suchmaschinenoptimierung ${city}`,
      `Google Ranking ${city}`,
    ],
  },
  {
    slug: "webdesign",
    name: "Webdesign & High-Speed-Pages",
    shortName: "Webdesign",
    titleName: "Webdesign",
    badgeText: "Kostenlose Website-Analyse in wenigen Sekunden",
    description: (city) =>
      `Moderne, blitzschnelle Websites für Unternehmen in ${city} — von der Analyse bis zur schlüsselfertigen Umsetzung durch deinen Ansprechpartner.`,
    keywords: (city) => [
      `Webdesign ${city}`,
      `Webdesigner ${city}`,
      `Website erstellen ${city}`,
      `Homepage erstellen ${city}`,
      `Webagentur ${city}`,
    ],
  },
  {
    slug: "sea",
    name: "SEA & Performance Marketing",
    shortName: "Google Ads",
    titleName: "SEA",
    badgeText: "Kostenlose Kampagnen-Analyse in wenigen Sekunden",
    description: (city) =>
      `Bezahlte Kampagnen, die für Unternehmen in ${city} wirklich konvertieren — von der Erstanalyse bis zur laufenden Kampagnenbetreuung.`,
    keywords: (city) => [
      `Google Ads ${city}`,
      `SEA Agentur ${city}`,
      `Werbeanzeigen ${city}`,
      `Performance Marketing ${city}`,
      `Online Marketing Agentur ${city}`,
    ],
  },
  {
    slug: "e-commerce",
    name: "E-Commerce & Shopsysteme",
    shortName: "Onlineshop-Optimierung",
    titleName: "E-Commerce",
    badgeText: "Kostenlose Shop-Analyse in wenigen Sekunden",
    description: (city) =>
      `Onlineshops, die verkaufen — für Händler in ${city}, von der technischen Analyse bis zur vollständigen Umsetzung.`,
    keywords: (city) => [
      `Onlineshop ${city}`,
      `E-Commerce Agentur ${city}`,
      `Shopsystem ${city}`,
      `Onlineshop erstellen ${city}`,
      `E-Commerce Beratung ${city}`,
    ],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads & Social Media Marketing",
    shortName: "Meta Ads",
    titleName: "Meta Ads",
    badgeText: "Kostenlose Meta-Ads-Analyse in wenigen Sekunden",
    description: (city) =>
      `Facebook- und Instagram-Kampagnen, die für Unternehmen in ${city} wirklich Reichweite und Umsatz bringen — von der Zielgruppenanalyse bis zur Betreuung.`,
    keywords: (city) => [
      `Meta Ads ${city}`,
      `Facebook Werbung ${city}`,
      `Instagram Werbung ${city}`,
      `Social Media Marketing ${city}`,
      `Facebook Ads Agentur ${city}`,
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDef | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
