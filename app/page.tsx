import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import HomeJsonLd from "@/components/home/HomeJsonLd";
import Process from "@/components/home/Process";
import Services from "@/components/home/Services";
import Proof from "@/components/home/Proof";
import Team from "@/components/home/Team";
import WhyUs from "@/components/home/WhyUs";
import Bekommst from "@/components/home/Bekommst";
import Inquiry from "@/components/home/Inquiry";
import HomeFaq from "@/components/home/HomeFaq";
import HomeMotion from "@/components/home/HomeMotion";
import Variant from "@/components/comic/Variant";
import ComicHero from "@/components/comic/ComicHero";
import ComicStrip from "@/components/comic/ComicStrip";
import ComicMotion from "@/components/comic/ComicMotion";

const TITLE = "SEO, Google Ads & Webdesign für mehr Anfragen | online-Agency.ai";
const DESCRIPTION =
  "Mehr Sichtbarkeit, mehr Anfragen: Ortsunabhängiges Spezialisten-Team für SEO, Google Ads, Webdesign und Onlineshops. Kostenlose Prüfung in wenigen Sekunden.";

// Eigene Angaben nur für die Startseite – die Unterseiten behalten ihre bisherigen.
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.online-agency.ai",
    siteName: "online-Agency.ai",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "online-Agency.ai – Spezialisten für Sichtbarkeit und Anfragen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

/** Startseite als Lead-Maschine: Live-Analyse im Mittelpunkt, keine Kundendaten, nur digitale Visuals */
export default function Home() {
  return (
    <main>
      <HomeJsonLd />
      {/* Standard comic-mix (und ?stil=comic): Comic-Startbereich und Strip. Nur ?stil=klassisch zeigt die alte Fassung. */}
      <Variant only="std">
        <HomeHero />
        <Process />
      </Variant>
      <Variant only="comic">
        <ComicHero />
        <ComicStrip />
        <ComicMotion />
      </Variant>
      <Services />
      <Proof />
      <Bekommst />
      <WhyUs />
      <Team />
      <Inquiry />
      <HomeFaq />
      <HomeMotion />
    </main>
  );
}
