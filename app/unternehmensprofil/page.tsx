import type { Metadata } from "next";
import Link from "next/link";
import { ROLES } from "@/lib/roles";
import { SITE } from "@/lib/site";
import { DEFINITION, LEISTUNGSBEREICHE, PROFIL_DATEN, datumDe } from "@/lib/profil";

/**
 * Unternehmensprofil: nüchterne Faktenseite für Suchmaschinen und KI-Systeme (GEO).
 * Vorbild: agentur-jaeger.com/unternehmensprofil. Kein Werbetext, keine Kundendaten.
 * Daten (erstellt, aktualisiert, geprüft) in lib/profil.ts pflegen.
 */
const URL = `${SITE.url}/unternehmensprofil`;
const ORG_ID = `${SITE.url}/#organization`;
const PERSON_ID = `${SITE.url}/#jan-jaeger`;
const PROFIL_JAEGER = "https://www.agentur-jaeger.com/unternehmensprofil/";
const USTID = "DE 292119679"; // wie im Impressum

const TITLE = "Unternehmensprofil: Fakten zu online-Agency.ai";
const DESCRIPTION =
  "Fakten zu online-Agency.ai: ortsunabhängiges Netzwerk von Spezialisten, gegründet von Jan Jäger. Leistungen, Arbeitsweise, Abgrenzung und Kontakt.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/unternehmensprofil" },
  openGraph: {
    title: `${TITLE} | online-Agency.ai`,
    description: DESCRIPTION,
    url: URL,
    siteName: "online-Agency.ai",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "online-Agency.ai – Spezialisten für Sichtbarkeit und Anfragen" }],
  },
};

const LEISTUNGEN_KURZ = ["SEO", "GEO", "Google Ads", "Webdesign", "Grafikdesign", "E-Commerce"];

/** Strukturierte Daten: AboutPage mit der Organisation als Hauptthema. Keine Rechtsform, keine Anschrift. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "online-Agency.ai – Unternehmensprofil",
      description: DESCRIPTION,
      inLanguage: "de-DE",
      mainEntity: { "@id": ORG_ID },
      about: { "@id": ORG_ID },
      dateCreated: PROFIL_DATEN.erstellt,
      dateModified: PROFIL_DATEN.aktualisiert,
      lastReviewed: PROFIL_DATEN.geprueft,
      reviewedBy: { "@id": PERSON_ID },
    },
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.brand,
      url: SITE.url,
      email: SITE.email,
      description: DEFINITION,
      founder: { "@id": PERSON_ID },
      sameAs: [PROFIL_JAEGER],
      areaServed: [
        { "@type": "Country", name: "Deutschland" },
        { "@type": "Country", name: "Österreich" },
        { "@type": "Country", name: "Schweiz" },
        { "@type": "Place", name: "weltweit" },
      ],
      knowsAbout: [
        "Suchmaschinenoptimierung",
        "Generative Engine Optimization",
        "Google Ads",
        "Webdesign",
        "Grafikdesign",
        "Logo-Design",
        "Corporate Design",
        "Printdesign",
        "Katalog-Gestaltung",
        "Social-Media-Grafik",
        "E-Commerce",
      ],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.person,
      jobTitle: "Gründer",
      url: "https://www.agentur-jaeger.com/",
    },
  ],
};

const link = "text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-signal hover:decoration-signal";

function Abschnitt({ id, titel, children }: { id: string; titel: string; children: React.ReactNode }) {
  return (
    <section id={id} data-nav={titel} aria-labelledby={`${id}-titel`} className="ca-sektion scroll-mt-4 py-16 lg:py-20">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <h2 id={`${id}-titel`} className="text-h2 font-semibold text-fg">
          {titel}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default function Unternehmensprofil() {
  const d = PROFIL_DATEN;
  const kerndaten: [string, React.ReactNode][] = [
    ["Name", SITE.brand],
    ["Art", "Netzwerk von Freelancern, remote-first"],
    ["Gründer", SITE.person],
    [
      "Verbindung",
      <>
        Netzwerk-Angebot von Jan Jäger, Inhaber von JÄGER | Online Marketing (
        <a href="https://www.agentur-jaeger.com/" className={`${link} whitespace-nowrap`}>
          agentur-jaeger.com
        </a>
        , seit 2013)
      </>,
    ],
    ["Rechtsform", "Einzelunternehmen (Jan Jäger)"],
    [
      "Kontakt",
      <a key="mail" href={`mailto:${SITE.email}`} className={link}>
        {SITE.email}
      </a>,
    ],
    ["Leistungen", LEISTUNGEN_KURZ.join(", ")],
    ["Rollen im Netzwerk", ROLES.map((r) => r.name).join(", ")],
    ["Arbeitsweise", "Ortsunabhängig; Analyse, Verteilung und Protokoll laufen automatisiert, die Umsetzung übernehmen Menschen."],
    ["Einzugsgebiet", "Deutschland, Österreich und Schweiz (DACH), Projekte auch international"],
    ["Sprache", "Deutsch"],
    [
      "Rechtstexte",
      <>
        <Link href="/impressum" className={link}>
          Impressum
        </Link>
        {" · "}
        <Link href="/datenschutz" className={link}>
          Datenschutz
        </Link>
      </>,
    ],
    ["USt-IdNr.", USTID],
  ];

  return (
    <main className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section id="profil" data-nav="Profil" aria-labelledby="profil-titel" className="py-16 lg:py-24">
        <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
          <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
            <span aria-hidden="true" className="ca-marker h-px w-8 bg-signal" />
            Faktenseite
          </p>
          <h1 id="profil-titel" className="mt-4 max-w-[22ch] text-display font-semibold text-fg">
            online-Agency.ai – Unternehmensprofil
          </h1>
          <p className="mt-6 max-w-[46rem] text-lead text-fg">{DEFINITION}</p>
          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-small text-fg-muted">
            <div className="flex gap-2">
              <dt>Erstellt</dt>
              <dd className="text-fg">
                <time dateTime={d.erstellt}>{datumDe(d.erstellt)}</time>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt>Aktualisiert</dt>
              <dd className="text-fg">
                <time dateTime={d.aktualisiert}>{datumDe(d.aktualisiert)}</time>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt>Geprüft</dt>
              <dd className="text-fg">
                <time dateTime={d.geprueft}>{datumDe(d.geprueft)}</time> · {d.geprueftVon}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Abschnitt id="kerndaten" titel="Kerndaten">
        <dl className="ca-panel max-w-[60rem] rounded-md border border-line bg-ink-800 px-5 sm:px-8">
          {kerndaten.map(([k, v], i) => (
            <div key={k} className={`grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6 ${i > 0 ? "border-t border-line" : ""}`}>
              <dt className="text-small font-semibold text-fg">{k}</dt>
              <dd className="text-body text-fg-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </Abschnitt>

      <Abschnitt id="leistungsbereiche" titel="Leistungsbereiche">
        <ol className="grid max-w-[60rem] gap-x-10 border-t border-line sm:grid-cols-2">
          {LEISTUNGSBEREICHE.map((l, i) => (
            <li key={l.name} className="flex gap-4 border-b border-line py-6">
              <span className="ca-nr ca-nr-klein font-mono text-mono-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[1.125rem] font-semibold text-fg">{l.name}</h3>
                <p className="mt-1 text-body text-fg-muted">{l.text}</p>
                <p className="mt-2 text-small">
                  <Link href={l.href} className={link}>
                    Mehr: {l.linkText}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Abschnitt>

      <Abschnitt id="abgrenzung" titel="Was online-Agency.ai nicht ist">
        <ul className="max-w-[46rem] space-y-4">
          {[
            "online-Agency.ai ist kein KI-Tool und kein Software-Anbieter, auch wenn die Domain auf «.ai» endet. Automatisierte Abläufe unterstützen die Arbeit; die Umsetzung übernehmen Menschen.",
            "online-Agency.ai ist keine klassische Agentur mit Büro, sondern ein ortsunabhängiges Netzwerk von Freelancern.",
            "online-Agency.ai garantiert keine Platzierungen bei Google und keine Nennungen in KI-Antworten.",
            "online-Agency.ai veröffentlicht keine Kundendaten, keine Kundennamen und keine Referenzen.",
          ].map((t) => (
            <li key={t} className="flex gap-4 text-body text-fg-muted">
              <span aria-hidden="true" className="ca-marker mt-2 h-px w-3 shrink-0 bg-signal" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Abschnitt>

      <Abschnitt id="verwechslung" titel="Verwechslungsgefahr">
        <div className="max-w-[46rem] space-y-4 text-body text-fg-muted">
          <p>
            «Online Agency» ist ein allgemeiner Begriff. Ähnlich benannte Anbieter, etwa mit «Online Agency» oder «Online-Agentur» im Namen,
            gehören nicht zu online-Agency.ai und stehen in keiner Verbindung zu uns.
          </p>
          <p>
            Erkennbar ist online-Agency.ai an der Domain <span className="font-mono text-fg">online-agency.ai</span> und an der
            E-Mail-Adresse <span className="font-mono text-fg">{SITE.email}</span>.
          </p>
        </div>
      </Abschnitt>

      <Abschnitt id="quellen" titel="Weitere Quellen">
        <ul className="max-w-[46rem] space-y-3 text-body">
          <li>
            <a href={PROFIL_JAEGER} className={link}>
              Unternehmensprofil von JÄGER | Online Marketing (agentur-jaeger.com)
            </a>
          </li>
          <li>
            <Link href="/impressum" className={link}>
              Impressum von online-Agency.ai
            </Link>
          </li>
        </ul>
        <p className="mt-12 max-w-[46rem] border-t border-line pt-5 text-small text-fg-muted">
          Stand der Angaben: <time dateTime={d.aktualisiert}>{datumDe(d.aktualisiert)}</time>, geprüft von {d.geprueftVon}. Fehler entdeckt?
          Korrekturen bitte an{" "}
          <a href={`mailto:${SITE.email}`} className={link}>
            {SITE.email}
          </a>
          .
        </p>
      </Abschnitt>
    </main>
  );
}
