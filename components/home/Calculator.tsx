"use client";

import { useId, useState } from "react";
import Arrow from "@/components/ui/Arrow";
import { prefillFunnel } from "@/lib/funnelBus";
import { btnPrimary } from "@/lib/ui";

const euro = (v: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);
const num = (v: number, d = 0) =>
  new Intl.NumberFormat("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
  hint?: string;
}) {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-small font-medium text-fg">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-[1rem] text-fg">
          {format(value)}
        </output>
      </div>
      {hint && <p className="mt-1 text-[0.8125rem] text-fg-subtle">{hint}</p>}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={format(value)}
        className="range mt-2"
        style={{ ["--fill" as string]: `${fill}%` }}
      />
    </div>
  );
}

/**
 * Umsatzrechner: grobe Schätzung. Die Steigerung der Conversion-Rate ist
 * eine einstellbare Annahme, keine Zusage.
 */
export default function Calculator() {
  const [visitors, setVisitors] = useState(2000);
  const [rate, setRate] = useState(1.2);
  const [value, setValue] = useState(150);
  const [uplift, setUplift] = useState(0.8);

  const extraPerMonth = visitors * (uplift / 100) * value;
  const extraCustomers = visitors * (uplift / 100);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
      <div className="space-y-7">
        <Slider label="Besucher pro Monat" value={visitors} min={200} max={20000} step={100} onChange={setVisitors} format={(v) => num(v)} />
        <Slider
          label="Aktuelle Conversion-Rate"
          hint="Anteil der Besucher, die anfragen oder kaufen"
          value={rate}
          min={0.2}
          max={5}
          step={0.1}
          onChange={setRate}
          format={(v) => `${num(v, 1)} %`}
        />
        <Slider label="Durchschnittlicher Auftragswert" value={value} min={20} max={2000} step={10} onChange={setValue} format={euro} />
        <div className="border border-dashed border-line-strong p-4">
          <Slider
            label="Annahme: Steigerung der Conversion-Rate"
            hint="Einstellbare Annahme, kein Versprechen. Was realistisch ist, hängt von deiner Ausgangslage ab."
            value={uplift}
            min={0.1}
            max={2}
            step={0.1}
            onChange={setUplift}
            format={(v) => `+${num(v, 1)} Pp.`}
          />
        </div>
      </div>

      <div className="flex flex-col border-t border-line-strong pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
        <p className="text-small text-fg-muted">Möglicher Mehrumsatz bei dieser Annahme</p>
        <p className="mt-3 whitespace-nowrap font-mono text-[clamp(2.5rem,4.2vw,3.75rem)] font-medium leading-none tracking-[-0.04em] text-signal" aria-live="polite">
          {euro(extraPerMonth * 12)}
        </p>
        <p className="mt-2 text-small text-fg-muted">pro Jahr · {euro(extraPerMonth)} pro Monat</p>
        <p className="mt-6 max-w-prose text-small text-fg-subtle">
          Rechnung: {num(visitors)} Besucher × {num(uplift, 1)} Prozentpunkte mehr Conversion ({num(rate, 1)} % →{" "}
          {num(rate + uplift, 1)} %) = rund {num(extraCustomers, 0)} zusätzliche Anfragen oder Käufe pro Monat ×{" "}
          {euro(value)}.
        </p>
        <div className="mt-auto pt-8">
          <h3 className="text-h3 font-semibold text-fg">Wie holen wir das Potenzial?</h3>
          <p className="mt-2 max-w-prose text-body text-fg-muted">
            Ob die Annahme für deine Website realistisch ist und welche Hebel zuerst wirken, klären wir in vier kurzen Schritten.
          </p>
          <button type="button" onClick={() => prefillFunnel({ source: "rechner" })} className={`${btnPrimary} mt-4`}>
            Potenzial prüfen lassen
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}
