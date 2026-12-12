import type { ReactNode } from "react";
import { btnSecondary } from "@/lib/ui";
import Arrow from "./ui/Arrow";
import SubHeroLead, { type SubKontext } from "./SubHeroLead";
import { GeoVis, GrafikVis, MetaVis, SeaVis, SeoVis, ShopVis, WebVis } from "./visuals/ServiceVisuals";
import { TopoLines } from "./home/HeroScan";

/**
 * Startbereich der Unterseiten (/seo-geo, /grafikdesign, /standorte/…/…).
 * Stil wie die Startseite: Label als Mono-Plakette, Visual der Leistung im Comic-Panel,
 * das echte Analyse-Feld im Kopfbereich, Zusagen als Sticker. Texte kommen unverändert
 * über die Props; der Button-Text der Seite steht jetzt auf dem Prüf-Button.
 */

const DEFAULT_TRUST_BADGES = ["100% Kostenlos", "Ohne Anmeldung", "Rückmeldung in 48h"];

/** Visual je Leistung (Zuordnung wie auf der Startseite) */
export type HeroVisualName = "seo" | "geo" | "sea" | "meta" | "web" | "shop" | "grafik" | "topo";
const VISUAL: Record<Exclude<HeroVisualName, "topo">, () => JSX.Element> = {
  seo: SeoVis,
  geo: GeoVis,
  sea: SeaVis,
  meta: MetaVis,
  web: WebVis,
  shop: ShopVis,
  grafik: GrafikVis,
};

export function HeroVisual({ name, ort }: { name: HeroVisualName; ort?: string }) {
  if (name === "topo") {
    return (
      <div className="ca-vis-panel grid-panel ca-panel rounded-md border border-line p-0">
        <div className="ca-topo">
          <TopoLines />
          {ort && (
            <span aria-hidden="true" className="ca-pin left-[44%] top-[24%]">
              <span className="ca-pin-dot" />
              <span className="ca-pin-name">{ort}</span>
            </span>
          )}
        </div>
      </div>
    );
  }
  const Vis = VISUAL[name];
  return (
    <div className="ca-vis-panel grid-panel ca-panel rounded-md border border-line p-5 sm:p-6">
      <Vis />
    </div>
  );
}

/** Zusagen: «kostenlos» und «48 h» als Sticker, der Rest ruhig */
export function Zusagen({ items, className = "" }: { items: string[]; className?: string }) {
  let n = 0;
  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-4 text-small text-fg-muted ${className}`}>
      {items.map((badge) => {
        const sticker = /kostenlos|48/i.test(badge);
        return (
          <li key={badge} className={sticker ? `ca-sticker ${n++ % 2 ? "ca-sticker-2" : ""}` : "ca-zusage-ruhig"}>
            {badge}
          </li>
        );
      })}
    </ul>
  );
}

interface CtaLink {
  label: string;
  href: string;
}

interface HeroProps {
  badgeText?: ReactNode;
  heading?: ReactNode;
  subtext?: ReactNode;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
  trustBadges?: string[];
  /** Ohne Funktion (Laufband entfernt), bleibt für bestehende Aufrufe erhalten */
  showMarquee?: boolean;
  /** Visual der Leistung im Panel rechts */
  visual?: HeroVisualName;
  /** Quelle für Anfragen: Leistung, Stadt, vorausgewähltes Funnel-Ziel */
  kontext?: SubKontext;
  /** Sidekick-Sprechblase im Kopfbereich (Schlüssel aus lib/sidekick.ts, Standard «top») */
  sidekick?: string;
  /** Statt des Analyse-Felds nur Buttons (z. B. /grafikdesign mit Marken-Check als Lead) */
  ohneAnalyse?: boolean;
}

export default function Hero(props: HeroProps) {
  const {
    badgeText = "KI-Analyse in wenigen Sekunden + Rückmeldung in 48 Std.",
    primaryCta = { label: "Jetzt System testen", href: "#analyse" },
    secondaryCta = { label: "Wie es funktioniert", href: "#system" },
    trustBadges = DEFAULT_TRUST_BADGES,
    visual = "seo",
    kontext = { leistung: null, stadt: null },
    sidekick,
    ohneAnalyse = false,
  } = props;

  const heading = props.heading ?? (
    <>
      KI bringt die <span className="text-signal">Geschwindigkeit</span>.
      <br />
      Wir die schlüsselfertige <span className="text-signal">Umsetzung</span>.
    </>
  );

  const subtext = props.subtext ?? (
    <>
      Klassische Agenturen sind zu langsam. Reine KI-Tools lassen dich mit dem Code und den Design-Dateien allein.{" "}
      <span className="text-fg">online-Agency.ai</span> kombiniert das Beste aus beiden Welten: Lass SEO & GEO, SEA
      & Performance Marketing, dein Webdesign oder deinen Onlineshop sofort von unserer KI analysieren – und lehne
      dich zurück, während dein persönlicher Ansprechpartner das komplette System schlüsselfertig für dich baut und
      live schaltet.
    </>
  );

  const text = (
    <>
      <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
        <span aria-hidden="true" className="h-px w-8 bg-signal" />
        {badgeText}
      </p>

      <h1 className="mt-6 text-display [hyphens:manual] font-semibold text-fg [&_.text-glow]:[text-shadow:none] [&_.text-signal-500]:text-signal">
        {heading}
      </h1>

      <p className="mt-7 max-w-[40rem] text-lead text-fg-muted [&_.text-white\/85]:text-fg [&_.text-white\/50]:text-fg-subtle">
        {subtext}
      </p>
    </>
  );

  // zweiter Weg: als Button (ohne Analyse-Feld) bzw. als ruhiger Link unter dem Feld
  const zweiter = ohneAnalyse ? (
    <a href={secondaryCta.href} className={btnSecondary}>
      {secondaryCta.label}
    </a>
  ) : (
    <a
      href={secondaryCta.href}
      className="group inline-flex min-h-11 items-center gap-2 text-[1rem] font-semibold text-fg underline decoration-line-strong decoration-2 underline-offset-[6px] transition-colors hover:decoration-signal"
    >
      {secondaryCta.label}
      <Arrow className="transition-transform group-hover:translate-x-1" />
    </a>
  );

  return (
    <section
      id="top"
      data-nav="Start"
      data-sidekick={sidekick}
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-center py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        {ohneAnalyse ? (
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              {text}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href={primaryCta.href} className="btn-p inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-signal px-6 py-3 text-[1rem] font-semibold text-on-signal transition-colors hover:bg-signal-strong">
                  {primaryCta.label}
                </a>
                {zweiter}
              </div>
              <Zusagen items={trustBadges} className="mt-9" />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <HeroVisual name={visual} ort={kontext.stadt ?? undefined} />
            </div>
          </div>
        ) : (
          <SubHeroLead
            button={primaryCta.label}
            kontext={kontext}
            text={text}
            visual={<HeroVisual name={visual} ort={kontext.stadt ?? undefined} />}
            danach={
              <>
                <div className="mt-4">{zweiter}</div>
                <Zusagen items={trustBadges} className="mt-9" />
              </>
            }
          />
        )}
      </div>
    </section>
  );
}
