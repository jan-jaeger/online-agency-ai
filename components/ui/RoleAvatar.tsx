import { useId } from "react";
import { GROUP, roleById, type RoleId } from "@/lib/roles";

/**
 * Rollen-Avatar (Platzhalter): Comic-Figur ohne Gesicht – Tusche-Silhouette auf
 * Druckfarbe mit Rasterpunkten, dazu ein Abzeichen mit dem Werkzeug der Rolle.
 * Wird ersetzt, sobald echte Avatar-Bilder vorliegen (Liste: BILDLISTE.md).
 * Farben über CSS-Variablen, damit Comic-Stil und klassische Fassung passen.
 */

const INK = "var(--tusche, #0A0C0B)";

/** Frisur bzw. Kopfbedeckung: macht die Figuren unterscheidbar, ohne Gesichter */
const HAIR: Record<RoleId, JSX.Element> = {
  seo: <path d="M21 26c-1-10 6-15 12-15s12 4 11 13c-3-5-8-7-12-7-5 0-9 3-11 9z" />,
  geo: <><circle cx="32" cy="12.5" r="5.5" /><path d="M20.5 27c0-9 5-14 11.5-14s11.5 5 11.5 14c-2-5-6-8-11.5-8s-9.5 3-11.5 8z" /></>,
  ads: <path d="M19 24c0-8 6-13 13-13s13 5 13 11l9 2v3H19z" />,
  web: <><path d="M21 27c0-9 5-15 11-15s11 6 11 15" fill="none" stroke={INK} strokeWidth="3" /><rect x="17" y="24" width="6" height="9" rx="2" /><rect x="41" y="24" width="6" height="9" rx="2" /></>,
  shop: <path d="M20 30c-2-12 4-19 12-19 9 0 14 7 12 19 4 6 2 14-2 17H22c-4-3-6-11-2-17z" />,
  grafik: <><circle cx="24" cy="17" r="4.5" /><circle cx="31" cy="13" r="5" /><circle cx="38.5" cy="15" r="4.5" /><circle cx="43" cy="21" r="3.5" /><circle cx="21" cy="23" r="3.5" /></>,
  social: <><path d="M21 26c-1-9 5-15 11-15s12 6 11 15c-3-4-7-6-11-6s-8 2-11 6z" /><circle cx="45.5" cy="25" r="4.5" /></>,
  auto: <path d="M20 24c0-8 5-13 12-13s12 5 12 13H20z M17 24h30v3H17z" />,
};

/** Werkzeug der Rolle im Abzeichen (Koordinaten um 0,0) */
const TOOL: Record<RoleId, JSX.Element> = {
  seo: <><circle cx="-1.2" cy="-1.2" r="3.6" fill="none" /><path d="M1.5 1.5l4 4" /></>,
  geo: <path d="M0-5.5l1.5 4 4 1.5-4 1.5L0 5.5-1.5 1.5-5.5 0l4-1.5z" fill={INK} strokeWidth="1" />,
  ads: <><circle r="5" fill="none" /><circle r="1.6" fill={INK} /></>,
  web: <><path d="M-5 3a5 5 0 0 1 10 0" fill="none" /><path d="M0 3l3-4" /></>,
  shop: <><path d="M-6-4h2l2 6h6l2-5h-9" fill="none" /><circle cx="-1" cy="4.6" r="1" fill={INK} /><circle cx="3.5" cy="4.6" r="1" fill={INK} /></>,
  grafik: <path d="M-4 5l1.5-5 6.5-6.5 3.5 3.5L1 3.5z M-2.5 0l3 3" fill="none" />,
  social: <path d="M0 5S-5.5 1.5-5.5-1.8c0-3 3.6-4 5.5-1.2 1.9-2.8 5.5-1.8 5.5 1.2C5.5 1.5 0 5 0 5z" fill={INK} strokeWidth="1" />,
  auto: <><circle r="2.6" fill="none" /><path d="M0-5.6v2M0 3.6v2M-5.6 0h2M3.6 0h2M-4-4l1.4 1.4M2.6 2.6L4 4M-4 4l1.4-1.4M2.6-2.6L4-4" /></>,
};

export default function RoleAvatar({ role, size = 56, badge = true, className = "" }: { role: RoleId; size?: number; badge?: boolean; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const r = roleById(role);
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={`role-av shrink-0 ${className}`} role="img" aria-label={`Rolle ${r.name} (Platzhalter-Figur)`}>
      <defs>
        <clipPath id={`k${uid}`}><circle cx="32" cy="32" r="29" /></clipPath>
        <pattern id={`p${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.5" cy="2.5" r="1.05" fill={INK} opacity="0.32" />
        </pattern>
      </defs>
      <g clipPath={`url(#k${uid})`}>
        <rect width="64" height="64" fill="rgb(var(--accent))" />
        <rect width="64" height="64" fill={`url(#p${uid})`} />
        <g fill={INK}>
          <path d="M5 66c2-15 13-22 27-22s25 7 27 22z" />
          <rect x="27" y="36" width="10" height="10" />
          <ellipse cx="32" cy="27.5" rx="10.5" ry="12" />
          {HAIR[role]}
        </g>
        {/* Streiflicht: hält die Figur plastisch, ohne Gesicht */}
        <path d="M23.5 22c-1.5 3-1.6 8 .5 12" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 58c2-6 6-9 11-10.5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <circle cx="32" cy="32" r="29.5" fill="none" stroke={INK} strokeWidth="3" />
      {badge && (
        <g transform="translate(51 51)" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle r="10.5" fill="#fff" strokeWidth="2.6" />
          {TOOL[role]}
        </g>
      )}
    </svg>
  );
}

/** Kleine Gruppe überlappender Rollen-Avatare (Kopf, Handy-Leiste, Anfrage) */
export function RoleGroup({ size = 28, roles = GROUP, className = "" }: { size?: number; roles?: RoleId[]; className?: string }) {
  return (
    <span className={`role-group inline-flex shrink-0 items-center ${className}`} role="img" aria-label="Team online-Agency.ai: Spezialisten aus dem Netzwerk">
      {roles.map((id, i) => (
        <span key={id} aria-hidden="true" className="role-group-item rounded-full" style={{ marginLeft: i ? -size * 0.32 : 0, zIndex: roles.length - i }}>
          <RoleAvatar role={id} size={size} badge={false} />
        </span>
      ))}
    </span>
  );
}
