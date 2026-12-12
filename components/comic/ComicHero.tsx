"use client";

import { useState } from "react";
import { LeadInput, LeadResult, type LeadState } from "@/components/lead/LeadAnalyzer";
import { Bubble, Caption, ComicImage, Panel } from "./Parts";
import { SITE, TEAM_ALT } from "@/lib/site";

/**
 * Comic-Startbereich: großes Titel-Panel mit dem Teambild, Überschrift im
 * Erzählerkasten, zwei Sprechblasen mit Rollen (keine Namen), daneben die echte Live-Analyse als Panel.
 * Das Ergebnis erscheint als eigenes breites Panel darunter.
 */
export default function ComicHero() {
  const [state, setState] = useState<LeadState>({ phase: "idle" });
  return (
    <section id="start" data-nav="Start" aria-labelledby="c-start-titel" className="c-page px-4 pb-10 pt-6 sm:px-8 lg:px-12 lg:pb-14 lg:pt-10">
      <div className="c-hero-grid mx-auto grid max-w-content gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Titel-Panel (Comic-Ebene, auch in ?stil=comic-mix) */}
        <Panel cut="a" i={0} className="c-welt c-hero-titelpanel lg:col-span-8" innerClass="c-hero-inner">
          <div className="c-hero-title">
            <Caption as="div" className="c-caption-lg">
              {/* Einzige H1 der Startseite, gleicher Wortlaut wie bisher */}
              <h1 id="c-start-titel">
                <span className="c-h1 block">
                  <span className="block">Mehr Sichtbarkeit.</span>{" "}
                  <span className="block">Mehr Anfragen.</span>
                </span>{" "}
                <span className="c-caption-sub block">Von Spezialisten, die von überall liefern.</span>
              </h1>
            </Caption>
          </div>
          <div className="c-hero-pic">
            <ComicImage name="titel" alt={TEAM_ALT} className="c-hero-img" priority />
            {/* Rollen statt Namen: links Grafik & Design, rechts SEO & Web */}
            <Bubble by="Grafik & Design" tail="unten-rechts" className="c-hero-bubble c-hero-bubble-l">
              Ich sorge dafür, dass man dich erkennt.
            </Bubble>
            <Bubble by="SEO & Web" tail="unten-links" className="c-hero-bubble c-hero-bubble-r">
              Ich sorge dafür, dass man dich findet.
            </Bubble>
          </div>
        </Panel>

        {/* Live-Analyse: im Voll-Comic ein Panel, in comic-mix die echte Analyse, die aus dem Panel «herausspringt» */}
        <Panel cut="b" i={1} className="c-echt c-hero-analyse c-narrow lg:col-span-4" innerClass="flex flex-col justify-between gap-6 p-6 sm:p-7">
          <svg aria-hidden="true" className="c-burst" viewBox="0 0 120 120">
            <polygon points="60,2 70,34 98,12 86,44 118,40 92,62 116,84 84,80 92,112 66,90 52,118 46,86 16,104 30,76 2,66 32,54 12,26 42,36" />
          </svg>
          <div>
            <p className="c-kicker">Live-Analyse<span className="c-echt-hinweis"> · ab hier echt</span></p>
            <p className="mt-3 text-[1.6rem] font-black leading-[1.05] tracking-[-0.03em] text-fg">Sieben Grundlagen. Ein Ergebnis. Ohne Anmeldung.</p>
          </div>
          <LeadInput onState={setState} big label="Adresse deiner Website" quelle="start" />
          <p className="text-small text-fg-muted">
            Erste persönliche Rückmeldung {SITE.responseTime}.
          </p>
        </Panel>

        {state.phase !== "idle" && (
          <Panel cut="c" i={0} className="c-echt c-hero-ergebnis lg:col-span-12" innerClass="p-6 sm:p-8 lg:p-10">
            <div id="ergebnis" className="c-klar scroll-mt-24">
              <LeadResult state={state} />
            </div>
          </Panel>
        )}
      </div>
    </section>
  );
}
