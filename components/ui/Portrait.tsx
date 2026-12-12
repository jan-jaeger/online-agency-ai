import { TeamHeads, TeamPicture } from "./TeamImage";

interface PortraitProps {
  /** Breite in px (Höhe ergibt sich aus dem Seitenverhältnis) */
  width: number;
  ratio?: "square" | "portrait";
  round?: boolean;
  priority?: boolean;
  className?: string;
  /** früher: Initialen statt Platzhalter – jetzt immer der Ausschnitt aus der Illustration */
  compact?: boolean;
  sizes?: string;
}

/**
 * Ansprechpartner: Ausschnitt aus der Team-Illustration (zwei Spezialisten aus dem Netzwerk).
 * Rund: beide Köpfe. Groß (Unterseiten): Bild im Hochformat.
 */
export default function Portrait({ width, ratio = "portrait", round = false, priority = false, className = "", sizes }: PortraitProps) {
  if (round) return <TeamHeads size={width} className={className} />;
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: ratio === "square" ? "1 / 1" : "4 / 5" }}>
      <TeamPicture sizes={sizes ?? `${width}px`} priority={priority} className="absolute inset-0 rounded-md [&_img]:object-[62%_50%]" />
    </div>
  );
}
