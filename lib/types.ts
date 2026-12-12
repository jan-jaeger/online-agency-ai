export type FunnelGoal =
  | "seo-geo"
  | "sea-performance"
  | "webdesign-highspeed"
  | "ecommerce-shopsysteme"
  | "grafik-design";

/** Unterauswahl bei «Grafik & Design» (neu, optional; geht als grafikBereich an Make.com) */
export type GrafikBereich = "logo" | "drucksachen" | "website-shop" | "social-media" | "mehreres";

export type FunnelSpeed = "express-48h" | "sieben-tage" | "dreissig-tage";

export type FunnelBudget = "1000-3000" | "3000-7000" | "7000-plus";

export interface FunnelContact {
  name: string;
  email: string;
  phone: string;
  company: string;
}

/** Kontext aus der Live-Analyse, falls die Anfrage von dort kommt (statt vom regulären 4-Schritte-Funnel) */
export interface AnalysisContext {
  url: string;
  score: number;
}

export interface FunnelPayload {
  goal: FunnelGoal | null;
  /** Unterauswahl bei «Grafik & Design» (neu, optional) */
  grafikBereich?: GrafikBereich;
  /** Website-Adresse aus dem Funnel (neu, optional) */
  website?: string;
  /** Freitext aus dem letzten Schritt (neu, optional) */
  message?: string;
  speed: FunnelSpeed | null;
  budget: FunnelBudget | null;
  contact: FunnelContact;
  submittedAt: string;
  source: "online-agency.ai-landingpage" | "online-agency.ai-live-analyzer";
  analysisContext?: AnalysisContext;
  /** Ereignistyp für Make.com (neu): Anfrage über den Funnel */
  ereignis?: "anfrage_gesendet";
  /** Herkunft: Button bzw. Abschnitt, Unterseite, UTM-Parameter (neu) */
  quelle?: import("./leadSource").LeadSource;
}

/** Bericht gegen E-Mail (Live-Analyse bzw. Mitbewerber-Vergleich) */
export interface ReportRequestPayload {
  ereignis: "bericht_angefordert";
  art: "analyse" | "vergleich";
  kontakt: { email: string; vorname: string; telefon: string };
  website: string;
  einwilligung: { erteilt: true; zeitpunkt: string; text: string };
  bericht: Record<string, string | number>;
  vergleich?: { domain: string; score: number }[];
  quelle: import("./leadSource").LeadSource;
  submittedAt: string;
}
