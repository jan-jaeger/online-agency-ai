/** Gestrichelt markierter Platzhalter – vor Livegang ersetzen. `large` übernimmt Schriftgröße der Umgebung (z. B. Überschriften). */
export default function Placeholder({ children, large = false }: { children: React.ReactNode; large?: boolean }) {
  return <span className={large ? "placeholder placeholder-lg" : "placeholder"}>{children}</span>;
}

/** Text aus den Einstellungen: gestrichelt markiert, solange er noch ein [PLATZHALTER …] ist */
export function Maybe({ text }: { text: string }) {
  return text.startsWith("[PLATZHALTER") ? <Placeholder>{text}</Placeholder> : <>{text}</>;
}
