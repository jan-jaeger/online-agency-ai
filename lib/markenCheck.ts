/**
 * Marken-Check: gemeinsame Regeln für Formular (Browser) und Server (app/api/marken-check).
 * Erlaubt sind nur Logo-Dateien als PNG, JPG, SVG oder PDF bis 5 MB. Geprüft wird nicht nur
 * die Dateiendung, sondern auch der tatsächliche Dateianfang («Magic Bytes»), auf dem Server
 * zusätzlich SVG auf eingebettete Skripte. Die Datei wird nirgends angezeigt oder gespeichert,
 * sondern nur an den Webhook weitergereicht.
 */
export const MAX_BYTES = 5 * 1024 * 1024;
export const ACCEPT = ".png,.jpg,.jpeg,.svg,.pdf,image/png,image/jpeg,image/svg+xml,application/pdf";

export type LogoTyp = "png" | "jpg" | "svg" | "pdf";
export const MIME: Record<LogoTyp, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  svg: "image/svg+xml",
  pdf: "application/pdf",
};

/** Typ an der Dateiendung erkennen (erste Prüfung, Hinweis im Formular) */
export function typAusName(name: string): LogoTyp | null {
  const ext = name.toLowerCase().split(".").pop() ?? "";
  if (ext === "png") return "png";
  if (ext === "jpg" || ext === "jpeg") return "jpg";
  if (ext === "svg") return "svg";
  if (ext === "pdf") return "pdf";
  return null;
}

/** Typ am Dateianfang erkennen. Liefert null, wenn der Inhalt nicht zur Endung passt. */
export function typAusInhalt(kopf: Uint8Array, erwartet: LogoTyp): boolean {
  const b = kopf;
  if (erwartet === "png") return b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a;
  if (erwartet === "jpg") return b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  if (erwartet === "pdf") return b.length > 4 && b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46 && b[4] === 0x2d; // %PDF-
  // SVG ist Text: Anfang (ohne BOM und Leerzeichen) muss <?xml oder <svg bzw. ein Kommentar sein und <svg enthalten
  const text = new TextDecoder("utf-8", { fatal: false }).decode(b).replace(/^﻿/, "").trimStart().toLowerCase();
  return (text.startsWith("<?xml") || text.startsWith("<svg") || text.startsWith("<!--") || text.startsWith("<!doctype svg")) && text.includes("<svg");
}

/** SVG mit Skripten, Ereignis-Attributen oder externen Verweisen wird abgelehnt */
export function svgUnsicher(text: string): boolean {
  const t = text.toLowerCase();
  return /<script|<foreignobject|<iframe|<embed|<object|javascript:|\son[a-z]+\s*=|<!entity|xlink:href\s*=\s*["']\s*(https?:|data:)|href\s*=\s*["']\s*(https?:|data:|javascript:)/.test(t);
}

export interface PruefErgebnis {
  ok: boolean;
  typ?: LogoTyp;
  fehler?: string;
}

/** Prüfung im Browser vor dem Absenden (der Server prüft noch einmal) */
export async function pruefeLogo(file: File): Promise<PruefErgebnis> {
  if (file.size === 0) return { ok: false, fehler: "Die Datei ist leer." };
  if (file.size > MAX_BYTES) return { ok: false, fehler: "Die Datei ist größer als 5 MB." };
  const typ = typAusName(file.name);
  if (!typ) return { ok: false, fehler: "Bitte nur PNG, JPG, SVG oder PDF hochladen." };
  const kopf = new Uint8Array(await file.slice(0, 512).arrayBuffer());
  if (!typAusInhalt(kopf, typ)) return { ok: false, fehler: "Der Inhalt passt nicht zur Dateiendung. Bitte eine echte PNG-, JPG-, SVG- oder PDF-Datei wählen." };
  if (typ === "svg" && svgUnsicher(await file.text())) return { ok: false, fehler: "Diese SVG-Datei enthält Skripte oder externe Verweise. Bitte als PNG oder PDF hochladen." };
  return { ok: true, typ };
}

/** Wörtlich mit der Anfrage gespeichert (Nachweis der Einwilligung). Häkchen ist nie vorausgewählt. */
export const MARKEN_CONSENT_TEXT =
  "Ich möchte die Einschätzung per E-Mail erhalten. Dafür gehen meine E-Mail-Adresse, mein Vorname, die Branche (falls angegeben), die Website-Adresse (falls angegeben) und das hochgeladene Logo (falls angegeben) über unseren Server und den Automatisierungsdienst Make.com an das Team von online-Agency.ai. Das Team nutzt die Angaben nur für die Einschätzung und eine mögliche Rückmeldung. Widerruf jederzeit per E-Mail.";
