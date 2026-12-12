import type { Metadata } from "next";
import DankeContent from "./DankeContent";

export const metadata: Metadata = {
  title: "Danke für deine Anfrage",
  robots: { index: false, follow: false },
  alternates: { canonical: "/danke" },
};

/** Danke-Seite nach dem Funnel: Antwortzeit, was als Nächstes passiert, Terminbuchung. Eigene Adresse, damit Google Ads sie als Ziel messen kann. */
export default function DankePage() {
  return (
    <>
      <main>
        <DankeContent />
      </main>
    </>
  );
}
