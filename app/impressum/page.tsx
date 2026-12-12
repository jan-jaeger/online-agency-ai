import JsonLd from "@/components/JsonLd";
import RechtKopf from "@/components/recht/RechtKopf";
export const metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
};

/** Impressum: Gestaltung als Steckbrief mit Plaketten, Rechtstext Wort für Wort unverändert */
export default function ImpressumPage() {
  return (
    <main className="ca-seite recht">
      {/* Bisherige strukturierte Daten – auf Unterseiten unverändert */}
      <JsonLd />
      <div className="mx-auto max-w-content px-5 pb-24 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <RechtKopf titel="Impressum" />

        <article data-rechtstext className="recht-papier on-paper recht-steckbrief mt-12 lg:mt-16">
          {/* Angaben gemäß § 5 TMG */}
          <section className="recht-zeile recht-zeile-kopf">
            <p className="recht-name">online-agency.ai</p>
            <p className="recht-anschrift">
              Jan Jäger<br />
              Stieglesfeld 13<br />
              72401 Haigerloch
            </p>
          </section>

          {/* Kontakt */}
          <section className="recht-zeile">
            <h2 className="recht-plakette">Kontakt</h2>
            <div className="recht-knoepfe">
              <p>
                <strong>Telefon:</strong>{" "}
                <a href="tel:+4974749546880" className="recht-knopf">
                  +49 7474 95 46 880
                </a>
              </p>
              <p>
                <strong>E-Mail:</strong>{" "}
                <a href="mailto:kontakt@online-agency.ai" className="recht-knopf">
                  kontakt@online-agency.ai
                </a>
              </p>
            </div>
          </section>

          {/* Umsatzsteuer-ID */}
          <section className="recht-zeile">
            <h2 className="recht-plakette">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              <span className="recht-wert">DE 292119679</span>
            </p>
          </section>

          {/* Verbraucherstreitbeilegung */}
          <section className="recht-zeile">
            <h2 className="recht-plakette">Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren
              vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
