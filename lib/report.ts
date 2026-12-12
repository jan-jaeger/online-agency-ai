import { CHECK_NAMES, CHECK_ORDER, CHECK_WHY, STATUS_WORD, type AnalyzeResponse, type Check, type CheckStatus } from "./analysisClient";

/**
 * Inhalt von Sofort-Ergebnis und ausführlichem Bericht – nur aus der echten
 * Analyse abgeleitet. Zielwerte sind die Prüfgrenzen aus lib/analyzeWebsite.ts.
 * «Was es kostet, nichts zu tun» bewusst ohne Zahlen (keine erfundenen Statistiken).
 */

export interface ReportRow {
  key: string;
  name: string;
  status: CheckStatus;
  statusWort: string;
  /** dein Wert in Worten, z. B. «48 Zeichen» */
  wert: string;
  /** Zielwert der Prüfung */
  ziel: string;
  /** Füllstand der Messskala 0–1 (Ziel = 1) */
  stand: number;
  erklaerung: string;
  kosten: string;
  schritt: string;
}

export interface Report {
  url: string;
  domain: string;
  score: number;
  antwortzeitMs: number;
  zeilen: ReportRow[];
  top3: ReportRow[];
  schritte: string[];
}

const ZIEL: Record<string, string> = {
  HTTPS: "verschlüsselt",
  "Title-Tag": "10–60 Zeichen",
  "Meta-Description": "50–160 Zeichen",
  "H1-Struktur": "genau eine",
  "Bilder-Alt-Texte": "mind. 90 % mit Text",
  Antwortzeit: "unter 1.500 ms",
  "Mobile-Viewport": "vorhanden",
};

const KOSTEN: Record<string, string> = {
  HTTPS: "Browser kennzeichnen die Seite als «nicht sicher». Formulare wirken unsicher, Besucher brechen eher ab.",
  "Title-Tag": "Google zeigt einen selbst gewählten oder abgeschnittenen Titel. Dein Eintrag fällt in der Ergebnisliste weniger auf.",
  "Meta-Description": "Google wählt selbst einen Textausschnitt, der oft nicht zu deinem Angebot passt.",
  "H1-Struktur": "Besucher und Suchmaschinen erkennen schlechter, worum es auf der Seite geht.",
  "Bilder-Alt-Texte": "Bilder bleiben für die Bildersuche und für Screenreader stumm.",
  Antwortzeit: "Besucher warten auf eine leere Seite. Jede Wartezeit erhöht das Risiko, dass sie wieder gehen.",
  "Mobile-Viewport": "Auf dem Handy erscheint die Seite verkleinert, Text ist zu klein zum Lesen.",
};

const SCHRITT: Record<string, string> = {
  HTTPS: "SSL-Zertifikat einrichten und alle Adressen per 301 auf https:// weiterleiten.",
  "Title-Tag": "Seitentitel auf 10–60 Zeichen bringen: Leistung, Ort, Marke – in dieser Reihenfolge.",
  "Meta-Description": "Beschreibung mit 50–160 Zeichen schreiben, die das Angebot und den nächsten Schritt nennt.",
  "H1-Struktur": "Genau eine Hauptüberschrift je Seite festlegen, die das Thema klar benennt.",
  "Bilder-Alt-Texte": "Allen inhaltlichen Bildern eine kurze Beschreibung geben, reine Zierbilder mit leerem alt-Attribut kennzeichnen.",
  Antwortzeit: "Server-Antwortzeit senken: Caching, schlankere Seite, ggf. besserer Hosting-Tarif oder CDN.",
  "Mobile-Viewport": "Viewport-Angabe im Kopf der Seite ergänzen und die Darstellung auf dem Handy prüfen.",
};

/** Ergänzende Schritte, wenn weniger als drei Punkte offen sind (fachlich allgemein gültig) */
const EXTRA = [
  "Core Web Vitals (LCP, INP, CLS) mit echten Nutzerdaten messen, nicht nur im Labor.",
  "Strukturierte Daten (JSON-LD nach schema.org) für Firma, Leistungen und häufige Fragen prüfen.",
  "Indexierung prüfen: robots.txt, noindex-Angaben, Canonicals und XML-Sitemap.",
];

const LEVEL: Record<CheckStatus, number> = { pass: 1, warn: 0.6, fail: 0.2 };
const ORDER: Record<CheckStatus, number> = { fail: 0, warn: 1, pass: 2 };

function wertFor(c: Check, r: AnalyzeResponse): string {
  const m = r.meta;
  switch (c.label) {
    case "HTTPS":
      return c.status === "pass" ? "verschlüsselt" : "unverschlüsselt";
    case "Title-Tag":
      return m?.title ? `${m.title.length} Zeichen` : "fehlt";
    case "Meta-Description":
      return m?.description ? `${m.description.length} Zeichen` : "fehlt";
    case "H1-Struktur":
      return m ? (m.h1Count === 0 ? "keine" : `${m.h1Count}`) : c.detail;
    case "Bilder-Alt-Texte":
      return m && m.imgTotal > 0 ? `${m.imgTotal - m.imgWithoutAlt} von ${m.imgTotal}` : "keine Bilder";
    case "Antwortzeit":
      return `${(r.loadTimeMs ?? 0).toLocaleString("de-DE")} ms`;
    case "Mobile-Viewport":
      return c.status === "pass" ? "vorhanden" : "fehlt";
    default:
      return c.detail;
  }
}

export const domainOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function buildReport(r: AnalyzeResponse): Report | null {
  if (!r.ok || !r.checks || !r.url) return null;
  const zeilen: ReportRow[] = CHECK_ORDER.map((key) => r.checks!.find((c) => c.label === key))
    .filter((c): c is Check => Boolean(c))
    .map((c) => ({
      key: c.label,
      name: CHECK_NAMES[c.label] ?? c.label,
      status: c.status,
      statusWort: STATUS_WORD[c.status],
      wert: wertFor(c, r),
      ziel: ZIEL[c.label] ?? "",
      stand: LEVEL[c.status],
      erklaerung: CHECK_WHY[c.label] ?? "",
      kosten: c.status === "pass" ? "Kein Handlungsbedarf." : KOSTEN[c.label] ?? "",
      schritt: SCHRITT[c.label] ?? "",
    }));
  const sorted = [...zeilen].sort((a, b) => ORDER[a.status] - ORDER[b.status]);
  const offen = sorted.filter((z) => z.status !== "pass");
  const schritte = [...offen.map((z) => z.schritt), ...EXTRA].slice(0, 3);
  return {
    url: r.url,
    domain: domainOf(r.url),
    score: r.score ?? 0,
    antwortzeitMs: r.loadTimeMs ?? 0,
    zeilen,
    top3: (offen.length ? offen : sorted).slice(0, 3),
    schritte,
  };
}

/** Flache Felder für Make.com (E-Mail- bzw. PDF-Vorlage ohne Schleifen) */
export function reportFields(rep: Report): Record<string, string | number> {
  const f: Record<string, string | number> = {
    url: rep.url,
    domain: rep.domain,
    score: rep.score,
    antwortzeit_ms: rep.antwortzeitMs,
  };
  rep.zeilen.forEach((z, i) => {
    const n = i + 1;
    f[`pruefpunkt_${n}_name`] = z.name;
    f[`pruefpunkt_${n}_status`] = z.statusWort;
    f[`pruefpunkt_${n}_wert`] = z.wert;
    f[`pruefpunkt_${n}_ziel`] = z.ziel;
    f[`pruefpunkt_${n}_erklaerung`] = z.erklaerung;
    f[`pruefpunkt_${n}_kosten`] = z.kosten;
  });
  rep.top3.forEach((z, i) => (f[`befund_${i + 1}`] = `${z.name}: ${z.wert} (Ziel: ${z.ziel})`));
  // Feste Felder für die E-Mail-Vorlage, auch wenn weniger als 3 Punkte offen sind
  for (let i = rep.top3.length + 1; i <= 3; i++) f[`befund_${i}`] = "Keine weiteren offenen Punkte.";
  rep.schritte.forEach((s, i) => (f[`schritt_${i + 1}`] = s));
  return f;
}
