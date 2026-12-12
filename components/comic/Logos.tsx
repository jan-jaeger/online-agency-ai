/**
 * Logo (Entscheidung Dezember 2026: Vorschlag A). Bildzeichen ohne Personen:
 * gelbe Sprechblase mit «oa» – Dialog, wir antworten. Tusche-Schwarz plus Druckfarbe.
 * Favicon und App-Symbol nutzen eine vereinfachte Fassung (app/icon.svg).
 * Die verworfenen Vorschläge B und C liegen nur noch in backups/.
 */

const INK = "var(--tusche, #111)";
const ACC = "rgb(var(--accent))";

export function MarkA({ size = 40, className = "" }: { size?: number; className?: string }) {
  const blase = "M9 4h22a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H19l-9 7.5 1.6-7.5H9a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z";
  return (
    <svg aria-hidden="true" viewBox="0 0 42 42" width={size} height={size} className={className}>
      <path d={blase} transform="translate(2.5 2.5)" fill={INK} />
      <path d={blase} fill={ACC} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <text x="20" y="22.2" textAnchor="middle" fontFamily="var(--font-geist), Arial, sans-serif" fontWeight="900" fontSize="15.5" letterSpacing="-0.6" fill={INK}>
        oa
      </text>
    </svg>
  );
}

/** Bildzeichen mit Schriftzug für den Kopf */
export function ComicLogo() {
  return (
    <span className="logo-v">
      <MarkA className="logo-mark" />
      <span className="wm wm-a">
        online-<span className="wm-marker">Agency</span>
        <span className="wm-ai">.ai</span>
      </span>
    </span>
  );
}

/** Nur das Bildzeichen (Kapitelregister) */
export function ComicMark({ size = 36 }: { size?: number }) {
  return <MarkA size={size} className="logo-m" />;
}
