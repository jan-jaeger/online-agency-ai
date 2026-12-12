import LeadAnalyzer from "./lead/LeadAnalyzer";

/** Live-Analyse auf den Unterseiten (Haupt-Lead-Magnet): Überschriften unverändert, Ergebnis frei, Bericht gegen E-Mail */
export default function LiveAnalyzerSection() {
  return (
    <section id="live-analyse" data-nav="Live-Analyse" className="ca-sektion bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
              <span aria-hidden="true" className="ca-marker h-px w-8 bg-signal" />
              Echte Funktion — kein Demo-Skript
            </p>
            <h2 className="mt-4 text-h2 font-semibold text-fg">Teste die KI-Analyse live</h2>
          </div>
          <p className="max-w-prose text-body text-fg-muted lg:col-span-5 lg:col-start-8 lg:pt-10">
            Gib deine URL ein. Unser Server ruft die Seite wirklich ab und prüft Antwortzeit, SEO-Grundlagen und
            Mobile-Tauglichkeit — ohne vorgefertigte Ergebnisse.
          </p>
        </div>

        <div className="ca-tab mt-12">
          <LeadAnalyzer />
        </div>
      </div>
    </section>
  );
}
