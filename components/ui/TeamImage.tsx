import Image from "next/image";
import { TEAM_ALT } from "@/lib/site";
import { ComicImage } from "@/components/comic/Parts";

/**
 * Illustration: zwei Spezialisten aus dem Netzwerk am Laptop – die einzige Darstellung von
 * Menschen auf der Seite. Drei Fassungen, umschaltbar über ?team=a|b|c (Standard b):
 *   A  Original, farbig
 *   B  Duoton: Graustufenbild, per CSS mit der Akzentfarbe eingefärbt (Lichter), Schatten Anthrazit
 *   C  Linienfassung: nur Konturen in Akzentfarbe auf Schwarz
 * B und C folgen damit automatisch jeder Akzentfarbe. Ausgeliefert als AVIF/WebP über next/image.
 * Nicht sichtbare Fassungen sind display:none und werden mit loading="lazy" nicht geladen.
 */
const FULL = { w: 1136, h: 928 };

function Variants({
  kind,
  sizes,
  className,
  priority = false,
}: {
  kind: "voll" | "koepfe";
  sizes: string;
  className: string;
  priority?: boolean;
}) {
  const base = kind === "voll" ? "team" : "koepfe";
  const dim = kind === "voll" ? FULL : { w: 320, h: 320 };
  const common = { width: dim.w, height: dim.h, sizes, alt: TEAM_ALT, className: "h-full w-full object-cover" };
  // nur die Standardfassung B vorladen
  const pos = className.includes("absolute") ? "" : "relative";
  return (
    <>
      <div className={`team-v team-v-a ${pos} ${className}`}>
        <Image src={`/img/team/${base}-a.jpg`} {...common} />
      </div>
      <div className={`team-v team-v-b team-tint ${pos} ${className}`}>
        <Image src={`/img/team/${base}-b.png`} {...common} priority={priority} />
      </div>
      <div className={`team-v team-v-c team-tint team-tint-c ${pos} ${className}`}>
        <Image src={`/img/team/${base}-c.png`} {...common} />
      </div>
      {/* Comic-Stil (Standard): dieselbe Comic-Behandlung wie alle Bilder */}
      <div className={`team-v team-v-comic ${pos} ${className}`}>
        <ComicImage name={kind === "voll" ? "titel" : "koepfe"} alt={TEAM_ALT} className="h-full w-full" />
      </div>
    </>
  );
}

/** Ganzes Bild (Abschnitt «Wer dahinter steht») */
export function TeamPicture({ sizes, className = "", priority = false }: { sizes: string; className?: string; priority?: boolean }) {
  return <Variants kind="voll" sizes={sizes} className={`overflow-hidden ${className}`} priority={priority} />;
}

/** Runder Ausschnitt mit beiden Köpfen (Kontaktleiste, Anfrage-Bereich) */
export function TeamHeads({ size, className = "" }: { size: number; className?: string }) {
  return (
    <span className={`block ${className}`} style={{ width: size, height: size }}>
      <Variants kind="koepfe" sizes={`${size}px`} className="h-full w-full overflow-hidden rounded-full" />
    </span>
  );
}
