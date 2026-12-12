import FunnelLink from "@/components/ui/FunnelLink";
import Arrow from "@/components/ui/Arrow";
import { ExampleTag } from "@/components/anim/Stage";
import { ReportingAnim } from "@/components/anim/Motifs";
import { WebVis, DocCode } from "@/components/visuals/ServiceVisuals";
import { btnPrimary } from "@/lib/ui";
import { Caption, ComicImage, Panel } from "./Parts";
import { RohrpostBild } from "@/components/visuals/Rohrpost";

/** Bildschirm im Panel: zeigt echte Elemente (Score, Messwerte, Code) */
function Screen({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`c-screen ${className}`}>{children}</div>;
}

const ROWS = [
  ["Verschlüsselung (HTTPS)", "in Ordnung"],
  ["Beschreibung für Google", "verbesserbar"],
  ["Bildbeschreibungen", "Problem"],
] as const;

function ScoreScreen() {
  return (
    <Screen className="c-screen-score">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[0.75rem] text-fg-muted">beispiel-kuechenstudio.de</p>
        <ExampleTag />
      </div>
      <p className="mt-2 flex items-baseline gap-1.5">
        <span className="text-[2.6rem] font-black leading-none tracking-[-0.04em] text-fg">64</span>
        <span className="font-mono text-[0.75rem] text-fg-muted">/100</span>
      </p>
      <ul className="mt-3 divide-y divide-line border-y border-line text-[0.8125rem]">
        {ROWS.map(([k, s]) => (
          <li key={k} className="flex justify-between gap-3 py-1.5">
            <span className="text-fg">{k}</span>
            <span className={`font-mono ${s === "in Ordnung" ? "c-ok" : s === "Problem" ? "text-bad" : "text-warn"}`}>{s}</span>
          </li>
        ))}
      </ul>
    </Screen>
  );
}

function FormScreen() {
  return (
    <Screen className="c-screen-form">
      <p className="font-mono text-[0.75rem] text-fg-muted">Schritt 2 von 4 · Website</p>
      <p className="mt-2 border-[2.5px] border-fg bg-ink-800 px-3 py-2 font-mono text-[0.875rem] text-fg">deine-website.de</p>
      <p className="mt-2 inline-block border-[2.5px] border-fg bg-signal px-3 py-1 text-[0.8125rem] font-bold text-on-signal">Weiter</p>
    </Screen>
  );
}

/**
 * «So arbeiten wir» als Comic-Strip mit fünf Panels in wechselnden Größen.
 * Testbilder: Ausschnitte aus dem Teambild in Comic-Behandlung; Jan ersetzt sie später.
 */
export default function ComicStrip() {
  return (
    <section id="ablauf" data-nav="Ablauf" aria-labelledby="c-ablauf-titel" className="c-page c-welt px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-content">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="c-ablauf-titel" className="c-h2">
            So arbeiten wir.
            <span className="block">In fünf Panels.</span>
          </h2>
          <Caption className="max-w-sm">Von der Anfrage zum Bericht. Jeder Schritt ist für dich sichtbar.</Caption>
        </div>

        <ol className="c-strip mt-10">
          <Panel as="li" cut="a" i={0} className="c-s1" innerClass="c-strip-inner" label="01 Anfrage">
            <ComicImage name="tisch" alt="Comic-Panel: zwei Personen am Laptop auf dem Sofa" position="50% 40%" className="absolute inset-0" />
            <Caption className="c-strip-cap">
              <span className="c-num">01</span> Anfrage. Du schickst uns Website und Ziel. Vier Fragen, keine Vorbereitung.
            </Caption>
            <FormScreen />
          </Panel>

          <Panel as="li" cut="b" i={1} className="c-s2" innerClass="c-strip-inner" label="02 Live-Analyse">
            <ComicImage name="laptop" alt="Comic-Panel: Hände am Laptop" position="50% 50%" className="absolute inset-0" />
            <Caption className="c-strip-cap">
              <span className="c-num">02</span> Die Live-Analyse prüft sieben Grundlagen. In Sekunden.
            </Caption>
            <ScoreScreen />
          </Panel>

          <Panel as="li" cut="c" i={2} className="c-s3" innerClass="c-strip-inner c-rohrpost" label="03 Ein Spezialist übernimmt">
            {/* Rohrpost: die Anfrage saust als Kapsel durch ein Rohr zur passenden Rolle */}
            <RohrpostBild />
            <Caption className="c-strip-cap">
              <span className="c-num">03</span> Der passende Spezialist übernimmt und meldet sich innerhalb von 48 Stunden.
            </Caption>
          </Panel>

          <Panel as="li" cut="d" i={3} className="c-s4" innerClass="c-strip-inner c-strip-screen" label="04 Umsetzung">
            <Caption className="c-strip-cap c-strip-cap-top">
              <span className="c-num">04</span> Umsetzung. Gemessen an echten Grenzwerten.
            </Caption>
            <div className="c-screen c-screen-wide">
              <WebVis />
            </div>
            <div className="c-screen c-screen-code">
              <DocCode
                file="next.config.js · Auszug"
                lines={[
                  <>module.exports = {"{"}</>,
                  <>{"  "}images: {"{"} formats: [&quot;image/avif&quot;, &quot;image/webp&quot;] {"}"},</>,
                  <>{"}"};</>,
                ]}
              />
            </div>
          </Panel>

          <Panel as="li" cut="a" i={4} className="c-s5" innerClass="c-strip-inner" label="05 Reporting">
            <ComicImage name="rechts" alt="Comic-Panel: konzentrierter Blick auf den Laptop" position="50% 35%" className="absolute inset-0" />
            <Caption className="c-strip-cap">
              <span className="c-num">05</span> Reporting. Vorher und nachher, gemessen.
            </Caption>
            <div className="c-screen c-screen-report">
              <ReportingAnim />
            </div>
          </Panel>
        </ol>

        <FunnelLink magnetic className={`${btnPrimary} mt-12`}>
          Mit Schritt 1 starten
          <Arrow />
        </FunnelLink>
      </div>
    </section>
  );
}
