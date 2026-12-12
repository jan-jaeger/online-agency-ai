import HeroLead from "./HeroLead";
import { TopoLines } from "./HeroScan";

const BOLD = ["Mehr", "Sichtbarkeit.", "Mehr", "Anfragen."];
const THIN = ["Von", "Spezialisten,", "die", "von", "überall", "liefern."];

/**
 * Startbereich «Höhenlinien»: Überschrift steht sofort (Wort für Wort nur beim
 * ersten Laden), dahinter Berge als Höhenlinien, davor der Live-Scan. Die Eingabe
 * der eigenen Adresse startet denselben Scan mit echten Werten.
 */
export default function HomeHero() {
  let i = 0;
  const word = (w: string, accentDot: boolean) => (
    <span key={w + i}>
      <span className="hero-word" style={{ ["--i" as string]: i++ }}>
        {accentDot && w.endsWith(".") ? (
          <>
            {w.slice(0, -1)}
            <span className="text-signal">.</span>
          </>
        ) : (
          w
        )}
      </span>{" "}
    </span>
  );
  return (
    <section id="start" data-nav="Start" aria-labelledby="start-titel" className="hero relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[180px] h-[760px] opacity-90 [mask-image:linear-gradient(to_bottom,#000_80%,transparent)] lg:top-[220px]">
        <TopoLines />
      </div>
      <div className="relative z-10 px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-12">
        <div className="mx-auto max-w-content">
          <p className="text-small text-fg-muted">SEO, Google Ads, Webdesign und Onlineshops · ortsunabhängig</p>
          <h1 id="start-titel" className="hero-title mt-5 text-fg">
            <span className="block text-big font-[780]">
              <span className="block">{BOLD.slice(0, 2).map((w) => word(w, true))}</span>
              <span className="block">{BOLD.slice(2).map((w) => word(w, true))}</span>
            </span>
            <span className="mt-3 block text-[clamp(1.6rem,3.4vw,3.25rem)] font-[200] leading-[1.05] tracking-[-0.035em]">
              {THIN.map((w) => word(w, false))}
            </span>
          </h1>
          <div className="mt-8 lg:mt-10">
            <HeroLead />
          </div>
        </div>
      </div>
    </section>
  );
}
