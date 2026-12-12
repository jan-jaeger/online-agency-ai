/**
 * Bausteine der Comic-Variante: Panel (Rahmen, schräger Schnitt, Rasterschatten),
 * Comic-Bild (Tusche + Druckfarbe als Raster), Sprechblase, Erzählerkasten.
 * Farben kommen aus den Variablen; die Druckfarbe folgt ?akzent=.
 */
type Cut = "gerade" | "a" | "b" | "c" | "d";

export function Panel({
  children,
  cut = "gerade",
  i = 0,
  className = "",
  innerClass = "",
  as: Tag = "div",
  label,
}: {
  children: React.ReactNode;
  cut?: Cut;
  i?: number;
  className?: string;
  innerClass?: string;
  as?: "div" | "li" | "section";
  label?: string;
}) {
  return (
    <Tag className={`c-panel c-cut-${cut} ${className}`} style={{ ["--i" as string]: i }} aria-label={label}>
      <div className="c-frame">
        <div className={`c-inner ${innerClass}`}>
          {children}
        </div>
      </div>
    </Tag>
  );
}

const IMG: Record<string, { w: number; h: number; small?: string }> = {
  titel: { w: 1600, h: 1307, small: "titel-klein" },
  laptop: { w: 900, h: 586 },
  links: { w: 700, h: 700 },
  rechts: { w: 700, h: 700 },
  fenster: { w: 600, h: 1246 },
  tisch: { w: 1200, h: 764 },
  koepfe: { w: 320, h: 320 },
};

/** Comic-Bild: Tusche-Ebene als Bild, Druckfarbe als eingefärbte Rasterfläche darunter */
export function ComicImage({ name, alt, className = "", position = "center", priority = false }: { name: keyof typeof IMG; alt: string; className?: string; position?: string; priority?: boolean }) {
  const m = IMG[name];
  const base = `/img/comic/${name}`;
  const small = m.small ? `/img/comic/${m.small}` : base;
  return (
    <div
      className={`c-img ${className}`}
      style={
        {
          "--ton-s": `url(${small}-ton.png)`,
          "--ton-l": `url(${base}-ton.png)`,
          "--pos": position,
        } as React.CSSProperties
      }
    >
      <div className="c-zoom">
        <span aria-hidden="true" className="c-ton" />
        {/* eslint-disable-next-line @next/next/no-img-element -- zweifarbiges PNG mit Transparenz, bereits kleiner als WebP */}
        <img
          src={`${base}-tusche.png`}
          srcSet={m.small ? `${small}-tusche.png 900w, ${base}-tusche.png ${m.w}w` : undefined}
          sizes={m.small ? "(min-width: 1024px) 60vw, 100vw" : undefined}
          width={m.w}
          height={m.h}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="c-tusche"
        />
      </div>
    </div>
  );
}

export function Bubble({ children, by, tail = "unten-links", className = "" }: { children: React.ReactNode; by?: string; tail?: "unten-links" | "unten-rechts" | "unten-mitte" | "oben-links"; className?: string }) {
  return (
    <div className={`c-bubble c-tail-${tail} ${className}`}>
      {/* Rolle als Namensschild oben links am Rand (v14), in der Blase nur die Aussage */}
      {by && <span className="c-namensschild">{by}</span>}
      <p className="c-bubble-text">{children}</p>
    </div>
  );
}

export function Caption({ children, className = "", as: Tag = "p" }: { children: React.ReactNode; className?: string; as?: "p" | "div" | "h3" }) {
  return <Tag className={`c-caption ${className}`}>{children}</Tag>;
}
