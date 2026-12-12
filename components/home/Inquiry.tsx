import BigTitle from "@/components/ui/BigTitle";
import FunnelForm from "@/components/FunnelForm";
import { RoleGroup } from "@/components/ui/RoleAvatar";
import { SITE } from "@/lib/site";

const NEXT = [
  "Die automatische Prüfung läuft, der passende Spezialist sieht sich deine Website an.",
  `Du bekommst ${SITE.responseTime} eine persönliche Rückmeldung per E-Mail – mit einer klaren Einschätzung, was sich lohnt.`,
  "Wenn es passt, besprechen wir Umfang und Zeitrahmen per Video-Call. Erst danach bekommst du ein Angebot.",
];

export default function Inquiry() {
  return (
    <section
      id="analyse"
      data-nav="Anfrage"
      aria-labelledby="anfrage-titel"
      className="ca-sektion c-klar cv-auto on-paper scroll-mt-4 bg-paper py-24 text-paper-fg lg:py-36"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <BigTitle id="anfrage-titel" bold="Kostenlose Analyse." thin="In vier Schritten." className="lg:col-span-8" />
          <p className="max-w-prose text-body text-paper-muted lg:col-span-4 lg:col-start-9 lg:pt-3">
            Vier kurze Schritte, Kontaktdaten erst am Ende. Kostenlos und unverbindlich.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <FunnelForm variant="home" tone="light" />
          </div>

          <aside aria-label="Was nach deiner Anfrage passiert" className="lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-4">
              <RoleGroup size={40} />
              <div>
                <p className="text-[1.0625rem] font-semibold">{SITE.team}</p>
                <p className="text-small text-paper-muted">Wir lesen jede Anfrage persönlich</p>
              </div>
            </div>

            <h3 className="mt-10 text-[1.0625rem] font-semibold">Was nach deiner Anfrage passiert</h3>
            <ol className="mt-4 border-t border-paper-line">
              {NEXT.map((text, i) => (
                <li key={i} className="flex gap-4 border-b border-paper-line py-4">
                  <span className="ca-nr ca-nr-klein font-mono text-mono-sm text-signal-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-small">{text}</span>
                </li>
              ))}
            </ol>

            <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="text-small text-paper-muted">Antwortzeit</dt>
                <dd className="mt-1 text-[1.0625rem] font-semibold">erste Rückmeldung innerhalb von 48 Stunden</dd>
              </div>
              <div>
                <dt className="text-small text-paper-muted">Lieber direkt?</dt>
                <dd className="mt-1 break-words text-[1.0625rem] font-semibold">
                  <a href={`mailto:${SITE.email}`} className="underline decoration-paper-line underline-offset-4 hover:decoration-paper-fg">
                    E-Mail schreiben
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
