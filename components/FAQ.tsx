"use client";

import { useId, useState } from "react";
import { FAQS } from "@/lib/faq";

/** Häufige Fragen der Unterseiten – Fragen und Antworten unverändert aus lib/faq.ts */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" data-nav="FAQ" className="ca-sektion py-24 lg:py-32">
      <div className="mx-auto grid max-w-content gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <p className="ca-label inline-flex items-center gap-3 text-small text-fg-muted">
            <span aria-hidden="true" className="ca-marker h-px w-8 bg-signal" />
            Häufige Fragen
          </p>
          <h2 className="mt-4 text-h2 font-semibold text-fg">Bevor du startest</h2>
        </div>

        <div className="ca-panel ca-faq-liste border-t border-line lg:col-span-8">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const panel = `${uid}-p${i}`;
            return (
              <div key={faq.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[1.1875rem] font-medium leading-snug text-fg transition-colors hover:text-signal"
                  >
                    <span>{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className={`ca-faq-plus shrink-0 font-mono text-[1.25rem] leading-none text-signal transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div id={panel} hidden={!isOpen} className="pb-7">
                  <p className="max-w-prose text-body text-fg-muted">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
