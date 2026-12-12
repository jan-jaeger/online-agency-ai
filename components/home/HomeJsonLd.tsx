import { FAQS_HOME } from "@/lib/faqHome";
import { SITE } from "@/lib/site";

const ORG_ID = `${SITE.url}/#organization`;
const PERSON_ID = `${SITE.url}/#jan-jaeger`;

/**
 * Strukturierte Daten der Startseite: Organization/ProfessionalService (Team, Gründer), Person, FAQPage.
 * Jan Jäger nur als Gründer; weitere Personen aus dem Netzwerk werden nicht aufgenommen.
 * Platzhalter ([PLATZHALTER …]) vor dem Livegang ersetzen.
 * Die Unterseiten behalten ihre bisherigen Daten (components/JsonLd.tsx).
 */
const graph = [
  {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE.brand,
    url: SITE.url,
    email: SITE.email,
    description:
      "Ortsunabhängiges Team von Spezialisten für SEO & GEO, Google Ads, Webdesign und Onlineshops. Automatisierte Analyse in wenigen Sekunden, Umsetzung durch Menschen.",
    image: `${SITE.url}/og-image.png`,
    logo: `${SITE.url}/icon/512`,
    founder: { "@id": PERSON_ID },
    // Keine Anschrift: ortsunabhängiges Team; Name und Anschrift stehen im Impressum.
    areaServed: [
      { "@type": "Country", name: "Deutschland" },
      { "@type": "Country", name: "Österreich" },
      { "@type": "Country", name: "Schweiz" },
      { "@type": "Place", name: "weltweit" },
    ],
    knowsLanguage: ["de", "en"],
    makesOffer: [
      ["SEO & GEO", "Suchmaschinenoptimierung für Google und Sichtbarkeit in KI-Suchsystemen."],
      ["SEA & Performance Marketing", "Google-Ads-Kampagnen mit klarer Messung von Anfragen und Verkäufen."],
      ["Webdesign & High-Speed-Pages", "Schnell ladende Websites, die auf Anfragen ausgelegt sind."],
      ["E-Commerce & Shopsysteme", "Aufbau und Optimierung von Onlineshops."],
      ["Grafik & Design", "Logo und Erscheinungsbild, Drucksachen wie Flyer und Produktkataloge, Gestaltung für Website und Shop, Social-Media- und Werbegrafiken."],
    ].map(([name, description]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description, provider: { "@id": ORG_ID } },
    })),
  },
  {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.person,
    jobTitle: "Gründer",
    image: "[PLATZHALTER Foto-URL]",
    worksFor: { "@id": ORG_ID },
    knowsAbout: [
      "Suchmaschinenoptimierung",
      "Generative Engine Optimization",
      "Webdesign",
      "Website-Performance",
      "Grafikdesign",
      "Logo-Design",
      "Corporate Design",
      "Printdesign",
      "Katalog-Gestaltung",
      "Social-Media-Grafik",
    ],
    sameAs: ["[PLATZHALTER Profil-Links, z. B. LinkedIn, agentur-jaeger.com]"],
  },
  {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#fragen`,
    mainEntity: FAQS_HOME.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function HomeJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
