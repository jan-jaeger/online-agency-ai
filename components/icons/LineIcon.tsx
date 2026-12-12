/**
 * Eigene Linien-Icons (48er Raster, 1,5 px Strich). Jedes Element hat
 * pathLength=1, damit es sich per CSS zeichnen kann (siehe globals.css,
 * .icon-draw). Die Klasse "accent" markiert den Strich in Signalgrün.
 */
export type IconName =
  | "seo"
  | "geo"
  | "grafik"
  | "sea"
  | "web"
  | "shop"
  | "anfrage"
  | "analyse"
  | "spezialist"
  | "umsetzung"
  | "reporting";

const P = { pathLength: 1 } as const;

const ICONS: Record<IconName, JSX.Element> = {
  seo: (
    <>
      <circle {...P} cx="21" cy="21" r="12" />
      <path {...P} d="M30 30l10 10" />
      <path {...P} className="accent" d="M14 23.5l4.5-4.5 4 3.5 6-7" />
    </>
  ),
  geo: (
    <>
      <path {...P} d="M9 11h30v20H22l-8 7v-7H9z" />
      <path {...P} d="M15 18h18M15 24h11" />
      <path {...P} className="accent" d="M33 33l3 3 6-7" />
    </>
  ),
  /* Grafik & Design: Zeichenstift über einer Logo-Form, daneben Farbfeld */
  grafik: (
    <>
      <circle {...P} cx="19" cy="21" r="11" />
      <path {...P} d="M9 40h12M30 34h10v6H30z" />
      <path {...P} className="accent" d="M24 30l14-14 4 4-14 14-5 1z" />
    </>
  ),
  sea: (
    <>
      <path {...P} d="M8 40h32" />
      <path {...P} d="M12 40V30M20 40V24M28 40V27M36 40V18" />
      <path {...P} className="accent" d="M10 22l9-7 7 4 12-10M33 9h5v5" />
    </>
  ),
  web: (
    <>
      <rect {...P} x="6" y="10" width="36" height="28" rx="2" />
      <path {...P} d="M6 17h36" />
      <path {...P} className="accent" d="M13 30h8M13 25h22" />
    </>
  ),
  shop: (
    <>
      <path {...P} d="M10 16h28l-2.5 24h-23z" />
      <path {...P} d="M18 16v-3a6 6 0 0112 0v3" />
      <path {...P} className="accent" d="M18 28l4 4 8-8" />
    </>
  ),
  anfrage: (
    <>
      <rect {...P} x="7" y="12" width="34" height="24" rx="2" />
      <path {...P} d="M7 14l17 12 17-12" />
      <path {...P} className="accent" d="M30 40h10" />
    </>
  ),
  analyse: (
    <>
      <path {...P} d="M8 32a16 16 0 0132 0" />
      <path {...P} d="M24 16v3M12.7 20.7l2.1 2.1M35.3 20.7l-2.1 2.1" />
      <path {...P} className="accent" d="M24 32l8-9" />
      <path {...P} d="M8 38h32" />
    </>
  ),
  spezialist: (
    <>
      <circle {...P} cx="24" cy="16" r="7" />
      <path {...P} d="M10 40c1.5-8 7-12 14-12s12.5 4 14 12" />
      <path {...P} className="accent" d="M31 9l3-3M34 13h4" />
    </>
  ),
  umsetzung: (
    <>
      <rect {...P} x="7" y="9" width="15" height="13" rx="1.5" />
      <rect {...P} x="26" y="9" width="15" height="30" rx="1.5" />
      <rect {...P} x="7" y="26" width="15" height="13" rx="1.5" />
      <path {...P} className="accent" d="M30 17h7M30 22h4" />
    </>
  ),
  reporting: (
    <>
      <path {...P} d="M8 8v32h32" />
      <path {...P} className="accent" d="M13 32l8-9 6 5 11-13" />
      <circle {...P} cx="38" cy="15" r="2" />
    </>
  ),
};

export default function LineIcon({ name, className = "", size = 48 }: { name: IconName; className?: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-draw [&_.accent]:stroke-signal ${className}`}
    >
      {ICONS[name]}
    </svg>
  );
}
