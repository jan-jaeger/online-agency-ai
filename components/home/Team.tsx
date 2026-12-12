import BigTitle from "@/components/ui/BigTitle";
import FunnelLink from "@/components/ui/FunnelLink";
import Arrow from "@/components/ui/Arrow";
import Placeholder from "@/components/ui/Placeholder";
import RoleAvatar from "@/components/ui/RoleAvatar";
import { TeamPicture } from "@/components/ui/TeamImage";
import { ROLES } from "@/lib/roles";
import { SITE } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

const HOW = [
  "Jede Anfrage lesen wir persönlich.",
  "Die Umsetzung übernimmt die Rolle, die genau dafür da ist.",
  "Du hast einen festen Ansprechpartner von der Analyse bis zum Bericht.",
];

/**
 * «Das Netzwerk»: Die Seite spricht als Team und zeigt Rollen, keine Namen.
 * Teambild mit Rollen-Unterzeile, daneben die Rollen als Karten. Namen und Fotos der Freelancer nur mit
 * Einverständnis (SITE.showFreelancers), standardmäßig ausgeblendet.
 * c-welt: im Standard (comic-mix) gehört der Abschnitt zur Comic-Ebene.
 */
export default function Team() {
  return (
    <section id="team" data-nav="Das Netzwerk" aria-labelledby="team-titel" className="c-welt cv-auto bg-ink-900 py-24 lg:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <BigTitle id="team-titel" size="section" bold="Das Netzwerk." thin="Spezialisten für jede Aufgabe." className="reveal text-fg lg:col-span-8" />
          <p className="reveal max-w-prose text-body text-fg-muted lg:col-span-4 lg:pb-3">
            Wir sind ein Netzwerk aus Spezialisten, ortsunabhängig. Jede Aufgabe übernimmt die Rolle, die genau dafür da ist.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <figure className="net-founder reveal">
              <TeamPicture sizes="(min-width: 1024px) 480px, 92vw" className="aspect-[1136/928] rounded-md" />
              <figcaption className="net-founder-cap mt-4 text-small text-fg-muted">
                Grafik &amp; Design und SEO &amp; Web: zwei von vielen Rollen im Netzwerk.
              </figcaption>
            </figure>
            <ul className="reveal mt-8 border-t border-line">
              {HOW.map((h) => (
                <li key={h} className="flex gap-3 border-b border-line py-3 text-small text-fg-muted">
                  <span aria-hidden="true" className="ca-marker mt-2 h-px w-3 shrink-0 bg-signal" />
                  {h}
                </li>
              ))}
            </ul>
            <FunnelLink magnetic className={`${btnPrimary} reveal mt-8`}>
              Mit uns sprechen
              <Arrow />
            </FunnelLink>
          </div>

          <ul className="ca-rollen grid content-start gap-4 sm:grid-cols-2 lg:col-span-7" aria-label="Rollen im Netzwerk">
            {ROLES.map((r) => (
              <li key={r.id} className="net-card ca-panel reveal flex gap-4 rounded-md border border-line bg-ink-800 p-5">
                <RoleAvatar role={r.id} size={56} />
                <div className="min-w-0">
                  <h3 className="text-[1.0625rem] font-semibold text-fg">{r.name}</h3>
                  <p className="mt-1 text-small text-fg-muted">{r.text}</p>
                  {SITE.showFreelancers && (
                    <p className="mt-2 text-small">
                      <Placeholder>[PLATZHALTER Name und Foto, nur mit Einverständnis]</Placeholder>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
