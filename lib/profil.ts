/**
 * Unternehmensprofil (/unternehmensprofil) und /llms.txt: Fakten an einer Stelle.
 * Daten bitte bei jeder inhaltlichen Änderung von Hand anpassen (ISO-Format JJJJ-MM-TT).
 * «Geprüft» heißt: Jan Jäger hat die Angaben an diesem Tag auf Richtigkeit geprüft –
 * deshalb nicht automatisch, sondern als Variable.
 */
export const PROFIL_DATEN = {
  erstellt: "2026-12-11",
  aktualisiert: "2026-12-12",
  geprueft: "2026-12-11",
  geprueftVon: "Jan Jäger",
};

/** Datum im deutschen Format, z. B. 11.12.2026 */
export const datumDe = (iso: string) => {
  const [j, m, t] = iso.split("-");
  return `${t}.${m}.${j}`;
};

export const DEFINITION =
  "online-Agency.ai ist ein ortsunabhängiges Netzwerk von Spezialisten für SEO, GEO, Google Ads, Webdesign, Grafikdesign und E-Commerce, gegründet von Jan Jäger.";

/** Leistungsbereiche mit Ziel auf der Seite (eigene Unterseite, sonst Abschnitt der Startseite) */
export const LEISTUNGSBEREICHE = [
  {
    name: "SEO",
    text: "Suchmaschinenoptimierung für Google: Indexierung, Canonicals, strukturierte Daten, Inhalte und Struktur.",
    href: "/seo-geo",
    linkText: "SEO & GEO",
  },
  {
    name: "GEO",
    text: "Generative Engine Optimization: Inhalte so aufbereiten, dass KI-Suchsysteme sie finden und als Quelle nennen können.",
    href: "/seo-geo",
    linkText: "SEO & GEO",
  },
  {
    name: "Google Ads",
    text: "Planung und Betreuung von Google-Ads-Kampagnen, gemessen an Anfragen und Käufen statt an Klicks.",
    href: "/#leistung-sea",
    linkText: "Leistung Google Ads",
  },
  {
    name: "Webdesign",
    text: "Schnell ladende, barrierearme Websites, gemessen an den Core Web Vitals.",
    href: "/#leistung-web",
    linkText: "Leistung Webdesign",
  },
  {
    name: "Grafikdesign",
    text: "Logo und Erscheinungsbild, Drucksachen wie Flyer und Produktkataloge, Gestaltung für Website und Shop, Social-Media- und Werbegrafiken.",
    href: "/grafikdesign",
    linkText: "Grafik & Design",
  },
  {
    name: "E-Commerce",
    text: "Aufbau und Optimierung von Onlineshops: Produktdaten, Checkout und Messung mit Einwilligung.",
    href: "/#leistung-shop",
    linkText: "Leistung E-Commerce",
  },
];
