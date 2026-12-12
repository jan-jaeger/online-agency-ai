import Link from "next/link";
import { AusgabeMonat, CookieButton, FooterAnalyse, FooterMotion } from "./FooterParts";
import FunnelLink from "@/components/ui/FunnelLink";
import Arrow from "@/components/ui/Arrow";
import { MarkA } from "./Logos";
import { SITE } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

/** «Inhalt» der Heft-Rückseite: Kapitel der Startseite */
const INHALT = [
  { n: "01", label: "Leistungen", href: "/#leistungen" },
  { n: "02", label: "So arbeiten wir", href: "/#ablauf" },
  { n: "03", label: "Analyse", href: "/#pruefen" },
  { n: "04", label: "Das Netzwerk", href: "/#team" },
  { n: "05", label: "FAQ", href: "/#fragen" },
  { n: "06", label: "Grafik & Design", href: "/grafikdesign" },
];

/** Dekorativer Strichcode: feste Strichbreiten, keine echte Nummer */
const STRICHE = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 3];

function Strichcode() {
  let x = 6;
  const bars: { x: number; w: number }[] = [];
  STRICHE.forEach((w, i) => {
    if (i % 2 === 0) bars.push({ x, w: w * 1.6 });
    x += w * 1.6 + 1.6;
  });
  const breite = x + 6;
  return (
    <svg aria-hidden="true" focusable="false" className="c-strichcode" viewBox={`0 0 ${breite} 60`} preserveAspectRatio="none">
      <rect width={breite} height="60" fill="#fff" />
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y="6" width={b.w} height="48" fill="#111" />
      ))}
    </svg>
  );
}

/**
 * Footer im Comic-Stil: «Rückseite eines Comicheftes».
 * 1. Letztes Panel über die volle Breite mit dem echten Analyse-Feld (Messung: quelle=footer).
 * 2. Heft-Rückseite: Logo, Ausgabe und Monat, Preis-Sticker, Strichcode (dekorativ),
 *    «Inhalt» mit Kapitelnummern, Kontakt, Pflichtangaben.
 * Server-Komponente; interaktiv sind nur die Teile aus FooterParts.tsx.
 * Bewegung nur mit JS und ohne reduzierte Bewegung (Klassen is-warten/is-da, siehe comic.css).
 */
export default function ComicFooter({ ausgabe }: { ausgabe: string }) {
  const jahr = new Date().getFullYear();

  return (
    <footer className="c-rueck c-welt" aria-labelledby="c-ende-titel">
      {/* Letztes Panel */}
      <div className="c-ende-wrap">
        <div className="c-ende" data-auftritt>
          <div className="c-ende-rahmen">
            <div className="c-ende-innen">
              <h2 id="c-ende-titel" className="c-ende-kasten">
                <span className="c-ende-a">Ende? Nein.</span>{" "}
                <span className="c-ende-b">Dein Kapitel fängt gerade an.</span>
              </h2>
              <FooterAnalyse />
            </div>
          </div>
        </div>
      </div>

      {/* Heft-Rückseite */}
      <div className="c-heft" data-auftritt>
        <div className="c-heft-in">
          <div className="c-heft-marke">
            <Link href="/" className="c-heft-logo" aria-label={`${SITE.brand} – zur Startseite`}>
              <MarkA size={88} className="c-heft-mark" />
              <span className="c-heft-wm" aria-hidden="true">
                online-<span className="wm-marker">Agency</span>
                <span className="wm-ai">.ai</span>
              </span>
            </Link>
            <p className="c-heft-ausgabe">
              <span className="c-heft-nr">Ausgabe #01</span>
              <AusgabeMonat initial={ausgabe} />
            </p>
            <Strichcode />
          </div>

          <p className="c-preis">
            <span className="c-preis-in">
              <span className="c-preis-was">Analyse:</span>
              <span className="c-preis-betrag">0 €</span>
            </span>
          </p>

          <nav className="c-inhalt" aria-labelledby="c-inhalt-titel">
            <p id="c-inhalt-titel" className="c-heft-titel">Inhalt</p>
            <ol>
              {INHALT.map((k) => (
                <li key={k.n}>
                  <Link href={k.href} className="c-inhalt-link">
                    <span className="c-inhalt-nr" aria-hidden="true">{k.n}</span>
                    <span className="c-inhalt-label">{k.label}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="c-kontakt">
            <p className="c-heft-titel">Kontakt</p>
            <a href={`mailto:${SITE.email}`} className="c-kontakt-mail">
              {SITE.email}
            </a>
            <FunnelLink magnetic className={`${btnPrimary} c-kontakt-btn`}>
              Kostenlose Analyse
              <Arrow />
            </FunnelLink>
          </div>
        </div>

        <div className="c-heft-fuss">
          {/* Name und Anschrift stehen nur im Impressum und im Datenschutz */}
          <ul>
            <li>
              <Link href="/impressum">Impressum</Link>
            </li>
            <li>
              <Link href="/datenschutz">Datenschutz</Link>
            </li>
            <li>
              <CookieButton />
            </li>
            <li>
              <Link href="/standorte">Standorte</Link>
            </li>
            <li>
              <Link href="/unternehmensprofil">Unternehmensprofil</Link>
            </li>
          </ul>
          <p className="c-heft-copy">
            © {jahr} {SITE.brand}
          </p>
        </div>
      </div>
      <FooterMotion />
    </footer>
  );
}
