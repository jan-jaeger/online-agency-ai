"use client";

import Arrow from "@/components/ui/Arrow";
import BigTitle from "@/components/ui/BigTitle";
import { openFunnel } from "@/lib/funnelBus";
import type { FunnelGoal } from "@/lib/types";
import { GeoCode, GeoVis, GrafikVis, SeaVis, SeoCode, SeoVis, ShopVis, WebCode, WebVis } from "@/components/visuals/ServiceVisuals";
import LineIcon, { type IconName } from "@/components/icons/LineIcon";
import MarkenCheck from "@/components/lead/MarkenCheck";

interface Service {
  id: string;
  goal: FunnelGoal;
  name: string;
  icon: IconName;
  claim: string;
  /** Einleitung unter dem Claim (optional) */
  intro?: string;
  /** Überschrift über den Punkten (Standard: «Was wir technisch prüfen und umsetzen») */
  checksTitel?: string;
  checks: { t: string; d: React.ReactNode }[];
  cta: string;
  Vis: () => JSX.Element;
  Code?: () => JSX.Element;
}

const SRC = "underline decoration-line-strong underline-offset-4 hover:text-signal hover:decoration-signal";

/**
 * Leistungen mit Fachwissen: pro Leistung 2–3 kurze, fachlich korrekte Punkte, was
 * wir technisch prüfen bzw. umsetzen, daneben ein eigenes Visual. Keine erfundenen
 * Statistiken; Zahlen nur mit Quelle.
 */
const SERVICES: Service[] = [
  {
    id: "seo",
    goal: "seo-geo",
    name: "SEO",
    icon: "seo",
    claim: "Damit dich Kunden bei Google finden.",
    checks: [
      { t: "Indexierung", d: "robots.txt, noindex-Angaben, Statuscodes und XML-Sitemap: Kann Google jede wichtige Seite abrufen und aufnehmen?" },
      { t: "Canonicals", d: "Jede Seite nennt ihre gültige Adresse. Varianten mit Parametern oder anderer Schreibweise zählen nicht als doppelte Inhalte." },
      { t: "Strukturierte Daten", d: "Angaben nach schema.org als JSON-LD, etwa Firma, Leistungen und häufige Fragen – geprüft mit dem Test für Rich-Suchergebnisse von Google." },
    ],
    cta: "SEO-Analyse anfragen",
    Vis: SeoVis,
    Code: SeoCode,
  },
  {
    id: "geo",
    goal: "seo-geo",
    name: "GEO · KI-Sichtbarkeit",
    icon: "geo",
    claim: "Damit KI-Suchsysteme deine Seite als Quelle nennen.",
    checks: [
      { t: "Zugang für Crawler", d: "Wir prüfen in der robots.txt, welche Crawler von KI-Suchsystemen deine Inhalte abrufen dürfen – und ob das so gewollt ist." },
      { t: "Zitierfähige Inhalte", d: "Klare Fragen als Überschriften, direkte Antworten im ersten Absatz, Autor und Datum. Solche Stellen lassen sich als Quelle übernehmen." },
      { t: "Eindeutige Angaben", d: "Name, Leistungen und Standort überall gleich – im Text und in den strukturierten Daten –, damit Systeme dich sicher zuordnen." },
    ],
    cta: "GEO-Analyse anfragen",
    Vis: GeoVis,
    Code: GeoCode,
  },
  {
    id: "sea",
    goal: "sea-performance",
    name: "SEA · Google Ads",
    icon: "sea",
    claim: "Kampagnen, die auf Anfragen ausgerichtet sind statt auf Klicks.",
    checks: [
      { t: "Conversion-Messung", d: "Anfragen und Käufe werden als Conversions gemessen – mit Einwilligung über den Consent Mode von Google, damit Gebote auf echte Ergebnisse optimieren." },
      { t: "Suchbegriffe", d: "Wir lesen den Suchbegriffbericht regelmäßig und schließen unpassende Begriffe als auszuschließende Keywords aus." },
      { t: "Zielseiten", d: "Jede Anzeigengruppe führt auf eine passende Seite. Die Erfahrung auf der Zielseite fließt bei Google in die Bewertung der Anzeige ein." },
    ],
    cta: "Kampagnen-Analyse anfragen",
    Vis: SeaVis,
  },
  {
    id: "web",
    goal: "webdesign-highspeed",
    name: "Webdesign · High-Speed",
    icon: "web",
    claim: "Websites, die schnell laden und ohne Umwege zur Anfrage führen.",
    checks: [
      {
        t: "Core Web Vitals",
        d: (
          <>
            LCP, INP und CLS messen wir mit echten Nutzerdaten und im Labor. Google nennt als gute Werte: LCP bis 2,5 s, INP bis 200 ms,
            CLS bis 0,1 (Quelle:{" "}
            <a href="https://web.dev/articles/vitals" className={SRC} rel="noopener" target="_blank">
              web.dev
            </a>
            ).
          </>
        ),
      },
      { t: "Bilder und Schriften", d: "Moderne Bildformate (AVIF, WebP) in passender Größe je Bildschirm, Schriften lokal ausgeliefert statt von fremden Servern." },
      { t: "Barrierefreiheit", d: "Kontraste, Tastaturbedienung und Beschriftungen nach WCAG 2.2, Stufe AA." },
    ],
    cta: "Website-Analyse anfragen",
    Vis: WebVis,
    Code: WebCode,
  },
  {
    id: "shop",
    goal: "ecommerce-shopsysteme",
    name: "E-Commerce",
    icon: "shop",
    claim: "Onlineshops, in denen Kunden finden, was sie suchen, und ohne Hürden bezahlen.",
    checks: [
      { t: "Produktdaten", d: "Strukturierte Daten für Produkte mit Preis und Verfügbarkeit, dazu ein sauberer Produktfeed für das Google Merchant Center." },
      { t: "Checkout", d: "Wenige Schritte, Gastbestellung, gängige Zahlarten. Jeden Schritt messen wir einzeln, damit Abbrüche sichtbar werden." },
      { t: "Tracking mit Einwilligung", d: "E-Commerce-Ereignisse in GA4 (view_item, add_to_cart, begin_checkout, purchase) – erst nach Zustimmung." },
    ],
    cta: "Shop-Analyse anfragen",
    Vis: ShopVis,
  },
  {
    // Rolle «Grafik & Design» aus dem Netzwerk. Texte freigegeben (Dezember 2026).
    id: "grafik",
    goal: "grafik-design",
    name: "Grafik & Design",
    icon: "grafik",
    claim: "Damit man dich auf den ersten Blick erkennt.",
    intro: "Vom ersten Logo-Entwurf bis zum gedruckten Katalog: Wir gestalten alles, was deine Marke sichtbar macht – digital und auf Papier, aus einer Hand.",
    checksTitel: "Was wir gestalten",
    checks: [
      {
        t: "Logo und Erscheinungsbild",
        d: "Neues Logo oder Überarbeitung des bestehenden, dazu Farben, Schriften und ein kompakter Styleguide. Damit alles, was du zeigst, zusammenpasst. Inklusive Geschäftsausstattung wie Visitenkarten, Briefpapier und E-Mail-Signatur.",
      },
      {
        t: "Drucksachen",
        d: "Flyer, Broschüren, Produktkataloge, Plakate, Messematerial und alles, was gedruckt wird. Druckfertig angelegt, auf Wunsch inklusive Abstimmung mit der Druckerei.",
      },
      {
        t: "Gestaltung für Website und Shop",
        d: "Seitenlayouts, Bildwelten, Icons und Banner, die zu deiner Marke passen. Abgestimmt mit Webdesign und SEO, damit Gestaltung und Technik zusammen funktionieren.",
      },
      {
        t: "Social Media und Werbung",
        d: "Vorlagen für Posts und Stories, Profil- und Titelbilder, Grafiken für Anzeigen bei Google und Meta. Einheitlich, wiedererkennbar und leicht weiterzuverwenden.",
      },
    ],
    cta: "Gestaltung anfragen",
    Vis: GrafikVis,
    Code: () => <MarkenCheck quelle="start" kompakt />,
  },
];

export default function Services() {
  return (
    <section id="leistungen" data-nav="Leistungen" aria-labelledby="leistungen-titel" className="ca-sektion bg-ink-900 py-24 lg:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <BigTitle id="leistungen-titel" bold="Was wir können." thin="Und wie wir es prüfen." className="reveal text-fg lg:col-span-8" />
          <p className="reveal max-w-prose text-body text-fg-muted lg:col-span-4 lg:pb-3">
            Du musst nicht wissen, welche Disziplin dein Problem löst. Die Analyse zeigt es, der passende Spezialist übernimmt.
          </p>
        </div>

        <ol className="mt-16 border-t border-line">
          {SERVICES.map((s, i) => (
            <li key={s.id} id={`leistung-${s.id}`} className="grid scroll-mt-8 gap-10 border-b border-line py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <p className="ca-nr font-mono text-mono-sm text-fg-subtle">{String(i + 1).padStart(2, "0")}</p>
                  <LineIcon name={s.icon} size={40} className="text-fg" />
                </div>
                <h3 className="mt-2 text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-fg lg:text-[2.25rem]">{s.name}</h3>
                <p className="mt-3 max-w-prose text-lead text-fg-muted">{s.claim}</p>
                {s.intro && <p className="mt-4 max-w-prose text-body text-fg-muted">{s.intro}</p>}
                <h4 className="mt-8 text-small text-fg-subtle">{s.checksTitel ?? "Was wir technisch prüfen und umsetzen"}</h4>
                <dl className="mt-3 border-t border-line">
                  {s.checks.map((c) => (
                    <div key={c.t} className="border-b border-line py-4">
                      <dt className="text-[1.0625rem] font-medium text-fg">{c.t}</dt>
                      <dd className="mt-1 text-small text-fg-muted">{c.d}</dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => openFunnel({ goal: s.goal, source: "leistung" })}
                  className="group mt-7 inline-flex min-h-11 items-center gap-2 text-[1rem] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:text-signal hover:decoration-signal"
                >
                  {s.cta}
                  <Arrow className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              <div className="lg:col-span-7">
                <div className="grid-panel ca-panel rounded-md border border-line p-5 sm:p-6">
                  <s.Vis />
                </div>
                {s.Code && (
                  <div className="mt-6">
                    <s.Code />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
