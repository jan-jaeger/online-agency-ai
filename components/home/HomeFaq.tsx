"use client";

import BigTitle from "@/components/ui/BigTitle";
import { useId, useState } from "react";
import { FAQS_HOME } from "@/lib/faqHome";

export default function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="fragen" data-nav="Fragen" aria-labelledby="fragen-titel" className="ca-sektion c-klar cv-auto py-24 lg:py-36">
      <div className="mx-auto grid max-w-content gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <BigTitle id="fragen-titel" size="section" bold="Häufige Fragen." thin="Kurz beantwortet." className="reveal text-fg" />
          <p className="reveal mt-5 max-w-prose text-body text-fg-muted">
            Deine Frage ist nicht dabei? Schreib uns, wir antworten persönlich.
          </p>
        </div>

        <div className="ca-panel ca-faq-liste reveal border-t border-line lg:col-span-8">
          {FAQS_HOME.map((f, i) => {
            const isOpen = open === i;
            const panel = `${uid}-p${i}`;
            return (
              <div key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[1.1875rem] font-medium leading-snug text-fg transition-colors hover:text-signal"
                  >
                    {f.q}
                    <span aria-hidden="true" className="ca-faq-icon relative h-4 w-4 shrink-0">
                      <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-current" />
                      <span
                        className={`absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 ${
                          isOpen ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div id={panel} hidden={!isOpen} className="pb-7">
                  <p className="max-w-prose text-body text-fg-muted">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
