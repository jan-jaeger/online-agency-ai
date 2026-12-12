"use client";

import { useEffect, useRef, useState } from "react";
import LineIcon, { type IconName } from "@/components/icons/LineIcon";
import FunnelLink from "@/components/ui/FunnelLink";
import Arrow from "@/components/ui/Arrow";
import BigTitle from "@/components/ui/BigTitle";
import { AnfrageAnim, AnalyseAnim, ReportingAnim, SpezialistAnim, UmsetzungAnim } from "@/components/anim/Motifs";
import { useDesktop, useInViewOnce } from "@/lib/motion";
import { btnPrimary } from "@/lib/ui";

const STEPS: { icon: IconName; title: string; time: string; text: string; Anim: (p: { play?: boolean }) => JSX.Element }[] = [
  {
    icon: "anfrage",
    title: "Anfrage",
    time: "jederzeit, von überall",
    text: "Du schickst uns deine Website und dein Ziel. Vier Fragen, keine Vorbereitung nötig.",
    Anim: AnfrageAnim,
  },
  {
    icon: "analyse",
    title: "KI-Analyse",
    time: "in wenigen Sekunden",
    text: "Die Live-Analyse ruft deine Seite ab und misst sieben technische Grundlagen. Das Ergebnis siehst du sofort, den ausführlichen Bericht bekommst du per E-Mail.",
    Anim: AnalyseAnim,
  },
  {
    icon: "spezialist",
    title: "Ein Spezialist übernimmt",
    time: "Rückmeldung innerhalb von 48 Stunden",
    text: "Der passende Mensch aus unserem Team bewertet das Ergebnis und meldet sich persönlich – mit einer klaren Empfehlung.",
    Anim: SpezialistAnim,
  },
  {
    icon: "umsetzung",
    title: "Umsetzung",
    time: "Zeitrahmen nach Absprache",
    text: "Wir setzen um, was vereinbart ist. Du bekommst ein fertiges Ergebnis, keine Dateien zum Selbermachen.",
    Anim: UmsetzungAnim,
  },
  {
    icon: "reporting",
    title: "Reporting",
    time: "vorher und nachher",
    text: "Wir messen erneut und vergleichen mit dem Ausgangswert. So siehst du, was die Arbeit gebracht hat.",
    Anim: ReportingAnim,
  },
];

/** Einzelnes Visual für Handy und ohne Fixierung: startet beim Erscheinen */
function InlineVis({ Anim }: { Anim: (p: { play?: boolean }) => JSX.Element }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(ref, 0.35);
  return (
    <div ref={ref} className="process-inline-img grid-panel mt-5 aspect-[4/3] rounded-md border border-line p-3">
      <Anim play={seen} />
    </div>
  );
}

/**
 * «So arbeiten wir»: fünf Schritte, je ein eigenes Visual (SVG, einmal ablaufend).
 * Desktop mit Bewegung: Abschnitt fixiert, höchstens drei Bildschirmhöhen,
 * Schritt-Wechsel aus HomeMotion. Sonst: Schritte untereinander.
 */
export default function Process() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const desktop = useDesktop();

  useEffect(() => {
    const on = (e: Event) => {
      setPinned(true);
      setActive((e as CustomEvent<number>).detail);
    };
    window.addEventListener("oa:process", on);
    return () => window.removeEventListener("oa:process", on);
  }, []);

  return (
    <section id="ablauf" data-nav="Ablauf" data-process aria-labelledby="ablauf-titel" className="process relative bg-ink-950">
      <div className="mx-auto grid max-w-content gap-12 px-5 py-24 sm:px-8 process-frame lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12">
        <div className="lg:col-span-5">
          <BigTitle id="ablauf-titel" size="section" bold="So arbeiten wir." thin="Von der Anfrage zum Bericht." className="reveal text-fg" />

          <ol className="relative mt-10">
            {/* Messlinie */}
            <span aria-hidden="true" className="absolute bottom-2 left-[23px] top-2 w-px bg-line" />
            <span aria-hidden="true" data-process-fill className="process-fill absolute bottom-2 left-[23px] top-2 w-px origin-top bg-signal" />
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                data-process-step
                className={`process-step reveal relative grid grid-cols-[48px_1fr] gap-x-5 pb-6 last:pb-0 ${
                  i === active ? "is-active" : i < active ? "is-done" : ""
                }`}
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center bg-ink-950 text-fg">
                  <LineIcon name={s.icon} size={40} />
                </span>
                <div>
                  <p className="font-mono text-mono-sm text-fg-subtle">
                    {String(i + 1).padStart(2, "0")} · {s.time}
                  </p>
                  <h3 className="mt-1 text-h3 font-semibold text-fg">{s.title}</h3>
                  <p className="process-text mt-2 max-w-prose text-body text-fg-muted">{s.text}</p>
                  {/* Handy und ohne Fixierung: eigenes Visual pro Schritt */}
                  <InlineVis Anim={s.Anim} />
                </div>
              </li>
            ))}
          </ol>

          <FunnelLink magnetic className={`${btnPrimary} mt-10`}>
            Mit Schritt 1 starten
            <Arrow />
          </FunnelLink>
        </div>

        {/* Desktop mit Bewegung: ein Rahmen, Visual des aktiven Schritts */}
        <div className="process-stack relative hidden aspect-[5/4] max-h-[80svh] w-full lg:col-span-7">
          {desktop && STEPS.map((s, i) => (
            <div key={s.title} className={`process-img grid-panel absolute inset-0 rounded-md border border-line p-6 ${i === active ? "is-active" : ""}`}>
              <s.Anim play={pinned && i === active} />
            </div>
          ))}
          <p className="absolute bottom-4 left-4 z-10 rounded-sm bg-ink-950/85 px-3 py-1.5 font-mono text-mono-sm text-fg">
            {String(active + 1).padStart(2, "0")} · {STEPS[active].title}
          </p>
        </div>
      </div>
    </section>
  );
}
