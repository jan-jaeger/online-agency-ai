/** Client-Seite der echten Schnellprüfung (/api/analyze) */
export type CheckStatus = "pass" | "warn" | "fail";

export interface Check {
  label: string;
  status: CheckStatus;
  detail: string;
}

export interface AnalyzeResponse {
  ok: boolean;
  url?: string;
  loadTimeMs?: number;
  score?: number;
  checks?: Check[];
  meta?: {
    title: string | null;
    description: string | null;
    h1Count: number;
    imgTotal: number;
    imgWithoutAlt: number;
    hasViewport: boolean;
    isHttps: boolean;
    hasCanonical: boolean;
  };
  error?: string;
  /** true, wenn die Bremse pro IP greift (10 pro Stunde, 30 pro Tag) */
  grenze?: boolean;
}

/** Die sieben Prüfpunkte der API in verständlichen Worten */
export const CHECK_NAMES: Record<string, string> = {
  HTTPS: "Verschlüsselung (HTTPS)",
  "Title-Tag": "Seitentitel",
  "Meta-Description": "Beschreibung für Google",
  "H1-Struktur": "Hauptüberschrift",
  "Bilder-Alt-Texte": "Bildbeschreibungen",
  Antwortzeit: "Antwortzeit des Servers",
  "Mobile-Viewport": "Darstellung auf dem Handy",
};

export const CHECK_ORDER = Object.keys(CHECK_NAMES);

export const STATUS_WORD: Record<CheckStatus, string> = {
  pass: "in Ordnung",
  warn: "verbesserbar",
  fail: "Problem",
};

/** Füllstand der Skala je Status (3 Segmente) */
export const STATUS_LEVEL: Record<CheckStatus, number> = { pass: 3, warn: 2, fail: 1 };

export const STATUS_COLOR: Record<CheckStatus, string> = {
  pass: "bg-signal",
  warn: "bg-warn",
  fail: "bg-bad",
};

export const STATUS_TEXT: Record<CheckStatus, string> = {
  pass: "text-signal",
  warn: "text-warn",
  fail: "text-bad",
};

export async function analyzeUrl(url: string): Promise<AnalyzeResponse> {
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    return (await res.json()) as AnalyzeResponse;
  } catch {
    return { ok: false, error: "Netzwerkfehler – bitte versuch es noch einmal." };
  }
}

/** Kurze Erklärung, warum der Punkt für Sichtbarkeit und Anfragen zählt */
export const CHECK_WHY: Record<string, string> = {
  HTTPS: "Ohne Verschlüsselung warnen Browser vor deiner Seite – das kostet Vertrauen und Anfragen.",
  "Title-Tag": "Der Seitentitel ist die Überschrift deines Eintrags bei Google und entscheidet über den Klick.",
  "Meta-Description": "Die Beschreibung ist der Text unter dem Titel bei Google. Fehlt sie, wählt Google selbst einen Ausschnitt.",
  "H1-Struktur": "Eine klare Hauptüberschrift zeigt Google und Besuchern sofort, worum es auf der Seite geht.",
  "Bilder-Alt-Texte": "Bildbeschreibungen helfen Suchmaschinen und Menschen, die Screenreader nutzen.",
  Antwortzeit: "Je schneller der Server antwortet, desto früher sieht der Besucher etwas – und bleibt.",
  "Mobile-Viewport": "Die meisten Besucher kommen vom Handy. Ohne diese Angabe wird die Seite dort verkleinert dargestellt.",
};
