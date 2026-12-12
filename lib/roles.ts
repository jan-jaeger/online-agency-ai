/**
 * Rollen im Netzwerk. Die Seite zeigt Rollen, keine Personen: Namen und Fotos
 * der Freelancer nur mit Einverständnis (SITE.showFreelancers).
 * Die Avatare sind Platzhalter-Figuren ohne Gesicht (components/ui/RoleAvatar.tsx);
 * welche Bilder dafür geliefert werden müssten, steht in BILDLISTE.md.
 */
export type RoleId = "seo" | "geo" | "ads" | "web" | "shop" | "grafik" | "social" | "auto";

export interface Role {
  id: RoleId;
  name: string;
  text: string;
}

export const ROLES: Role[] = [
  { id: "seo", name: "SEO", text: "Technik, Inhalte und Struktur, damit Google deine Seite versteht und gut einordnet." },
  { id: "geo", name: "KI-Sichtbarkeit", text: "Sorgt dafür, dass KI-Suchsysteme deine Inhalte finden und als Quelle nennen." },
  { id: "ads", name: "Ads", text: "Plant und steuert Google-Ads-Kampagnen, gemessen an Anfragen statt an Klicks." },
  { id: "web", name: "Webdesign", text: "Baut Websites, die schnell laden und ohne Umwege zur Anfrage führen." },
  { id: "shop", name: "E-Commerce", text: "Shops, Produktdaten und Checkout, damit Käufer nicht im Warenkorb abspringen." },
  { id: "grafik", name: "Grafik & Design", text: "Gestaltung und Visuals für Website, Anzeigen und Social Media." },
  { id: "social", name: "Social Media", text: "Plant und betreut Beiträge und Kanäle, passend zu deinen Zielen." },
  { id: "auto", name: "Automatisierung", text: "Baut die Abläufe, die Routine übernehmen: Analysen, Berichte, Übergaben." },
];

export const roleById = (id: RoleId) => ROLES.find((r) => r.id === id)!;

/** Rollen der kleinen Gruppe (Kopf, Handy-Leiste, Anfrage) */
export const GROUP: RoleId[] = ["seo", "grafik", "ads", "social"];
