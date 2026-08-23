"use client";

import { useEffect, useState } from "react";

/**
 * Rein dekorative Punkte, verteilt über mehrere Kontinente — sollen NICHT
 * als Behauptung "wir haben hier ein Büro" gelesen werden, sondern einfach
 * die "wir arbeiten global" -Atmosphäre erzeugen. Deshalb bewusst ohne
 * Städtenamen/Labels und ohne Verlinkung zu echten Standort-Daten.
 * Positionen sind grobe %-Koordinaten auf public/world-map-dots.webp.
 */
const PULSE_POINTS: { x: number; y: number }[] = [
  { x: 52.8, y: 27.7 }, // Mitteleuropa
  { x: 50.8, y: 34.6 }, // Mittelmeerraum
  { x: 47, y: 44 }, // Naher Osten
  { x: 24, y: 33 }, // Ostküste USA
  { x: 78.5, y: 46 }, // Südostasien
  { x: 82, y: 25 }, // Ostasien
  { x: 58, y: 25 }, // Nordeuropa
  { x: 89, y: 61 }, // Australien
];

const INTERVAL_MS = 1800;

export default function LocationsMap() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % PULSE_POINTS.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="standorte-karte" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-signal-500">
            Standortunabhängig
          </p>
          <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ein Team. Kein fester Ort.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/55">
            Unser Team arbeitet komplett standortunabhängig — für Kunden in
            ganz Deutschland und international.
          </p>
        </div>

        <div
          data-cursor-hover
          className="relative mx-auto mt-14 aspect-[1400/707] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-void-950/40"
        >
          {/* Gepunktete Weltkarte als Hintergrundgrafik */}
          <img
            src="/world-map-dots.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Alle Punkte als ruhige, leicht sichtbare Basis-Marker */}
          {PULSE_POINTS.map((point, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal-500 transition-all duration-500"
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
                width: i === activeIndex ? "10px" : "5px",
                height: i === activeIndex ? "10px" : "5px",
                opacity: i === activeIndex ? 1 : 0.35,
                boxShadow: i === activeIndex ? "0 0 16px 4px rgba(0,255,102,0.55)" : "none",
              }}
            >
              {i === activeIndex && (
                <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-signal-500 opacity-75" />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
