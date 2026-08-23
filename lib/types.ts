export type FunnelGoal =
  | "seo-geo"
  | "sea-performance"
  | "webdesign-highspeed"
  | "ecommerce-shopsysteme";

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
  speed: FunnelSpeed | null;
  budget: FunnelBudget | null;
  contact: FunnelContact;
  submittedAt: string;
  source: "online-agency.ai-landingpage" | "online-agency.ai-live-analyzer";
  analysisContext?: AnalysisContext;
}
