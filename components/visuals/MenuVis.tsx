"use client";

import { Stage } from "@/components/anim/Stage";

/** Kleine Visuals im Menü (statt Fotos): je Punkt eine Linien-Zeichnung, läuft beim Darüberfahren einmal ab */
const v = (d: number, t?: number) => ({ "--d": `${d}s`, ...(t ? { "--t": `${t}s` } : {}) }) as React.CSSProperties;

function Ablauf() {
  return (
    <>
      <line x1="60" y1="250" x2="340" y2="250" className="ln" />
      <line x1="60" y1="250" x2="340" y2="250" className="a-gx ln-a" style={v(0.1, 1.2)} />
      {[60, 130, 200, 270, 340].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="250" r="14" className="ln fl-s" />
          <text x={x} y="254" textAnchor="middle" className="tx" style={{ fontSize: 10 }}>{`0${i + 1}`}</text>
        </g>
      ))}
    </>
  );
}
function Leistungen() {
  return (
    <>
      {["SEO", "GEO", "SEA", "Web", "Shop"].map((t, i) => (
        <g key={t}>
          <text x="60" y={150 + i * 50} className="tx tx-f" style={{ fontSize: 14 }}>{t}</text>
          <line x1="130" y1={146 + i * 50} x2="340" y2={146 + i * 50} className="ln-d" />
          <line x1="130" y1={146 + i * 50} x2={180 + i * 32} y2={146 + i * 50} className="a-gx ln-a" style={v(0.1 + i * 0.1, 0.6)} />
        </g>
      ))}
    </>
  );
}
function Pruefen() {
  return (
    <>
      <rect x="60" y="120" width="280" height="200" className="ln fl-s" />
      {[150, 190, 230, 270].map((y, i) => (
        <rect key={y} x="80" y={y} width={[180, 120, 200, 90][i]} height="14" className="ln" />
      ))}
      <line x1="60" y1="130" x2="340" y2="130" className="a-scan ln-a" style={{ ...v(0.1, 1.2), ["--dist" as string]: "180px" }} />
      <text x="60" y="360" className="tx tx-f" style={{ fontSize: 30 }}>64</text>
      <text x="104" y="360" className="tx">/100</text>
    </>
  );
}
function Bekommst() {
  return (
    <>
      <rect x="100" y="90" width="200" height="270" className="ln fl-s" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1="120" y1={130 + i * 22} x2={160 + ((i * 37) % 100)} y2={130 + i * 22} className="a-gx ln" style={v(0.1 + i * 0.06, 0.4)} />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={i} x1="120" y1={300 + i * 14} x2={240 - i * 30} y2={300 + i * 14} className="a-gx ln-a" style={v(0.6 + i * 0.1, 0.4)} />
      ))}
    </>
  );
}
function Warum() {
  return (
    <>
      {["Anfrage", "Analyse", "Verteilzentrale", "Spezialist", "Bericht"].map((t, i) => (
        <g key={t}>
          <rect x="120" y={80 + i * 60} width="160" height="34" className={i === 2 ? "ln-a fl-s" : "ln fl-s"} />
          <text x="200" y={102 + i * 60} textAnchor="middle" className="tx tx-f" style={{ fontSize: 12 }}>{t}</text>
          {i < 4 && <line x1="200" y1={114 + i * 60} x2="200" y2={140 + i * 60} className="a-gy ln-a" style={{ ...v(0.1 + i * 0.15, 0.3), transformOrigin: "center top" }} />}
        </g>
      ))}
    </>
  );
}
function Team() {
  return (
    <>
      {["JJ", "··", "GD", "SM"].map((t, i) => (
        <g key={i}>
          <circle cx={130 + (i % 2) * 140} cy={170 + Math.floor(i / 2) * 120} r="40" className={i < 2 ? "ln-a" : "ln"} />
          <text x={130 + (i % 2) * 140} y={175 + Math.floor(i / 2) * 120} textAnchor="middle" className="tx tx-f" style={{ fontSize: 14 }}>{t}</text>
        </g>
      ))}
    </>
  );
}
function Fragen() {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <line x1="60" y1={110 + i * 44} x2="340" y2={110 + i * 44} className="ln-d" />
          <text x="60" y={100 + i * 44} className="tx" style={{ fontSize: 11 }}>{`F${i + 1}`}</text>
          <path d={`M330 ${96 + i * 44} v8 m-4 -4 h8`} className={i === 0 ? "ln-a" : "ln"} />
        </g>
      ))}
    </>
  );
}

function Grafik() {
  return (
    <>
      <rect x="110" y="110" width="120" height="120" rx="28" className="ln-a" />
      <path d="M148 132v76M148 182a22 22 0 1 0 44 0a22 22 0 1 0 -44 0" pathLength={1} className="a-draw ln-a" style={v(0.15, 0.6)} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={110 + i * 46} y="270" width="34" height="34" className={i === 0 ? "a-pop fl-a" : "a-pop ln fl-s"} style={v(0.3 + i * 0.12, 0.3)} />
      ))}
      <text x="110" y="350" className="tx tx-f" style={{ fontSize: 12 }}>Logo · Farben · Schrift</text>
    </>
  );
}

const MAP: Record<string, () => JSX.Element> = {
  grafik: Grafik,
  ablauf: Ablauf,
  leistungen: Leistungen,
  pruefen: Pruefen,
  bekommst: Bekommst,
  warum: Warum,
  team: Team,
  fragen: Fragen,
};

export default function MenuVis({ id, play }: { id: string; play: boolean }) {
  const Vis = MAP[id] ?? Ablauf;
  return (
    <Stage play={play} label="">
      <svg viewBox="0 0 400 440" className="vis h-full w-full" aria-hidden="true">
        <Vis />
      </svg>
    </Stage>
  );
}
