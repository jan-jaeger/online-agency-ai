/**
 * Zentrale Angaben zum Auftritt. Platzhalter sind als solche markiert und
 * müssen vor dem Livegang ersetzt werden.
 */
export const SITE = {
  url: "https://www.online-agency.ai",
  brand: "online-Agency.ai",
  /**
   * Die Seite spricht als Team (Netzwerk aus Spezialisten) und zeigt Rollen, keine
   * Namen. Jan Jäger erscheint sichtbar nur im Impressum und im Datenschutz (Anschrift
   * nur dort), unsichtbar als Gründer in den strukturierten Daten.
   */
  team: "Team online-Agency.ai",
  /** Gründer (Pflichtangaben im Impressum, strukturierte Daten) */
  person: "Jan Jäger",
  email: "kontakt@online-agency.ai",
  /** Anschrift laut Impressum – nur im Impressum bzw. Datenschutz zeigen (nicht im Footer, nicht in strukturierten Daten) */
  street: "Stieglesfeld 13",
  zip: "72401",
  city: "Haigerloch",
  /** Antwortzeit – gilt nur für die erste Rückmeldung, nicht für die Umsetzung */
  responseTime: "innerhalb von 48 Stunden",
  /**
   * Terminbuchung für das 15-Minuten-Gespräch (Cal.com oder Calendly).
   * bookingUrl: öffentlicher Link zur Buchungsseite.
   * bookingConsent: Name des Dienstes in Usercentrics – der Kalender wird erst
   * eingebettet, wenn dieser Dienst erlaubt ist. Ohne Einwilligung nur ein Link.
   */
  bookingUrl: "[PLATZHALTER Termin-Link Cal.com oder Calendly]",
  bookingProvider: "Cal.com",
  bookingConsent: "[PLATZHALTER Name des Dienstes in Usercentrics]",
  /**
   * Namen und Fotos der Freelancer im Abschnitt «Das Netzwerk».
   * Nur mit Einverständnis der Personen einschalten; bis dahin ausgeblendet.
   */
  showFreelancers: false,
  /** Anonyme Ergebnis-Beispiele nach Branche (ohne Namen). Standardmäßig ausgeblendet. */
  showResultExamples: false,
} as const;

/** Teambild: Rollen statt Namen (Netzwerk-Gedanke) */
export const TEAM_ALT = "Ein Grafiker und ein SEO-Spezialist aus unserem Netzwerk arbeiten gemeinsam am Laptop";

export const isPlaceholder = (value: string) => value.startsWith("[PLATZHALTER");

/** Terminbuchung aktiv, sobald in SITE.bookingUrl ein echter Link steht – sonst bleibt der Termin-Block ausgeblendet */
export const terminAktiv = !isPlaceholder(SITE.bookingUrl);

/**
 * Zeiten, in denen im Kopf «Team online» erscheint (sonst nur «Antwort in 48 h»).
 * tage: 1 = Montag … 7 = Sonntag. von/bis: volle Stunden, «bis» ist ausschließlich.
 */
export const ONLINE_ZEITEN = {
  tage: [1, 2, 3, 4, 5],
  von: 9,
  bis: 17,
  zeitzone: "Europe/Berlin",
} as const;

const WOCHENTAG: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

/** Liegt der Zeitpunkt in den festgelegten Online-Zeiten (Zeitzone siehe oben)? */
export function istOnline(jetzt: Date = new Date()): boolean {
  const teile = new Intl.DateTimeFormat("en-GB", { timeZone: ONLINE_ZEITEN.zeitzone, weekday: "short", hour: "2-digit", hourCycle: "h23" }).formatToParts(jetzt);
  const tag = WOCHENTAG[teile.find((t) => t.type === "weekday")?.value ?? ""] ?? 0;
  const stunde = Number(teile.find((t) => t.type === "hour")?.value ?? -1);
  return (ONLINE_ZEITEN.tage as readonly number[]).includes(tag) && stunde >= ONLINE_ZEITEN.von && stunde < ONLINE_ZEITEN.bis;
}
