import FunnelForm from "./FunnelForm";

/** Anfrage auf den Unterseiten – Überschriften unverändert, neue Optik */
export default function FunnelSection({ mitGrafik = false }: { mitGrafik?: boolean }) {
  return (
    <section id="analyse" data-nav="Analyse" className="ca-sektion scroll-mt-4 border-y border-line bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
              <span aria-hidden="true" className="ca-marker h-px w-8 bg-signal" />
              Kostenlose Analyse
            </p>
            <h2 className="mt-4 text-h2 font-semibold text-fg">In vier Schritten zur kostenlosen Analyse</h2>
          </div>
          <p className="max-w-prose text-body text-fg-muted lg:col-span-4 lg:col-start-9 lg:pt-10">
            Vier kurze Fragen. Danach übernimmt dein persönlicher Ansprechpartner den Rest.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FunnelForm variant="legacy" tone="dark" mitGrafik={mitGrafik} />
          </div>
          <div className="hidden lg:col-span-3 lg:col-start-10 lg:block">
            {/* statt des gerasterten Teambilds: Stempel wie auf der Startseite */}
            <span aria-hidden="true" className="ca-stempel">
              <span className="ca-stempel-in">48 h</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
