import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { CONSENT_SCRIPT, GA_ID } from "@/lib/consentMode";
import "./globals.css";
import "./comic.css";
import "./akzente.css";
import "./cursor.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteRails from "@/components/SiteRails";
import MobileBar from "@/components/MobileBar";
import RevealObserver from "@/components/RevealObserver";
import FunnelOverlay from "@/components/FunnelOverlay";
import MagneticButtons from "@/components/MagneticButtons";
import ComicChrome from "@/components/comic/ComicChrome";
import ComicFooter from "@/components/comic/ComicFooter";
import Variant from "@/components/comic/Variant";
import { applySeoOverride } from "@/lib/seoOverrides";

// Schriften lokal (Geist, SIL Open Font License) – kein Abruf bei Google
const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
});

const SITE_URL = "https://www.online-agency.ai";

// Standard (ohne Parameter): comic-mix, Druckfarbe Gelb, Logo A – steht schon im HTML (Klassen am <html>).
// Schalter, alle nicht indexierbar: ?stil=comic (ganze Seite Comic), ?stil=klassisch (alte Fassung),
// ?akzent=gruen|pink|lila, ?team=a|b|c, ?koernung=aus (nur klassisch), ?cursor=aus (Comic-Mauszeiger aus).
const HEAD_SCRIPT = [
  "var d=document.documentElement,L=d.classList,q=location.search,p=location.pathname,t=false;L.add('js');",
  "try{if(sessionStorage.getItem('oa-intro'))L.add('intro-seen');sessionStorage.setItem('oa-intro','1')}catch(e){}",
  "var sm=/[?&]stil=(comic|comic-mix|klassisch)(&|$)/.exec(q),c=sm?sm[1]:'';if(c&&c!=='comic-mix')t=true;",
  "try{if(p==='/danke'){if(!c)c=sessionStorage.getItem('oa-stil')||''}else if(c)sessionStorage.setItem('oa-stil',c);else sessionStorage.removeItem('oa-stil')}catch(e){}",
  "if(c==='klassisch'){L.remove('stil-comic','comic-mix','logo-a','akzent-druck')}else{if(c==='comic'){L.remove('comic-mix');L.add('comic-voll')}",
  "try{if(localStorage.getItem('oa-sidekick')==='zu')L.add('sk-zu')}catch(e){}",
  "if(p==='/'){var l=document.createElement('link');l.rel='preload';l.as='image';l.setAttribute('imagesrcset','/img/comic/titel-klein-tusche.png 900w, /img/comic/titel-tusche.png 1600w');l.setAttribute('imagesizes','(min-width: 1024px) 60vw, 100vw');l.setAttribute('fetchpriority','high');document.head.appendChild(l)}}",
  "var a=/[?&]akzent=(gruen|gelb|pink|lila)(&|$)/.exec(q);if(a){t=true;if(a[1]!=='gelb'){L.remove('akzent-druck');if(a[1]!=='gruen')L.add('akzent-'+a[1])}else L.add('akzent-druck')}",
  "var m=/[?&]team=(a|b|c)(&|$)/.exec(q);L.add('team-'+(m?m[1]:'b'));if(m)t=true;",
  "if(/[?&]cursor=aus(&|$)/.test(q)){t=true;L.remove('cur-an')}",
  "var k=c==='klassisch'&&p==='/';if(k){if(/[?&]koernung=aus(&|$)/.test(q))t=true;else L.add('koernung')}",
  "if(t){var r=document.createElement('meta');r.name='robots';r.content='noindex, nofollow';document.head.appendChild(r)}",
  "if(k&&matchMedia('(min-width:1024px) and (prefers-reduced-motion:no-preference)').matches)L.add('motion')",
].join("");

const homeSeo = applySeoOverride("/", {
  title: "online-Agency.ai | KI-Speed trifft schlüsselfertige Umsetzung",
  description:
    "Erhalte in wenigen Sekunden deine kostenlose KI-Analyse für SEO, GEO, SEA, Webdesign und E-Commerce. Schlüsselfertige Umsetzung durch deinen persönlichen Ansprechpartner.",
  keywords: [
    "KI-Analyse",
    "SEO Agentur",
    "GEO Generative Engine Optimization",
    "SEA Performance Marketing",
    "Webdesign Agentur",
    "E-Commerce Agentur",
    "KI-Suchmaschinenoptimierung",
    "schlüsselfertige Website",
  ],
});

const SITE_TITLE = homeSeo.title;
const SITE_DESCRIPTION = homeSeo.description;

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | online-Agency.ai",
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  applicationName: "online-Agency.ai",
  keywords: homeSeo.keywords,
  authors: [{ name: "online-Agency.ai" }],
  creator: "online-Agency.ai",
  publisher: "online-Agency.ai",
  category: "Marketing & Webentwicklung",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "online-Agency.ai",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "online-Agency.ai — KI-Speed trifft schlüsselfertige Umsetzung",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  // Favicon und App-Symbol über Datei-Konventionen: app/favicon.ico (16, 32), app/icon.svg,
  // app/apple-icon.png (180), app/manifest.ts mit public/icon-192.png und icon-512.png.
  // Vereinfachtes Logo A: klein nur die gelbe Sprechblase, groß mit «o».
};

export const viewport: Viewport = {
  themeColor: "#F6F3EC",
};

/** Monat und Jahr der «Ausgabe» im Footer (beim Bau; im Browser läuft der Monat automatisch mit) */
const AUSGABE = new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(new Date());

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${geist.variable} ${geistMono.variable} stil-comic comic-mix logo-a akzent-druck cur-an`} suppressHydrationWarning>
      <head>
        {/* Kennzeichnet JavaScript und setzt die Schalter über die Adresse
            (?stil=comic|klassisch, ?akzent=, ?team=, ?koernung=aus, ?cursor=aus – nicht indexierbar) */}
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />

        {/* Google Consent Mode v2: Standard «denied» VOR Google Analytics, Updates aus Usercentrics,
            Widerruf ohne Neuladen (lib/consentMode.ts) */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_SCRIPT }} />

        {/* Google Analytics 4: bleibt als type="text/plain" blockiert, bis Usercentrics nach
            Einwilligung den Dienst «Google Analytics» freigibt. */}
        <script
          type="text/plain"
          data-usercentrics="Google Analytics"
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        />
        <script
          type="text/plain"
          data-usercentrics="Google Analytics"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              if (window.oaSetzeMessung) window.oaSetzeMessung(true);
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `,
          }}
        />
      </head>
      <body className="bg-ink-950 font-sans text-body text-fg antialiased">
        <a
          href="#inhalt"
          className="sr-only z-[60] rounded-sm bg-signal px-4 py-3 font-semibold text-on-signal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Zum Inhalt springen
        </a>
        <SiteRails />
        <div className="site-frame pb-[68px] xl:px-[var(--rail)] xl:pb-0">
          <Header />
          <ComicChrome />
          <div id="inhalt">{children}</div>
          {/* Footer: im Comic-Stil die «Rückseite eines Comicheftes», bei ?stil=klassisch der alte */}
          <Variant only="comic">
            <ComicFooter ausgabe={AUSGABE} />
          </Variant>
          <Variant only="std">
            <Footer />
          </Variant>
        </div>
        <MobileBar />
        <RevealObserver />
        <FunnelOverlay />
        <MagneticButtons />

        {/* Usercentrics (Einwilligung): wird erst nach dem Laden der Seite
            nachgeladen. Einstellungen und Einwilligungslogik unverändert. */}
        <Script
          id="usercentrics-cmp"
          src="https://web.cmp.usercentrics.eu/ui/loader.js"
          data-settings-id="hmlKkQse8XjAOg"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
