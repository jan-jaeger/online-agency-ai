import type { FunnelGoal } from "./types";

/**
 * Sidekick: Je Abschnitt spricht die passende Rolle bzw. das Team.
 * text: Sprechblase in der rechten Leiste. kurz: Handy-Leiste.
 * aktion: was ein Klick öffnet (Live-Analyse, Funnel mit Leistung, Anfrage-Abschnitt).
 * Schlüssel = id des Abschnitts; Leistungen einzeln über «leistung-…»,
 * das Analyse-Ergebnis über «ergebnis».
 */
export type SidekickAktion = { typ: "analyse" } | { typ: "funnel"; goal?: FunnelGoal } | { typ: "anfrage" } | { typ: "markencheck" };

/**
 * Zuordnung Abschnitt → Rolle (verbindlich, DESIGN.md Abschnitt 7):
 * Analyse, Bericht, SEO, Technik → «SEO & Web» · Gestaltung, Marke, Webdesign, Netzwerk → «Grafik & Design» ·
 * Automatisierung, Ablauf → «Automatisierung» · allgemeine Abschnitte → «Team».
 */
export type SidekickRolle = "seo" | "grafik" | "auto" | "team";
export const SIDEKICK_ROLLE: Record<Exclude<SidekickRolle, "team">, string> = {
  seo: "SEO & Web",
  grafik: "Grafik & Design",
  auto: "Automatisierung",
};

export interface SidekickEintrag {
  role: SidekickRolle;
  text: string;
  kurz: string;
  aktion: SidekickAktion;
}

export const SIDEKICK: Record<string, SidekickEintrag> = {
  start: { role: "team", text: "Neugierig, wie gut deine Seite ist?", kurz: "Wie gut ist deine Seite?", aktion: { typ: "analyse" } },
  ergebnis: { role: "seo", text: "Sollen wir das Ergebnis mit dir durchgehen?", kurz: "Ergebnis durchgehen?", aktion: { typ: "funnel" } },
  ablauf: { role: "auto", text: "Schritt 1 ist die Analyse. Probier sie gleich aus.", kurz: "Mit Schritt 1 starten?", aktion: { typ: "analyse" } },
  leistungen: { role: "team", text: "Nicht sicher, was du brauchst? Die Analyse zeigt es.", kurz: "Was brauchst du?", aktion: { typ: "analyse" } },
  "leistung-seo": { role: "seo", text: "Wo stehst du bei Google? Ich schau's mir an.", kurz: "Wo stehst du bei Google?", aktion: { typ: "funnel", goal: "seo-geo" } },
  "leistung-geo": { role: "seo", text: "Nennt ChatGPT dich schon als Quelle?", kurz: "Nennt ChatGPT dich?", aktion: { typ: "funnel", goal: "seo-geo" } },
  "leistung-sea": { role: "team", text: "Jeder Klick soll sich lohnen. Lass uns rechnen.", kurz: "Lohnt sich jeder Klick?", aktion: { typ: "funnel", goal: "sea-performance" } },
  "leistung-meta": { role: "team", text: "Viel Reichweite ist schön. Erreichst du die Richtigen?", kurz: "Erreichst du die Richtigen?", aktion: { typ: "funnel", goal: "sea-performance" } },
  "leistung-web": { role: "grafik", text: "Schnell ist gut. Schnell und unverwechselbar ist besser.", kurz: "Schnell und unverwechselbar?", aktion: { typ: "funnel", goal: "webdesign-highspeed" } },
  "leistung-grafik": { role: "grafik", text: "Ich sorge dafür, dass man dich erkennt. Wie wirkt deine Marke?", kurz: "Wie wirkt deine Marke?", aktion: { typ: "markencheck" } },
  "leistung-shop": { role: "seo", text: "Wo verlierst du Käufer im Warenkorb?", kurz: "Wo springen Käufer ab?", aktion: { typ: "funnel", goal: "ecommerce-shopsysteme" } },
  pruefen: { role: "seo", text: "So prüfen wir. Willst du das für deine Seite sehen?", kurz: "Für deine Seite prüfen?", aktion: { typ: "analyse" } },
  bekommst: { role: "seo", text: "So sieht dein Bericht aus. Willst du einen?", kurz: "Willst du so einen Bericht?", aktion: { typ: "analyse" } },
  warum: { role: "auto", text: "Routine läuft bei uns automatisch. Die Zeit geht in dein Projekt.", kurz: "Mehr Zeit für dein Projekt", aktion: { typ: "funnel" } },
  team: { role: "grafik", text: "Das ist unser Netzwerk. Erzähl uns von deinem Projekt.", kurz: "Erzähl uns von dir", aktion: { typ: "funnel" } },
  analyse: { role: "team", text: "Wir melden uns innerhalb von 48 Stunden.", kurz: "Antwort in 48 h", aktion: { typ: "anfrage" } },
  fragen: { role: "team", text: "Deine Frage fehlt? Schreib uns einfach.", kurz: "Frage offen?", aktion: { typ: "funnel" } },
  // Unterseiten (Standorte, SEO & GEO)
  top: { role: "team", text: "Neugierig, wie gut deine Seite ist?", kurz: "Wie gut ist deine Seite?", aktion: { typ: "analyse" } },
  "live-analyse": { role: "seo", text: "Gib deine Adresse ein. Ich schau's mir an.", kurz: "Seite prüfen?", aktion: { typ: "analyse" } },
  system: { role: "auto", text: "Routine läuft bei uns automatisch. Die Zeit geht in dein Projekt.", kurz: "Mehr Zeit für dein Projekt", aktion: { typ: "funnel" } },
  // Unterseite Grafik & Design
  "marken-check": { role: "grafik", text: "Zeig mir deinen ersten Eindruck. Ich sag dir ehrlich, wie er wirkt.", kurz: "Wie wirkt deine Marke?", aktion: { typ: "markencheck" } },
  leistungsumfang: { role: "grafik", text: "Ich sorge dafür, dass man dich erkennt.", kurz: "Gestaltung anfragen?", aktion: { typ: "funnel", goal: "grafik-design" } },
  faq: { role: "team", text: "Deine Frage fehlt? Schreib uns einfach.", kurz: "Frage offen?", aktion: { typ: "funnel" } },
};

export const SIDEKICK_STANDARD = SIDEKICK.start;
