import InlineCta from "./InlineCta";

const CARDS = [
  {
    eyebrow: "Option A",
    title: "Reine KI",
    subtitle: "Claude, ChatGPT & Co.",
    points: [
      { text: "Antworten in Sekunden", positive: true },
      { text: "Setzt nichts selbst um", positive: false },
      { text: "Du bekommst Code & Dateien — nicht mehr", positive: false },
      { text: "Volle Eigenarbeit bei Umsetzung & Hosting", positive: false },
    ],
    highlight: false,
  },
  {
    eyebrow: "Option B",
    title: "Klassische Agentur",
    subtitle: "Festpreis-Projekt, Meetings, Briefings",
    points: [
      { text: "Persönlicher Ansprechpartner", positive: true },
      { text: "Extrem teuer durch hohe Fixkosten", positive: false },
      { text: "Träge Prozesse, viele Abstimmungsschleifen", positive: false },
      { text: "Wochen Wartezeit bis zum ersten Entwurf", positive: false },
    ],
    highlight: false,
  },
  {
    eyebrow: "Unser System",
    title: "online-Agency.ai",
    subtitle: "Das Hybrid-System",
    points: [
      { text: "Sofortige KI-Ersterfassung in wenigen Sekunden", positive: true },
      { text: "Persönlicher Experte übernimmt die Umsetzung", positive: true },
      { text: "Erste Rückmeldung innerhalb von 48 Stunden", positive: true },
      { text: "Kein Code, keine Dateien, keine Eigenarbeit", positive: true },
    ],
    highlight: true,
  },
];

/** Vergleich auf den Unterseiten – Texte unverändert, neue Optik (Spalten statt Karten mit Leuchten) */
export default function ComparisonMatrix() {
  return (
    <section id="system" data-nav="System" className="ca-sektion py-24 lg:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
            <span aria-hidden="true" className="ca-marker h-px w-8 bg-signal" />
            Warum wir?
          </p>
          <h2 className="mt-4 text-h2 font-semibold text-fg">Zwei Welten. Ein System.</h2>
          <p className="mt-5 max-w-prose text-body text-fg-muted">
            Weder reine KI noch klassische Agentur lösen das Problem vollständig. Unser Hybrid-System schon.
          </p>
        </div>

        <div className="ca-matrix mt-14 grid border-t border-line md:grid-cols-3">
          {CARDS.map((card, i) => (
            <div
              key={card.title}
              className={`ca-panel relative flex flex-col border-b border-line py-8 md:border-b-0 md:px-7 md:py-10 ${
                i > 0 ? "md:border-l" : "md:pl-0"
              } ${card.highlight ? "md:bg-ink-800 md:!px-7" : ""}`}
            >
              <p className="flex items-center gap-3 text-small text-fg-subtle">
                {card.eyebrow}
                {card.highlight && (
                  <span className="ca-chip rounded-sm bg-signal px-2 py-0.5 text-[0.75rem] font-semibold text-on-signal">Empfohlen</span>
                )}
              </p>
              <h3 className="mt-3 text-h3 font-semibold text-fg">{card.title}</h3>
              <p className="mt-1 text-small text-fg-muted">{card.subtitle}</p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                {card.points.map((point) => (
                  <li key={point.text} className="flex items-start gap-3 text-small">
                    <span
                      aria-hidden="true"
                      className={`mt-[0.6em] h-0.5 w-3 shrink-0 ${point.positive ? "ca-marker bg-signal" : "bg-line-strong"}`}
                    />
                    <span className={point.positive ? "text-fg" : "text-fg-subtle"}>
                      <span className="sr-only">{point.positive ? "Vorteil: " : "Nachteil: "}</span>
                      {point.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <InlineCta text="Überzeugt? Dein persönlicher Ansprechpartner meldet sich in 48 Std." />
      </div>
    </section>
  );
}
