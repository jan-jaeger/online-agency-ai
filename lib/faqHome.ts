import type { FaqItem } from "./faq";

/**
 * Häufige Fragen der Startseite (Quelle für die Anzeige und die
 * strukturierten Daten FAQPage). Die Unterseiten nutzen weiterhin lib/faq.ts.
 */
export const FAQS_HOME: FaqItem[] = [
  {
    q: "Wie schnell meldet ihr euch?",
    a: "Du bekommst innerhalb von 48 Stunden eine erste persönliche Rückmeldung. Wie lange die Umsetzung dauert, hängt vom Umfang ab – den Zeitrahmen legen wir gemeinsam fest, bevor es losgeht.",
  },
  {
    q: "Was kostet die Analyse?",
    a: "Die automatische Schnellprüfung und unsere erste Rückmeldung sind kostenlos und unverbindlich. Erst wenn du eine Umsetzung möchtest, bekommst du ein Angebot.",
  },
  {
    q: "Was prüft die Schnellprüfung genau?",
    a: "Sieben technische Grundlagen: Verschlüsselung (HTTPS), Seitentitel, Beschreibung für Google, Hauptüberschrift, Bildbeschreibungen, Antwortzeit des Servers und die Darstellung auf dem Handy. Sie ersetzt keine vollständige Analyse – die übernimmt ein Spezialist aus unserem Team, wenn du eine Anfrage stellst.",
  },
  {
    q: "Wer setzt die Arbeit um?",
    a: "Spezialisten aus unserem festen Team, je nach Disziplin. Ein fester Ansprechpartner behält den Überblick über jedes Projekt. Du bekommst ein fertiges Ergebnis, keine losen Dateien.",
  },
  {
    q: "Welche Rolle spielt KI bei eurer Arbeit?",
    a: "KI und automatisierte Abläufe nutzen wir für schnelle Prüfungen, Auswertungen und Übergaben. Bewertung, Konzept und Umsetzung machen Menschen.",
  },
  {
    q: "Wo sitzt ihr?",
    a: "Wir arbeiten ortsunabhängig und remote-first. Absprachen laufen per Video-Call, E-Mail und Telefon. Unsere Anschrift steht im Impressum.",
  },
  {
    q: "Für wen arbeitet ihr?",
    a: "Für Betreiber von Websites und Onlineshops, die mehr Sichtbarkeit und Anfragen wollen, aber keine Zeit haben, das selbst umzusetzen.",
  },
];
